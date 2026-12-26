// All samples and branch counts come from paired E04 runs. No synthesis in the browser.
(() => {
  const get = id => document.getElementById(id);
  const {spectra} = transferExperiment;
  const chart = get('line-chart'), grid = get('line-grid'), slider = get('sample');
  const model = get('star-model'), line = get('star-line');
  const fmt = n => n.toLocaleString('en-GB');
  const left = 43, top = 31, right = 15;
  let width, height, curve;
  const x = i => left + width * i / 1000;
  const y = flux => top + height * (1 - flux);
  get('all-hits').textContent = fmt(spectra.reduce(
    (sum, series) => sum + series.hits.reduce((n, v) => n+v, 0), 0));

  function element(name, attrs, text) {
    const node = document.createElementNS(chart.namespaceURI, name);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
    if (text !== undefined) node.textContent = text;
    grid.append(node);
  }

  function sample() {
    const i = Number(slider.value);
    const wavelength = (curve.center + (i-500)*.01).toFixed(3) + ' Å';
    get('sample-wl').textContent = wavelength;
    get('sample-flux').textContent = curve.flux[i].toFixed(6);
    get('sample-calls').textContent = fmt(curve.hits[i]) + ' / ' + fmt(curve.steps);
    slider.setAttribute('aria-valuetext', wavelength);
    get('line-guide').setAttribute('x1', x(i));
    get('line-guide').setAttribute('x2', x(i));
    get('line-point').setAttribute('cx', x(i));
    get('line-point').setAttribute('cy', y(curve.flux[i]));
  }
  function plot() {
    if (!chart.clientWidth) return;
    curve = spectra.find(s => s.model === model.value && s.center === Number(line.value));
    get('line-title').textContent = [model, line].map(el => el.selectedOptions[0].textContent).join(', ');
    width = chart.clientWidth - left - right;
    height = Math.round(Math.min(222, Math.max(157, width*.35)));
    chart.setAttribute('viewBox', '0 0 ' + chart.clientWidth + ' ' + (top+height+47));
    grid.replaceChildren();
    element('text', {x:left,y:17}, 'Normalised flux');
    for (const f of [0,.25,.5,.75,1]) {
      element('line', {x1:left,x2:left+width,y1:y(f),y2:y(f)});
      element('text', {x:left-7,y:y(f)+4,'text-anchor':'end'}, f.toFixed(2));
    }
    for (const offset of [-4,-2,0,2,4]) {
      const u = x(500 + offset*100);
      element('line', {x1:u,x2:u,y1:top,y2:y(0)});
      element('text', {x:u,y:y(0)+19,'text-anchor':'middle'}, String(offset).replace('-', '−'));
    }
    element('text', {x:x(500),y:y(0)+40,'text-anchor':'middle'}, 'Wavelength offset (Å)');
    get('line-guide').setAttribute('y1', top);
    get('line-guide').setAttribute('y2', y(0));
    get('line-flux').setAttribute('d', curve.flux.map((flux,i) =>
      (i ? 'L' : 'M') + x(i).toFixed(3) + ' ' + y(flux).toFixed(5)).join(''));
    sample();
  }

  function point(event) {
    const a = chart.getBoundingClientRect();
    slider.value = Math.round(1000*(event.clientX-a.left-left)/width);
    sample();
  }
  chart.addEventListener('pointerdown', event => {
    if (event.button !== 0) return;
    chart.setPointerCapture(event.pointerId);
    point(event);
  });
  chart.addEventListener('pointermove', event => {
    if (chart.hasPointerCapture(event.pointerId)) point(event);
  });
  slider.addEventListener('input', sample);
  for (const link of document.querySelectorAll('.solar-link, .to-solar')) {
    link.addEventListener('click', () => {
      model.value = 'sun';
      line.value = '6562.797';
      slider.value = 500;
      plot();
    });
  }
  for (const input of [model, line]) input.addEventListener('change', plot);
  new ResizeObserver(plot).observe(chart);
  plot();
})();
