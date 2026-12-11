
(()=>{
'use strict';
const $=s=>document.querySelector(s),app=$('#app'),modal=$('#modal'),C=window.COURSES;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const iconPaths={
book:'M12 6Q7 2 2 5V20Q7 17 12 21Q17 17 22 20V5Q17 2 12 6V21',
award:'M5 2h14v13l-7 6-7-6z M9 9l2 2 4-4',
sound:'M3 9h4l5-5v16l-5-5H3z M16 8q4 4 0 8 M19 5q7 7 0 14',
quiet:'M3 9h4l5-5v16l-5-5H3z M16 9l6 6m0-6-6 6',
help:'M22 12a10 10 0 1 1-20 0a10 10 0 0 1 20 0M9 9a3 3 0 1 1 4.6 2.6Q12 12.5 12 14M12 17h.01',
right:'M9 5l7 7-7 7',next:'M4 12h16m-7-7 7 7-7 7',left:'M19 12H5m7-7-7 7 7 7',x:'M6 6l12 12M6 18 18 6',
env:'M2 5h20v14H2z M2 6l10 8L22 6M3 18l6-6m12 6-6-6',
reset:'M3 12a9 9 0 1 1 3 7M3 5v7h7',
bulb:'M9 18v-2c0-1-4-3-4-7a7 7 0 1 1 14 0c0 4-4 6-4 7v2zM10 21h4',
ext:'M14 3h7v7M21 3 10 14M10 5H4v15h15v-6',ok:'M4 12l5 5L20 6',
compass:'M22 12a10 10 0 1 1-20 0a10 10 0 0 1 20 0M16.5 7.5l-3 6-6 3 3-6z',
star:'M12 2l3.2 6.4 7 .9-5.2 5 1.3 7-6.3-3.2-6.3 3.2 1.3-7-5.2-5 7-.9z'};
const ic=(s,c='')=>`<svg aria-hidden="true" class="ic ${c}" viewBox="0 0 24 24"><path d="${iconPaths[s]}"/></svg>`;
const wings=`<svg viewBox="0 0 92 64" aria-hidden="true"><g stroke="#163958" stroke-width="3" stroke-linejoin="round"><path fill="#ffce55" d="M46 6l5 7 9 1-6 7 1 7H37l1-8-6-6 9-1z"/><path d="M32 23Q15 24 2 14q1 9 8 14l-6-1q3 10 12 11l-5 1q5 9 19 8M60 23q15 1 30-9-1 9-8 14l6-1q-3 10-12 11l5 1q-5 9-19 8" fill="#fff9df"/><rect x="22" y="20" width="48" height="34" rx="5" fill="#f9c974"/><path fill="#fff8dd" d="M24 51l22-21 22 21z"/><path fill="#ffedbf" d="M23 22l23 19 23-19z"/><circle cx="46" cy="39" r="6.7" fill="#ee6844"/></g><path d="M43 39h6" stroke="#fffada" stroke-width="2"/></svg>`;
const I={
py:['Python 基础','起风邮局','#bd482d','10% 58%','Python-100-Days','拼好程序，让分拣机正确处理三批邮件。熟悉后可以切换到手写代码。','jackfrued/Python-100-Days'],
algo:['算法与结构','齿轮钟楼','#93601a','29% 21%','Hello 算法','亲手移动包裹、切分查找区间，观察数据结构如何改变操作代价。','krahets/hello-algo'],
park:['Python 实战','青叶货港','#117865','75% 65%','PythonPark','在模拟货港采集清单、清洗数据，用机器学习规则辨认货物。','Jack-Cherish/PythonPark'],
ai:['AI 工程','星轨天文台','#6143a2','99% 21%','AI Engineering from Scratch','调整权重，选择证据，比较实际结果。用可观察的小实验理解 AI 系统。','rohitg00/ai-engineering-from-scratch'],
final:['联合夜航','云海总局','#254a71','50% 42%','四岛联合任务','让最后一班飞艇带着正确的信件起飞。','']};
const islands=['py','algo','park','ai'],routes=[...islands,...(C.final?['final']:[])],ids=routes.flatMap(k=>C[k].map((_,i)=>k+'-'+i)),count=ids.length;
const num=i=>String(i).padStart(2,'0'),get=id=>{let [k,i]=id.split('-');return C[k][+i]},idOf=(k,i)=>k+'-'+i;
const KEY='skypost.cn.1',blank=()=>({v:1,won:{},retry:{},notes:{},current:'py-0',audio:false,bookmarks:{},stars:{}});
let data=blank(),temporary=false,now='',dispose,ctx,readIsland='py',filterKey='',query='',reviewOnly=false,winLock=false,runner=0,toastTimer;
function clean(raw){
 if(raw?.v!==1||!raw.won||!raw.notes)throw Error('文件格式不符');
 let d=blank();d.audio=raw.audio===true;
 if(ids.includes(raw.current))d.current=raw.current;
 for(const id of ids){
 if(Number.isFinite(raw.won[id])&&raw.won[id]>0)d.won[id]=raw.won[id];
 for(const p of ['retry','stars','bookmarks'])if(raw[p]?.[id]===true)d[p][id]=true
 }
 for(let [id,s] of Object.entries(raw.notes)){let [k,n]=id.split(':');if(islands.includes(k)&&/^\d+$/.test(n)&&CATALOG[k][+n]&&typeof s==='string')d.notes[id]=s.slice(0,1600)}return d
}
try{const found=localStorage.getItem(KEY);if(found)data=clean(JSON.parse(found))}catch{temporary=true}
function save(){try{localStorage.setItem(KEY,JSON.stringify(data));temporary=false}catch{temporary=true}}
function toast(s){clearTimeout(toastTimer);let t=modal.open&&modal.querySelector('.toast')||$('#toast');t.textContent=s;toastTimer=setTimeout(()=>t.textContent='',3400)}
function tone(notes){if(!data.audio)return;try{ctx??=new (window.AudioContext||window.webkitAudioContext)();ctx.resume();notes.forEach((n,i)=>{let osc=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+i*.11;osc.type='sine';osc.frequency.value=n;g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(.07,t+.012);g.gain.exponentialRampToValueAtTime(.001,t+.21);osc.connect(g).connect(ctx.destination);osc.start(t);osc.stop(t+.23)})}catch{}}
const completed=k=>C[k].filter((_,i)=>data.won[idOf(k,i)]).length,earned=()=>ids.filter(id=>data.won[id]).length;
const nextID=(id)=>{let order=[...ids.slice(ids.indexOf(id)+1),...ids.slice(0,ids.indexOf(id)+1)];return order.find(x=>!data.won[x])};
const top=()=>`<header class="bar"><button class="brand" data-go="home" aria-label="返回航线地图"><div class="crest">${wings}</div><div><strong>云海邮局</strong><small>SKY POST</small></div></button><div class="tools">
<button class="pill" title="教材目录" aria-label="教材目录" data-go="shelf">${ic('book')}<span>教材</span></button>
<button class="pill" aria-label="邮票册与进度" title="邮票册与进度" data-go="album">${ic('award')}<span>邮票册</span><em id="score">${earned()} / ${count}</em>${temporary?'<i class="toolnote"></i>':''}</button>
<button class="pill mini" id="snd" aria-label="${data.audio?'静音':'开启音效'}" title="${data.audio?'静音':'开启音效'}" data-go="sound">${ic(data.audio?'sound':'quiet')}</button>
<button class="pill mini" aria-label="游戏帮助" title="游戏帮助" data-go="about">${ic('help')}</button></div></header>`;
function cleanup(){runner++;if(typeof dispose==='function')dispose();dispose=null;if(modal.open)modal.close();winLock=false}
function home(){
cleanup();now='';const focus=!data.won[data.current]?data.current:nextID(data.current)||data.current,lev=get(focus),[k,idx]=focus.split('-');
const loc=[[19,64],[37.4,30],[63.6,66],[84.2,33]];
app.innerHTML=`<main class="mapview">${top()}
<div class="world" aria-label="选择一座岛开始挑战">
<svg class="route" viewBox="0 0 1672 941" preserveAspectRatio="none" aria-hidden="true"><path d="M376 380Q400 330 463 315M688 392Q740 570 874 557M1360 549Q1407 529 1402 455"/></svg>
${islands.map((a,i)=>`<button aria-label="${I[a][0]}，${I[a][1]}" class="pin ${a===k?'focus':''}" style="--x:${loc[i][0]}%;--y:${loc[i][1]}%;--tone:${I[a][2]}" data-go="isle:${a}"><span class="tag"><span class="num">${num(i+1)}</span><span><strong>${I[a][0]}</strong><small>${I[a][1]}　${completed(a)}/${C[a].length}</small></span>${ic('right')}</span></button>`).join('')}</div>
<div class="dock">${ic('env','bigenv')}<div class="ticket"><div><div class="kicker">${earned()===count?'全部送达 · 复习':!earned()&&focus==='py-0'?'新手首航':I[k][1]+' · '+num(+idx+1)}　/　${I[k][0]}</div><strong>${esc(lev.title)}</strong></div></div>
<button class="primary sky" data-go="play:${focus}">${earned()===count?'再玩一次':earned()?'继续投递':'开始投递'} ${ic('next')}</button></div>
<div class="maplist">${islands.map((a,i)=>`<button data-go="isle:${a}" class="maprow" style="--tone:${I[a][2]}"><span class="num">${num(i+1)}</span><span><strong>${I[a][0]}</strong><small>${I[a][1]}</small></span><span class="right">${completed(a)} / ${C[a].length}</span>${ic('right')}</button>`).join('')}</div></main>`;
scrollTo(0,0)
}
function dialog(title,html,cls=''){
modal.className=cls;modal.innerHTML=`<div class="modhead"><h2 id="modtitle">${esc(title)}</h2><button class="round" aria-label="关闭" data-go="close">${ic('x')}</button></div><div class="modbody">${html}<div class="toast" role="status"></div></div>`;modal.setAttribute('aria-labelledby','modtitle');if(!modal.open)modal.showModal();modal.scrollTop=0
}
const lvButton=id=>{let [a,i]=id.split('-'),lv=get(id);return `<button class="lv ${data.won[id]?'won':data.current===id?'current':''}" data-go="play:${id}"><span class="num">${data.won[id]?ic('ok'):num(+i+1)}</span><div class="copy"><strong>${esc(lv.title)}</strong><small>${esc(lv.topic)}</small></div>${ic(data.bookmarks[id]?'star':'right')}</button>`};
function isle(k){dialog(I[k][1]+' · '+I[k][0],`<div class="islecard"><div class="miniart" style="--crop:${I[k][3]}"></div><div><h3>${I[k][4]}</h3><p class="muted">${I[k][5]}</p><div class="doneTag">已送达 ${completed(k)} / ${C[k].length}</div></div></div><div class="level-list">${C[k].map((_,i)=>lvButton(idOf(k,i))).join('')}</div><div class="actions">${k!=='final'?`<button class="sub" data-go="shelf:${k}">${ic('book')} 查阅教材</button>`:''}${C.final&&k!=='final'?'<button class="sub final-btn" data-go="play:final-0">联合夜航　→</button>':''}</div>`)}


function play(id){
 if(!ids.includes(id))return;
 cleanup();now=id;data.current=id;save();const [k,index]=id.split('-'),lv=get(id),n=+index,stamp=runner;
 let assisted=false,got=false;
 app.innerHTML=`<main class="stage">${top()}<div class="sheet">
<nav class="breadcrumb"><button data-go="home">${ic('left')} 地图</button>${ic('right')}<button data-go="isle:${k}">${I[k][1]} · 选关</button><div class="right line"><button data-go="mark" id="mark">${ic('star')} ${data.bookmarks[id]?'已收藏':'收藏'}</button></div></nav>
<div class="stagegrid"><aside class="mission"><div class="miniart" style="--crop:${I[k][3]}"><div class="bn">${I[k][0]}　${num(n+1)} / ${num(C[k].length)}</div></div>
<div class="kicker">${num(n+1)}　/　${esc(lv.topic)}</div><h1>${esc(lv.title)}</h1><p class="goal">${esc(lv.goal)}</p>
<details class="readmore" ${innerWidth>810?'open':''}><summary>知识手册</summary><p>${esc(lv.lesson)}</p></details>
<a class="booklink" href="${esc(lv.url)}" rel="noreferrer noopener" target="_blank">${ic('ext')} ${esc(lv.source)}</a></aside>
<section class="boardbox"><div class="boardhead"><h2>${k==='py'?'代码工作台':k==='algo'?'调度台':k==='park'?'货港实验室':k==='ai'?'星轨实验室':'夜航控制台'}</h2><div class="actions"><button class="sub" data-go="hint">${ic('bulb')}提示</button><button class="sub" data-go="restart">${ic('reset')}重试</button></div></div>
<div id="arena"></div><div class="notice" role="status" id="feed"></div></section></div></div></main>`;
 const note=(text,kind='')=>{
 if(stamp!==runner||got)return;
 let f=$('#feed');f.className='notice '+(kind==='bad'?'bad':kind==='tip'?'tip':'');
 f.innerHTML=ic(kind==='tip'?'bulb':'env')+'<div class="notetext">'+esc(text)+'</div>';
 if(kind==='bad'){assisted=true;data.retry[id]=true;save();tone([270,224])}
 };
 const win=msg=>{
 if(stamp!==runner||got)return;
 const first=!data.won[id];got=true;winLock=true;
 data.won[id]=Date.now();if(!assisted){delete data.retry[id];data.stars[id]=true}
 save();tone([523,659,784,1046]);$('#score').textContent=earned()+' / '+count;
 $('#feed').innerHTML=ic('ok')+'<div class="notetext">'+esc(msg||'投递成功')+'</div>';
 const next=nextID(id),all=earned()===count,segment=completed(k)===C[k].length;
 dialog('投递成功',`<div class="stamp" style="--tone:${I[k][2]}">${wings}<b>${I[k][1]}　${num(n+1)}</b></div><div class="kicker">${first?'新邮票入册':'再次送达'}　·　${earned()} / ${count}</div>
 <h2 class="headline">${all?'群岛全线通航！':segment?'本站邮件全部送达！':'投递成功！'}</h2><p class="muted">${esc(msg||lv.title)}</p><div class="recap"><b>这一关学到了什么</b><br>${esc(lv.recap)}</div><div class="muted">${all?'四座岛与联合夜航全部完成。试试不看提示重新挑战。':assisted?'已加入复习清单。不看提示并一次过关即可移出。':next?'下一站 · '+esc(get(next).title):''}</div><div class="actions"><button class="sub" data-go="home">回地图</button><button class="sub" data-go="restart">再练一次</button><button class="primary" data-go="${next?'play:'+next:'album'}">${next?'下一关':'邮票册'} ${ic('next')}</button></div>`,'success')
 };
 note(data.won[id]?'已收集本关邮票。试试不看提示再投递一次。':k==='py'?'三封信各自带入不同的数据。↵ 表示换行，所有输出正确即可投递。':'先读任务目标，再操作工作台。需要帮助时，点右上方的提示。');
 dispose=lv.mount($('#arena'),{note,win});
 $('[data-go="hint"]').onclick=()=>{if(got)return;assisted=true;data.retry[id]=true;save();note(lv.hint,'tip');$('#feed').scrollIntoView({block:'nearest',behavior:'smooth'})};
 scrollTo(0,0)
}
const tab=(a,v,t)=>`<button class="tab ${v?'active':''}" data-go="${a}">${t}</button>`;
function album(mode='all'){
 let todo=ids.filter(x=>data.retry[x]),marks=ids.filter(x=>data.bookmarks[x]),pick=mode==='flag'?marks:todo;
 dialog('邮票册',`<div class="tabs">${tab('album:all',mode==='all','已送达 '+earned()+' / '+count)}${tab('album:review',mode==='review','待复习 '+todo.length)}${tab('album:flag',mode==='flag','收藏 '+marks.length)}</div>
 ${mode==='all'?routes.map(k=>`<div class="line"><strong>${I[k][1]}</strong><span class="muted">${completed(k)} / ${C[k].length}</span></div><div class="stampgrid">${C[k].map((v,i)=>{let id=idOf(k,i);return `<button title="${esc(v.title)}" aria-label="${esc(v.title)}" class="seal ${data.won[id]?'won':''}" style="--tone:${I[k][2]}" data-go="play:${id}">${num(i+1)}</button>`}).join('')}</div>`).join(''):`<p class="muted" style="margin-bottom:12px">${mode==='review'?'看过提示或遇到错误的关卡会留在这里。重开后独立完成一次即可移出。':'在关卡上方点击星标，就能收在这里。'}</p><div class="level-list">${pick.map(lvButton).join('')}</div>`}
 <div class="split"></div><p class="muted">${temporary?'当前浏览器限制了存储，关闭前请导出存档。':'进度保存在当前浏览器。更换设备或移动文件前，建议导出存档。'} 已写 ${Object.keys(data.notes).length} 封阅读回信。</p>
 <div class="actions"><button class="primary" data-go="export">导出存档</button><button class="sub" data-go="import">合并存档</button>${C.final?'<button class="sub final-btn" data-go="play:final-0">联合夜航 →</button>':''}<input id="upload" type="file" accept=".json,application/json" hidden></div>`)
}
function exportSave(){let url=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}));let link=document.createElement('a');link.href=url;link.download='SkyPost-'+new Date().toISOString().slice(0,10)+'.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),3000)}
async function importSave(f){
 if(!f)return;try{if(f.size>10000000)throw Error();let d=clean(JSON.parse(await f.text()));for(let key of ['won','stars','bookmarks','retry'])Object.assign(data[key],d[key]);for(let [k,v] of Object.entries(d.notes))if(!data.notes[k])data.notes[k]=v;data.current=d.current;save();if(!now)home();else $('#score').textContent=earned()+' / '+count;album();toast('存档已合并，原有回信已保留。')}catch{toast('未能读取。请选择由云海邮局导出的 JSON 存档。')}}
