// Check that #number navigation and mode-specific checkpoints survive refresh.
const {chromium}=require(process.env.PLAYWRIGHT_PACKAGE||'playwright');
const {pathToFileURL}=require('node:url'),assert=require('node:assert/strict');
const url=process.env.SKY_URL||pathToFileURL('SkyPost.html').href;
async function tour(browser,width){
 const page=await browser.newPage({viewport:{width,height:836},reducedMotion:'reduce',hasTouch:width<500});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 page.setDefaultTimeout(8000);
 const click=s=>width<500?page.tap(s):page.click(s);
 const go=a=>click('[data-go="'+a+'"]');
 const find=async n=>{
  await page.fill('#find','#'+n);
  assert.equal(await page.textContent('#found'),'1 篇');
 };
 await page.goto(url);await go('shelf');await go('track:base:ai');await find(2016);
 await go('resume:ai');assert.match(await page.textContent('h1'),/5%/);
 await go('backbook');await go('track:scan:ai');await go('nextTrack');
 assert.match(await page.textContent('h1'),/5%/);
 await page.reload();await go('isle:ai');await go('track:scan:ai');await go('nextTrack');
 assert.match(await page.textContent('h1'),/5%/);
 await click('[data-extra="return"]');await go('track:base:ai');
 await page.fill('#find','首次写入多付 25 点');assert.equal(await page.textContent('#found'),'1 篇');
 await go('lesson:ai-224');await click('#clue');assert.match(await page.textContent('#feed'),/135 点/);
 await go('home');await go('isle:py');await go('track:lab:py');await find(4);await go('nextTrack');
 await page.fill('textarea','print((n + capacity - 1) // capacity)');await click('#testCode');
 await page.waitForSelector('dialog.success[open]');
 assert.equal(await page.locator('dialog[open] [data-extra="py-4"]').count(),0);
 await click('dialog[open] [data-extra="return"]');
 assert.equal(await page.inputValue('#find'),'#4');
 await page.reload();await go('isle:py');await go('track:lab:py');
 await go('nextTrack');assert.match(await page.textContent('h1'),/Day 05/);
 await click('[data-extra="return"]');await page.fill('#find','#999999');
 assert.equal(await page.locator('[data-go="nextTrack"]').count(),0);
 assert.deepEqual(errors,[]);await page.close();
 console.log('PASS',width,'article number, scope, partial search, independent checkpoints, code and next chapter');
}
(async()=>{const b=await chromium.launch();try{await Promise.all([1366,375].map(w=>tour(b,w)))}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1})
