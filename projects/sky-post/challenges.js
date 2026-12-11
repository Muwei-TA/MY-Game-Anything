// The classic game and chapter flags keep their M6 identities. A medal is
// a personal best: 0 is an attempted run, 1–3 are completed runs.
const extraModes={scan:'错件稽查',lab:'实操工坊'};
const extraOffers=(mode,k,i)=>mode==='lab'?hasLab(k,i):mode==='scan'&&!!LESSONS[k]?.[i];
let bookMode='base';
function readMedals(raw,d){
 for(const mode of Object.keys(extraModes)){
  for(const k of islands){
   const slot=mode+'-'+k,id=raw.ports?.[slot];
   if(hasChapter(id)&&id.startsWith(k+'-')&&extraOffers(mode,...id.split('-')))d.ports[slot]=id
  }
  for(const [id,n] of Object.entries(raw.medals?.[mode]||{})){
   if(hasChapter(id)&&Number.isInteger(n)&&n>=0&&n<=3&&extraOffers(mode,...id.split('-')))d.medals[mode][id]=n;
  }
 }
}
function mergeMedals(d){
 Object.assign(data.ports,d.ports);
 for(const mode of Object.keys(extraModes)){
  const records=data.medals[mode];
  for(const [id,n] of Object.entries(d.medals[mode]))records[id]=Math.max(records[id]||0,n);
 }
}
function recordRun(mode,id,n){
 const records=data.medals[mode];
 records[id]=Math.max(records[id]||0,n);
 save();
}
function extraCount(mode,k){
 let done=0,size=0;
 for(let i=0;i<LESSONS[k].length;i++)if(extraOffers(mode,k,i)){
  size++;if(data.medals[mode][k+'-'+i])done++
 }
 return [done,size];
}
function extraMenu(k,current){
 const modes=Object.keys(extraModes).filter(m=>extraCount(m,k)[1]);
 const choice=(m,label,n,size)=>`<button data-go="track:${m}:${k}" aria-pressed="${current===m}">${label}<small>${n} / ${size}</small></button>`;
 return `<div class="tracks">${current?choice('base','逐篇投递',chapterCount(k),LESSONS[k].length):''}${modes.map(m=>choice(m,extraModes[m],...extraCount(m,k))).join('')}</div>`
}
function extraSummary(){
 return Object.entries(extraModes).map(([m,name])=>`<div class="bookSummary"><b>${name}</b>${islands.map(k=>{
  const [n,size]=extraCount(m,k);return size?tab('track:'+m+':'+k,false,I[k][0]+'　'+n+'/'+size):''
 }).join('')}</div>`).join('')
}
function trackShelf(mode,k){
 if(!islands.includes(k)||!(mode==='base'||Object.hasOwn(extraModes,mode)))return;
 const same=k===readIsland&&modal.open&&!!$('#find');
 if(!same){query=filterKey='';reviewOnly=false}
 pageNo=bookScroll=dialogScroll=0;viewMode='all';readIsland=k;bookMode=mode;
 shelf(k,true)
}
function launchExtra(mode,id){
 if(!hasChapter(id))return;
 const [k,j]=id.split('-'),i=+j;
 if(!extraOffers(mode,k,i))return;
 rememberScroll();
 if(k!==readIsland||mode!==bookMode){
  query=filterKey='';reviewOnly=false;viewMode='all';selection=[];bookScroll=dialogScroll=0
 }
 bookMode=mode;readIsland=k;
 const indices=selection.includes(i)?selection.slice():LESSONS[k].map((_,x)=>x).filter(x=>extraOffers(mode,k,x));
 const pos=indices.indexOf(i);
 if(pageNo!==Math.floor(pos/chunkSize)){pageNo=Math.floor(pos/chunkSize);bookScroll=0}
 const scope={query,filterKey,reviewOnly,viewMode,pageNo,bookScroll,dialogScroll};
 function restore(){
  ({query,filterKey,reviewOnly,viewMode,pageNo,bookScroll,dialogScroll}=scope);
  selection=indices;bookMode=mode;readIsland=k
 }
 cleanup();now='@'+id;data.ports[mode+'-'+k]=id;save();
 const stamp=runner,[group,title,url]=CATALOG[k][i],lv=LESSONS[k][i];
 const exercise=mode==='lab'?labFor(k,i):lv;
 const heading=mode==='scan'?extraModes.scan:({py:'Python 实写',algo:'算法推演',park:'货港实验',ai:'数据实验'})[k];
 const control=(label,attr,icon)=>`<button class="sub" ${attr}>${ic(icon)}${label}</button>`;
 const starText=()=>ic('star')+((data.chap[id]&4)?' 已收藏':' 收藏');
 app.innerHTML=`<main class="stage chapter extraStage" style="--ink:${I[k][2]}">${top()}<div class="sheet">
 <nav class="breadcrumb"><button data-go="home">${ic('left')} 地图</button>${ic('right')}<button data-extra="return">${I[k][1]} · 目录</button><button class="right" id="extraStar">${starText()}</button></nav>
 <div class="stagegrid"><aside class="mission"><div class="miniart" style="--crop:${I[k][3]}"><div class="bn">${I[k][0]}　${num(i+1)} / ${LESSONS[k].length}</div></div>
 <div class="kicker">${esc(group)}</div><h1>${esc(title)}</h1><p class="goal">${esc(exercise.goal)}</p>
 <details class="readmore"><summary>随身手册 · 学习规则</summary><p>${esc(exercise.learn)}</p></details>
 <a class="booklink" href="${esc(url)}" rel="noreferrer noopener" target="_blank">${ic('ext')} ${k==='park'?'作者目录':'查看教材'}</a></aside>
 <section class="boardbox"><div class="boardhead"><h2>${heading}</h2><div class="actions">${control('重开','data-extra="retry"','reset')}</div></div>
 <div id="arena"></div><div class="notice" role="status" id="feed"></div></section></div></div></main>`;
 let finished=false;
 const note=(text,style='')=>{
  if(stamp!==runner||finished)return;
  const feed=$('#feed');feed.className='notice '+style;
  feed.innerHTML=ic(style==='bad'?'reset':style==='tip'?'bulb':'env')+'<div class="notetext">'+esc(text)+'</div>';
 };
 $('#extraStar').onclick=e=>{data.chap[id]^=4;save();e.currentTarget.innerHTML=starText()};
 // Binding by element prevents a stale dialog or an unrelated shelf stealing this run.
 function bind(){
  document.querySelectorAll('[data-extra]').forEach(b=>b.onclick=()=>{
   if(stamp!==runner)return;
   restore();
   if(b.dataset.extra==='return'){if(finished)home();shelf(k,true)}
   else launchExtra(mode,b.dataset.extra==='retry'?id:b.dataset.extra)
  })
 }
 const finish=(stars,message,log,failed=false)=>{
  if(stamp!==runner||finished)return;
  finished=winLock=true;
  recordRun(mode,id,stars);
  const best=data.medals[mode][id];
  const next=indices.slice(pos+1).concat(indices.slice(0,pos)).find(x=>{
   const prev=data.medals[mode][k+'-'+x];
   return scope.viewMode==='review'?prev!==undefined&&prev<3:!prev
  });
  tone(failed?[349,294,220]:[523,659,784,1046]);
  dialog(failed?'退回重整':extraModes[mode]+' · 送达',`
   <div class="kicker">${esc(title)}</div>
   <div class="rating" aria-label="本次 ${stars} 星">${'★'.repeat(stars)+'☆'.repeat(3-stars)}</div>
   <h2 class="headline">${failed?'封签用完了':stars===3?'完美投递！':'投递完成！'}</h2>
   <p class="muted">${esc(message)}　历史最佳 ${best} 星</p>
   <div class="recap"><b>本篇要点</b><br>${esc(exercise.recap||exercise.learn)}</div>
   <details class="trail" ${failed?'open':''}><summary>逐项复盘 · ${log.length} 条</summary><ol>${log.map(x=>'<li>'+esc(x)+'</li>').join('')}</ol></details>
   ${!failed&&next!==undefined?`<p class="muted">下一篇 · ${esc(CATALOG[k][next][1])}</p>`:''}
   <div class="actions"><button class="sub" data-extra="return">回目录</button>
   <button class="${failed||next===undefined?'primary':'sub'}" data-extra="retry">再来一次</button>
   ${!failed&&next!==undefined?`<button class="primary" data-extra="${k}-${next}">下一篇 ${ic('next')}</button>`:''}</div>`,'success');
  bind()
 };
 bind();
 const mount=mode==='lab'?mountLab:mountInspection;
 dispose=mount($('#arena'),exercise,{note,finish,attempt:()=>recordRun(mode,id,0)});
 scrollTo(0,0)
}

