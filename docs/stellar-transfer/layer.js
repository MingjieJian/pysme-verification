(() => {
  const get = id => document.getElementById(id);
  const sliders = ['incident', 'thickness', 'source'].map(get);
  const controls = sliders.map(slider => {
    const mirror = get('eq-' + slider.id);
    if (!mirror) return {slider};
    mirror.min = slider.min;
    mirror.max = slider.max;
    mirror.step = slider.step;
    mirror.addEventListener('input', () => {
      slider.value = mirror.value;
      drawLayer();
    });
    return {slider, mirror, fields: document.querySelectorAll('[data-value="' + slider.id + '"]')};
  });
  function drawLayer() {
    const [incoming, depth, source] = sliders.map(el => el.valueAsNumber);
    for (const {slider, mirror, fields} of controls) {
      const value = slider.valueAsNumber.toFixed(2);
      get(slider.id + '-val').value = value;
      if (!mirror) continue;
      mirror.value = slider.value;
      fields.forEach(field => field.textContent = value);
    }
    // Distance here is optical depth travelled upwards from the lower face.
    // The labelled coordinate tau is measured downwards from the upper face.
    function parts(distance) {
      const blue = incoming * Math.exp(-distance);
      const gold = source * -Math.expm1(-distance);
      const left = 200 - 25 * (blue + gold);
      return {blue, gold, left, split: left + 50 * blue, right: 400 - left};
    }
    const top = parts(depth);
    const total = top.blue + top.gold;
    get('transmitted').textContent = top.blue.toFixed(3);
    get('emitted').textContent = top.gold.toFixed(3);
    get('emergent').value = total.toFixed(3);

    // The derivation also displays the substituted equation and limiting cases.
    const equation = get('constant-source');
    if (equation) {
      equation.classList.toggle('zero-through', top.blue === 0);
      equation.classList.toggle('zero-within', top.gold === 0);
      get('eq-through').textContent = top.blue.toFixed(3);
      get('eq-within').textContent = top.gold.toFixed(3);
      get('eq-total').textContent = total.toFixed(3);
      const active = source < incoming ? 'fainter' : source > incoming ? 'brighter' : 'steady';
      for (const name of ['fainter', 'brighter', 'steady']) {
        get('case-' + name).setAttribute('aria-current', String(active === name));
      }
    }
    get('ray-desc').textContent = 'Incident intensity ' + incoming +
      '. Transmitted light ' + top.blue.toFixed(3) + ', light contributed by the layer ' +
      top.gold.toFixed(3) + '. Emerging intensity ' + total.toFixed(3) + '.';
    const points = [{...parts(0), y:287}];
    for (let i = 0; i <= 80; i++) {
      points.push({...parts(depth * i / 80), y:238 - 148 * i / 80});
    }
    points.push({...top, y:51});
    function band(a,b) {
      const edge = key => points.map(p => p[key].toFixed(4) + ',' + p.y);
      return 'M' + edge(a).concat(edge(b).reverse()).join('L') + 'Z';
    }
    get('blue-ray').setAttribute('d', band('left','split'));
    get('gold-ray').setAttribute('d', band('split','right'));
    const halfWidth = 25 * total + 7;
    get('ray-tip').setAttribute('d', total > 0 ? 'M200 28L' + (200-halfWidth) +
      ' 51H' + (200+halfWidth) + 'Z' : '');
    get('blue-guide').setAttribute('d', top.blue > 0 ? 'M115 60H137L'+(top.left-3)+' 75' : '');
    get('gold-guide').setAttribute('d', top.gold > 0 ? 'M285 60H263L'+(top.right+3)+' 75' : '');
    get('slab').setAttribute('opacity', .12 + .7 * depth / 5);
    get('slab-dots').setAttribute('opacity', .22 * depth / 5);
  }
  sliders.forEach(el => el.addEventListener('input', drawLayer));
  get('restore-layer').addEventListener('click', () => {
    sliders.forEach(el => el.value = el.defaultValue);
    drawLayer();
  });
  drawLayer();
})();
