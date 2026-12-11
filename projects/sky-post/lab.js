// The lesson ID determines which task is offered. Inventories and saves
// count chapters, never the number of examples or generated variants.
const labSets={py:pyLabs,algo:algoLabs,...dataLabs};
const hasLab=(k,i)=>Object.hasOwn(labSets[k]||{},i);
function labFor(k,i){
 const entry=labSets[k][i];
 return typeof entry==='function'?entry(Math.random):entry
}
function mountLab(el,exercise,api){
 // A failed attempt or a hint costs one star. A worked example costs two.
 let stars=3;
 const assist=n=>{stars=Math.min(stars,n);api.attempt()};
 const clue=()=>{
  assist(2);api.note(exercise.hint+'　本轮最高 '+stars+' 星。','tip');
  $('#feed').scrollIntoView({block:'nearest'})
 };
 const win=(message,log)=>api.finish(stars,message,log);
 if(exercise.cases)return pythonBench(el,exercise,{...api,assist,clue,win});
 return traceBench(el,exercise,{...api,assist,clue,win})
}

function pythonBench(el,exercise,api){
 const {cases,starter,solution}=exercise;
 const blob=new Blob([$('#python-engine').textContent],{type:'text/javascript'});
 const url=URL.createObjectURL(blob);
 let which=0,results=[],worker,timer,dead=false;
 el.innerHTML=`<section class="samples"><div class="sampleTabs"></div><div class="sampleCase"></div></section>
 <div class="py-ide"><div class="py-head"><span><i></i> delivery.py</span><button id="fillGap">下个空位</button></div>
 <textarea class="py-text" aria-label="编辑 Python 代码" maxlength="3000" autocapitalize="off" autocomplete="off" spellcheck="false" rows="${Math.max(4,Math.min(11,starter.split('\n').length+1))}"></textarea></div>
 <p class="muted">每组输入已自动赋值。把 <code>___</code> 换成代码，或重写整个程序。按 Ctrl / ⌘ + Enter 运行。</p>
 <div class="actions runBar"><button class="sub" id="labHint">${ic('bulb')}提示</button>
 <button class="sub" id="solution">参考解法</button>
 <button class="primary" id="testCode">运行 ${cases.length} 组 ${ic('next')}</button></div>
 <pre class="exampleCode" hidden></pre>`;
 const editor=el.querySelector('textarea'),run=$('#testCode'),example=$('.exampleCode');
 editor.value=starter;
 const good=i=>results[i]&&!results[i].error&&results[i].value===cases[i][1];
 const visible=x=>x===''?'（空）':x;
 function samples(){
  $('.sampleTabs').innerHTML=cases.map((_,i)=>`<button data-sample="${i}" aria-pressed="${i===which}">样例 ${i+1}${results[i]?(good(i)?' ✓':' ×'):''}</button>`).join('');
  const [input,output]=cases[which],r=results[which];
  $('.sampleCase').innerHTML=`<div><small>自动输入</small><pre>${esc(input)}</pre></div><div><small>目标输出</small><pre>${esc(visible(output))}</pre></div>
   ${r?`<div class="${good(which)?'rightAnswer':'wrongAnswer'}"><small>${r.error?'运行错误':'实际输出'}</small><pre>${esc(r.error||visible(r.value))}</pre></div>`:''}`;
 }
 $('.sampleTabs').onclick=e=>{
  if(e.target.dataset.sample===undefined)return;
  which=Number(e.target.dataset.sample);samples();
  el.querySelector('[data-sample="'+which+'"]').focus({preventScroll:true})
 };
 const focusGap=()=>{
  let start=editor.value.indexOf('___',editor.selectionEnd);
  if(start<0)start=editor.value.indexOf('___');
  editor.focus();
  if(start>=0)editor.setSelectionRange(start,start+3);
 };
 $('#fillGap').onclick=focusGap;
 $('#labHint').onclick=api.clue;
 $('#solution').onclick=()=>{
  example.hidden=!example.hidden;
  $('#solution').textContent=example.hidden?'参考解法':'收起解法';
  if(!example.hidden){
   api.assist(1);example.textContent=solution;
   api.note('读完可以收起解法，试着自己写一遍。本轮最高 1 星。','tip');
   example.scrollIntoView({block:'nearest'})
  }
 };
 const stop=()=>{
  clearTimeout(timer);worker?.terminate();worker=null;
  run.disabled=editor.readOnly=false;
 };
 const fail=text=>{stop();if(!dead)api.note(text,'bad')};
 const execute=()=>{
  if(dead||worker)return;
  const code=editor.value;
  if(!code.trim()||code.includes('___')){
   focusGap();api.note('还没填写完。先替换所有 ___，然后运行。','tip');return
  }
  results=[];samples();run.disabled=editor.readOnly=true;
  api.note('正在用同一份程序逐组试投…');
  try{
   const active=worker=new Worker(url);
   timer=setTimeout(()=>fail('运行超时。先检查循环和递归有没有终点。'),4500);
   active.onerror=()=>{if(worker===active)fail('无法启动 Python 工作线程。请下载 HTML，用新版浏览器重新打开。')};
   active.onmessage=({data:out})=>{
    if(dead||worker!==active)return;
    stop();results=out;
    const miss=cases.findIndex((_,i)=>!good(i));
    if(miss>=0)which=miss;
    samples();
    if(miss<0){
     api.win(cases.length+' 组输出全部符合目标。',cases.map(([input,value])=>input+'\n→ '+visible(value)).concat('你的程序\n'+code));
    }else{
     const bad=results[miss];
     if(/Content Security Policy|unsafe-eval|EvalError/i.test(bad?.error||''))return fail('预览限制了 Python 运行。请下载 HTML 后用浏览器打开。');
     api.assist(2);
     api.note('样例 '+(miss+1)+' 未通过。'+(bad?.error||'实际输出「'+visible(bad?.value||'').slice(0,140)+'」，目标「'+visible(cases[miss][1])+'」。')+'　修改后可再次运行。','bad');
     $('#feed').scrollIntoView({block:'nearest'})
    }
   };
   active.postMessage({inputs:cases.map((_,i)=>i),key:'_case',preludes:cases.map(c=>c[0]),code});
  }catch{fail('浏览器无法创建工作线程，请重新打开离线版。')}
 };
 editor.oninput=()=>{if(results.length){results=[];samples();api.note('程序有改动，重新运行可更新结果。')}};
 editor.onkeydown=e=>{
  if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();execute()}
  if(e.key==='Escape')e.stopPropagation()
 };
 run.onclick=execute;samples();
 api.note('运行全部样例。独立一次通过得 3 星，使用提示或试投出错最高 2 星，查看解法最高 1 星。');
 return ()=>{dead=true;stop();URL.revokeObjectURL(url)}
}

