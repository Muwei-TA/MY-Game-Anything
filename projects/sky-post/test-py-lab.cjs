// Run the authored code through the worker embedded in the offline game.
// No CPython substitutes, external imports or direct progress manipulation.
const { chromium } = require(process.env.PLAYWRIGHT_PACKAGE || 'playwright');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const assert = require('node:assert/strict');
const vm = require('node:vm');

(async () => {
  const labs = vm.runInNewContext(fs.readFileSync(path.join(__dirname, 'py-lab.js'), 'utf8') + '\npyLabs');
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
  try {
    const page = await browser.newPage();
    await page.goto(pathToFileURL(path.join(__dirname, 'SkyPost.html')).href);
    const count = await page.evaluate(() => CATALOG.py.length);
    assert.deepEqual(Object.keys(labs), Array.from({ length: count }, (_, i) => String(i)));
    assert.equal(new Set(Object.values(labs).map(l => l.goal)).size, count);
    let cases = 0;
    for (const [id, lab] of Object.entries(labs)) {
      assert.ok(lab.cases.length >= 3 && new Set(lab.cases.map(c => c[0])).size === lab.cases.length, id);
      assert.ok(new Set(lab.cases.map(c => c[1])).size > 1, id);
      assert.ok(lab.goal && lab.learn && lab.hint && lab.starter.includes('___') && !lab.solution.includes('___'), id);
      cases += lab.cases.length;
    }
    const errors = await page.evaluate(async labs => {
      const url = URL.createObjectURL(new Blob([document.querySelector('#python-engine').textContent], {type:'text/javascript'}));
      const worker = new Worker(url);
      const run = code => new Promise((resolve, reject) => {
        const timer = setTimeout(() => reject(Error('Python timeout: ' + code)), 5000);
        worker.onmessage = e => { clearTimeout(timer); resolve(e.data[0]); };
        worker.onerror = e => { clearTimeout(timer); reject(Error(e.message)); };
        worker.postMessage({ key:'_case', inputs:[0], code });
      });
      const errors = [];
      try {
        for (const [id, lab] of Object.entries(labs)) {
          let starterWins = true;
          for (const [prelude, expected] of lab.cases) {
            const answer = await run(prelude + '\n' + lab.solution);
            if (answer.error || answer.value !== expected) errors.push({id, prelude, answer, expected});
            const start = await run(prelude + '\n' + lab.starter);
            if (start.error || start.value !== expected) starterWins = false;
          }
          if (starterWins) errors.push({id, issue:'unmodified starter wins'});
        }
      } finally {
        worker.terminate(); URL.revokeObjectURL(url);
      }
      return errors;
    }, labs);
    assert.deepEqual(errors, []);
    console.log('Python labs:', count, 'solutions,', cases, 'cases,', count, 'incomplete starters correctly rejected');
  } finally {
    await browser.close();
  }
})().catch(err => { console.error(err); process.exitCode = 1; });
