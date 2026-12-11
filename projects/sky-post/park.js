(() => {
'use strict';
const css = `<style>
.park-shell {font:inherit;color:#18324a;font-size:15px;line-height:1.55;display:grid;grid-template-columns:minmax(0,1fr);gap:13px;min-width:0;text-align:left;container-type:inline-size;font-variant-numeric:tabular-nums}
.park-shell * {box-sizing:border-box;min-width:0}
.park-shell svg {display:block;max-width:100%;margin:auto}
.park-shell .park-bar,.park-shell .park-row {display:flex;flex-wrap:wrap;align-items:center;gap:8px}
.park-shell .park-bar {justify-content:space-between;font-weight:750;gap:5px}
.park-shell .park-row {justify-content:center}
.park-shell .park-read {font-size:13px;font-weight:650;color:#426271;overflow-wrap:anywhere}
.park-shell .park-hud {display:inline-flex;align-items:center;gap:8px;color:#107869;font-size:14px;line-height:1.3}
.park-shell .park-hud svg {margin:0;flex-shrink:0}
.park-shell .park-grid {display:grid;gap:10px;grid-template-columns:repeat(2,minmax(0,1fr))}
.park-shell .park-zone {background:#f1f7f4;border:1px solid #c9e2dc;padding:13px;border-radius:16px;display:grid;grid-template-columns:minmax(0,1fr);align-content:center;gap:9px;overflow-wrap:anywhere}
.park-shell .park-field{background:#faf3df;border-color:#ebdbb1}
.park-shell .park-display {background:#18324a;color:#fff8e8;border-radius:14px;padding:13px;font:14px/1.7 ui-monospace,Consolas,monospace;overflow-wrap:anywhere}
.park-shell .park-display mark {color:#18324a;background:#ffd469;border-radius:3px}
.park-shell .park-msg {background:#fff;border:1px solid #c6deda;padding:8px 10px;border-radius:10px;text-align:center;box-shadow:0 2px 0 #18324a0c}
.park-shell .park-msg strong {font-size:19px}
.park-shell .park-g,.park-shell .park-r {font-weight:800;color:#107869}
.park-shell .park-r {color:#b64227}
.park-shell button.park-btn {cursor:pointer;display:inline-flex;justify-content:center;align-items:center;gap:4px;font:inherit;font-size:14px;font-weight:750;color:#18324a;background:#fffdfa;box-shadow:0 2px 0 #bdd1cf;border:1.5px solid #bed5d0;padding:8px 14px;border-radius:11px;min-height:41px;line-height:1.3;transition:transform .12s,border-color .15s,box-shadow .15s;overflow-wrap:anywhere;white-space:normal;touch-action:manipulation}
.park-shell button.park-btn:not(.park-pin):hover {transform:translateY(-1px);border-color:#107869}
.park-shell button.park-btn:focus-visible {outline:3px solid #4989fc;outline-offset:3px}
.park-shell button.park-btn:not(.park-pin):active {transform:translateY(2px);box-shadow:none}
.park-shell .park-btn.park-on {background:#d8f3e7;border-color:#107869;box-shadow:0 2px 0 #107869;color:#08564a}
.park-shell .park-btn.park-run {background:#ffd469;border-color:#e5b348;box-shadow:0 2px 0 #c79429;color:#493516}
.park-shell .park-scale {height:12px;background:#d5e5df;border-radius:9px;overflow:hidden}
.park-shell .park-scale i {display:block;height:100%;background:#107869;border-radius:9px}
.park-shell .park-cells{display:grid;gap:5px;grid-template-columns:repeat(var(--n),minmax(0,1fr));align-items:center;text-align:center}
.park-shell .park-cells .park-btn {padding:5px 2px;min-width:0}
.park-shell .park-pin {position:absolute;translate:-50% -50%;padding:0!important;width:38px;height:38px;min-height:38px!important;font-weight:900!important}
.park-shell .park-pin.park-round {border-radius:50%;color:#096c5b;background:#dbf4ef;border-color:#107869}
.park-shell .park-pin.park-square {border-radius:9px;color:#9e4025;background:#ffebe1;border-color:#dd7152}
.park-shell .park-pin.park-on {box-shadow:0 0 0 4px #ffd469;background:#18324a;color:white;border-color:#18324a}
.park-shell .park-radar {position:relative;overflow:hidden;max-width:100%;width:328px;aspect-ratio:1.32;margin:auto;border-radius:16px;background:#f0f8f4;border:1px solid #cedfd8}
.park-shell .park-grid.park-choice {grid-template-columns:minmax(0,1.15fr) minmax(0,1fr)}
.park-shell .park-squares {display:grid;gap:4px;grid-template-columns:repeat(var(--n),minmax(0,1fr));width:100%;max-width:280px;margin:auto}
.park-shell button.park-pixel {height:34px;min-height:0;padding:0;box-shadow:none;border-radius:6px}
.park-shell .park-pixel.park-on {background:#107869;color:white}
.park-shell .park-mid {text-align:center}
.park-shell .park-steps {display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:7px;text-align:center}
.park-shell .park-steps button {padding:6px 12px;font-size:20px}
@container (max-width:500px) {
.park-shell .park-grid,.park-shell .park-grid.park-choice {grid-template-columns:minmax(0,1fr)}
.park-shell .park-zone {padding:10px}
.park-shell .park-display{font-size:13px}
.park-shell .park-btn {font-size:13px!important;padding:8px 10px!important}
.park-shell .park-pin,.park-shell button.park-pixel {padding:0!important}
.park-shell .park-pin {width:34px;height:34px;min-height:34px!important}
.park-shell .park-cells .park-btn {padding:4px 1px!important}
.park-shell .park-cells {font-size:14px}
.park-shell .park-steps button {font-size:19px!important}
}
@media (prefers-reduced-motion:reduce){.park-shell button.park-btn{transition:none}}
</style>`;
const teal='#107869', coral='#cd5738', ink='#18324a', gold='#ffd469';
const svg=(w,h,content,alt)=>`<svg viewBox="0 0 ${w} ${h}" width="${w}" role="img" aria-label="${alt}" xmlns="http://www.w3.org/2000/svg">${content}</svg>`;
const line=(x,y,X,Y,c=ink,dash='',w=2)=>`<path d="M${x},${y} L${X},${Y}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${dash||'none'}" fill="none"/>`;
const txt=(x,y,t,c=ink,s=14)=>`<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle" font-weight="700" fill="${c}">${t}</text>`;
const tag=(cls,s)=>`<div class="park-${cls}">${s}</div>`;
const zone=(s,f=false)=>tag('zone'+(f?' park-field':''),s), row=(...arr)=>tag('row',arr.join('')), bar=(l,r)=>tag('bar','<span>'+l+'</span>'+tag('read',r)), grid=(l,r,c='')=>tag('grid '+c,l+r), note=x=>tag('read',x), tile=t=>tag('msg',t), dark=t=>tag('display',t), good=t=>`<span class="park-g">${t}</span>`,bad=t=>`<span class="park-r">${t}</span>`;
const button=(id,t,selected=null,cls='',label='')=>`<button type="button" data-act="${id}" class="park-btn ${selected?'park-on':''} ${cls}"${selected==null?'':' aria-pressed="'+!!selected+'"'}${label?' aria-label="'+label+'"':''}>${t}</button>`;
const run=(t='确认投递')=>button('ok',t,null,'park-run');
const cells=(n,s)=>`<div class="park-cells" style="--n:${n}">${s}</div>`;
const fill=(n,c=teal)=>`<div class="park-scale"><i style="width:${Math.max(0,Math.min(n,1))*100}%;background:${c}"></i></div>`;
const step=(id,t,n)=>tag('steps',button(id+'-', '−', null,'','减少'+t)+'<span>'+t+' <b>'+n+'</b></span>'+button(id+'+', '+',null,'','增加'+t));
const seq=n=>Array.from({length:n},(_,i)=>i), clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), toggle=(a,x)=>a.includes(x)?a.filter(i=>i!==x):[...a,x];
const icon=svg(23,23,'<rect x="1" y="4" width="21" height="15" rx="3.5" stroke="#107869" stroke-width="2" fill="#e0f5ee"/><path d="M2 6L11.5 13L21 6" stroke="#107869" stroke-width="1.8" fill="none"/><circle cx="11.5" cy="13" r="3.2" stroke="#18324a" stroke-width="1" fill="#ffd469"/>','邮政任务');
const levels=[];
function task(meta,make) {
 const url='https://github.com/Jack-Cherish/PythonPark/blob/68ce4fdd3896a461d8c1a7024921a708ba28087d/README.md?plain=1#L'+meta.ln;
 const {ln,...info}=meta;
 levels.push({...info,url,mount(el,api){
   let over=false;
   const {draw,act}=make();
   el.innerHTML=css+'<div class="park-shell"></div>';
   const box=el.querySelector('.park-shell');
   const render=()=>{box.innerHTML=draw()};
   const click=e=>{
     const b=e.target.closest('[data-act]'); if(!b||!box.contains(b)||over)return;
     const id=b.dataset.act;
     const [state,message]=act(id);
     const byKey=e.detail===0;
     render();
     if(state==='win'){over=true;api.win(message);return}
     if(byKey) Array.from(box.querySelectorAll('[data-act]')).find(n=>n.dataset.act===id)?.focus({preventScroll:true});
     if(state==='bad')api.note(message,'bad');else api.note(message);
   };
   box.addEventListener('click',click); render();
   return ()=>box.removeEventListener('click',click);
 }});
}
const head=(label,detail)=>bar(tag('hud',icon+label),detail);
const ok=msg=>['ok',msg], err=msg=>['bad',msg], win=msg=>['win',msg];

task({
 title:'捞出收件人',topic:'HTML 与 CSS 选择器',goal:'先选标签，再选类名。让扫描仪只取出「阿禾」和「白露」两位收件人，确认收件。',
 lesson:'一张网页由许多带标签的元素组成。标签说明元素类型，class 记录它的分组。选择器 p.news 只匹配 class 含有 news 的 p 元素。Python 中可以用 soup.select("p.news") 取出这些元素。本关只解析内置的离线小网页。',
 hint:'两位收件人都在 a 标签里，class 都是 to。只选标签也会捞出广告，只选类名又会捞到表头。',
 recap:'同时限定标签与类名，可以过滤掉长得相似的无关内容。实际采集前先看一眼匹配结果，页面结构改变时尤其重要。',
 source:'PythonPark · 网络爬虫（一）',ln:337,solve:['tag1','class1','ok']
},()=>{
 let tagid=0,cid=0;
 const tags=['*','a','b'],classes=['','.to','.ad'];
 const nodes=[['b','to','收件人'],['a','to','阿禾'],['a','ad','今日推荐'],['a','to','白露']];
 const doc=document.createElement('div');
 for(const [t,c,s] of nodes){const e=document.createElement(t);e.className=c;e.textContent=s;doc.append(e)}
 const sel=()=>tags[tagid]+classes[cid], chosen=()=>Array.from(doc.querySelectorAll(sel()),e=>e.textContent);
 return {draw(){
  const arr=chosen();
  return head('码头公告栏','离线网页 · '+arr.length+' 项匹配')+grid(
    dark(nodes.map(([t,c,s])=>`&lt;${t} class="${c}"&gt;${arr.includes(s)?'<mark>'+s+'</mark>':s}&lt;/${t}&gt;`).join('<br>')),
    zone(bar('1　标签','* 代表全部')+row(...tags.map((t,i)=>button('tag'+i,t,tagid===i)))+bar('2　类名','以点号开头')+row(...classes.map((c,i)=>button('class'+i,c||'不限',cid===i)))))+
    zone(bar('选择器　'+sel(),'预览')+row(...(arr.length?arr.map(tile):[note('没有匹配项') ])),true)+row(run('确认收件'))
 },act(id){
  if(id==='ok')return chosen().join('|')==='阿禾|白露'?win('两封信都找到了收件人，广告留在原处。'):err('还需要恰好匹配两个人名。黄色标记显示当前取出的文字。');
  if(id.startsWith('tag'))tagid=+id.slice(-1);else cid=+id.slice(-1);
  return ok('当前选择器 '+sel()+' 找到 '+chosen().length+' 项，检查预览里有没有表头或广告。')
 }}
});

task({
 title:'重叠的运单',topic:'翻页采集与数据去重',goal:'翻看三页运单，逐页入库。编号相同的包裹只留一次，同名但不同编号的都要保留。',
 lesson:'翻页可能让两批结果重叠。先选一个能代表同一条记录的值，叫作去重键。用 Python 集合 seen 记住已经入库的键，每次只保存新键。若键选成姓名，同名用户就会被错误合并。',
 hint:'用编号作去重键，三页都要入库。若用姓名或未去重，点清空后从第一页重新收。',
 recap:'五个不同编号对应五件包裹。重复读取同一页也不改变结果，这样才适合中断后重试。这里模拟本地数据，不访问网站。',
 source:'PythonPark · 网络爬虫（二）',ln:338,solve:['k1','add','next','add','next','add','ok']
},()=>{
 const data=[['A01','小满'],['A02','松饼'],['A03','小满'],['A04','云雀'],['A05','青芒']],pages=[[0,1],[1,2,3],[3,4]];
 let p=0,k=0,db=[],read=[];
 const keys=['不去重','按编号','按姓名'];
 return {draw(){return head('分页货站','本地模拟 · 第 '+(p+1)+' / 3 页')+
 grid(zone(row(...pages[p].map(i=>tile('<b>'+data[i][0]+'</b><br>'+data[i][1])))+row(button('prev','上一页'),button('add','入库',null,'park-run'),button('next','下一页'))),
 zone(bar('仓库 · '+db.length+' 件','读过 '+read.length+' / 3 页')+row(...(db.length?db.slice(0,8).map(i=>tile(data[i][0])):[note('暂无收件记录')]))+(db.length>8?note('仅显示前 8 条'):'')+fill(read.length/3),true))+
 row(...keys.map((v,i)=>button('k'+i,v,k===i)))+row(button('clear','清空仓库'),run('核对出航单'))},
 act(id){
  if(id==='clear'){db=[];read=[];p=0;return ok('仓库已清空。先选去重规则，再逐页入库。')}
  if(id[0]==='k'){k=+id[1];return ok('后续记录将采用「'+keys[k]+'」。已有记录不会自动改变。')}
  if(id==='next'||id==='prev'){const x=p+(id==='next'?1:-1);if(x<0||x>2)return err(x<0?'已经在第一页。':'已到末页，可以核对运单了。');p=x;return ok('已翻页，点「入库」保存本页包裹。')}
  if(id==='add'){
   if(db.length>10)return err('重复记录太多，请清空仓库后用编号去重。');
   const n=db.length;
   pages[p].forEach(i=>{if(k===0||!db.some(j=>data[i][k-1]===data[j][k-1]))db.push(i)});
   if(!read.includes(p))read.push(p);
   return ok('新收 '+(db.length-n)+' 件，跳过 '+(pages[p].length-db.length+n)+' 件。检查同名包裹是否被误删。')
  }
  if(read.length<3)return err('第 '+(pages.findIndex((_,i)=>!read.includes(i))+1)+' 页尚未入库。');
  if(db.length>new Set(db).size)return err('有重复编号。请清空后用编号去重，重新入库。');
  return db.length===5?win('5 件全部入库，两位小满的包裹都在。'):err('漏收了同名包裹。改用编号去重，回到漏掉的页面补收。')
 }}
});

task({
 title:'校准量尺',topic:'特征归一化',goal:'把两条量尺的起点和终点校准至 0 和 1，让重量、里程能在同一尺度上比较。',
 lesson:'直接比较克数和公里数，大数值的一列容易支配距离。最小值归一化先减去该列的最小值，再除以最大值与最小值的差。若训练样本范围是 2 到 6，数值 3 会变成 (3−2) ÷ 4 = 0.25。',
 hint:'两个动作都要打开。若只除以极差，重量的起点会是 100 ÷ 400 = 0.25。选好后核对端点。',
 recap:'重量和里程现在都落在 0 到 1。实际使用时只用训练集估计上下限，新样本可以超出这个范围。整列相同要单独处理，不能除以零。',
 source:'PythonPark · 机器学习实战（一）',ln:348,solve:['offset','scale','ok']
},()=>{
 let offset=false,scale=false;
 const cols=[['重量 g',100,200,500],['里程 km',10,30,50]];
 const trans=([_,lo,x,hi])=>[lo,x,hi].map(v=>(v-(offset?lo:0))/(scale?hi-lo:1));
 return {draw(){return head('分拣参数','起点 0　终点 1')+grid(...cols.map(col=>{const a=trans(col);return zone(bar(col[0],'输入 → 输出')+a.map((v,i)=>bar(col[i+1]+' → '+v, ['起点','待测','终点'][i])+fill(v/(scale?1.3:col[3]),v>=0&&v<=1?teal:coral)).join(''))}))+
 row(button('offset','① 减最小值',offset),button('scale','② 除以极差',scale))+
 row(note('极差 = 最大值 − 最小值'),run('检查量尺'))},
 act(id){
  if(id==='ok')return cols.every(c=>trans(c)[0]===0&&trans(c)[2]===1)?win('新包裹的特征变成 (0.25, 0.5)，两条量尺都对齐了。'):err(offset?'起点对了。还要用极差把终点缩到 1。':'先把整条量尺平移到从 0 开始。');
  if(id==='offset')offset=!offset;else scale=!scale;
  return ok('重量的输出范围为 '+trans(cols[0])[0]+' 到 '+trans(cols[0])[2]+'。')
 }}
});

task({
 title:'邻居带路',topic:'K 近邻投票',goal:'点出离问号最近的 3 个历史包裹，再按多数票把新包裹送入对应舱。',
 lesson:'把包裹的两项特征放在坐标平面上，每个点都带有已知舱位。K 近邻分类只取距离最小的 K 个点。这里 K = 3，按直线距离选邻居，每个邻居有一票，无需考虑远处包裹。',
 hint:'点 B、C、E。看图例中的点形状，统计圆点与方点谁多。已经选中的点可再点取消。',
 recap:'最近的一个是方点，但最近三个中有两个圆点。K 变大可能减轻个别异常样本的影响，也可能把远处无关样本算进来。',
 source:'PythonPark · 机器学习实战（一）',ln:348,solve:['p1','p2','p4','round']
},()=>{
 const pts=[[40,63,0],[208,122,0],[122,78,1],[273,58,0],[144,182,1],[60,188,0],[251,195,1]];
 const dist=i=>Math.hypot(pts[i][0]-164,pts[i][1]-124)/10;
 let picked=[];
 const counts=()=>[0,1].map(t=>picked.filter(i=>pts[i][2]===t).length);
 const nearest=seq(pts.length).sort((a,b)=>dist(a)-dist(b)).slice(0,3);
 return {draw(){const [sq,rd]=counts();
 return head('邻近雷达','点击包裹可测距')+grid(
 tag('radar',svg(328,248,seq(4).map(i=>`<circle cx="164" cy="124" r="${(i+1)*30}" fill="none" stroke="#c3ded5" stroke-dasharray="4 4"/>`).join('')+picked.map(i=>line(164,124,...pts[i].slice(0,2),teal,'4 4')).join('')+'<circle cx="164" cy="124" r="16" fill="#ffd469"/>'+txt(164,130,'?',ink,17),'雷达中心是待分拣包裹')+
 pts.map(([x,y,shape],i)=>`<button type="button" class="park-btn park-pin park-${shape?'round':'square'} ${picked.includes(i)?'park-on':''}" style="left:${x*100/328}%;top:${y*100/248}%" data-act="p${i}" aria-label="${'ABCDEFG'[i]}，${shape?'圆形':'方形'}" aria-pressed="${picked.includes(i)}">${'ABCDEFG'[i]}</button>`).join('')),
 zone(bar('已选 '+picked.length+' / 3','直线距离')+seq(3).map(i=>{const j=picked[i];return tile(j===undefined?'—':('ABCDEFG'[j]+'　'+dist(j).toFixed(2)))}).join('')+row(good('圆舱 '+rd+' 票'),bad('方舱 '+sq+' 票'))),'park-choice')+
 row(button('round','送入圆舱'),button('square','送入方舱'))},
 act(id){
 if(id[0]==='p'){const i=+id[1];if(picked.length===3&&!picked.includes(i))return err('先点一个已选包裹取消，再换更近的。');picked=toggle(picked,i);return ok('ABCDEFG'[i]+' 距离中心 '+dist(i).toFixed(2)+' 格。')}
 if(picked.length!==3)return err('还要选择 '+(3-picked.length)+' 个邻居。');
 if(picked.some(i=>!nearest.includes(i)))return err('还有更近的包裹，请替换距离最远的那个。');
 return (id==='round')===(counts()[1]>counts()[0])?win('圆舱以 2 票获胜，新包裹已归队。'):err('3 个最近邻居已找齐。按多数票分舱，再看一次形状。')
 }}
});

task({
 title:'分岔传送带',topic:'决策树与信息增益',goal:'用一次分岔把 6 件包裹按运输方式完全分开，再给左右出口挂上正确的舱牌。',
 lesson:'决策树每到一个节点，都依据某个特征把样本分开。若一个出口全是同一种标签，它就没有类别不确定性。信息增益衡量分岔前后的不确定性减少了多少。两类各占一半时，起始熵是 1 比特。',
 hint:'试着按易碎标签分岔。左边是易碎件，需要缓运；右边是普通件，走快运。点击两侧舱牌切换。',
 recap:'这六件样本按易碎标记分开后，两个出口都只有一种标签。信息增益是 1 比特。新包裹仍应另做验证。',
 source:'PythonPark · 机器学习实战（二）',ln:349,solve:['f1','side0','side1','ok']
},()=>{
 const x=[[0,0,1],[0,1,0],[1,0,0],[1,1,1],[1,0,1],[0,1,1]],labels=['缓','快'],cols=[['轻件','重件'],['易碎','普通'],['南岛','北岛']];
 let f=0,side=[1,0];
 function split(){return [0,1].map(v=>x.filter(r=>r[f]===v))}
 const entropy=a=>[0,1].reduce((s,v)=>{const p=a.filter(r=>r[1]===v).length/a.length;return s-(p?p*Math.log2(p):0)},0);
 const gain=()=>entropy(x)-split().reduce((s,a)=>s+a.length/x.length*entropy(a),0);
 return{draw(){return head('6 件训练样本','信息增益 '+gain().toFixed(2)+' 比特')+row(...['按重量','按易碎标记','按目的地'].map((v,i)=>button('f'+i,v,f===i)))+
 svg(400,32,line(200,0,200,8,teal)+line(200,8,90,28,teal)+line(200,8,310,28,teal),'按所选特征分成两路')+
 grid(...split().map((a,i)=>zone(tag('mid','<b>'+cols[f][i]+'</b>')+row(...a.map(r=>tile(r[1]===0?good('缓'):bad('快'))))+button('side'+i,'舱牌　'+labels[side[i]]+'运　⇄'))))+
 row(note('包裹上标有正确运法，点舱牌切换'),run('启动传送带'))},
 act(id){
 if(id==='ok'){if(gain()<0.999)return err('同一出口混有快、缓两种标签。试试别的分岔条件。');
 return split().every((a,i)=>a.every(r=>side[i]===r[1]))?win('一次分岔就能正确分拣全部 6 件包裹。'):err('分岔条件正确，舱牌需要和包裹上的标签一致。')}
 if(id[0]==='f')f=+id[1];else side[+id.slice(-1)]^=1;
 return ok(gain()>0.999?'两路的标签各自一致，现在核对舱牌。':'只要同一出口仍有快、缓两种包裹，就还有不确定性。')
 }}
});

task({
 title:'译码打孔机',topic:'词表与文本向量',goal:'按词表给信件打孔。先标记哪些词出现过，再切到计数模式，记录每个词出现几次。',
 lesson:'把词表的每一个位置看作一个开关。词集模型只记开关是否打开，词袋计数模型还要记录出现次数。两者都可以用数字表示文字。本关词表固定，词表外的词直接忽略，实际系统也可能设置未知词位置。',
 hint:'词表顺序是到站、云港、包裹、明天。第一轮填 1、1、1、0，第二轮再把「云港」调到 2。',
 recap:'同一封信可以编码为 [1,1,1,0] 或 [1,2,1,0]。前者会忽略重复次数，两种方式都丢失了词序。',
 source:'PythonPark · 机器学习实战（四）',ln:351,solve:['w0','w1','w2','ok','w1','ok']
},()=>{
 const words=['到站','云港','包裹','明天'],message=['云港','的','包裹','到站','云港','收'];
 const bits=[0,0,0,0];
 let mode=1;
 return {draw(){return head('电报机 · '+(mode===1?'是否出现':'出现次数'),'第 '+mode+' / 2 轮')+zone(note('已分词的来信')+row(...message.map(w=>tile(w))),true)+
 zone(bar('固定词表','点击数字循环切换')+cells(4,words.map((w,i)=>'<b>'+w+'</b>').join('')+bits.map((v,i)=>button('w'+i,v,v!==0,'',words[i]+' '+v)).join(''))+
 dark('X = ['+bits.join(', ')+']'))+row(run(mode===1?'检查开关':'提交词频'))},
 act(id){
 if(id[0]==='w'){const i=+id[1];bits[i]=(bits[i]+1)%(mode+1);return ok('「'+words[i]+'」对应第 '+(i+1)+' 格，当前数值 '+bits[i]+'。')}
 const wrong=words.findIndex((w,i)=>bits[i]!==Math.min(mode,message.filter(m=>m===w).length));
 if(wrong!==-1)return err('再看「'+words[wrong]+'」这一格。'+(mode===1?'出现过就填 1。':'重复出现的词也要计入。'));
 if(mode===1){mode=2;return ok('开关正确。现在保留原值，再把重复出现的词多算一次。')}
 return win('词频向量生成完毕，下一封信也能用同一套词表。')
 }}
});

task({
 title:'天气还是促销',topic:'朴素贝叶斯',goal:'把电报中出现的词接入计分器，比较两个信箱的得分，再选择得分更高的投递口。',
 lesson:'先验表示读信前两类来信的可能性。多项式朴素贝叶斯假定给定类别后，各次选词相互独立。每读一个已知词，就把两边分数分别乘上该类选中这个词的概率。分数暂未归一化，可以直接比较大小。',
 hint:'来信只有「云层」和「特价」。两边计算结果分别是 0.75 × 0.4 × 0.05 和 0.25 × 0.2 × 0.6。',
 recap:'天气的先验虽高，两个词合起来仍把结果推向促销。促销得分是天气的两倍，归一化后约为 66.7%。这是简化模型的判断。',
 source:'PythonPark · 机器学习实战（四、五）',ln:'351-L352',solve:['w0','w2','p1']
},()=>{
 const words=['云层','返航','特价'],prob=[[.4,.45,.05],[.2,.1,.6]],prior=[.75,.25];
 let set=[];
 const score=i=>set.reduce((v,k)=>v*prob[i][k],prior[i]);
 return{draw(){
 const sum=score(0)+score(1);
 return head('收到电报「云层 特价」','逐个点击来信里的词')+
 zone(cells(4,'<b>词表</b>'+words.map((w,i)=>button('w'+i,w,set.includes(i))).join('')+prob.map((r,i)=>'<b>'+(i?'促销':'天气')+'</b>'+r.map(v=>'<span>'+v+'</span>').join('')).join(''))+note('各行只展示词表的一部分。数字表示给定该类别时，选中这个词的概率。'))+
 grid(...['天气','促销'].map((name,i)=>zone(bar(name,'先验 '+prior[i])+tile(prior[i]+set.map(k=>' × '+prob[i][k]).join('')+' = <b>'+Number(score(i).toFixed(6))+'</b>')+fill(score(i)/sum,i?coral:teal)+button('p'+i,'投进'+name+'箱'))))
 },act(id){const i=+id[1];if(id[0]==='w'){set=toggle(set,i);return ok('已接入 '+set.length+' 个词，彩条按两个得分的占比显示。')}
 if(set.length!==2||set.includes(1))return err('词表里有个词没有出现在电报中。只接入电报里的两个词。');
 return score(i)>score(1-i)?win('促销箱得分 0.03，超过天气箱的 0.015。'):err('先验只是起点，请比较乘完两个词以后的得分。')
 }}
});

task({
 title:'两舱之间',topic:'线性 SVM 与间隔',goal:'移动竖向隔板，左边只留圆件，右边只留方件。让最近的包裹离隔板尽可能远。',
 lesson:'支持向量机要找一条能分开两类的边界，并尽可能扩大它到最近样本的距离。贴着间隔外缘的样本叫支持向量。本关限定为一维特征，包裹的横坐标代表重量，纵向排布只为方便辨认。',
 hint:'最靠右的圆件位于 3，最靠左的方件位于 7。把隔板移到两个位置的中点。',
 recap:'在 4 和 6 也能分对，但离最近样本只剩 1 格。位置 5 两侧各留出 2 格，适合应对小幅测量误差。',
 source:'PythonPark · 机器学习实战（八）',ln:355,solve:['m+','m+','m+','ok']
},()=>{
 let m=2;
 const x=v=>25+v*35,pts=[[1,70],[2,132],[3,98],[7,135],[9,96],[8,54]],clear=()=>Math.min(m-3,7-m);
 return{draw(){const space=Math.max(0,clear());
 return head('圆件在左 · 方件在右',clear()>0?'最近距离 '+space+' 格':'还有包裹没分开')+
 zone(svg(400,192,`<rect x="${x(m-space)}" y="10" width="${70*space}" height="154" rx="6" fill="#ffdf88" opacity=".5"/>`+
 seq(11).map(i=>line(x(i),15,x(i),164,'#c3d8d1','4 4',1)+txt(x(i),184,i)).join('')+pts.map(([a,b],i)=>i<3?`<circle cx="${x(a)}" cy="${b}" r="12" fill="${teal}"/>`:`<rect x="${x(a)-12}" y="${b-12}" width="24" height="24" rx="4" fill="${coral}"/>`).join('')+line(x(m),12,x(m),164,ink,'',3)+txt(x(m),29,'▼',ink,16),'圆件位置 1、2、3，方件位置 7、8、9。隔板位置 '+m)+step('m','隔板位置',m))+row(run('锁定隔板'))},
 act(id){if(id==='ok')return clear()===2?win('隔板在 5，两侧最近的包裹都距它 2 格。'):err(clear()<=0?'有包裹压线或分错，先把两种形状完全隔开。':'分类已经正确。把隔板往更空的一侧挪，扩大最近距离。');
 m=clamp(m+(id==='m+'?1:-1),0,10);return ok(clear()>0?'两侧各有至少 '+clear()+' 格空隙。':'隔板必须位于最右圆件与最左方件之间。')
 }}
});

task({
 title:'给错件加权',topic:'AdaBoost 样本权重',goal:'找出分错的包裹。只调高错件的筹码，让它在下一轮占总权重的一半。',
 lesson:'AdaBoost 让后面的分类器更重视之前分错的样本。这里四件起初各 1 票，首轮错 1 件，错误率为 1/4。按二分类 AdaBoost 更新，错件相对每件正确样本的权重比会变成 (1−1/4) ÷ (1/4) = 3。再除以总筹码，就得到权重。',
 hint:'核对 C 件的实收和预测。其他三件总共有 3 枚筹码，所以要给 C 件增加 2 枚。',
 recap:'更新后 C 占 3/6，其余各占 1/6。权重改变了下一轮训练时各样本的重要性，真实标签没有变。',
 source:'PythonPark · 机器学习实战（十）',ln:357,solve:['a2','a2','ok']
},()=>{
 const w=[1,1,1,1],truth=['南','北','北','南'],pred=['南','北','南','南'];
 const sum=()=>w.reduce((a,b)=>a+b,0);
 return {draw(){return head('第二轮训练','共 '+sum()+' 枚筹码')+
 zone(cells(4,'<b>包裹</b><b>实收 / 预测</b><b>点此加筹码</b><b>权重</b>'+w.map((v,i)=>'<b>'+'ABCD'[i]+'</b><span>'+truth[i]+' / '+pred[i]+'</span>'+button('a'+i,v+' ＋',v>1,'','给 '+ 'ABCD'[i]+' 加筹码')+tag('mid',(v*100/sum()).toFixed(1)+'%'+fill(v/sum()))).join('')))+
 row(note('点击循环加码，4 后回到 1。只有错件可以加权。'),run('开始下一轮'))},
 act(id){if(id==='ok')return w.every((v,i)=>v===(truth[i]===pred[i]?1:3))?win('错件的总权重从 25% 调到了 50%。'):err('正确件保持 1 枚。错件筹码要等于所有正确件的筹码之和。');
 const i=+id[1];w[i]=w[i]%4+1;
 return truth[i]!==pred[i]?ok('找到了错件。现在这件占总筹码的 '+(w[i]*100/sum()).toFixed(1)+'%。'):err('这件预测正确，继续点到 1 枚，再检查别的包裹。')
 }}
});

task({
 title:'估算邮资',topic:'线性回归与残差',goal:'调节起步费和每公斤单价，让预测直线穿过四张历史运单，误差平方和降为 0。',
 lesson:'用 y = ax + b 估算运费，a 是重量每增加 1 千克多收的钱，b 是不随重量变化的起步费。真实值减预测值叫残差。将它们平方再求和，可以防止一高一低相互抵消。真实运单常有噪声，无法完全拟合。',
 hint:'1 千克收 5 元，2 千克收 7 元，所以每千克多收 2 元。回到 0 千克时的价格是 3 元。',
 recap:'单价 2 元，起步费 3 元。模型预测 5 千克要 13 元。要判断这个预测可靠与否，还得拿新运单验证。',
 source:'PythonPark · 机器学习实战（十一）',ln:358,solve:['a+','b+','b+','b+','ok']
},()=>{
 let a=1,b=0;
 const y=n=>190-n*10,X=n=>32+n*55,obs=[5,7,9,11];
 const ss=()=>obs.reduce((s,v,i)=>s+(v-a*(i+1)-b)**2,0);
 return {draw(){return head('邮资曲线','误差平方和 '+ss())+
 grid(zone(svg(292,218,seq(5).map(i=>line(X(i),12,X(i),190,'#bdd9d1','2 4',1)+txt(X(i),209,i+'kg',ink,12)).join('')+line(32,190,272,190,ink)+line(32,10,32,190,ink)+line(32,y(b),X(4),y(4*a+b),teal,'',3)+obs.map((v,i)=>line(X(i+1),y(v),X(i+1),y(a*(i+1)+b),coral,'3 3')+`<circle cx="${X(i+1)}" cy="${y(v)}" fill="${gold}" stroke="${ink}" stroke-width="2" r="6"/>`+txt(X(i+1)+16,y(v)-10,v+'元',ink,12)).join(''),'1 至 4 千克的历史费用分别为 5、7、9、11 元')+note('金点为实收，绿线为估价，虚线表示偏差。')),
 zone(step('a','单价',a)+step('b','起步费',b)+dark('邮资 = '+a+' × 重量 + '+b)+run('启用费率'),true),'park-choice')},
 act(id){if(id==='ok')return ss()===0?win('4 张运单的误差都归零，新费率启用。'):err(a!==2?'相邻两点的收费差是多少？先调每公斤单价。':'斜率对了，只需要平移直线，调节起步费。');
 const delta=id[1]==='+'?1:-1;
 if(id[0]==='a')a=clamp(a+delta,0,3);else b=clamp(b+delta,0,5);
 return ok('1 千克的估价是 '+(a+b)+' 元，实收 5 元。当前误差平方和为 '+ss()+'。')
 }}
});

task({
 title:'寻找竖纹邮戳',topic:'卷积核与滑动窗口',goal:'把 3 × 3 扫描框移到邮戳的竖纹上。让核与窗口逐格相乘后相加，得到最高分 3。',
 lesson:'把图像看作数字方格，着墨为 1，空白为 0。本关核的中列是 +1，左右两列是 −1。把窗口中的数字与核对应相乘再相加，中间有墨、两侧空白时得分最高。在整张图上滑动同一个核，就能得到一张特征图。',
 hint:'邮戳的第 5 列有一条连续竖线。把窗口从左上角向右移动 3 格，再向下移动 1 格，让竖线落在正中间。',
 recap:'同一个核在不同位置共享参数。它检测的是局部竖纹，所以只要平移邮戳，响应最高的位置也会跟着移动。',
 source:'PythonPark · 深度学习实战（四）',ln:365,solve:['right','right','right','down','ok']
},()=>{
 let x=0,y=0;
 const img=['1100000','0110100','0010101','1000100','0100010'];
 const score=()=>seq(9).reduce((s,k)=>s+Number(img[y+Math.floor(k/3)][x+k%3])*(k%3===1?1:-1),0);
 return{draw(){return head('邮戳扫描仪','响应值 '+score()+' / 3')+
 grid(zone(svg(280,200,img.map((s,j)=>s.split('').map((q,i)=>`<rect x="${i*40+3}" y="${j*40+3}" width="34" height="34" rx="7" fill="${q==='1'?teal:'#dbe9e3'}"/>`+txt(i*40+20,j*40+25,q,q==='1'?'#fff':ink)).join('')).join('')+`<rect x="${x*40+2}" y="${y*40+2}" width="116" height="116" rx="9" fill="none" stroke="#e78d16" stroke-width="4"/>`,'橙色框左上角位于第 '+(y+1)+' 行第 '+(x+1)+' 列')+note('橙框为取样窗口，绿色为着墨格。')),
 zone(bar('卷积核','逐格相乘再求和')+tag('msg',cells(3,seq(9).map(i=>i%3===1?good('+1'):bad('−1')).join('')))+row(button('left','←',null,'','向左'),button('up','↑',null,'','向上'),button('down','↓',null,'','向下'),button('right','→',null,'','向右'))+run('盖章确认'),true))},
 act(id){if(id==='ok')return score()===3?win('找到竖纹，窗口中间 3 格全部着墨。'):err('让中间一列全是 1，左右两列全是 0。');
 x=clamp(x+(id==='right')-(id==='left'),0,4);y=clamp(y+(id==='down')-(id==='up'),0,2);
 return ok('窗口左上角在第 '+(y+1)+' 行第 '+(x+1)+' 列，当前卷积响应为 '+score()+'。')
 }}
});

task({
 title:'拾回破损邮票',topic:'语义分割与交并比',goal:'点击右侧格子，逐像素标出左图的全部绿色邮票区域。让交并比达到 100%。',
 lesson:'图像分类给整张图一个类别，语义分割要给每个像素一个类别。把预测与真实前景重合的格子数，除以两者覆盖过的全部格子数，就是交并比 IoU。比如重合 3 格、共覆盖 4 格，IoU 就是 75%。',
 hint:'从上往下，邮票覆盖第 2、3 列，第 2、3、4 列，第 3、4 列，最后一行全空。点已选格可擦除。',
 recap:'交并比同时惩罚漏涂和多涂。你制作的逐格掩码可以作为训练或验证数据；本关练习的是标注与评价，没有训练真实神经网络。',
 source:'PythonPark · PyTorch 深度学习实战（一、二）',ln:'330-L331',solve:['p1','p2','p6','p7','p8','p12','p13','ok']
},()=>{
 const fg=[1,2,6,7,8,12,13];
 let picked=[];
 const inter=()=>picked.filter(i=>fg.includes(i)).length;
 const union=()=>new Set([...picked,...fg]).size;
 const ratio=()=>inter()/union();
 return{draw(){return head('像素标注台','IoU　'+(ratio()*100).toFixed(1)+'%')+
 grid(zone(bar('原图 · 绿色邮票','黄色是背景')+svg(220,156,seq(20).map(i=>{const x=44*(i%5),y=Math.floor(i/5)*39;return `<rect x="${x+2}" y="${y+2}" width="40" height="35" rx="5" fill="${fg.includes(i)?teal:[3,5,11,18].includes(i)?gold:'#dfe9e4'}"/>`+(fg.includes(i)?txt(x+22,y+24,'●','#fff',13):'')}).join(''),'邮票覆盖第一行第 2、3 列，第二行第 2 到 4 列，第三行第 3、4 列。')),
 zone(bar('预测掩码','点击涂色或擦除')+'<div class="park-squares" style="--n:5">'+seq(20).map(i=>button('p'+i,picked.includes(i)?'●':'·',picked.includes(i),'park-pixel','第'+(Math.floor(i/5)+1)+'行第'+(i%5+1)+'列')).join('')+'</div>'))+
 bar('交集 '+inter()+' 格　并集 '+union()+' 格','重合格数 ÷ 覆盖格数')+fill(ratio())+row(run('提交标注'))},
 act(id){if(id==='ok'&&ratio()===1)return win('7 个像素完全重合，破损的邮票找回来了。');
 if(id[0]==='p')picked=toggle(picked,+id.slice(1));
 return (id==='ok'?err:ok)('漏涂 '+(fg.length-inter())+' 格，多涂 '+(picked.length-inter())+' 格。'+(ratio()===1?'可以提交标注了。':''))
 }}
});
window.COURSES.park=levels;
})();