// Deal a damaged manifest. The player must fix it as a whole. Pair/sequence
// moves are permutations, so the workload can never strand a required parcel.
function mountInspection(el,lv,api){
 const {items,kind,trap,explain}=lv,order=kind==='order',paired=order||kind==='match';
 const rows=order?items.map((value,i)=>['第 '+(i+1)+' 步',value]):items;
 if(order&&trap)rows.push(['不装船',trap]);
 const target=rows.map(r=>r[1]),bins=Array.from(new Set(target)),n=rows.length;
 const indices=rows.map((_,i)=>i),display=order?indices:shuffle(indices);
 const options=rows.map(row=>shuffle(kind==='sort'?bins:row.slice(1)));
 const draft=paired?shuffle(target,true):options.map(a=>a[0]);
 const errors=()=>indices.filter(i=>draft[i]!==target[i]);
 if(!errors().length){
  const i=display[0];draft[i]=options[i].find(value=>value!==target[i])
 }
 const initial=draft.slice(),undo=[];
 let remaining=3,active=-1,locked=false;
 const advice=paired?'点两张白色标签交换位置。':'点白色标签，选择替换内容。';
 const review=()=>display.map(i=>{
  const wrong=draft[i]!==target[i];
  const old=wrong?'仍错 · '+draft[i]:initial[i]!==target[i]?'原为 '+initial[i]:'原签正确';
  return rows[i][0]+'\n'+old+' → '+target[i]+(explain?.[i]?'\n'+explain[i]:'')
 });
 function paint(focus){
  el.innerHTML=`<div class="ledger"><div class="ledgerTop"><b>${ic('env')}　${order?'装船次序':kind==='sort'?'分拣清单':kind==='match'?'收件地址':'维修工单'}</b>
  <span aria-label="剩余 ${remaining} 枚封签">封签　${[1,2,3].map(v=>`<i class="${v<=remaining?'live':''}"></i>`).join('')}</span></div>
  <p>${advice}修好整单再盖章。误交扣一枚，也可花一枚请领班修一处。</p>
  <div class="manifest ${order?'sequence':''}">${display.map(i=>`<div class="bundle ${i===active?'editing':''}"><div>${esc(rows[i][0])}</div>
  <button aria-pressed="${i===active}" data-label="${i}">${esc(draft[i])}${ic(paired?'reset':'right')}</button>
  ${i===active&&!paired?`<div class="alternates">${options[i].map((s,x)=>`<button data-alt="${x}" ${s===draft[i]?'disabled':''}>${esc(s)}</button>`).join('')}</div>`:''}</div>`).join('')}</div></div>
  <div class="actions scanControls"><button class="sub" id="undoTag" ${undo.length?'':'disabled'}>撤销</button>
  <button class="sub" id="fixTag" ${remaining===1?'disabled':''}>修一处 −1</button><button id="seal" class="primary sky">盖章发车 ${ic('next')}</button></div>`;
  if(focus!=null)el.querySelector('[data-label="'+focus+'"]').focus({preventScroll:true})
 }
 const swap=(a,b)=>{[draft[a],draft[b]]=[draft[b],draft[a]]};
 el.onclick=e=>{
  const b=e.target.closest('button');
  if(!b||b.disabled||locked)return;
  const {label,alt}=b.dataset;
  if(label!==undefined){
   const i=Number(label);
   if(i===active)active=-1;
   else if(paired&&active>=0){
    undo.push(draft.slice());swap(active,i);active=-1;tone([622,784])
   }else active=i;
   paint(i);api.note(active<0?'核对完成后，点「盖章发车」。':paired?'再选另一张标签，与它交换。':'从下方选择替换标签。');
   return
  }
  if(alt!==undefined&&active>=0){
   undo.push(draft.slice());draft[active]=options[active][Number(alt)];
   const i=active;active=-1;paint(i);api.note('标签已更新。可以继续修改，或盖章发车。');return
  }
  active=-1;
  if(b.id==='undoTag'&&undo.length){
   draft.splice(0,n,...undo.pop());paint();api.note('已撤销上一步。');return
  }
  const bad=errors();
  if(b.id==='fixTag'&&remaining>1){
   if(!bad.length){paint();api.note('领班确认无误，没有消耗封签。请盖章发车。');return}
   const i=bad[0];
   if(paired)swap(i,draft.indexOf(target[i]));else draft[i]=target[i];
   remaining--;undo.length=0;api.attempt();paint();
   api.note('领班修正了「'+rows[i][0]+'」 → '+target[i]+'。'+(explain?.[i]||lv.hint),'tip')
  }else if(b.id==='seal'){
   if(!bad.length||--remaining===0){
    locked=true;
    api.finish(remaining,bad.length?'还有 '+bad.length+' 处待修正。对照复盘再试一次。':'整单无误，保住 '+remaining+' 枚封签。',review(),!!bad.length);
    return
   }
   api.attempt();tone([330,247]);paint();api.note('还剩 '+bad.length+' 处错误，扣除一枚封签。修改后再交。','bad')
  }
  $('#feed').scrollIntoView({block:'nearest'})
 };
 paint();api.note('这张运单至少有一处错误。撤销和修改都免费。')
}
