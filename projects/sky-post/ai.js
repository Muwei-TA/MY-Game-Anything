/* 云海邮局 · Original small simulations for AI Engineering from Scratch. */
(() => {
'use strict';
const C = window.COURSES ||= {}, levels = C.ai = [];
const chapter = (path, name) => ({
 source: path.split('/').map(p=>p.slice(0,2)).join('.')+' · '+name,
 url:'https://github.com/rohitg00/ai-engineering-from-scratch/blob/01eb60d5c8146f802016a4190e9a1952139eb2d8/phases/'+path+'/docs/en.md'
});
const css = `<style>
.ai-post{--ink:#18324a;--sea:#107869;--foam:#e0f5ee;--sky:#e6f6fb;--sun:#ffd469;--coral:#de6749;--line:#c4dcd9;color:var(--ink);line-height:1.5;font-size:15px;font-variant-numeric:tabular-nums;container-type:inline-size;min-width:0}
.ai-post *{box-sizing:border-box;min-width:0}
.ai-post .ai-board{display:grid;gap:12px}
.ai-post .ai-row,.ai-post .ai-slab,.ai-post .ai-cloud{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.ai-post .ai-row{justify-content:center}
.ai-post .ai-slab,.ai-post .ai-cloud{justify-content:space-between;padding:9px 12px;border-radius:14px;background:#edf6f4}
.ai-post .ai-cloud{background:#eaf6fc}
.ai-post .ai-grid,.ai-post .ai-split,.ai-post .ai-jobs{display:grid;gap:10px;align-items:stretch}
.ai-post .ai-grid{grid-template-columns:repeat(var(--n,2),minmax(0,1fr))}
.ai-post .ai-split{grid-template-columns:minmax(0,1.32fr) minmax(222px,1fr);align-items:center}
.ai-post .ai-jobs{grid-template-columns:repeat(5,minmax(0,1fr))}
.ai-post .ai-stack{display:grid;gap:8px}
.ai-post .ai-box{border:1px solid var(--line);border-radius:15px;padding:11px;background:#fff}
.ai-post .ai-help,.ai-post .ai-sub{font-size:13px;color:#4c6473}
.ai-post .ai-sub{display:block;font-weight:500}
.ai-post .ai-meter{font-size:18px;font-weight:850;letter-spacing:0}
.ai-post .ai-good{color:#086c59}
.ai-post .ai-bad{color:#a83823}
.ai-post .ai-btn{appearance:none;display:inline-flex;align-items:center;justify-content:center;gap:5px;flex-wrap:wrap;line-height:1.35;cursor:pointer;color:var(--ink);border:1.5px solid #99c3bd;border-radius:12px;background:white;box-shadow:0 3px 0 #c7dfdc;font:inherit;font-weight:700;padding:8px 12px;min-height:42px;height:auto;max-width:100%;touch-action:manipulation;white-space:normal;overflow-wrap:anywhere;transition:transform .1s,background .1s}
.ai-post .ai-btn:hover:not(:disabled){background:#e3f4f1;border-color:#107869}
.ai-post .ai-btn:active:not(:disabled){transform:translateY(2px);box-shadow:none}
.ai-post .ai-btn:focus-visible{outline:3px solid #4378b0;outline-offset:2px}
.ai-post .ai-btn:disabled{opacity:.52;cursor:default;box-shadow:none}
.ai-post .ai-btn.ai-on{background:#d7f6ed;border-color:#107869;box-shadow:0 3px 0 #75bdad;color:#075c51}
.ai-post .ai-btn.ai-go{background:var(--sea);color:#fff;border-color:#086456;box-shadow:0 3px 0 #064e45}
.ai-post .ai-btn.ai-go:hover{background:#0a6154}
.ai-post .ai-btn.ai-gold{background:#ffdf86;border-color:#d29b32;box-shadow:0 3px 0 #d8ad4f}
.ai-post .ai-btn.ai-gold:hover{background:#ffe9aa}
.ai-post .ai-btn.ai-quiet{color:#405f70;background:#f3f8fa;border-color:#bdd4dc;box-shadow:0 3px 0 #d4e4e9}
.ai-post .ai-step{display:grid;grid-template-columns:1fr 40px 46px 40px;gap:5px;align-items:center;padding:6px 8px;border-radius:13px;background:#eef6f6}
.ai-post .ai-step .ai-btn{padding:3px;font-size:21px;min-height:40px}
.ai-post .ai-step b{text-align:center}
.ai-post .ai-art{display:block;width:100%;height:auto;border-radius:16px;background:#e6f6fb}
.ai-post .ai-bar{background:#dfedea;border-radius:8px;overflow:hidden;display:flex;width:100%;height:12px}
.ai-post .ai-bar i{height:100%;display:block}
.ai-post .ai-parcel{padding:8px 2px;text-align:center;border-radius:12px;background:#f1f4f5;border:1px solid #cddedc;line-height:1.35}
.ai-post .ai-yes{background:#ddf4e9;border-color:#89c6b5;color:#066352}
.ai-post .ai-extra{background:#fff2c8;border-color:#e0b251;color:#765208}
.ai-post .ai-miss{background:#ffe4da;border-color:#ed947e;color:#a83620}
.ai-post .ai-pill{display:inline-block;margin:2px;padding:3px 7px;border-radius:7px;border:1px solid #b7d5d2;background:#edf5f5}
.ai-post .ai-pill.ai-used{background:#cef0e4;color:#075f50;border-color:#67b9a9}
.ai-post .ai-pill.ai-hot{background:#ffe3a0;color:#684300;border-color:#dca636}
.ai-post .ai-tight{gap:5px}
.ai-post .ai-cell{display:grid;gap:4px;align-content:center;justify-items:center;text-align:center}
.ai-post .ai-sheet{padding:10px 12px;background:#fff8df;border:1px dashed #c69744;border-radius:12px}
.ai-post .ai-tall{display:grid;align-content:center;text-align:center;gap:5px}
.ai-post .ai-left{text-align:left;justify-content:flex-start}
.ai-post .ai-btn.ai-left{display:block}

.ai-post .ai-nowrap{white-space:nowrap}
.ai-post .ai-wrap-next{margin-left:8px}
.ai-post.ai-eval .ai-wrap-next{display:block;margin-left:0}
.ai-post.ai-compass .ai-art{max-width:365px;justify-self:center}
.ai-post.ai-bpe .ai-cell-line{text-align:center}
.ai-post.ai-rag .ai-grid{gap:6px}
@container (max-width:660px){
.ai-post.ai-rag .ai-segment{font-size:14px;padding:5px}
}

.ai-post .ai-lines{border-bottom:1px dashed #b6d0cc;padding:4px 0}
.ai-post .ai-note{padding:8px 10px;background:#fff5ce;border-radius:10px;color:#654812}
@container (max-width:542px){
.ai-post .ai-split{grid-template-columns:1fr}
.ai-post .ai-split>.ai-art{max-width:365px;justify-self:center}
.ai-post .ai-grid.ai-wrap{grid-template-columns:repeat(2,minmax(0,1fr))}
.ai-post .ai-jobs{grid-template-columns:repeat(2,minmax(0,1fr))}
.ai-post .ai-btn{font-size:14px;padding:8px}
.ai-post .ai-board{gap:10px}
.ai-post .ai-slab,.ai-post .ai-cloud{padding:8px;gap:5px}
.ai-post .ai-step{grid-template-columns:1fr 41px 42px 41px}
.ai-post .ai-parcel{font-size:14px}
.ai-post .ai-help{font-size:13px}
.ai-post .ai-grid{gap:7px}
.ai-post .ai-stack{gap:6px}
.ai-post .ai-wrap-next{display:block;margin-left:0}
.ai-post .ai-box{padding:8px}
.ai-post .ai-sheet{padding:7px 9px}
.ai-post .ai-pill{padding:2px 4px;margin:1px}
.ai-post .ai-step{grid-template-columns:1fr 40px 38px 40px;gap:3px;padding:3px}
.ai-post .ai-step b{font-size:16px}
.ai-post .ai-btn.ai-left{padding:7px}
.ai-post .ai-art text{font-size:16px}
.ai-post.ai-route .ai-art text{font-size:19px}
.ai-post.ai-fit .ai-sheet,.ai-post.ai-loss .ai-help,.ai-post.ai-qkv .ai-split>.ai-stack:not(.ai-box)>.ai-help,.ai-post.ai-agent .ai-board>.ai-help{display:none}
.ai-post.ai-loss .ai-art{max-width:300px}
.ai-post.ai-glass .ai-parcel svg{width:34px;height:31px}
.ai-post.ai-glass .ai-parcel{padding:5px 2px}
.ai-post.ai-glass .ai-step{flex:1}
.ai-post.ai-bpe .ai-cell-line{padding:5px 1px}
.ai-post.ai-qkv .ai-box .ai-stack{gap:2px}
.ai-post.ai-qkv .ai-slab{font-size:14px}
.ai-post.ai-qkv .ai-box .ai-bar{height:9px}
.ai-post.ai-qkv .ai-sheet{font-size:14px}
.ai-post.ai-qkv .ai-box{gap:5px}
.ai-post.ai-qkv .ai-sheet .ai-sub{display:inline;margin-left:6px}
.ai-post.ai-memory .ai-sheet{font-size:13px}
.ai-post.ai-memory .ai-btn{padding:6px 4px}
.ai-post.ai-compass .ai-art{max-width:200px}
.ai-post.ai-compass .ai-lines{padding:0}
.ai-post.ai-compass .ai-stack{gap:2px;font-size:14px}
.ai-post.ai-compass .ai-bar{display:none}
.ai-post.ai-compass .ai-slab,.ai-post.ai-rag .ai-slab{display:grid;grid-template-columns:1fr 1fr;background:none;padding:0}
.ai-post.ai-compass .ai-step,.ai-post.ai-rag .ai-step{grid-template-columns:1fr 34px 25px 34px;gap:2px;padding:2px;font-size:13px}
.ai-post.ai-compass .ai-btn.ai-go,.ai-post.ai-rag .ai-slab>b{grid-column:1/-1;justify-self:center}
.ai-post.ai-rag .ai-segment{font-size:13px;padding:4px}
.ai-post.ai-rag .ai-segment b{font-weight:600;color:#426077}
.ai-post.ai-rag .ai-cloud{font-size:14px}
.ai-post.ai-agent .ai-ships .ai-btn{padding:4px;font-size:14px}
.ai-post.ai-agent .ai-lines{font-size:14px;padding:1px 0}
.ai-post.ai-agent .ai-box{gap:2px}
.ai-post.ai-agent .ai-box>b{display:none}
.ai-post.ai-agent .ai-lines{padding:0}
.ai-post.ai-agent .ai-board{gap:7px}
.ai-post.ai-eval .ai-vote-grid{grid-template-columns:repeat(4,minmax(0,1fr));gap:4px}
.ai-post.ai-eval .ai-vote-grid .ai-parcel{font-size:13px;padding:5px 0}
.ai-post.ai-eval .ai-vote-grid .ai-wrap-next{display:inline;margin-left:2px}
.ai-post.ai-eval .ai-slab{justify-content:center;font-size:14px}
.ai-post.ai-eval .ai-box{font-size:14px;gap:3px}
.ai-post.ai-eval .ai-box .ai-sub{font-size:12px}
}
@container (max-width:355px){
.ai-post.ai-agent .ai-slab,.ai-post.ai-memory .ai-slab,.ai-post.ai-ctx .ai-slab,.ai-post.ai-bpe .ai-slab{font-size:14px}
.ai-post.ai-memory .ai-pill{padding:2px 3px}
.ai-post.ai-compass .ai-art text{font-size:18px}
.ai-post.ai-bpe .ai-row{gap:6px}
.ai-post.ai-rag .ai-cloud{font-size:13px}
.ai-post.ai-rag .ai-cloud .ai-btn{padding:7px 5px}
.ai-post.ai-eval .ai-vote-grid .ai-parcel,.ai-post.ai-rag .ai-segment{font-size:12px}
}
</style>`;
const btn=(id,body,cl='',disabled=false,aria='')=>`<button type="button" class="ai-btn ${cl}" data-act="${id}" ${disabled?'disabled':''} ${aria?'aria-label="'+aria+'"':''}>${body}</button>`;
const grid=(n,s,c='')=>`<div class="ai-grid ${c}" style="--n:${n}">${s}</div>`;
const box=(s,c='')=>`<div class="ai-box ${c}">${s}</div>`;
const row=s=>`<div class="ai-row">${s}</div>`;
const slab=(s,c='ai-slab')=>`<div class="${c}">${s}</div>`;
const split=(l,r)=>`<div class="ai-split">${l}<div class="ai-stack">${r}</div></div>`;
const sub=s=>`<span class="ai-sub">${s}</span>`;
const help=s=>`<div class="ai-help">${s}</div>`;
const status=(s,ok=true)=>`<b class="${ok?'ai-good':'ai-bad'}">${s}</b>`;
const sheet=s=>`<div class="ai-sheet">${s}</div>`;
const step=(name,label,v,min,max)=>`<div class="ai-step"><span>${label}</span>${btn(name+'-','−','',v<=min,'减少'+label)}<b class="ai-meter">${v}</b>${btn(name+'+','＋','',v>=max,'增加'+label)}</div>`;
const bar=(v,color='#107869')=>`<div class="ai-bar"><i style="width:${Math.max(0,Math.min(v,100))}%;background:${color}"></i></div>`;
const tag=(s,cl='')=>`<span class="ai-pill ${cl}">${s}</span>`;
const times=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const fmt=(v,n=2)=>+v.toFixed(n), sign=x=>x>0?'+'+x:''+x, percent=x=>fmt(x*100,1)+'%';
const bad=msg=>[msg,'bad'], pass=msg=>[msg,'win'];
function board(kind,el,api,draw,act){
 el.innerHTML=css+'<section class="ai-post ai-'+kind+'"><div class="ai-board"></div></section>';
 const body=el.querySelector('.ai-board');
 let won=false;
 const render=()=>body.innerHTML=draw();
 function click(e){
  const b=e.target.closest('button[data-act]');
  if(!b||b.disabled||!body.contains(b)||won)return;
  const refocus=b.matches(':focus-visible');
  const result=act(b.dataset.act);
  const [msg,type]=Array.isArray(result)?result:[result,''];
  render();
  if(refocus){const next=[...body.querySelectorAll('button')].find(it=>it.dataset.act===b.dataset.act);if(next&&!next.disabled)next.focus({preventScroll:true})}
  if(type==='win'){won=true;api.win(msg)}
  else if(type==='bad')api.note(msg,'bad');
  else api.note(msg);
 }
 render();body.addEventListener('click',click);
 return ()=>body.removeEventListener('click',click);
}
const svg=(w,h,label,s)=>`<svg class="ai-art" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">${s}</svg>`;
const line=(x,y,X,Y,c='#b4d9df',sw=1,dash='')=>`<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-dasharray="${dash}"/>`;
const dot=(x,y,r,c='#107869')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="white" stroke-width="1.8"/>`;
const tx=(x,y,s,c='#18324a',sz=14,anchor='middle')=>`<text x="${x}" y="${y}" font-size="${sz}" font-weight="700" fill="${c}" text-anchor="${anchor}">${s}</text>`;
const cloud=(x,y,r)=>`<path transform="translate(${x} ${y}) scale(${r})" fill="#fff" d="M0 0a9 9 0 0 1 11-12a14 14 0 0 1 26-1a10 10 0 0 1 14 13z"/>`;
const isle=(x,y,ok)=>`<g transform="translate(${x} ${y})"><path d="M-18 0L-11 10L-6 9L1 17L8 9L12 11L18 0" fill="#59758a"/><ellipse rx="19" ry="6" fill="#51b899" stroke="#16796f"/><path d="M-8 1V-11H7V1" fill="#fff7d9"/><path d="M-11-10L-1-19L11-10Z" fill="${ok?'#107869':'#de6749'}"/><path d="M-3 1V-6H2V1" fill="#294a67"/><path d="M8-11V-23l10 3-10 4" fill="#ffc941" stroke="#af631c"/></g>`;
const ship=(x,y,scale=1)=>`<g transform="translate(${x} ${y}) scale(${scale})" stroke="#18324a" stroke-width="1.5" stroke-linejoin="round"><path fill="#de6749" d="M-12-6L-24-10V-4L-20 0L-24 7L-12 5Z"/><path fill="#317375" d="M-7 7L-4 13H6L10 6Z"/><ellipse rx="20" ry="10.5" fill="#ffd469"/><path d="M-19-2Q0-9 19-2L19 2Q0 7-19 2Z" fill="#fff5d3" stroke="none"/><path d="M-8-9Q-13 0-8 9M7-9Q13 0 7 9" fill="none" stroke="#ba742d"/><path fill="#de6749" stroke="none" d="M-4-3H5V3H-4z"/><path d="M-4-3L.5.5L5-3" stroke="white" fill="none"/></g>`;
const parcel=(ok,wrapped)=>`<svg width="42" height="37" viewBox="0 0 46 40" aria-hidden="true"><rect x="2" y="2" width="42" height="36" rx="8" fill="${wrapped?'#8cd9bc':'#f3d7ae'}" stroke="${wrapped?'#107869':'#b47b42'}" stroke-width="2"/><path d="M19 3h8v34h-8z" fill="#fff2ca"/><rect x="11" y="11" width="24" height="18" rx="3" fill="white"/>${tx(23,25,ok?'脆':'普',ok?'#ac3820':'#335367',14)}</svg>`;

levels.push({
 title:'顺风投递',topic:'二维向量相加',goal:'先到灯塔岛 (3, 3) 取信，再到松果岛 (7, 2) 投递。每次选一股风，括号里依次是向右、向上移动的格数。',
 lesson:'向量是一串有顺序的数。这里第一格管左右，第二格管上下，负数表示反方向。把 (2, 1) 和 (1, 2) 连起来，就按位置相加，得到 (3, 3)。AI 也用向量表示一封信，只是那里的数字描述文字特征。',
 hint:'先让飞艇向右 2、向上 1，再向右 1、向上 2。收到信后，目标比你向右 4 格、向下 1 格。',
 recap:'你把多段位移加成了一条航线。相加时各维度分别计算，这条规则同样适用于几百维的文本向量。',
 ...chapter('01-math-foundations/01-linear-algebra-intuition','Linear Algebra Intuition'),
 solve:['ne','up','down','east','east'],
 mount(el,api){
  const winds={ne:[2,1],up:[1,2],down:[2,-1],east:[1,0]}, trail=[[0,0]], pos=()=>trail[trail.length-1];
  const picked=()=>trail.some(([x,y])=>x===3&&y===3);
  const X=i=>43+58*i,Y=i=>225-47*i;
  return board('route',el,api,()=>{
   const [x,y]=pos(), got=picked();
   const scene=cloud(52,35,.85)+cloud(410,111,1.25)+cloud(276,210,.8)+times(9,i=>line(X(i),37,X(i),225)+tx(X(i),252,i))+times(5,i=>line(43,Y(i),507,Y(i))+tx(15,Y(i)+5,i))+
    trail.map(([a,b],i)=>i?line(X(trail[i-1][0]),Y(trail[i-1][1]),X(a),Y(b),'#107869',4,'6 6')+dot(X(a),Y(b),4):'').join('')+
    isle(X(3),Y(3),got)+isle(X(7),Y(2),false)+tx(X(3),Y(3)+(x===3&&y===4?38:-30),got?'已取信':'灯塔岛')+tx(X(7),Y(2)+(x===7&&y===3?38:-31),'松果岛')+ship(X(x),Y(y)-5,1.16);
   return slab(`<b>飞艇坐标　(${x}, ${y})</b>`+status(got?'已取信 · 飞往 (7, 2)':'空邮袋 · 飞往 (3, 3)')+btn('back','撤回一步','ai-quiet',trail.length===1))+
    `<div style="max-width:556px;margin:auto;width:100%">${svg(550,266,'航线图，当前坐标 '+x+'、'+y,scene)}</div>`+
    grid(4,Object.entries(winds).map(([name,[a,b]])=>btn(name,`(${sign(a)}, ${sign(b)})`)).join(''),'ai-wrap');
  },id=>{
   if(id==='back'){trail.pop();return '回到 ('+pos().join(', ')+')，再算一下到目标还差多少。'}
   const [x,y]=pos(),[a,b]=winds[id],u=x+a,v=y+b;
   if(u>8||v<0||v>4)return bad('这股风会把你带到 ('+u+', '+v+')，飞出地图了。可以撤回一步。');
   trail.push([u,v]);
   if(u===7&&v===2&&picked())return pass('投递成功！从灯塔到松果岛，你合成了位移向量 (4, −1)。');
   if(u===3&&v===3)return '邮袋装好了！向右 4 格，向下 1 格就到松果岛。';
   const [dx,dy]=picked()?[7-u,2-v]:[3-u,3-v];
   if(dx<0||(dx===0&&dy!==0))return bad('位置 ('+u+', '+v+') 已错过目标。风只向右吹，试着撤回。');
   return `(${x}, ${y}) + (${a}, ${b}) = (${u}, ${v})，还需位移 (${dx}, ${dy})。`;
  });
 }
});

levels.push({
 title:'一封信的运费',topic:'线性回归与均方误差',goal:'把运费线调到穿过 5 个金色实测点。改「起步价」能整体平移，改「每公里」能转动直线。',
 lesson:'线性回归用直线预测连续数值。预测运费 = 起步价 + 每公里单价 × 距离。每个预测值与真值之间的差就是误差。把误差分别平方再取平均，就得到均方误差，数值越小，表示这条线越符合这批记录。',
 hint:'0 公里就收 2 元，所以起步价为 2。看从 1 公里到 2 公里，运费又涨了多少。',
 recap:'你用截距 2 和斜率 2 拟合了运费。这里的数据恰好共线，现实中常有噪声，通常还需要拿新订单测试预测能力。',
 ...chapter('02-ml-fundamentals/02-linear-regression','Linear Regression'),
 solve:['b+','b+','m+'],
 mount(el,api){
  let m=1,b=0;
  const vals=[2,4,6,8,10],f=i=>m*i+b,loss=()=>vals.reduce((n,v,i)=>n+(f(i)-v)**2,0)/5;
  const X=i=>38+72*i,Y=v=>218-v*12;
  return board('fit',el,api,()=>{
   const scene=times(5,i=>line(38,Y(i*4),326,Y(i*4))+tx(20,Y(i*4)+4,i*4)+tx(X(i),239,i))+
    line(X(0),Y(b),X(4),Y(f(4)),'#107869',4)+vals.map((v,i)=>line(X(i),Y(v),X(i),Y(f(i)),'#de6749',2,'4 4')+dot(X(i),Y(f(i)),5)+dot(X(i),Y(v),7,'#e19c15')+tx(X(i),Y(v)-13,v,'#7c520d')).join('')+tx(40,15,'元','#38556c',12)+tx(361,239,'公里','#38556c',12);
   return slab('<b>运费 = '+b+' + '+m+' × 公里数</b>'+status('均方误差 '+fmt(loss()),!loss()))+
    split(svg(381,253,'金色表示实收运费，绿色表示预测费用',scene),
     sheet('昨日实收运费'+sub('距离　0　1　2　3　4 公里')+sub('实收　2　4　6　8　10 元'))+step('b','起步价',b,0,4)+step('m','每公里',m,0,3)+help('金点是实收，绿线是预测，红色虚线是两者的差距。'));
  },id=>{
   const old=loss(),v=id.endsWith('+')?1:-1;
   if(id[0]==='b')b+=v;else m+=v;
   if(loss()===0)return pass('均方误差降到了 0！按这条线预测，5 公里的运费是 12 元。');
   const answer=`误差从 ${fmt(old)} 变为 ${fmt(loss())}。`+(b!==2?'先看 0 公里的金点，起步价要和它重合。':'起步价对了！调整每公里单价，让线穿过其他金点。');
   return old<loss()?bad(answer):answer;
  });
 }
});

levels.push({
 title:'云谷降落',topic:'梯度下降与学习率',goal:'让飞艇沿损失曲线下降到谷底附近，使损失不超过 0.25。按一次学习率按钮，就沿坡度反方向更新一次。',
 lesson:'训练模型需要反复调整参数，让误差尽可能小。本关用损失 (w − 4)² 模拟，参数 w 是横坐标。梯度 2 × (w − 4) 指向局部上坡方向。每一步用 w 减去「学习率 × 梯度」。步子过大可能越过谷底，在两侧来回摆动。',
 hint:'试试学习率 0.25，它会把到谷底的水平距离缩短一半。连续用三次，就能从 0 到 3.5。',
 recap:'接近谷底时梯度也在变小，所以同一学习率产生的步子会越来越短。不同损失曲线的合适学习率并不相同。',
 ...chapter('01-math-foundations/08-optimization','Optimization'),
 solve:['mid','mid','mid'],
 mount(el,api){
  const trace=[0],L=w=>(w-4)**2,rates={low:.1,mid:.25,high:1};
  const X=w=>37+w*49,Y=w=>223-L(w)*11.4;
  return board('loss',el,api,()=>{
   const w=trace.at(-1);
   const scene=cloud(75,90,1)+cloud(290,55,1.2)+times(5,i=>line(37,223-i*45.6,429,223-i*45.6)+tx(16,228-i*45.6,i*4))+
   '<path d="M37 40.6 Q233 405.4 429 40.6 L430 232 H37Z" fill="#bae4d7"/><path d="M37 40.6 Q233 405.4 429 40.6" stroke="#107869" stroke-width="3" fill="none"/>'+
   times(9,i=>tx(X(i),248,i))+tx(233,170,'谷底  w = 4','#116355')+line(233,178,233,221,'#107869',2,'3 4')+
   trace.slice(-6).map((t,i,a)=>(i?line(X(a[i-1]),Y(a[i-1]),X(t),Y(t),'#d8673e',2,'5 4'):'')+dot(X(t),Y(t),4,'#c85834')).join('')+ship(X(w),Y(w)-17,.92);
   return slab('<b>第 '+(trace.length-1)+' 步　w = '+fmt(w,3)+'</b><b>梯度 '+fmt(2*(w-4),3)+'</b>'+status('损失 '+fmt(L(w),3),L(w)<=.25))+
    split(svg(465,260,'横轴是参数 w，纵轴是损失，谷底在 4',scene),
    help('选一次学习率，看看下一步会落在哪里。')+Object.entries(rates).map(([id,r])=>btn(id,'学习率 '+r+'　→　w = '+fmt(w-r*2*(w-4),3))).join('')+
    sheet('新 w = 旧 w − 学习率 × 梯度'));
  },id=>{
   const w=trace.at(-1),n=w-rates[id]*2*(w-4);trace.push(n);
   if(L(n)<=.25)return pass('平稳降落！损失从 16 降到 '+fmt(L(n),3)+'，更新了 '+(trace.length-1)+' 次。');
   if(id==='high')return bad('跨过了谷底！损失还是 '+fmt(L(n),3)+'。这条曲线上，学习率 1 会让你在两侧来回摆动。');
   return `w 从 ${fmt(w,3)} 到 ${fmt(n,3)}，损失从 ${fmt(L(w),3)} 降为 ${fmt(L(n),3)}。还能继续下降。`;
  });
 }
});

levels.push({
 title:'玻璃瓶专线',topic:'二分类与决策阈值',goal:'调节易碎概率的分界线，把所有标「脆」的包裹送进保护箱，最多用 5 个箱。达到或超过分界线就自动装箱。',
 lesson:'逻辑回归等分类器可以给出属于某类的概率。这里用过去已拆验的包裹练习，把这个概率与阈值比较，决定是否装箱。降低阈值能保护更多易碎品，也可能让更多普通包裹占用箱子。',
 hint:'看概率最低的易碎品，它是 45%。要兜住它，分界线必须不高于 45%，同时还要排除 38% 的普通包裹。',
 recap:'你接纳了一个误报来避免漏报。实际调阈值时，要先比较漏掉一件易碎品与多用一个箱子的代价，再用新样本复核。',
 ...chapter('02-ml-fundamentals/03-logistic-regression','Logistic Regression'),
 solve:['cut-','cut-','cut-','ship'],
 mount(el,api){
  let cut=70;
  const data=[[12,0],[25,0],[38,0],[45,1],[53,0],[66,1],[82,1],[93,1]];
  const count=()=>data.filter(([p])=>p>=cut).length,hit=()=>data.filter(([p,t])=>p>=cut&&t).length;
  return board('glass',el,api,()=>slab('<b>历史包裹 · 脆为易碎，普为普通</b>'+status('已保护 '+hit()+' / 4',hit()===4)+status('用箱 '+count()+' / 5',count()<=5))+
   grid(4,data.map(([p,t])=>{
    const on=p>=cut;
    return `<div class="ai-parcel ${on?t?'ai-yes':'ai-extra':t?'ai-miss':''}">${parcel(t,on)}<div><b>${p}%</b><span class="ai-wrap-next">${on?t?'装箱':'多装':t?'漏装':'直寄'}</span></div></div>`;
   }).join(''))+
   slab(step('cut','阈值 %',cut,10,100)+btn('ship','装箱','ai-go'))+
   help('每次调 10 个百分点。箱面标记是真实类别，数字是模型预测的易碎概率。'),id=>{
    if(id!=='ship')cut+=id==='cut-'?-10:10;
    if(hit()<4)return bad('阈值 '+cut+'% 会漏掉 '+(4-hit())+' 个易碎品。降低阈值，看看哪些包裹能被装箱。');
    if(count()>5)return bad('超出 '+(count()-5)+' 个箱子。略微提高阈值，排除低分的普通件。');
    return id==='ship'?pass('4 件易碎品全部受到保护。5 个保护箱中有 1 个用于普通包裹。'):'箱子刚好够用，全部易碎品都装好了。确认发运吧。';
  });
 }
});

levels.push({
 title:'邮戳刻字坊',topic:'BPE 子词分词',goal:'把 18 个字块压到 9 块。每轮找出现次数最多的相邻组合，刻成一枚新邮戳，并在所有地址里同时替换。',
 lesson:'分词器把文字拆成模型能处理的小块，每块称为一个 token。这里用汉字作初始单位，模拟 BPE 的训练。统计每行内部的相邻组合，把最高频的两个单位合并。新单位在下一轮仍能和邻居继续合并。',
 hint:'先把 5 对「云 + 海」合并。接下来「云海 + 岛」和「云海 + 镇」各出现 2 次，并列时选哪个都行。',
 recap:'现在同样的文字只占一半的块数，但词表多了 3 个新条目。实际系统用训练好的合并规则处理新文字，不必每封信重新统计。',
 ...chapter('10-llms-from-scratch/01-tokenizers','Tokenizers: BPE, WordPiece, SentencePiece'),
 solve:['云-海','云海-岛','云海-镇'],
 mount(el,api){
  let rows=['云海岛','云海镇','云海局','云海岛','云海镇','岛邮局'].map(x=>Array.from(x)),stamp=[];
  const total=()=>rows.flat().length;
  function pairs(){
   const map={};
   for(const a of rows)for(let i=1;i<a.length;i++){const k=a[i-1]+'-'+a[i];map[k]=(map[k]||0)+1}
   return map;
  }
  return board('bpe',el,api,()=>slab('<b>地址字块　'+total()+' / 18</b><span>新邮戳　'+(stamp.join('、')||'尚未刻制')+'</span>')+
   grid(3,rows.map(r=>box(r.map(s=>tag(s,s.length>1?'ai-used':'')).join(''),'ai-cell-line')).join(''),'ai-wrap')+
   help('每个小方框是一个词块。点下面的组合，右边数字是它在所有地址中出现的次数。')+
   row(Object.entries(pairs()).map(([k,v])=>btn(k,k.replace('-',' + ')+'　× '+v)).join('')),id=>{
    const p=pairs(),n=p[id],best=Math.max(...Object.values(p));
    if(n<best)return bad('这个组合只出现了 '+n+' 次。还有组合出现了 '+best+' 次，先刻它能省下更多字块。');
    const merged=id.replace('-','');stamp.push(merged);
    rows=rows.map(a=>{
     const next=[];
     for(let i=0;i<a.length;i++){
      if(a[i]+'-'+a[i+1]===id){next.push(merged);i++}else next.push(a[i]);
     }
     return next;
    });
    return total()<=9?pass('3 枚新邮戳让 18 块缩到 9 块，地址的字一个都没丢。'):'「'+merged+'」在 '+n+' 处合并了。现在重新数相邻组合，看看哪一对最常出现。';
  });
 }
});

levels.push({
 title:'调谐收报机',topic:'缩放点积注意力',goal:'把查询向量 Q 调到让「西港」的注意力权重达到 80%。三个港口的键 K 表示信号方向，方向越对准，权重通常越大。',
 lesson:'把查询 Q 的两个分量与各港的键 K 对应相乘再相加，叫做点积。这里把点积除以 √2，再用 softmax 把分数变成总和为 1 的权重。权重乘各港的值 V 再求和，就是这一头注意力的输出。这里用等待分钟数模拟 V。',
 hint:'西港的键是 (−1, 0)，要提高它的得分就把横向调成负数。再减少纵向对北港的关注，试试 Q = (−3, 0)。',
 recap:'注意力根据当前查询对信息加权汇总。即使西港最受关注，另外两个港口仍可影响输出。真实模型中，Q、K、V 来自学习得到的变换。',
 ...chapter('07-transformers-deep-dive/02-self-attention-from-scratch','Self-Attention from Scratch'),
 solve:['x-','x-','x-','x-','y-','y-'],
 mount(el,api){
  let x=1,y=2;
  const keys=['东港 (1, 0)','北港 (0, 1)','西港 (−1, 0)'],values=[2,8,4];
  function scores(){
   const dot=[x,y,-x],e=dot.map(a=>Math.exp(a/Math.sqrt(2))),z=e.reduce((u,v)=>u+v,0);
   return e.map((s,i)=>({p:s/z,d:dot[i],v:values[i]}));
  }
  return board('qkv',el,api,()=>{
   const s=scores();
   return slab('<b>查询 Q = ('+x+', '+y+')</b><span>加权等待 <b>'+fmt(s.reduce((n,t)=>n+t.p*t.v,0))+' 分钟</b></span>')+
    split(slab(s.map(({p,d,v},i)=>`<div class="ai-stack"><div style="display:flex;justify-content:space-between;gap:4px"><b>${keys[i]}</b><b>${percent(p)}</b></div>${bar(p*100,i===2?'#107869':'#679ac4')}${help('点积 '+d+'　·　V = '+v+' 分钟')}</div>`).join(''),'ai-stack ai-box'),
    sheet('<b>西港 ≥ 80%</b>'+sub('横向正东负西，纵向正北。'))+step('x','横向',x,-3,3)+step('y','纵向',y,-3,3)+help('Q 和 K 在同一方向时点积为正，方向相反时点积为负。'));
  },id=>{
    const before=scores()[2].p,step=id[1]==='+'?1:-1;
    if(id[0]==='x')x+=step;else y+=step;
    const p=scores()[2].p;
    if(p>=.8)return pass('西港权重达到 '+percent(p)+'。其他港口仍有份额，所以加权值与西港的 4 分钟略有差别。');
    const text='西港权重从 '+percent(before)+' 变成 '+percent(p)+'。'+(x>-3?'试着让横向更偏西。':'横向已经对准，试着压低北港的分数。');
    return p<before?bad(text):text;
  });
 }
});

levels.push({
 title:'节电电报房',topic:'推理与 KV 缓存',goal:'安排 5 封电报的处理顺序，把新算的字块总数控制在 12 以内。只缓存上一封，开头连续相同的字块能免费复用。',
 lesson:'自回归模型推理时，已算出的键和值可以保存在 KV 缓存中。这里把每个字当一个 token，假设同一模型、相同位置，只统计需要新算的 KV 组数。两封电报从头连续相同的位置可复用，分叉后即使字相同也要重新计算。',
 hint:'「云岛北港」紧接「云岛北站」只多算 1 个字。先处理带「云岛北」的两封，再处理「云岛西」，最后处理两封「海岛南」。',
 recap:'顺序优化把 20 组新计算减到了 12 组。KV 缓存以显存换计算，命中缓存后仍需读取旧信息做注意力运算，实际耗时不会按字数同比下降。',
 ...chapter('07-transformers-deep-dive/12-kv-cache-flash-attention','KV Cache, Flash Attention & Inference Optimization'),
 solve:['j0','j3','j2','j1','j4'],
 mount(el,api){
  const jobs=['云岛北港','海岛南站','云岛西站','云岛北站','海岛南港'],log=[];
  const cost=()=>log.reduce((n,j)=>n+j.c,0),cache=()=>jobs[log.at(-1)?.i]||'';
  function shared(a){let n=0;while(n<a.length&&a[n]===cache()[n])n++;return n}
  const tiles=(a,k)=>Array.from(a).map((c,i)=>tag(c,i<k?'ai-used':'')).join('');
  return board('memory',el,api,()=>slab('<b>新算 '+cost()+' / 12</b><b>已发 '+log.length+' / 5 封</b>'+btn('undo','撤回一封','ai-quiet',!log.length))+
   slab('<span>缓存　'+(cache()?tiles(cache(),4):'空')+'</span><span>已节省 '+(log.length*4-cost())+' 组计算</span>','ai-cloud')+
   help('点选电报发送，绿色字块可复用。')+
   grid(3,jobs.map((j,i)=>{
    const used=log.some(x=>x.i===i),k=shared(j);
    return btn('j'+i,'<span>'+tiles(j,used?0:k)+sub(used?'已发送':'新算 '+(j.length-k)+' 组')+'</span>','',used);
   }).join(''),'ai-wrap')+
   sheet('顺序　'+(log.map(x=>jobs[x.i]+' (+'+x.c+')').join(' → ')||'任选第一封')),id=>{
    if(id==='undo'){log.pop();return '已恢复上一封的缓存。重新安排相同开头的电报。'}
    const i=Number(id[1]),k=shared(jobs[i]);log.push({i,c:4-k});
    if(log.length===5&&cost()<=12)return pass('5 封全部发完，复用 8 组 KV，只新算了 12 组。');
    if(cost()+5-log.length>12)return bad('总数已经无法压到 12。撤回几封，让开头相同的电报排在一起。');
    return '复用 '+k+' 组，新算 '+(4-k)+' 组。两封电报开头连续相同的字越多，就越省电。';
  });
 }
});

levels.push({
 title:'有限的邮袋',topic:'上下文窗口与压缩',goal:'在 32 个词块内装入收件地址、航班和潮汐资料，生成完整回执。系统已留出问题、规则和回答的空间。',
 lesson:'上下文窗口是模型一次能容纳的信息上限。规则、对话、检索结果、当前问题和要生成的回答都算在内。历史消息可以压缩成摘要，保留任务需要的事实。这里采用预设的词块数，实际大小需要用对应模型的分词器测量。',
 hint:'已占 18 块，资料最多占 14 块。把旧对话摘要成 4 块，再加入航班表和潮汐表。节庆海报与送件无关。',
 recap:'保留有用事实并预留输出空间，才能把回执写完整。压缩上下文时要检查摘要，尤其别丢掉地址、日期和条件。',
 ...chapter('11-llm-engineering/05-context-engineering','Context Engineering'),
 solve:['history','shrink','flight','tide','write'],
 mount(el,api){
  const items={history:['旧对话','地址在云岛松巷 3 号，还有六段闲聊',10],flight:['航班表','邮艇 17 点出发',8],tide:['潮汐表','涨潮时走南港',2],poster:['节庆海报','彩灯今晚点亮',4]};
  let brief=false;const kept=new Set();
  const size=id=>id==='history'&&brief?4:items[id][2];
  const total=()=>18+[...kept].reduce((a,k)=>a+size(k),0);
  return board('ctx',el,api,()=>{
   const n=total(),ok=n<=32;
   return slab('<b>规则 4　问题 6　回答预留 8</b>'+status('共占 '+n+' / 32 块',ok))+
   '<div class="ai-bar"><i style="width:56.25%;background:#4789b1"></i><i style="width:'+Math.min(43.75,100*(n-18)/32)+'%;background:'+(ok?'#107869':'#de6749')+'"></i></div>'+
   grid(2,Object.entries(items).map(([k,[name,txt]])=>{
    const selected=kept.has(k),short=k==='history'&&brief;
    return btn(k,(selected?'已放入 · ':'＋ ')+(short?'地址摘要':name)+'　'+size(k)+' 块'+sub(short?'云岛松巷 3 号':txt),'ai-left '+(selected?'ai-on':''));
   }).join(''))+
   row(btn('shrink',brief?'恢复完整对话':'压缩旧对话','ai-gold',!kept.has('history'))+btn('write','写回执','ai-go'))+
   sheet('回执预览　'+(kept.has('flight')?'17 点':'几点？')+' 从 '+(kept.has('tide')?'南港':'哪个港？')+' 出发，送至 '+(kept.has('history')?'云岛松巷 3 号':'哪里？'));
  },id=>{
   if(id==='shrink')brief=!brief;
   else if(id!=='write'){if(kept.has(id)){kept.delete(id);if(id==='history')brief=false}else kept.add(id)}
   if(total()>32)return bad('超出 '+(total()-32)+' 块。可以压缩旧对话，或再点一次移除无关资料。');
   const missing=['history','flight','tide'].filter(k=>!kept.has(k));
   if(id==='write')return missing.length?bad('回执还缺资料，请补充'+missing.map(k=>items[k][0]).join('、')+'。'):pass('32 块刚好装满，回执包含了时间、港口和完整的收件地址。');
   return (id==='shrink'&&brief?'摘要保留了地址，省下 6 块。':'')+(missing.length?'还可放入 '+(32-total())+' 块资料。':'资料齐全，请写回执。');
  });
 }
});

levels.push({
 title:'档案罗盘',topic:'嵌入与余弦相似度',goal:'来信问「今晚的船为什么还没来？」调整查询箭头，让停航公告和风向记录排在前两名，且相似度都至少为 0.98。然后调取档案。',
 lesson:'文本嵌入把来信和档案放进同一向量空间。余弦相似度衡量两个向量的方向有多接近，夹角越小得分越接近 1。这里用「航班、退款」两个手工特征演示。实际语义检索通常由模型生成许多不易直接解释的维度。',
 hint:'两份档案的向量是 (4, 1) 和 (3, 1)。调大航班分量，再把退款分量调成 1，让查询方向接近它们。',
 recap:'长度不同的两个向量也可能拥有相同方向。对向量做归一化后，点积就等于余弦相似度。排名靠前表示方向接近，内容是否能回答问题仍需核对。',
 ...chapter('11-llm-engineering/04-embeddings','Embeddings & Vector Representations'),
 solve:['a+','a+','b-','b-','fetch'],
 mount(el,api){
  const docs=[['停航公告',4,1],['风向记录',3,1],['退票手续',1,4],['补退差额',1,3],['改签退费',2,2]];
  let x=1,y=3;
  const rank=()=>docs.map(([name,a,b],i)=>({name,a,b,i,s:(x*a+y*b)/(Math.hypot(x,y)*Math.hypot(a,b))})).sort((a,b)=>b.s-a.s||a.i-b.i);
  const X=n=>38+46*n,Y=n=>231-46*n;
  return board('compass',el,api,()=>{
   const ranked=rank(),angle=Math.atan2(-y,x)*180/Math.PI;
   const graph=times(5,i=>line(38,Y(i),255,Y(i))+line(X(i),47,X(i),231)+tx(X(i),252,i)+tx(19,Y(i)+4,i))+
   tx(43,23,'退款','#365973')+tx(277,236,'航班','#365973')+
   ranked.map(({a,b})=>line(38,231,X(a),Y(b),'#96bcbf',1.5,'5 5')).join('')+line(38,231,X(x),Y(y),'#de6749',4)+
   `<path transform="translate(${X(x)} ${Y(y)}) rotate(${angle})" fill="#de6749" d="M9 0L-12-8L-12 8Z"/>`+
   ranked.map(({a,b,i})=>dot(X(a),Y(b),6,i<2?'#107869':'#5c81aa')+tx(X(a)+12,Y(b)-9,'ABCDE'[i])).join('');
   return split(svg(302,267,'红色查询箭头指向 '+x+'、'+y,graph),'<b>档案排名　·　取前两份</b>'+ranked.map(({a,b,i,name,s},j)=>`<div class="ai-lines"><div style="display:flex;justify-content:space-between"><span>${'ABCDE'[i]} ${name} (${a},${b})</span>${(j<2?status(s.toFixed(3),i<2&&s>=.98):'<span>'+s.toFixed(3)+'</span>')}</div>${bar(s*100,j<2?'#107869':'#90b9c7')}</div>`).join(''))+
    slab(step('a','航班',x,1,4)+step('b','退款',y,1,4)+btn('fetch','调取档案','ai-go'));
  },id=>{
   if(id!=='fetch'){
    const d=id[1]==='+'?1:-1;
    if(id[0]==='a')x+=d;else y+=d;
   }
   const top=rank().slice(0,2),ok=top.every(t=>t.i<2&&t.s>=.98);
   if(id==='fetch'&&ok)return pass('两份航班资料都已找到。停航公告解释了延误，风向记录提供了原因。');
   const msg=ok?'两份资料都对准了，可以调取。':top.some(t=>t.i>=2)?'排在前面的还有退费资料。让红箭头更靠近横轴。':'找对了资料，方向还需微调。试着让航班分量是退款的三到四倍。';
   return id==='fetch'?bad(msg):msg;
  });
 }
});

levels.push({
 title:'断开的航报',topic:'检索增强生成与分块',goal:'查询「周三云岛从哪里、几点出发？」调整每段长度和相邻段的重叠量，让一段里同时出现这四项。索引最多容纳 20 块。',
 lesson:'检索增强生成（RAG）先从档案中找证据，再据此回答。切段可能把关键句拆开，适当重叠可以补救，但也会重复储存文字。这里按匹配的关键词数排序，并列取靠前的段，用固定格式从第一名中提取答案。',
 hint:'先把段长调成 4。两段共用 1 块时，起点每次前进 3 块。这样第三段就会从「周三」开始，包含完整航报。',
 recap:'切分方式能直接改变检索结果。把日期、岛名、港口与时刻留在一起，简短的证据就够回答问题。实际系统还应检查来源和时效性。',
 ...chapter('11-llm-engineering/06-rag','RAG (Retrieval-Augmented Generation)'),
 solve:['len+','over+','reply'],
 mount(el,api){
  const source='航报 摘要 周一 星岛 北港 七时 周三 云岛 西港 九时 周五 云岛 南港 十时'.split(' ');
  let len=3,over=0;
  function search(){
   let parts=[];
   for(let i=0;i<source.length;i+=len-over){
    const a=source.slice(i,i+len);
    parts.push({a,score:Number(a.includes('周三'))+Number(a.includes('云岛')),n:parts.length+1});
    if(i+len>=source.length)break;
   }
   const n=parts.reduce((t,d)=>t+d.a.length,0),top=parts.reduce((v,d)=>d.score>v.score?d:v),start=top.a.indexOf('周三');
   const answer=start>=0&&top.a[start+1]==='云岛'?top.a.slice(start+2,start+4):[];
   return {parts,n,top,answer};
  }
  return board('rag',el,api,()=>{
   const {n,top,parts,answer}=search();
   return slab(step('len','段长',len,3,5)+step('over','重叠',over,0,2)+status('索引 '+n+' / 20',n<=20))+
    help('关键词「周三」「云岛」各计 1 分。同分时取前一段。绿色标出检索到的第一名。')+
    grid(2,parts.map(({a,n:i,score})=>`<div class="ai-parcel ai-segment ${i===top.n?'ai-yes':''}"><b>第 ${i} 段 · ${score} 分</b><span class="ai-wrap-next">${a.map(t=>'<span class="ai-nowrap">'+t+'</span>').join(' ')}</span></div>`).join(''))+
    slab('<span>第 '+top.n+' 段提供　<b>'+(answer[0]||'缺港口')+' · '+(answer[1]||'缺时刻')+'</b></span>'+btn('reply','引用并回信','ai-go'),'ai-cloud');
  },id=>{
   if(id!=='reply'){
    const d=id.endsWith('+')?1:-1;
    if(id.startsWith('len'))len+=d;else over+=d;
   }
   const {n,top,answer}=search();
   if(n>20)return bad('重叠带来了重复数据，索引超出 '+(n-20)+' 块。减少重叠或改变段长。');
   if(answer.length===2)return id==='reply'?pass('已引用第 '+top.n+' 段。周三九时，云岛的船从西港出发。'):'港口、时刻都能在第 '+top.n+' 段找到，可以引用并回信。';
   const msg=len<4?'段长至少要容纳日期、岛名、港口和时刻四项。':'第一名缺少完整记录。改变重叠，让新的一段恰好以「周三」开头。';
   return id==='reply'?bad(msg):msg;
  });
 }
});

levels.push({
 title:'会停手的邮差',topic:'智能体的工具调用循环',goal:'扮演自动邮差，在 5 次操作内查到订单、找到匹配的船、装船并送达。每步先读工具返回的结果，拿到签收码后停止。',
 lesson:'智能体会反复观察结果、选择下一步并调用工具。这里用点按钮模拟一次调用。先查订单和船表，再根据实际载重和港口选船。签收码代表任务完成，应及时退出循环。步数上限能防止反复尝试耗尽资源。',
 hint:'先查订单，随后查船表。包裹重 5 千克，要到南港，能同时满足这两个条件的是青羽号。装船后派送一次，看见签收码就停止。',
 recap:'你根据上一步的结果选择后续动作，并在收到确切回执后停机。生产中的智能体也需要成功条件、预算和防重复处理机制。',
 ...chapter('14-agent-engineering/01-the-agent-loop','The Agent Loop: Observe, Think, Act'),
 solve:['order','list','load1','send','stop'],
 mount(el,api){
  const boats=[['白鹭',3,'南港'],['青羽',6,'南港'],['晨光',6,'北港']];
  let known,listed,chosen,done,log;
  function reset(){known=false;listed=false;chosen=-1;done=false;log=[]}reset();
  return board('agent',el,api,()=>{
   const capped=log.length>=5;
   return slab('<b>工具调用　'+log.length+' / 5</b>'+status(done?'已签收 · 请停机':chosen>=0?'已装船':'待派送')+btn('reset','重新执行','ai-quiet'))+
    split(box('<b>工具回报</b>'+(!log.length?sub('等待查询。先看看要送什么。'):log.map((t,i)=>'<div class="ai-lines">'+(i+1)+' · '+t+'</div>').join('')),'ai-stack'),
      grid(2,btn('order','查订单','',capped)+btn('list','查船表','',capped))+
      (listed?grid(3,boats.map(([name,kg,dest],i)=>btn('load'+i,'<span>装'+name+'号'+sub(kg+' 千克')+sub(dest)+'</span>',i===chosen?'ai-on':'',capped||done)).join(''),'ai-ships'):sheet('查船表后，可选装载工具。'))+
      grid(2,btn('send','派送','ai-gold',capped||done)+btn('stop','停止','ai-go',capped)))+
    help(capped?'已用完本轮步数，可以重新执行。':'收到签收码后，派送工具会锁定，避免重复发货。');
  },id=>{
   if(id==='reset'){reset();return '工具记录已清空。先读订单，再根据船表选船。'}
   let msg='',err=false;
   if(id==='order'){known=true;msg='订单 76 · 南港，5 千克';}
   if(id==='list'){listed=true;msg='船表已更新 · 可选 3 艘船';}
   if(id.startsWith('load')){
    const i=+id.at(-1),[name,kg,port]=boats[i];
    if(!known){msg='缺少订单，请先查询。';err=true}
    else if(port!=='南港'){msg=name+'号开往北港，目的地不符。';err=true}
    else if(kg<5){msg=name+'号少 2 千克运力。';err=true}
    else{chosen=i;msg='青羽号已装载 5 千克包裹。'}
   }
   if(id==='send'){
    if(chosen<0){msg='尚未装船，无法派送。';err=true}
    else{done=true;msg='南港已签收 · 签收码 Y76'}
   }
   if(id==='stop'){
    if(done){log.push('已停止');return pass('订单 76 的签收码是 Y76。你在第 5 步结束循环，没有重复派送。')}
    msg='还没有签收码，任务未完成。';err=true;
   }
   log.push(msg);
   if(log.length===5)return bad('已达到 5 步上限。重新执行，省下重复或无效的调用。');
   return err?bad(msg):msg+(done?'　现在停止循环。':'');
  });
 }
});

levels.push({
 title:'最后的试航',topic:'精确率、召回率与独立测试',goal:'给延误预警搭配模型和票数门槛。让验证集的精确率、召回率都达到 80%，再锁定方案，交给独立订单测试。',
 lesson:'精确率看发出的警报里有多少是真的，召回率看实际延误里有多少被发现。本关可组合三个模型的投票。在验证集上调方案，一旦选定，再用从没参与过选择的测试集检验。反复看测试结果调参会让评估偏乐观。',
 hint:'只听一个模型会漏报，有一票就报又会误报。把甲、乙、丙都打开，要求至少 2 票，让不同模型互相检查。',
 recap:'你用验证集选出了投票方案，再用独立数据评估。两个指标各有分母，不能只看总体正确率。真实系统还要观察不同场景和更长时间内的表现。',
 ...chapter('02-ml-fundamentals/09-model-evaluation','Model Evaluation'),
 solve:['m1','m2','votes+','test'],
 mount(el,api){
  const valid=['110','101','011','111','110','011','110','100','100','010','010','001','001','001','000','000'];
  const test=['111','011','101','110','100','010','010','001','000','011','000','100'];
  const active=[true,false,false];let votes=1,finished=false;
  const count=()=>active.filter(Boolean).length;
  function evaluate(data,n){
   const rows=data.map((s,i)=>{
    const v=[...s].filter((c,j)=>c==='1'&&active[j]).length;
    return {yes:v>=votes,real:i<n,v};
   });
   const tp=rows.filter(x=>x.yes&&x.real).length,total=rows.filter(x=>x.yes).length;
   return {rows,tp,total,p:total?tp/total:0,r:tp/n,n};
  }
  return board('eval',el,api,()=>{
   const {rows,tp,total,p,r,n}=finished?evaluate(test,4):evaluate(valid,6);
   return slab(row(active.map((on,i)=>btn('m'+i,'甲乙丙'[i]+' · '+(on?'开启':'关闭'),on?'ai-on':'',on&&count()===1)).join(''))+step('votes','最少票数',votes,1,count()))+
    grid(2,box(status('精确率　'+(total?percent(p):'暂无警报'),p>=.8)+bar(p*100)+sub('真警报 '+tp+' / 所有警报 '+total),'ai-stack')+box(status('召回率　'+percent(r),r>=.8)+bar(r*100)+sub('已发现 '+tp+' / 实际延误 '+n),'ai-stack'))+
    grid(8,rows.map(({real,yes,v})=>`<div class="ai-parcel ${yes?real?'ai-yes':'ai-extra':real?'ai-miss':''}"><b>${v} 票</b><span class="ai-wrap-next">${yes?real?'命中':'误报':real?'漏报':'正常'}</span></div>`).join(''),'ai-vote-grid ai-tight')+
    slab('<span>'+(finished?'独立测试集':'验证集')+'　<b>'+rows.length+'</b> 单　·　误报 '+(total-tp)+'　漏报 '+(n-tp)+'</span>'+btn('test','锁定并测试','ai-go',finished));
  },id=>{
   if(id[0]==='m'){const i=+id[1];active[i]=!active[i];votes=Math.min(votes,count())}
   if(id.startsWith('votes'))votes+=id.endsWith('+')?1:-1;
   const {tp,total,p,r,n}=evaluate(valid,6);
   if(p>=.8&&r>=.8){
    if(id==='test'){
     finished=true;const t=evaluate(test,4);
     return pass('独立测试共 12 单。精确率 '+percent(t.p)+'，召回率 '+percent(t.r)+'。你发现了 4 次延误，也多报了 1 次。');
    }
    return '两个指标都达标。现在锁定方案，看看它在新订单上的表现。';
   }
   const msg=count()<3?'还有其他模型可以提供互补信息，试着再打开一个。':r<.8?'有 '+(n-tp)+' 次延误被漏掉，试着减少所需票数。':'有 '+(total-tp)+' 次误报，试着提高所需票数。';
   return id==='test'?bad('先让两个验证指标都达到 80%。'+msg):msg;
  });
 }
});
})();