function traceBench(el,exercise,api){
 const {steps}=exercise;
 let turn=0,done=false;
 const log=[];
 el.innerHTML=`<div class="flight"></div><div class="simBoard"><div class="simCap"><b>现场数据</b>
 <button class="sub" id="labHint">${ic('bulb')}提示</button></div><pre></pre></div>
 <h3 class="decision"></h3><div class="cards"></div>
 <details class="trail"><summary>推演记录</summary><ol></ol></details>`;
 $('#labHint').onclick=api.clue;
 const draw=()=>{
  const s=steps[turn];
  $('.flight').innerHTML=`<span>第 ${turn+1} / ${steps.length} 步</span>`+steps.map((_,i)=>`<i class="${i<turn?'filled':''}"></i>`).join('');
  $('.simBoard pre').textContent=s.state;
  $('.decision').textContent=s.prompt;
  $('.cards').innerHTML=shuffle(s.options).map(x=>'<button class="parcel" data-choice>'+esc(x)+'</button>').join('');
  $('.trail ol').innerHTML=log.map(line=>'<li>'+esc(line)+'</li>').join('')
 };
 el.onclick=e=>{
  const b=e.target.closest('[data-choice]');
  if(!b||done)return;
  const s=steps[turn];
  if(b.textContent!==s.options[0]){
   api.assist(2);b.classList.add('miss');b.disabled=true;
   api.note('这一步还没通过，现场数据保持不变。'+exercise.hint,'bad');tone([311,247]);
   $('#feed').scrollIntoView({block:'nearest'});return
  }
  log.push(s.state+'\n'+s.prompt+' → '+s.options[0]+'\n'+s.why);
  if(++turn===steps.length){done=true;api.win(s.why,log);return}
  tone([554,698]);draw();
  api.note('上一步 · '+s.why);
  if(el.getBoundingClientRect().top<0)el.scrollIntoView({block:'start'})
 };
 draw();api.note('按现场数据逐步推演。独立一次完成得 3 星，出错或查看提示最高 2 星。重开可换一组数据。')
}
