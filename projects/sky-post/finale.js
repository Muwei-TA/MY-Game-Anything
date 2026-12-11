(()=>{
const css=`<style>
.fin-wrap{display:grid;grid-template-columns:minmax(0,1fr);gap:12px;font-size:15px;color:#18324a;line-height:1.55;container-type:inline-size;text-align:left}
.fin-wrap svg{display:block;width:100%;border-radius:16px;background:#193757}
.fin-head,.fin-action,.fin-stack,.fin-track{display:flex;gap:9px;justify-content:center;flex-wrap:wrap;align-items:center}
.fin-head{justify-content:space-between;font-size:16px;font-weight:800}
.fin-wrap small{font-size:13px;color:#557081}
.fin-track{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px;font-weight:750;font-size:13px;text-align:center}
.fin-track span{border-top:5px solid #d4e2df;padding-top:4px;color:#607789}
.fin-track span.fin-active{border-color:#ffbc4e;color:#8f5200}
.fin-track span.fin-past{border-color:#107869;color:#107869}
.fin-wrap button.fin-btn{color:#18324a;background:#fffdf9;min-height:40px;min-width:42px;border:1.5px solid #aac6c9;border-radius:10px;box-shadow:0 2px #b3c9c7;padding:7px 13px;line-height:1.4;font-size:14px;font-weight:750}
.fin-wrap button.fin-btn:hover{border-color:#107869;transform:translateY(-1px)}
.fin-wrap button.fin-btn:active{transform:translateY(1px)}
.fin-wrap button.fin-on{background:#def6ed;border-color:#107869;box-shadow:0 2px #107869;color:#086252}
.fin-wrap button.fin-go{background:#ffd469;border-color:#cf9931;box-shadow:0 2px #ce9337;color:#523802}
.fin-letter{display:grid;gap:2px;align-content:center;text-align:center;font-size:14px;font-weight:800;border:1.5px solid #b8d5d2;box-shadow:0 2px #bdd6d0;background:#e0f5ee;padding:7px;border-radius:10px;min-height:56px}
.fin-letter.fin-out{background:#eef1f0;color:#717e85;border-color:#ccd7da;box-shadow:none}
.fin-letter.fin-out b{text-decoration:line-through}
.fin-stack{display:grid;grid-template-columns:repeat(var(--num),minmax(0,1fr));gap:7px}
.fin-stack .fin-letter small{font-weight:500;font-size:12px;color:inherit;white-space:nowrap}
.fin-stack button.fin-letter{padding:7px 2px}
.fin-panel{background:#f1f7f5;border:1px solid #cce1da;border-radius:12px;padding:11px;display:grid;gap:10px}
.fin-wrap .fin-code{display:block;font:14px/1.6 ui-monospace,monospace;color:#153d54;text-align:center}
.fin-line{font-size:14px;color:#496575}
.fin-wrap .fin-queue{font-weight:800;display:flex;justify-content:center;align-items:center;padding:5px;gap:8px;color:#087468}
@container(max-width:520px){.fin-stack.fin-six{grid-template-columns:repeat(3,minmax(0,1fr))}.fin-track{font-size:12px}.fin-wrap button.fin-btn{padding:7px 8px}.fin-wrap .fin-code{font-size:13px}.fin-stack .fin-letter small{font-size:11px}.fin-wrap .fin-queue{font-size:13px}}
@keyframes fin-rain{to{stroke-dashoffset:28}}
@media(prefers-reduced-motion:no-preference){.fin-rain{animation:fin-rain .9s linear infinite}}
</style>`;
function route(k){
 const craftX=[78,216,335,465,565][k];
 const light=(x,y)=>`<g transform="translate(${x} ${y})"><path d="M0 0L-114 -15L-112 10Z" fill="#ffd469" opacity="${k===4?.75:.19}"/><path d="M-8 0L-14 53H14L8 0Z" fill="#fff1c8"/><path d="M-9 13L9 18L10 27L-10 22ZM-12 34L11 39L12 47L-12 42Z" fill="#e46749"/><path d="M-11 0V-10H11V0Z" fill="${k===4?'#ffdd70':'#abdae0'}"/><path d="M-15 -10L0 -21L15 -10ZM-14 0H14V4H-14Z" fill="#d6664a"/></g>`;
 return `<svg viewBox="0 0 700 110" role="img" aria-label="暴雨中的飞艇正经过第 ${k+1} 个航标，飞向两座灯塔">
 <circle cx="514" cy="36" r="25" fill="#fff8d6"/><circle cx="504" cy="28" r="23" fill="#193757"/>
 <path d="M0 60Q40 23 93 52Q130 19 182 61Q249 39 276 70Q337 18 389 62Q441 10 505 51Q545 26 620 60L700 27V110H0Z" fill="#31547a"/>
 <path d="M0 87Q70 47 133 81T299 76T474 78T630 79L700 65V110H0Z" fill="#54869e"/>
 <g class="fin-rain" stroke="#90bacf" opacity=".56" stroke-width="1.5" stroke-dasharray="9 19">${Array.from({length:35},(_,i)=>'<path d="M'+(i*22)+' '+(-12-i%5*8)+'l-40 160"/>').join('')}</g>
 ${light(605,55)}${light(661,31)}
 <path d="M0 94Q70 74 128 94T260 94T368 94T510 94Q550 90 575 97Q600 79 623 89Q670 64 700 86V110H0Z" fill="#1f5d71"/>
 <path d="M0 103 Q36 91 88 103T209 103T333 103T472 103T580 103T710 103" stroke="#8bccca" stroke-width="3" fill="none"/>
 <path d="M28 72Q294 88 558 68" stroke="#ffe6ad" stroke-dasharray="6 6" fill="none" stroke-width="2"/>
 ${[78,216,335,465,565].map((v,i)=>'<circle cx="'+v+'" cy="'+[74,78,77,73,68][i]+'" r="5" stroke="#18324a" stroke-width="2" fill="'+(i<=k?'#ffd469':'#e1f1f6')+'"/>').join('')}
 <g transform="translate(${craftX} 34)" stroke="#13334a" stroke-width="2"><path d="M-26 0L-44 -15L-42 10Z" fill="#db694f"/><path d="M-19 8L-9 23H9L18 8" fill="#b3d8d6"/><rect x="-14" y="17" width="29" height="12" rx="4" fill="#e98a46"/><ellipse rx="37" ry="18" fill="#ffcc59"/><path d="M-34 -5Q-3 -18 34 -6Q-7 -1 -34 -5" fill="#fff5c6" stroke="none"/><path d="M-31 8Q0 20 33 6Q6 25 -31 8" fill="#e67540" stroke="none"/><path d="M-7 -5H9V6H-7Z M-7 -5L1 1L9 -5" fill="#fff6d6" stroke-width="1.4"/></g></svg>`;
}
const btn=(id,t,cls='',on=null)=>`<button type="button" class="fin-btn ${cls} ${on?'fin-on':''}" data-act="${id}"${on===null?'':' aria-pressed="'+on+'"'}>${t}</button>`;
const row=s=>'<div class="fin-action">'+s+'</div>';
const stack=(n,s)=>'<div class="fin-stack '+(n===6?'fin-six':'')+'" style="--num:'+n+'">'+s+'</div>';
const line=s=>'<div class="fin-line">'+s+'</div>';
const submit=s=>btn('ok',s,'fin-go');
const titles=['筛选','排队','去重','投递'];
const path=['island','tonight','ok','q1','q3','q4','q5','drop4','ok','minus','minus','minus','ok'];
window.COURSES.final=[{
 title:'暴雨夜的最后一班飞艇',topic:'四岛联合投递',goal:'暴雨切断了海港的无线电。船长在等今晚灯塔岛的两封点灯回执，帮他确认南北航标都亮了。',
 lesson:'这次交接使用同一批信。先让 Python 的 and 同时检验两项条件，再按先到先出的顺序过机，按编号保留首份。最后用模型的匹配分给待投信件划线。每一步都会改变下一步能用的数据。',
 hint:'同时打开两个条件。从左到右送信过机，保留编号 07 的第一份，划掉后到的副本。把分界线从 100 降到 70，再起航。',
 recap:'两座塔的点灯回执赶在开船前送到了。先筛选和去重，模型才不会让无关信或副本占走舱位。分数来自模拟数据，真实投递前还要人工复核关键回执。',
 source:'综合应用 · Python 条件表达式',url:'https://github.com/jackfrued/Python-100-Days/blob/44b2575bf42a02d0a38d9dada3f60335c95c5ec2/Day01-20/05.分支结构.md',solve:path,
 mount(el,api){
 const input=[['02','灯塔','昨夜',96],['07','灯塔','今晚',92],['08','西港','今晚',95],['03','灯塔','今晚',45],['07','灯塔','今晚',92],['06','灯塔','今晚',78]].map(([id,island,date,score],index)=>({id,island,date,score,index}));
 let step=0,land=false,date=false,queue=[],feed=[],reject=[],cut=100;
 const filter=()=>input.filter(m=>(!land||m.island==='灯塔')&&(!date||m.date==='今晚'));
 const kept=()=>feed.filter(m=>!reject.includes(m.index)), selected=()=>kept().filter(m=>m.score>=cut);
 el.innerHTML=css+'<div class="fin-wrap"></div>';
 const box=el.querySelector('.fin-wrap');
 const card=(m,t)=>'<b>信 '+m.id+'</b><small>'+t+'</small>';
 function draw(){
 let text='',body='',controls='';
 if(step===0){
 text='打开筛选条件，留下今晚来自灯塔岛的全部来信。';
 const expr=[land?'island == "灯塔"':'',date?'date == "今晚"':''].filter(Boolean).join(' and ');
 body=stack(6,input.map(m=>'<div class="fin-letter '+(filter().includes(m)?'':'fin-out')+'">'+card(m,m.island+' · '+m.date)+'</div>').join(''))+
 '<code class="fin-code">if '+(expr||'True')+':</code>';
 controls=btn('island','来自灯塔岛','',land)+btn('tonight','今晚寄出','',date)+submit('送入队列');
 }else if(step===1){
 text='队首在左。按到达顺序，逐封点信送入扫描机。';
 body=stack(4,filter().map(m=>feed.includes(m)?'<div class="fin-letter fin-out">'+card(m,'已扫描')+'</div>':btn('q'+m.index,card(m,queue[0]===m?'队首':'等待中'),'fin-letter')).join(''))+
 '<div class="fin-queue">扫描记录　'+(feed.map(m=>m.id).join(' → ')||'暂无')+'</div>';
 }else if(step===2){
 text='同一编号只留最早的一份。点击后到的副本把它划掉，再点可撤销。';
 body=stack(4,feed.map((m,i)=>btn('drop'+m.index,card(m,reject.includes(m.index)?'已划掉':'第 '+(i+1)+' 封'),'fin-letter '+(reject.includes(m.index)?'fin-out':''))).join(''));
 controls=submit('保留 '+kept().length+' 封');
 }else if(step===3){
 text='飞艇只剩 2 个舱位。调节点灯回执的匹配分界线，送出得分最高的两封。';
 body=stack(3,kept().map(m=>'<div class="fin-letter '+(m.score>=cut?'':'fin-out')+'">'+card(m,m.score+' 分 · '+(m.score>=cut?'入舱':'留站'))+'</div>').join(''))+
 '<div class="fin-queue">达到 '+cut+' 分就入舱　已选 '+selected().length+' / 2</div>';
 controls=btn('minus','− 10 分')+btn('plus','＋ 10 分')+submit('启航');
 }else{
 text='回执已送达，港外的船队看见了两束灯光。';
 body=stack(2,selected().map(m=>'<div class="fin-letter">'+card(m,m.id==='07'?'北塔已点灯':'南塔已点灯')+'</div>').join(''));
 }
 box.innerHTML=route(step)+'<div class="fin-track">'+titles.map((t,i)=>'<span class="'+(step>i?'fin-past':step===i?'fin-active':'')+'">'+(i+1)+' '+t+'</span>').join('')+'</div>'+
 '<div class="fin-panel"><b>'+text+'</b>'+body+(controls?row(controls):'')+'</div>';
 }
 function hit(e){
 const b=e.target.closest('[data-act]');if(!b||step===4)return;
 const id=b.dataset.act;
 const fail=t=>api.note(t,'bad');
 let message='';
 if(step===0){
 if(id==='ok'){
 if(filter().some(m=>m.island!=='灯塔'||m.date!=='今晚'))return fail('还有别岛或昨夜的信，检查两个条件是否同时生效。');
 queue=filter();step++;message='4 封符合条件。先寄到的信先扫描。'
 }else{
 if(id==='island')land=!land;if(id==='tonight')date=!date;
 message='当前保留 '+filter().length+' 封，划线的信将留在邮局。'
 }
 }else if(step===1){
 if(id!=='q'+queue[0].index)return fail('队首是 '+queue[0].id+' 号信。先点最左侧未扫描的信。');
 feed.push(queue.shift());message='已扫描 '+feed.length+' 封。';
 if(!queue.length){step++;message='扫描完成。发现一次重发，按编号检查副本。'}
 }else if(step===2){
 if(id==='ok'){
 const expected=feed.filter((m,i,a)=>a.findIndex(v=>v.id===m.id)===i);
 if(kept().length!==expected.length||expected.some(m=>!kept().includes(m)))return fail('只划掉编号已出现过的信。第 1 封 07 要保留。');
 step++;message='3 封不同的信进入分拣机，其中一封是普通岛报。'
 }else{
 const i=+id.slice(4);reject=reject.includes(i)?reject.filter(v=>v!==i):[...reject,i];
 message='已划掉 '+reject.length+' 封。每个编号留首份。'
 }
 }else if(step===3){
 if(id==='ok'){
 if(selected().length!==2)return fail(selected().length<2?'还有回执没装入，降低分界线。':'超出两封容量，提高分界线。');
 step++;draw();api.win('北塔 07、南塔 06 两封回执都已送到。船长升起了返港旗！');return
 }
 cut=Math.max(0,Math.min(100,cut+(id==='minus'?-10:10)));message='达到 '+cut+' 分的信共 '+selected().length+' 封。'
 }
 draw();if(e.detail===0)box.querySelector('[data-act="'+id+'"]')?.focus({preventScroll:true});api.note(message);
 }
 box.addEventListener('click',hit);draw();return()=>box.removeEventListener('click',hit)
 }
}];
})();
