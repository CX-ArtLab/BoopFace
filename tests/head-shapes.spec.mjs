import { expect, test } from '@playwright/test';

// Head shapes (0.10): in both builds, loaded on first use, also from markup.
for (const entry of ['/boopface.js', '/boopface-lite.js']) {
  test(`head shapes work in ${entry} and load only when used`, async ({ page }) => {
    const warnings = [];
    page.on('console', message => { if (message.type() === 'warning' || message.type() === 'error') warnings.push(message.text()); });
    page.on('pageerror', error => warnings.push(error.message));
    await page.goto('/examples/basic.html');
    const result = await page.evaluate(async entry => {
      const { HEAD_SHAPES } = await import(entry);
      const avatar = document.createElement('boop-face');
      document.body.append(avatar);
      // Let the first frames settle the head (the antenna flattens it a little).
      await new Promise(resolve => setTimeout(resolve, 400));
      const outline = () => avatar.shadowRoot.querySelector('#headShape').getAttribute('d');
      const loaded = () => performance.getEntriesByType('resource').some(item => item.name.includes('boopface-head-shape.js'));
      const out = { names: [...HEAD_SHAPES], loadedBeforeUse: loaded() };
      const start = outline();
      avatar.setHeadShape('cloud');
      await new Promise(resolve => setTimeout(resolve, 800));
      out.cloud = avatar.getHeadShape();
      out.cloudChanged = outline() !== start;
      out.antennaOnCloud = avatar.getAttribute('antenna');
      out.roundness = avatar.getHeadRoundness();
      avatar.setHeadShape('bot');
      out.antennaOnBot = avatar.getAttribute('antenna');
      avatar.setHeadShape('original');
      out.backToStart = outline() === start;
      try { avatar.setHeadShape('banana'); out.throws = false; } catch { out.throws = true; }
      return out;
    }, entry);
    expect(result.names).toEqual(['original', 'flower', 'polygon', 'pillow', 'cloud', 'ghost', 'bot', 'fire', 'cat', 'water', 'alien', 'helmet', 'retro-bot']);
    expect(result.loadedBeforeUse).toBe(false);
    expect(result.cloud).toBe('cloud');
    expect(result.cloudChanged).toBe(true);
    // Shapes without an antenna hide it, and the page's own setting comes back.
    expect(result.antennaOnCloud).toBe('false');
    expect(result.antennaOnBot).toBe(null);
    expect(result.roundness).toBe(50);
    expect(result.backToStart).toBe(true);
    expect(result.throws).toBe(true);
    expect(warnings).toEqual([]);
  });
}

test('the head-shape attribute sets a shape from markup and warns on an unknown name', async ({ page }) => {
  const warnings = [];
  page.on('console', message => { if (message.type() === 'warning') warnings.push(message.text()); });
  await page.goto('/examples/basic.html');
  const shapes = await page.evaluate(async () => {
    await import('/boopface.js');
    document.body.insertAdjacentHTML('beforeend', '<boop-face id="cat" head-shape="cat"></boop-face><boop-face id="odd" head-shape="banana"></boop-face>');
    const cat = document.getElementById('cat');
    await new Promise(resolve => setTimeout(resolve, 800));
    const first = cat.getHeadShape();
    cat.setAttribute('head-shape', 'ghost');
    await new Promise(resolve => setTimeout(resolve, 200));
    return { first, changed: cat.getHeadShape(), odd: document.getElementById('odd').getHeadShape() };
  });
  expect(shapes).toEqual({ first: 'cat', changed: 'ghost', odd: 'original' });
  expect(warnings.some(text => text.includes('unknown head shape "banana"'))).toBe(true);
});

test('every head shape renders flat and in 3D without errors', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/examples/basic.html');
  const drawn = await page.evaluate(async () => {
    const { HEAD_SHAPES } = await import('/boopface.js');
    const out = {};
    for (const view of ['2d', '3d']) {
      for (const name of HEAD_SHAPES) {
        const avatar = document.createElement('boop-face');
        avatar.setAttribute('view', view);
        document.body.append(avatar);
        await new Promise(resolve => requestAnimationFrame(resolve));
        avatar.setHeadShape(name, name === 'flower' ? { petals: 7 } : name === 'polygon' ? { sides: 3 } : {});
        await new Promise(resolve => setTimeout(resolve, 250));
        avatar.play('success');
        await new Promise(resolve => setTimeout(resolve, 150));
        out[`${view}:${name}`] = avatar.getHeadShape();
        avatar.remove();
      }
    }
    return out;
  });
  for (const [key, shape] of Object.entries(drawn)) expect(shape, key).toBe(key.split(':')[1]);
  expect(errors).toEqual([]);
});
