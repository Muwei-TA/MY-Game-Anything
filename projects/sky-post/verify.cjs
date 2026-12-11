
const fs=require('fs'),path=require('path'),assert=require('node:assert/strict'),{chromium}=require(process.env.PLAYWRIGHT_PACKAGE||'playwright');
(async()=>{const b=await chromium.launch();
try{
await Promise.all([1366,375].map(async w=>{
const errors=[],logged=[],p=await b.newPage({viewport:{width:w,height:w===375?812:852},reducedMotion:'reduce'});p.setDefaultTimeout(3000);p.on('pageerror',e=>errors.push(e.message));p.on('console',e=>{if(e.type()==='error')errors.push(e.text().slice(0,180))});
let first=true,actions=0;
const click=async s=>p.locator(s).first().click({timeout:3500});
await p.goto(process.env.SKY_URL||'file://'+path.resolve('SkyPost.html'));
const cases=await p.evaluate(()=>Object.entries(COURSES).flatMap(([k,c])=>c.map(({title,solve},i)=>[k,i,title,solve])));
console.log('start',w,cases.length);
await click('.dock button');
for(let [k,i,title,solution] of cases){
 try{
 assert.equal(await p.locator('h1').textContent(),title)
 const metrics=await p.evaluate(()=>[document.documentElement.scrollWidth-innerWidth,document.getElementById('arena').scrollWidth-document.getElementById('arena').clientWidth]);
 if(Math.max(...metrics)>4)errors.push('Overflow '+title+' '+metrics);
 for(const id of solution){await click('#arena [data-act="'+id+'"]');actions++}
 await p.locator('dialog.success[open]').waitFor({timeout:3500});
 if(first){await p.screenshot({path:'win'+w+'.png'});first=false}
 logged.push(title);
 await click('.success .primary');
 }catch(err){console.log('FAIL',w,k,i,title,err.message.slice(0,280),await p.locator('#feed').textContent({timeout:400}).catch(()=>''));await p.screenshot({path:'issue'+w+'.png',fullPage:true});throw err}
 if(i%6===5)console.log(w,k,i+1,actions)
}
await p.locator('dialog:not(.success)[open]').waitFor();
await p.reload();await p.waitForTimeout(150);
const score=await p.locator('#score').textContent();assert.equal(score,'57 / 57');
console.log('DONE',w,logged.length,actions,score,errors);
fs.writeFileSync('checked'+w+'.json',JSON.stringify({width:w,passed:logged.length,steps:actions,levels:logged,errors},null,2));
assert.equal(errors.length,0);await p.close()
}))
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});