function shelf(k='py',keep=false){
 if(!islands.includes(k))k='py';
 if(!keep){filterKey='';query='';reviewOnly=false}
 readIsland=k;let entries=CATALOG[k],sections=Array.from(new Set(entries.map(r=>r[0])));
 dialog('教材与回信',`<div class="tabs">${islands.map(a=>tab('shelf:'+a,k===a,I[a][0])).join('')}</div>
 <a style="font-weight:800;font-size:17px" href="https://github.com/${I[k][6]}" target="_blank" rel="noreferrer noopener">${I[k][4]} ${ic('ext')}</a>
 <p class="muted" style="margin-top:7px">${C[k].length} 个游戏关卡取材自精选章节。另有 ${entries.length} 条阅读索引，写下自己的例子就能留下回信。${k==='park'?'本栏定位到作者目录的对应行。':''} 打开原文需要联网。</p>
 <div class="resources"><input type="search" id="find" aria-label="搜索本书" placeholder="搜索本书…" value="${esc(query)}"><select id="group" aria-label="按章节筛选"><option value="">全部章节</option>${sections.map(t=>`<option ${t===filterKey?'selected':''}>${esc(t)}</option>`).join('')}</select><button class="tab ${reviewOnly?'active':''}" data-go="letters">我的回信</button></div>
 <div class="line"><strong id="found"></strong><button class="skip right" data-go="isle:${k}">去选关 ${ic('right')}</button></div><div class="reading"></div>`);
 $('#find').oninput=e=>{query=e.target.value;renderRows()};$('#group').onchange=e=>{filterKey=e.target.value;renderRows()};renderRows()
}
function renderRows(){
 const k=readIsland;let rows=[];CATALOG[k].forEach(([g,title,url],i)=>{let memo=data.notes[k+':'+i];if(filterKey&&filterKey!==g||reviewOnly&&!memo||!(g+title+(memo||'')).toLowerCase().includes(query.trim().toLowerCase()))return;
 rows.push(`<div class="resrow"><div><small>${esc(g)}</small><a target="_blank" rel="noopener noreferrer" href="${esc(url)}">${esc(title)} ↗</a></div><button data-go="write:${i}" class="sub">${memo?'查看回信':'写回信'}</button></div>`)
 });$('#found').textContent=rows.length+' 条';$('.reading').innerHTML=rows.join('')||'<p class="muted">暂时没有匹配的内容。试试更换章节或搜索词。</p>';$('.reading').scrollTop=0
}
function letter(i){
 let k=readIsland,[g,title,url]=CATALOG[k][i],memo=data.notes[k+':'+i]||'';
 dialog('阅读回信',`<div class="kicker">${esc(g)}</div><h3 style="margin:9px 0 14px">${esc(title)}</h3><p class="muted">合上原文，写给下一位邮差。这条规则能解决什么问题？举一个有效例子和一个会失败的例子。</p><textarea id="memo" class="letter" maxlength="1600" placeholder="用自己的话讲给另一位新手听…" aria-label="回信内容">${esc(memo)}</textarea>
 <div class="actions"><a target="_blank" rel="noreferrer noopener" href="${esc(url)}">查看原文 ↗</a><button class="sub right" data-go="backbook">返回</button><button class="primary" data-go="keep:${i}">保存回信</button></div>`)
}


