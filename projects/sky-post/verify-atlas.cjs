// Use the shipped HTML, real DOM buttons and browser storage. Never set progress directly.
const {chromium}=require(process.env.PLAYWRIGHT_PACKAGE||'playwright');
const path=require('node:path'),assert=require('node:assert/strict'),fs=require('node:fs');
const url=process.env.SKY_URL||'file://'+path.resolve('SkyPost.html');
async function tour(browser,width){
 const page=await browser.newPage({viewport:{width,height:width<500?812:850},reducedMotion:'reduce',acceptDownloads:true});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(5000);
 const go=a=>page.locator('[data-go="'+a+'"]').first().click();
 await page.goto(url);
 const totals=await page.evaluate(()=>Object.entries(LESSONS).map(([k,v])=>[k,v.length]));
 const report={width,books:{},moves:0,rejections:0};
 for(const [k,count] of totals){
  if(!count)continue;
  await go('isle:'+k);await go('resume:'+k);
  if(process.env.SHOTS)await page.screenshot({path:path.join(process.env.SHOTS,'atlas-'+k+width+'.png'),fullPage:true});
  for(let start=0;start<count;start+=40){
   const stats=await page.evaluate(({k,start,end})=>{
    const $=s=>document.querySelector(s),tap=b=>{if(!b||b.disabled)throw Error('Unavailable control');b.click()};
    const pick=x=>tap($('[data-pick="'+x+'"]'));
    let moves=0,rejections=0;
    for(let i=start;i<end;i++){
     try{
      const lv=LESSONS[k][i],{kind,items}=lv;
      if($('h1')?.textContent!==CATALOG[k][i][1])throw Error('chapter mismatch');
      const overflow=document.documentElement.scrollWidth-innerWidth;
      if(overflow>3||$('#arena').scrollWidth-$('#arena').clientWidth>4)throw Error('layout overflow '+overflow);
      const buttons=()=>Array.from(document.querySelectorAll('#arena button:not(:disabled)'));
      const answer=(truth,wrong=false)=>{
       const b=buttons().find(b=>(b.textContent===truth)!==wrong);
       tap(b);moves++
      };
      const solve=(n,wrong=false)=>{
       if(kind==='match'){pick('a'+n);pick('b'+(wrong?n+1:n));moves+=2}
       if(kind==='order')answer(items[n],wrong);
       if(kind==='patch')answer(items[n][1],wrong);
       if(kind==='sort'){
        const box=$('.dispatch').lastChild.textContent;
        answer(items.find(r=>r[0]===box)[1],wrong);
       }
      };
      solve(0,true);
      if(!$('div#feed.bad')||$('dialog.success[open]')||$('.filled'))throw Error('accepted wrong action');
      rejections++;tap($('#clue'));tap($('[data-go="restart"]'));
      for(let n=0;n<items.length;n++)solve(n);
      if(!$('dialog.success[open]')||$('.success .trail li')===null)throw Error('win missing');
      tap($('.success .primary'));
     }catch(e){throw Error(k+'-'+i+' '+e.message)}
    }
    return {moves,rejections};
   },{k,start,end:Math.min(count,start+40)});
   report.moves+=stats.moves;report.rejections+=stats.rejections
  }
  report.books[k]=count;
  console.log('passed',width,k,count)
 }
 await page.reload();
 const total=totals.reduce((n,[,s])=>n+s,0);
 assert.equal(await page.locator('#atlasScore').textContent(),total+' / '+total);
 await go('album');
 const [download]=await Promise.all([page.waitForEvent('download'),go('export')]);
 const d=JSON.parse(fs.readFileSync(await download.path(),'utf8'));
 assert.equal(Object.values(d.chap).filter(x=>x&1).length,total);
 assert.equal(Object.values(d.chap).filter(x=>x&2).length,0);
 const other=await browser.newPage();await other.goto(url);
 await other.click('[data-go="album"]');
 if(!await other.locator('.toast').first().textContent()){
  const [fc]=await Promise.all([other.waitForEvent('filechooser'),other.click('[data-go="import"]')]);await fc.setFiles(await download.path())
 }
 await other.waitForFunction(t=>document.querySelector('#atlasScore').textContent===t+' / '+t,total);
 await other.reload();assert.equal(await other.locator('#atlasScore').textContent(),total+' / '+total);
 await other.close();await page.close();assert.deepEqual(errors,[]);return report
}
(async()=>{const browser=await chromium.launch();try{
 const reports=await Promise.all([1366,375].map(w=>tour(browser,w)));
 console.log(JSON.stringify(reports,null,2))
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1})
