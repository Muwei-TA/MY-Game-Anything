// Play the released HTML. Solutions come from the source modules, never from
// DOM metadata. Only the RNG is fixed, so we can replay the generated cases.
const {chromium}=require(process.env.PLAYWRIGHT_PACKAGE||'playwright');
const {pathToFileURL}=require('node:url'),fs=require('node:fs'),vm=require('node:vm');
const assert=require('node:assert/strict');
const url=process.env.SKY_URL||pathToFileURL('SkyPost.html').href;
const source=['py-lab','algo-lab','data-lab'].map(m=>fs.readFileSync(__dirname+'/'+m+'.js','utf8')).join('\n');
const sets=vm.runInNewContext(source+'\n({py:pyLabs,algo:algoLabs,...dataLabs})');

async function play(browser,width){
 const p=await browser.newPage({viewport:{width,height:820},reducedMotion:'reduce'});
 const value=width===375?0.271:0.63;
 await p.addInitScript(x=>{Math.random=()=>x},value);
 p.setDefaultTimeout(6000);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 const go=a=>p.locator('[data-go="'+a+'"]').first().click();
 await p.goto(url);
 let total=0;
 for(const k of ['py','algo','park','ai']){
  const ids=Object.keys(sets[k]).map(Number);
  await go('isle:'+k);await go('track:lab:'+k);
  assert.equal(await p.textContent('#found'),ids.length+' 篇');
  await go('extra:lab:'+k+'-'+ids[0]);
  if(k==='py'){
   await p.click('#testCode');
   assert.equal(await p.locator('#feed.tip').count(),1);
   await p.fill('textarea','print("error")');await p.click('#testCode');await p.waitForSelector('#feed.bad');
   await p.click('#solution');await p.fill('textarea',await p.textContent('.exampleCode'));
   await p.press('textarea','Control+Enter');await p.waitForSelector('dialog[open] [aria-label="本次 1 星"]');
   await p.click('dialog[open] [data-extra="retry"]');
  }else{
   const first=sets[k][ids[0]](()=>value).steps[0];
   const candidates=p.locator('[data-choice]');
   const wrong=(await candidates.allTextContents()).findIndex(s=>s!==first.options[0]);
   assert.ok(wrong>=0);await candidates.nth(wrong).click();
   assert.equal(await p.locator('#feed.bad').count(),1);
   assert.equal(await p.textContent('.simBoard pre'),first.state);
   await p.click('#labHint');await p.click('[data-extra="retry"]');
  }
  for(let start=0;start<ids.length;start+=35){
   const batch=ids.slice(start,start+35).map(i=>{
    const lab=sets[k][i];
    return {i,exercise:k==='py'?lab:lab(()=>value),last:i===ids.at(-1)}
   });
   await p.evaluate(async({batch,k})=>{
    const $=s=>document.querySelector(s),tap=b=>{if(!b||b.disabled)throw Error('missing control');b.click()};
    function validLayout(){
     if(document.documentElement.scrollWidth>innerWidth+3||$('#arena').scrollWidth>$('#arena').clientWidth+3)throw Error('overflow')
    }
    for(const {i,exercise,last} of batch)try{
     if($('h1')?.textContent!==CATALOG[k][i][1]||$('.goal').textContent!==exercise.goal)throw Error('incorrect task');
     validLayout();
     if(k==='py'){
      const editor=$('textarea');
      if(editor.value!==exercise.starter)throw Error('starter');
      editor.value=exercise.solution;editor.dispatchEvent(new Event('input'));tap($('#testCode'));
      const until=Date.now()+6000;
      while($('#testCode').disabled&&Date.now()<until)await new Promise(r=>setTimeout(r,10));
     }else{
      for(const s of exercise.steps){
       if($('.simBoard pre').textContent!==s.state||$('.decision').textContent!==s.prompt)throw Error('state mismatch');
       validLayout();
       tap(Array.from(document.querySelectorAll('[data-choice]')).find(b=>b.textContent===s.options[0]))
      }
     }
     if(!$('dialog.success[open] [aria-label="本次 3 星"]'))throw Error('score '+$('#feed').textContent.slice(0,180));
     tap($(last?'dialog[open] [data-extra="return"]':'dialog[open] .primary[data-extra]'))
    }catch(e){throw Error(k+'-'+i+' '+e.message)}
   },{batch,k})
  }
  total+=ids.length;
  console.log('Lab',width,k,ids.length);
  await go('filter:review');assert.equal(await p.textContent('#found'),'0 篇');
  await go('close');
 }
 await p.reload();await go('album');
 const [file]=await Promise.all([p.waitForEvent('download'),go('export')]);
 const d=JSON.parse(fs.readFileSync(await file.path(),'utf8'));
 assert.equal(Object.keys(d.chap).length,0);assert.deepEqual(d.medals.scan,{});
 assert.equal(Object.values(d.medals.lab).filter(n=>n===3).length,total);
 // A v1 save from M6 has no medal section. Merging it must not clear new wins.
 const legacy={...d,medals:undefined,chap:{'py-0':5},notes:{'py:0':'旧版回信'}};
 const other=await browser.newPage();await other.goto(url);await other.click('[data-go="album"]');
 const merge=async input=>{
  const [fc]=await Promise.all([other.waitForEvent('filechooser'),other.click('[data-go="import"]')]);
  await fc.setFiles(input);await other.waitForFunction(()=>document.querySelector('.toast')?.textContent.includes('合并'));
  await other.reload();await other.click('[data-go="album"]');
 };
 await merge(await file.path());await merge({name:'legacy.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(legacy))});
 await other.click('[data-go="track:lab:py"]');await other.click('[data-go="filter:open"]');
 assert.equal(await other.textContent('#found'),'0 篇');
 await other.click('[data-go="filter:star"]');assert.equal(await other.textContent('#found'),'1 篇');
 assert.match(await other.textContent('#atlasScore'),/^1 \/ /);
 await other.close();await p.close();assert.deepEqual(errors,[]);
 console.log('PASS',width,total,'labs, mistakes, hints, worked example, retry, legacy merge')
}
(async()=>{const browser=await chromium.launch();try{await Promise.all([1366,375].map(w=>play(browser,w)))}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1})