function about(){
 dialog('新手邮差手册',`<div class="about"><h3>第一封信，从哪里开始？</h3>
 <p>点击「开始投递」，把 <b>print</b> 和 <b>name</b> 依次放进两个空位，再按「运行投递」。想看看变量和文字的区别，可以先试一试带引号的 "name"。</p>
 <p>建议从起风邮局出发，再去齿轮钟楼、青叶货港和星轨天文台。点击地图上的岛可以自由选关。四条航线交汇在「联合夜航」，所有任务都可以反复练习。</p>
 <h3>怎么收集邮票？</h3><p>每关首次完成得一枚邮票。可以随时求助或重试，遇到困难的关卡会进入「邮票册 → 待复习」。重新独立通关可清除复习标记。邮票记录的是操作完成情况，建议再用自己的数据验证一遍。</p>
 <h3>学习范围与存档</h3><p>本作面向中文初学者，精选 56 个知识任务和一次综合投递。教材页含 ${Object.values(CATALOG).reduce((n,l)=>n+l.length,0)} 条延伸阅读索引，原文归各位作者所有，需联网查阅。游戏、代码运行和存档均在本机完成。请用浏览器打开下载的 HTML。移动文件或更换设备前可从邮票册导出进度。</p>
 <p>Python 工作台用 Skulpt 1.2.0 在浏览器运行内置语法子集。支持手写，也可以反复拼装积木。每道程序用三组样例检验，未覆盖全部输入，不支持文件、外部库或网络访问。其他关卡使用离线小数据和简化模型。</p>
 <h3>教材与署名</h3>
 ${islands.map(a=>`<p><a href="https://github.com/${I[a][6]}" target="_blank" rel="noopener noreferrer">${I[a][6]} ↗</a></p>`).join('')}
 <p>游戏由 Game-Anything 工作区开发，关卡故事、插画与交互为本作设计。感谢骆昊、Krahets、Jack Cui 和 Rohit Ghumare。《Hello 算法》相关改编内容遵循 <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-NC-SA 4.0</a>，将算法概念和目录改写为交互任务。供个人非商业学习使用。</p>
 <details><summary>开源组件授权</summary><pre>${esc(window.CREDITS)}</pre></details></div>`)
}
document.addEventListener('click',ev=>{
 const btn=ev.target.closest('[data-go]');if(!btn)return;
 const [a,b]=btn.dataset.go.split(':');
 if(a!=='sound'&&a!=='hint')tone([522]);
 switch(a){
 case 'home':home();break;
 case 'close':modal.close();break;
 case 'isle':isle(b);break;
 case 'play':play(b);break;
 case 'restart':play(now);break;
 case 'album':album(b);break;
 case 'about':about();break;
 case 'shelf':shelf(b||now.split('-')[0]);break;
 case 'letters':reviewOnly=!reviewOnly;shelf(readIsland,true);break;
 case 'backbook':shelf(readIsland,true);break;
 case 'write':letter(+b);break;
 case 'keep':{const s=$('#memo').value.trim();if(!s){toast('写下一条规则和例子，再保存。');return}data.notes[readIsland+':'+b]=s;save();shelf(readIsland,true);toast(temporary?'临时保存，请导出存档。':'回信已保存。');break}
 case 'mark':{if(data.bookmarks[now])delete data.bookmarks[now];else data.bookmarks[now]=true;save();btn.innerHTML=ic('star')+(data.bookmarks[now]?' 已收藏':' 收藏');break}
 case 'export':exportSave();break;
 case 'import':$('#upload').onchange=e=>importSave(e.target.files[0]);$('#upload').click();break;
 case 'sound':data.audio=!data.audio;save();btn.innerHTML=ic(data.audio?'sound':'quiet');btn.title=data.audio?'静音':'开启音效';btn.setAttribute('aria-label',btn.title);tone([440,660]);toast(data.audio?'音效已开启':'音效已关闭');break
 }
});
modal.addEventListener('click',e=>{if(e.target!==modal)return;const b=modal.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)modal.close()});
modal.addEventListener('close',()=>{if(!modal.open&&winLock&&now){winLock=false;home()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.open&&now)home()});
home();if(temporary)toast('存储受限。离开前请从邮票册导出存档。')
})();

