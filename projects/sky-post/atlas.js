// Included inside game.js at build time. Core stamps keep their original IDs.
const modes={order:'航线编排',match:'信件配对',sort:'货物分流',patch:'修复工作台'};
const bookCount=()=>islands.reduce((s,k)=>s+LESSONS[k].length,0);
const chapterCount=(k,bit=1)=>LESSONS[k].reduce((n,_,i)=>n+Number(!!(data.chap[k+'-'+i]&bit)),0);
const totalDone=()=>islands.reduce((n,k)=>n+chapterCount(k),0);
const hasChapter=id=>{
 if(typeof id!=='string'||!/^(py|algo|ai|park)-(0|[1-9]\d*)$/.test(id))return false;
 const [k,i]=id.split('-');return !!LESSONS[k][i];
};
const validProgress=(raw,d)=>{
 for(const [id,flags] of Object.entries(raw.chap||{})){
  if(hasChapter(id)&&Number.isInteger(flags)&&flags>0&&flags<8)d.chap[id]=flags
 }
 if(hasChapter(raw.last))d.last=raw.last
};
let viewMode='all',pageNo=0,bookScroll=0,dialogScroll=0,selection=[];
const chunkSize=24;
function resumeID(k){
 const series=LESSONS[k],n=series.length;
 if(!n)return '';
 let start=data.last.startsWith(k+'-')?Number(data.last.split('-')[1]):0;
 for(let i=0;i<n;i++){
  const id=k+'-'+((start+i)%n);if(!(data.chap[id]&1))return id;
 }
 return k+'-'+start
}
// A checkpoint points to a chapter, never a partially edited answer.
// Filtered shelves wrap inside their own selection and skip completed chapters.
function nextSelected(k){
 if(!selection.length)return;
 const base=bookMode==='base',mark=base?data.last:data.ports[bookMode+'-'+k];
 const rank=mark?.startsWith(k+'-')?selection.indexOf(Number(mark.split('-')[1])):-1;
 const start=Math.max(0,rank),list=selection.slice(start).concat(selection.slice(0,start));
 if(viewMode==='review')return list[0];
 return list.find(i=>base?!(data.chap[k+'-'+i]&1):!data.medals[bookMode][k+'-'+i])??list[0]
}
function entryCard(k){
 if(!LESSONS[k]?.length)return '';
 const progress=chapterCount(k),size=LESSONS[k].length;
 return `<div class="bookStart"><div><b>逐篇闯关　${progress} / ${size}</b><progress max="${size}" value="${progress}"></progress></div><button class="sub" data-go="shelf:${k}">目录</button><button class="primary" data-go="resume:${k}">${progress===size?'重温':progress?'继续':'出发'} ${ic('next')}</button></div>`
}
function shelf(k='py',keep=false){
 if(!islands.includes(k))k='py';
 if(!keep||k!==readIsland){bookMode='base';filterKey='';query='';reviewOnly=false;viewMode='all';pageNo=bookScroll=dialogScroll=0}
 readIsland=k;
 const advanced=bookMode!=='base';
 const available=(i)=>!advanced||extraOffers(bookMode,k,i);
 const entries=CATALOG[k],sections=Array.from(new Set(entries.filter((_,i)=>available(i)).map(r=>r[0])));
 if(!sections.includes(filterKey))filterKey='';
 const reviewCount=advanced?entries.filter((_,i)=>available(i)&&data.medals[bookMode][k+'-'+i]<3).length:chapterCount(k,2);
 const starCount=entries.filter((_,i)=>available(i)&&(data.chap[k+'-'+i]&4)).length;
 dialog('逐篇闯关 · 教材与回信',`<div class="tabs">${islands.map(a=>tab('track:'+bookMode+':'+a,k===a,I[a][0])).join('')}</div>
 <a class="bookTitle" href="https://github.com/${I[k][6]}" target="_blank" rel="noreferrer noopener">${I[k][4]} ${ic('ext')}</a>
 ${extraMenu(k,bookMode)}
 ${advanced?`<p class="muted">${bookMode==='scan'?'找出错件再盖章。':k==='py'?'手写 Python，核对每组输入的运行结果。':'根据现场数据推演，重开可以换一组数据。'}每篇保留最高星数。</p><div id="quickTrack"></div>`:entryCard(k)}
 <p class="muted">${k==='park'?'关卡根据专栏主题设计，链接定位到作者目录。':k==='ai'?'主课在前，扩展材料在后。部分案例保留原文英语。':''}点击标题联网阅读，写回信可记录自己的例子。</p>
 <div class="resources"><input type="search" id="find" aria-label="搜索本书" placeholder="篇号 #12、标题、章节或回信…" value="${esc(query)}"><select id="group" aria-label="按章节筛选"><option value="">全部章节</option>${sections.map(t=>`<option value="${esc(t)}" ${t===filterKey?'selected':''}>${esc(t)}</option>`).join('')}</select></div>
 <div class="tabs bookTabs">${tab('filter:all',viewMode==='all','全部')}${tab('filter:open',viewMode==='open','未过关')}${tab('filter:review',viewMode==='review',(advanced?'补星 ':'复习 ')+reviewCount)}${tab('filter:star',viewMode==='star','收藏 '+starCount)}${tab('letters',reviewOnly,'我的回信')}</div>
 <div class="line"><strong id="found"></strong><div class="line right" id="pages"></div></div><div class="reading"></div>`);
 $('#find').oninput=e=>{query=e.target.value;pageNo=0;renderRows()};
 $('#group').onchange=e=>{filterKey=e.target.value;pageNo=0;renderRows()};
 const offset=bookScroll;renderRows();if(keep){$('.reading').scrollTop=offset;modal.scrollTop=dialogScroll}
}
function renderRows(){
 const k=readIsland,advanced=bookMode!=='base',needle=query.trim().toLowerCase();
 const number=/^#\d+$/.test(needle)?Number(needle.slice(1)):null;
 selection=[];
 CATALOG[k].forEach(([g,title],i)=>{
  const memo=data.notes[k+':'+i]||'',flags=data.chap[k+'-'+i]||0;
  if((filterKey&&filterKey!==g)||(reviewOnly&&!memo))return;
  if(number!==null){if(number!==i+1)return}
  else if(needle){
   const unit=LESSONS[k][i],body=k==='ai'?[unit.goal,unit.learn,...(unit.explain||[])].join(' '):'';
   if(![g,title,memo,body].join(' ').toLowerCase().includes(needle))return
  }
  if(advanced&&!extraOffers(bookMode,k,i))return;
  const score=advanced?data.medals[bookMode][k+'-'+i]:flags&1;
  if((viewMode==='review'&&!(advanced?score<3:flags&2))||(viewMode==='star'&&!(flags&4))||(viewMode==='open'&&(score||!LESSONS[k][i])))return;
  selection.push(i)
 });
 const n=selection.length,pages=Math.max(1,Math.ceil(n/chunkSize));
 pageNo=Math.min(Math.max(0,pageNo),pages-1);bookScroll=0;
 $('#found').textContent=n+' 篇';
 const next=nextSelected(k);
 if(advanced){
  const label=viewMode==='review'?'补星':data.ports[bookMode+'-'+k]?'继续':'出发';
  $('#quickTrack').innerHTML=next===undefined?'':`<button data-go="nextTrack"><b>${label} · ${num(next+1)}</b><span>${esc(CATALOG[k][next][1])}</span>${ic('next')}</button>`;
 }else{
  const b=modal.querySelector('[data-go="resume:'+k+'"]');
  b.disabled=next===undefined;
  if(next!==undefined)b.title='第 '+(next+1)+' 篇 · '+CATALOG[k][next][1];else b.title='当前没有符合条件的篇目'
 }
 $('#pages').innerHTML=pages<=1?'':`<button class="sub" data-go="page:-1" aria-label="上一页" ${pageNo===0?'disabled':''}>${ic('left')}</button>${pageNo+1} / ${pages}<button class="sub" data-go="page:1" aria-label="下一页" ${pageNo===pages-1?'disabled':''}>${ic('right')}</button>`;
 $('.reading').innerHTML=selection.slice(pageNo*chunkSize,(pageNo+1)*chunkSize).map(i=>{
  const [g,title,url]=CATALOG[k][i],memo=data.notes[k+':'+i],id=k+'-'+i,flags=data.chap[id]||0,lv=LESSONS[k][i];
  const score=advanced?data.medals[bookMode][id]:flags&1;
  const summary=advanced?(score===undefined?'':score?'· '+score+' 星':'· 待重试'):flags&2?'· 待复习':'';
  const link=advanced?'extra:'+bookMode+':'+id:'lesson:'+id;
  return `<div class="resrow"><div><small>${num(i+1)} · ${esc(g)} ${flags&4?'★':''} ${summary}</small><a target="_blank" rel="noopener noreferrer" href="${esc(url)}">${esc(title)} ↗</a></div><button data-go="write:${i}" class="sub">${memo?'看回信':'写回信'}</button>${lv?`<button class="launch ${score?'done':''}" data-go="${link}">${score?'✓ 重练':advanced?'挑战':'闯关'}</button>`:''}</div>`
 }).join('')||'<p class="muted">这里暂时没有信件。可以清除筛选或更换章节。</p>';
 $('.reading').scrollTop=0
}
function rememberScroll(){
 if(modal.open&&$('.reading')){bookScroll=$('.reading').scrollTop;dialogScroll=modal.scrollTop}
}
function shuffle(values,force=false){
 const a=[...values];
 for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 if(force&&a.every((v,i)=>values[i]===v))a.push(a.shift());
 return a
}
function launchChapter(id,fromBook=false){
 if(!hasChapter(id))return;
 const [k,j]=id.split('-'),i=+j,{kind,goal,learn,items,trap,hint,recap,explain}=LESSONS[k][i],
  [group,title,url]=CATALOG[k][i],n=items.length;
 if(fromBook){
  rememberScroll();
  const rank=selection.indexOf(i);
  if(rank>=0&&pageNo!==Math.floor(rank/chunkSize)){pageNo=Math.floor(rank/chunkSize);bookScroll=0}
 }
 if(k!==readIsland||!fromBook||bookMode!=='base'){
  bookMode='base';
  query=filterKey='';reviewOnly=false;viewMode='all';selection=[];pageNo=Math.floor(i/chunkSize);bookScroll=dialogScroll=0
 }
 cleanup();now='@'+id;readIsland=k;data.last=id;save();
 let assisted=false,finished=false,active=-1;
 const completedSteps=[],trail=[],bad=new Set(),indices=items.map((_,x)=>x);
 const left=shuffle(indices,true),right=shuffle(left,true),choices=kind==='patch'?items.map(row=>shuffle(row.slice(1))):[],
  cards=kind==='order'?shuffle(trap?[...items,trap]:items,true):[],
  bins=kind==='sort'?shuffle([...new Set(items.map(x=>x[1]))]):[];
 const instructions={order:'按执行顺序依次选择步骤。'+(trap?'有一张多余的卡。':''),match:'先选左栏的信，再点右栏对应的地址。',sort:'按信件内容选择正确的投递箱。',patch:'每次修好一个空位，所有步骤正确即可投递。'};
 const star=()=>ic('star')+((data.chap[id]&4)?' 已收藏':' 收藏');
 app.innerHTML=`<main class="stage chapter" style="--ink:${I[k][2]}">${top()}<div class="sheet">
 <nav class="breadcrumb"><button data-go="home">${ic('left')} 地图</button>${ic('right')}<button data-go="backbook">${I[k][1]} · 目录</button><button class="right" id="starLesson">${star()}</button></nav>
 <div class="stagegrid"><aside class="mission"><div class="miniart" style="--crop:${I[k][3]}"><div class="bn">${I[k][0]}　${num(i+1)} / ${LESSONS[k].length}</div></div>
 <div class="kicker">${esc(group)}</div><h1>${esc(title)}</h1><p class="goal">${esc(goal)}</p>
 <details class="readmore"><summary>随身手册 · 学习规则</summary><p>${esc(learn)}</p></details>
 <a class="booklink" href="${esc(url)}" rel="noreferrer noopener" target="_blank">${ic('ext')} ${k==='park'?'作者目录':'查看教材'}</a></aside>
 <section class="boardbox"><div class="boardhead"><h2>${modes[kind]}</h2><div class="actions"><button class="sub" id="clue">${ic('bulb')} 提示</button><button class="sub" data-go="restart">${ic('reset')} 重试</button></div></div>
 <div class="flight" id="flight"></div><p class="muted">${instructions[kind]}</p>
 <div id="arena"></div><div class="notice" role="status" id="feed"></div>
 <details class="trail"><summary>查看投递记录</summary><ol></ol></details>
 </section></div></div></main>`;
 const arena=$('#arena'),feed=$('#feed');
 const note=(s,cls='')=>{
  feed.className='notice '+cls;feed.innerHTML=ic(cls==='tip'?'bulb':cls==='bad'?'reset':'env')+'<div class="notetext">'+esc(s)+'</div>'
 };
 const step=()=>completedSteps.length;
 const tip=()=>explain?.[step()]?hint+'　'+explain[step()]:hint;
 const flag=()=>{assisted=true;data.chap[id]|=2;save()};
 $('#clue').onclick=()=>{flag();note(tip(),'tip');feed.scrollIntoView({block:'nearest'})};
 $('#starLesson').onclick=e=>{data.chap[id]^=4;save();e.currentTarget.innerHTML=star()};
 function finish(){
  finished=true;winLock=true;
  const first=!(data.chap[id]&1);
  data.chap[id]|=1;$('#atlasScore').textContent=totalDone()+' / '+bookCount();
  if(!assisted)data.chap[id]&=~2;
  save();tone([523,659,784,1046]);
  const scoped=selection.includes(i)&&selection.length<LESSONS[k].length;
  const options=scoped?selection:LESSONS[k].map((_,x)=>x);
  const pos=options.indexOf(i);
  const loop=options.slice(pos+1).concat(options.slice(0,pos));
  const next=loop.find(x=>viewMode==='review'?data.chap[k+'-'+x]&2:!(data.chap[k+'-'+x]&1));
  const done=chapterCount(k);
  const recapText=recap||learn;
  dialog('逐篇送达',`<div class="stamp" style="--tone:${I[k][2]}">${wings}<b>${I[k][1]}　${num(i+1)}</b></div>
  <div class="kicker">${first?'收到新邮戳':'复投完成'} · ${done} / ${LESSONS[k].length}</div>
  <h2 class="headline">${done===LESSONS[k].length?'这条航线已全部送达！':'信件已送达！'}</h2>
  <div class="recap"><b>本篇要点</b><br>${esc(recapText)}</div>
  <details class="trail"><summary>回顾这 ${n} 步</summary><ol>${trail.map(x=>`<li>${esc(x)}</li>`).join('')}</ol></details>
  <p class="muted">${assisted?'已加入逐篇复习。重新独立完成即可移出。':next!==undefined?'下一篇 · '+esc(CATALOG[k][next][1]):'本组任务完成，可以回到目录继续选关。'}</p>
  <div class="actions"><button class="sub" data-go="backbook">回目录</button><button class="sub" data-go="extra:scan:${id}">错件稽查</button>${hasLab(k,i)?`<button class="sub" data-go="extra:lab:${id}">实操工坊</button>`:''}<button class="sub" data-go="restart">重练</button>
  <button class="primary" data-go="${next!==undefined?'advance:'+k+'-'+next:'home'}">${next!==undefined?'下一篇':'回地图'} ${ic('next')}</button></div>`,'success')
 }
 function choose(key,text,on=false,done=false){
  return `<button class="parcel ${on?'chosen':''} ${done?'sent':''} ${bad.has(key)?'miss':''}" data-pick="${key}" ${done?'disabled':''}>${done?ic('ok'):''}${esc(text)}</button>`
 }
 function paint(){
  const t=step(),current=kind==='sort'?left[t]:t;
  $('#flight').innerHTML=`<span>${ic('env')}　${t} / ${n}</span>${indices.map(x=>`<i class="${x<t?'filled':''}"></i>`).join('')}`;
  $('.trail ol').innerHTML=trail.map(s=>`<li>${esc(s)}</li>`).join('');
  if(kind==='match'){
   arena.innerHTML=`<div class="pairs">${[left,right].map((side,b)=>`<div>${side.map(x=>choose((b?'b':'a')+x,items[x][b],!b&&x===active,completedSteps.includes(x))).join('')}</div>`).join('')}</div>`
  }else if(kind==='order'){
   arena.innerHTML=`<div class="dispatch">${t?'上一步　'+esc(items[t-1]):'选择起点'}</div><div class="cards">${cards.map((s,x)=>choose('c'+x,s,false,completedSteps.includes(x))).join('')}</div>`
  }else{
   const answers=kind==='sort'?bins:choices[t];
   arena.innerHTML=`<div class="dispatch"><small>${kind==='sort'?'待分流信件':'待修复位置'}　${num(t+1)}</small>${esc(items[current][0])}</div><div class="cards">${answers.map((s,x)=>choose('c'+x,s)).join('')}</div>`
  }
 }
 arena.onclick=ev=>{
  const b=ev.target.closest('[data-pick]');if(!b||finished||b.disabled)return;
  const key=b.dataset.pick,x=+key.slice(1),t=step(),cur=kind==='sort'?left[t]:t;
  if(key[0]==='a'){active=x;bad.clear();paint();note('正在投递「'+items[x][0]+'」，请选右栏的地址。');return}
  if(kind==='match'&&active<0){note('先选择左侧的一封信。','tip');return}
  const selected=kind==='sort'?bins[x]:kind==='patch'?choices[t][x]:kind==='match'?items[x][1]:cards[x];
  const ok=kind==='match'?active===x:kind==='order'?selected===items[t]:selected===items[cur][1];
  if(!ok){
   flag();bad.add(key);paint();tone([270,224]);
   note((kind==='match'?'配对不符。':kind==='order'?'这一步还不能执行。':kind==='sort'?'分流有误。':'修复未通过。')+tip(),'bad');
   feed.scrollIntoView({block:'nearest'});return
  }
  completedSteps.push(x);bad.clear();active=-1;
  const summary=kind==='order'?selected:items[kind==='match'?x:cur][0]+' → '+selected;
  trail.push(summary+(explain?.[t]?'　'+explain[t]:''));
  if(step()===n){finish();return}
  tone([554,698]);paint();note(explain?.[t]||'已送达　'+summary);
  if(arena.getBoundingClientRect().top<0)$('#flight').scrollIntoView({block:'start'})
 };
 paint();note('可以先尝试，也可以打开随身手册查看规则。');scrollTo(0,0)
}
