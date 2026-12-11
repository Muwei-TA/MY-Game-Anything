// Play from the shipped HTML using only the same visible labels as the learner.
const {chromium}=require(process.env.PLAYWRIGHT_PACKAGE||'playwright');
const assert=require('node:assert/strict'),fs=require('node:fs'),{pathToFileURL}=require('node:url');
const url=process.env.SKY_URL||pathToFileURL('SkyPost.html').href;
async function tour(b,width){
 const p=await b.newPage({viewport:{width,height:820},reducedMotion:'reduce'});
 const errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(6000);
 const go=s=>p.locator('[data-go="'+s+'"]').first().click();
 await p.goto(url);
 const lengths=await p.evaluate(()=>Object.entries(LESSONS).map(([k,a])=>[k,a.length]));
 let count=0;
 for(const [k,size] of lengths){
  await go('isle:'+k);await go('track:scan:'+k);await go('extra:scan:'+k+'-0');
  await p.click('#fixTag');assert.equal(await p.locator('.ledgerTop .live').count(),2);
  await p.click('[data-extra="retry"]');
  for(let i=0;i<3;i++)await p.click('#seal');
  await p.waitForSelector('dialog[open] [aria-label="本次 0 星"]');
  await p.click('dialog[open] [data-extra="retry"]');
  for(let start=0;start<size;start+=50)await p.evaluate(({k,start,end})=>{
   const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s));
   function tap(b){if(!b||b.disabled)throw Error('no action');b.click()}
   const label=i=>$('[data-label="'+i+'"]');
   const state=()=>all('[data-label]').map(b=>b.textContent);
   for(let i=start;i<end;i++)try{
    const {kind,items,trap}=LESSONS[k][i],order=kind==='order';
    const target=order?[...items,...(trap?[trap]:[])]:items.map(r=>r[1]);
    if($('h1').textContent!==CATALOG[k][i][1])throw Error('title');
    if(document.documentElement.scrollWidth>innerWidth+2||$('#arena').scrollWidth>$('#arena').clientWidth+2)throw Error('overflow');
    if(!target.some((s,j)=>s!==label(j).textContent))throw Error('undamaged manifest');
    if(i===0){
     const original=state();tap(label(0));
     tap(order||kind==='match'?label(1):$('.alternates button:enabled'));
     tap($('#undoTag'));if(String(original)!==String(state()))throw Error('undo failed');
    }
    for(let j=0;j<target.length;j++){
     if(label(j).textContent===target[j])continue;
     tap(label(j));
     const moves=order||kind==='match'?'[data-label]':'.alternates button';
     tap(all(moves).find(b=>b.textContent===target[j]));
    }
    tap($('#seal'));
    if(!$('dialog[open] [aria-label="本次 3 星"]'))throw Error('perfect score missing');
    tap($(i===LESSONS[k].length-1?'dialog[open] [data-extra="return"]':'dialog[open] .primary[data-extra]'));
   }catch(e){throw Error(k+'-'+i+' '+e.message)}
  },{k,start,end:Math.min(size,start+50)});
  count+=size;
  console.log('Inspection',width,k,size);
  await go('close');
 }
 await p.reload();await go('album');
 const [file]=await Promise.all([p.waitForEvent('download'),go('export')]);
 const d=JSON.parse(fs.readFileSync(await file.path(),'utf8'));
 assert.equal(Object.keys(d.chap).length,0);
 assert.equal(Object.values(d.medals.scan).filter(n=>n===3).length,count);
 const other=await b.newPage();await other.goto(url);await other.click('[data-go="album"]');
 const [fc]=await Promise.all([other.waitForEvent('filechooser'),other.click('[data-go="import"]')]);
 await fc.setFiles(await file.path());await other.waitForFunction(()=>document.querySelector('.toast').textContent.includes('合并'));
 await other.reload();await other.click('[data-go="shelf"]');await other.click('.tracks [data-go="track:scan:py"]');
 await other.click('[data-go="filter:open"]');assert.equal(await other.textContent('#found'),'0 篇');
 await other.close();await p.close();assert.deepEqual(errors,[]);
 console.log('PASS',width,count,'manifests, loss, retry, assist, undo, export, restore');
}
(async()=>{const b=await chromium.launch();try{await Promise.all([1366,375].map(w=>tour(b,w)))}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
