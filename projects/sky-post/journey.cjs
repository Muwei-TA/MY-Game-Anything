
const {chromium}=require(process.env.PLAYWRIGHT_PACKAGE||'playwright');
const path=require('path'),assert=require('node:assert/strict'),fs=require('fs');
(async()=>{
 const b=await chromium.launch();try{
 const p=await b.newPage({viewport:{width:1270,height:830},acceptDownloads:true}),err=[];
 p.on('pageerror',e=>err.push(e.message));p.setDefaultTimeout(3900);
 const click=sel=>p.locator(sel).first().click();
 const go=a=>click('[data-go="'+a+'"]'),act=a=>click('[data-act="'+a+'"]');
 const url='file://'+path.resolve('SkyPost.html');await p.goto(url);
 await go('shelf');await p.fill('#find','变量');assert.equal(await p.locator('.resrow').count(),1);await click('.resrow .sub');await p.fill('#memo','信箱中的值会改变。<示例> "name"');await click('[data-go^="keep:"]');await go('letters');assert.equal(await p.locator('.resrow').count(),1);await go('close');
 await click('.dock button');await go('mark');await act('t0');await act('t2');await act('run');
 await p.waitForSelector('#feed.bad');assert.match(await p.locator('#feed').innerText(),/name/);
 await go('hint');await p.waitForSelector('#feed.tip');await go('restart');
 await act('mode');await p.fill('textarea','print(name)');await act('run');await p.waitForSelector('dialog.success[open]');await click('.success [data-go="home"]');
 await go('album');await go('album:review');assert.equal(await p.locator('.lv').count(),0);
 await go('album:flag');assert.equal(await p.locator('.lv').count(),1);await go('album:all');
 const [dl]=await Promise.all([p.waitForEvent('download'),go('export')]);
 const saved=JSON.parse(fs.readFileSync(await dl.path(),'utf8'));assert.equal(saved.v,1);assert.ok(saved.won['py-0']);assert.equal(Object.values(saved.notes).length,1);
 const p2=await b.newPage({viewport:{width:360,height:780}});p2.setDefaultTimeout(3700);await p2.goto(url);await p2.click('[data-go="album"]');let [fc]=await Promise.all([p2.waitForEvent('filechooser'),p2.click('[data-go="import"]')]);await fc.setFiles(await dl.path());await p2.waitForSelector('.seal.won');
 await p2.reload();assert.equal(await p2.locator('#score').innerText(),'1 / 57');
 await p2.click('[data-go="shelf"]');await p2.click('[data-go="letters"]');await p2.click('.resrow .sub');assert.equal(await p2.locator('#memo').inputValue(),'信箱中的值会改变。<示例> "name"');
 await p2.close();await go('close');await go('about');await go('close');await go('sound');await go('sound');
 await click('.pin[data-go="isle:ai"]');await go('play:ai-2');await go('hint');await go('restart');await click('.brand');
 await go('album');await go('album:review');assert.equal(await p.locator('.lv').count(),1);
 assert.deepEqual(err,[]);console.log('PASS / hand-written Python, deliberate failure, retry, hints, review, bookmark, chapters, note, portable save, restoration, help and sound');
 }finally{await b.close()}
})().catch(e=>{console.log(e);process.exitCode=1})

