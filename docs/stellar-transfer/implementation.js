(() => {
  const {runs, header, proof, examples, compiled, patch, digest, spectra, thin, local} = transferExperiment;
  const halpha = spectra.find(r => r.model === 'sun' && r.center === 6562.797);
  const solar = halpha.flux;
  const implementation = document.getElementById('implementation');
  const verification = document.getElementById('verification');
  const find = selector => document.querySelector(selector);
  const weights = implementation.querySelector('.weights');
  verification.querySelector('.presets').before(weights.cloneNode(true));
  const messages = {
    shared: 'Lean checked all eight proofs for the original definition. Try swapping the endpoints in the sum. Would a constant source reveal the change?',
    equivalent: 'The two terms have changed places, but each source value still carries its original weight. Lean still accepts all eight proofs.',
    reversed: 'The constant-source check passes because both endpoints have the same value. With a gradient, light emitted deeper in the layer travels farther and suffers more absorption. Lean can no longer verify the integral identity or either gradient check.',
    wrapper: 'The sum is unchanged, so the mathematical checks still pass. The double-precision function now passes the deeper value first. Only the argument-order check detects the change.'
  };

  // Display the actual lines from the selected kernel. The reference equation stays fixed.
  function excerpt(source) {
    const body = source.slice(source.indexOf('  let d2'), source.indexOf('@[export'));
    const call = source.match(/^  emit d .+$/m)[0];
    return [...body.trim().split('\n'), call].map(line => line.trim());
  }
  const original = excerpt(runs.shared.source);
  function codeLine(text, index) {
    const line = document.createElement('span');
    if (text !== original[index]) line.className = 'edited';
    const weight = text.match(/^let ([abg]) :=/);
    if (weight) {
      line.dataset.symbol = weight[1];
      line.textContent = text;
    } else {
      for (const part of text.split(/\b(a|b|g|s0|s1|c)\b/)) {
        if (/^(a|b|g|s0|s1|c)$/.test(part)) {
          const span = document.createElement('span');
          span.dataset.symbol = part;
          span.textContent = part;
          line.append(span);
        } else line.append(part);
      }
    }
    return line;
  }

  for (const panel of [implementation, verification]) {
    function highlight(symbol) {
      for (const item of panel.querySelectorAll('[data-symbol]')) {
        item.classList.toggle('active', item.dataset.symbol === symbol);
      }
    }
    for (const event of ['pointerover', 'focusin', 'click']) {
      panel.addEventListener(event, e => highlight(e.target.closest('[data-symbol]')?.dataset.symbol));
    }
    panel.addEventListener('pointerleave', e => {
      if (e.pointerType === 'mouse') highlight();
    });
    panel.addEventListener('focusout', () => highlight());
  }

  function renderSum(sum, lines) {
    sum.replaceChildren();
    lines.forEach((line, i) => {
      if (i) sum.append('\n');
      sum.append(codeLine(line, i));
    });
  }

  function showProfile(key) {
    const row = examples[key];
    find('#step').textContent = row.d;
    for (const symbol of ['s0', 's1', 'c']) {
      find('#python-call [data-symbol="' + symbol + '"]').textContent = row[symbol];
    }
    find('#python-result').value = row.lean;
  }

  // Both links point to this same element, including for keyboard and touch users.
  const kernel = find('#emit-definition');
  for (const ref of implementation.querySelectorAll('.reference a')) {
    ref.addEventListener('click', event => {
      event.preventDefault();
      kernel.focus({preventScroll: true});
      kernel.scrollIntoView({block: 'nearest'});
    });
  }
  find('#kernel-digest').textContent = digest;
  find('#solar-hits').textContent = halpha.hits.reduce((n,k) => n+k, 0).toLocaleString('en-GB');
  find('#integral-proof').textContent = proof.match(/^def source .+$/m)[0] + '\n\n' +
    proof.slice(proof.indexOf('theorem integrate_kernel '), proof.indexOf('#print axioms')).trim();
  find('#full-proof').textContent = proof;
  find('#thin-bound').textContent = thin.proof.slice(
    thin.proof.indexOf('theorem error_bound '), thin.proof.indexOf('theorem small_step ')).trim();
  find('#thin-source').textContent = thin.source;
  find('#thin-proof').textContent = thin.proof;
  find('#above-tolerance').textContent = local.above;
  find('#local-total').textContent = local.total;
  for (const item of verification.querySelectorAll('[data-example]')) {
    item.textContent = Number(examples.ramp[item.dataset.example]).toFixed(5);
  }
  for (const item of implementation.querySelectorAll('[data-theorem]')) {
    item.hidden = !runs.shared.log.includes("'E04." + item.dataset.theorem + "'");
  }
  // The replay grid spans ±5 Å in 0.01 Å steps. Plot the original samples.
  find('#solar-flux').setAttribute('d', solar.map((flux, i) =>
    (i ? 'L' : 'M') + (40 + 310 * i / (solar.length - 1)).toFixed(2) +
    ' ' + (110 - 86 * flux).toFixed(4)).join(''));

  renderSum(find('#definition'), original.slice(0, -1));
  find('#original-source').textContent = runs.shared.source;
  find('#generated-c').textContent = compiled;
  find('.profiles').addEventListener('change', e => showProfile(e.target.value));
  showProfile(find('.profiles :checked').value);

  function show(key) {
    const run = runs[key];
    const lines = excerpt(run.source);
    find('#call-code').replaceChildren(codeLine(lines.pop(), original.length - 1));
    renderSum(find('#sum-code'), lines);
    for (const cell of verification.querySelectorAll('[data-proof]')) {
      const failed = run.failed.includes(cell.dataset.proof);
      cell.classList.toggle('failed', failed);
      cell.textContent = failed ? 'Failed' : 'Passed';
    }
    find('#kernel-source').textContent = run.source;
    find('#proof-log').textContent = header + run.log;
    find('#outcome').textContent = messages[key];
  }

  find('#sme-patch').textContent = patch;
  find('#proof-source').textContent = proof;
  function renderError(cell, value) {
    const [mantissa, exponent] = Number(value).toExponential(2).split('e');
    const power = document.createElement('sup');
    power.textContent = exponent.replace('-', '−');
    cell.replaceChildren(mantissa + ' × 10', power);
    cell.classList.toggle('failed', value > 1e-12);
  }
  for (const profile of ['flat', 'ramp']) {
    const values = examples[profile];
    const cells = verification.querySelectorAll('[data-error="' + profile + '"]');
    [values.total_error, values.swapped_error].forEach((value, i) => renderError(cells[i], value));
  }
  renderError(find('#thin-direct'), thin.direct);
  renderError(find('#thin-taylor'), thin.taylor);
  find('#verification .presets').addEventListener('change', e => show(e.target.value));
  show(find('#verification .presets :checked').value);
})();
