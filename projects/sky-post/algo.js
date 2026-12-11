(() => {
  'use strict';
  const courses = [];
  const css = `
  .algo-stage{--ink:#18324a;--sea:#107869;--mint:#e0f5ee;--sun:#ffd469;--rust:#b4482a;container:cloudpost/inline-size;color:var(--ink);font:inherit;font-size:15px;line-height:1.45;letter-spacing:0;text-align:left;width:100%;font-variant-numeric:tabular-nums}
  .algo-stage *{box-sizing:border-box}
  .algo-stage p{margin:0}
  .algo-sky{min-height:68px;border-radius:16px;position:relative;display:flex;align-items:center;gap:10px;background:linear-gradient(105deg,#def5f1,#ecf8f6 60%,#c5edf4);overflow:hidden;border:1px solid #c6e8e6;padding:10px 14px}
  .algo-sky>div{flex:1;z-index:1}
  .algo-sky strong{display:block;font-weight:800;font-size:17px;color:var(--ink)}
  .algo-sky small{font-size:13px;color:#2c635f;display:block;margin-top:2px}
  .algo-art{width:31%;max-width:186px;margin:-8px -8px -9px 0;display:block;flex-shrink:0}
  .algo-block{margin:12px 0 0}
  .algo-row,.algo-rail,.algo-actions{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px}
  .algo-rail{gap:5px;justify-content:flex-start}
  .algo-actions{margin-top:12px}
  .algo-grid{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:8px;margin:12px 0 0}
  .algo-stage .algo-btn,.algo-tile{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;font:inherit;font-weight:750;text-align:center;line-height:1.38;min-height:46px;min-width:0;padding:8px;color:var(--ink);border-radius:12px;background:#fffdf7;border:1.5px solid #aec8cf;white-space:normal;appearance:none;box-shadow:0 2px 0 #d7e4e6;transition:background-color .14s}
  .algo-stage .algo-btn{cursor:pointer;touch-action:manipulation}
  .algo-stage .algo-label{font-size:12px;font-weight:600;color:#446376;display:block;line-height:1.42}
  .algo-stage .algo-big{font-size:21px;line-height:1.26}
  .algo-stage .algo-good{color:#0a584c;background:var(--mint);border-color:#6db8a7;box-shadow:0 2px 0 #bcded6}
  .algo-stage .algo-now{color:#644007;background:#ffebb3;border-color:#dba02d;box-shadow:0 2px 0 #eaca82}
  .algo-stage .algo-now .algo-label{color:#744806}
  .algo-stage .algo-dark{color:white;border-color:var(--sea);background:var(--sea);box-shadow:0 2px 0 #08574b}
  .algo-stage .algo-dark .algo-label{color:#effcf8}
  .algo-stage .algo-fog{color:#547186;background:#edf1f2;box-shadow:none;border-style:dashed;border-color:#beccd0}
  .algo-stage .algo-note{padding:9px 12px;background:#f4f7f6;border-radius:10px;color:#36556d;margin:12px 0 0;line-height:1.5;font-size:14px}
  .algo-stage .algo-btn:focus-visible{outline:3px solid #b94f2a;outline-offset:2px}
  @media(hover:hover){.algo-stage .algo-btn:hover{border-color:var(--sea);filter:brightness(.97);transform:translateY(-1px)}}
  .algo-stage .algo-btn:active{transform:translateY(2px);box-shadow:none}
  .algo-stage .algo-actions .algo-btn{padding:10px 18px}
  .algo-stage .algo-chip{display:inline-flex;align-items:center;justify-content:center;gap:3px;min-width:33px;font-size:14px;font-weight:800;line-height:1;padding:7px 8px;border-radius:8px;background:#e9eff1;border:1px solid transparent}
  .algo-stage .algo-chip.done{background:var(--mint);color:var(--sea);border-color:#9fd8c8}
  .algo-stage .algo-chip.hot{background:var(--sun);color:#67410a;border-color:#edbf57}
  .algo-stage .algo-mail{width:46px;max-width:95%;height:auto;display:block}
  .algo-stage .algo-lane{background:#f1f6f5;border-radius:12px;padding:9px;display:flex;flex-direction:column;align-items:center;gap:8px}
  .algo-stage .algo-stack{display:flex;justify-content:flex-start;flex-direction:column-reverse;align-items:center;width:100%;gap:4px;min-height:118px;border:solid #bbd1cf;border-width:0 3px 3px;border-radius:0 0 8px 8px;padding:0 0 3px}
  .algo-stage .algo-box{border-radius:5px;border:1px solid #b78736;background:#ffda87;display:block;font-weight:800;font-size:14px;line-height:23px;min-height:23px;width:87%;text-align:center;color:#563900}
  .algo-stage .algo-box:last-child{background:#ffbc65}
  .algo-stage .algo-map{position:relative;width:100%;max-width:520px;height:215px;margin:8px auto 0;border-radius:15px;background:radial-gradient(ellipse at 18% 30%,#fff,transparent 32%),linear-gradient(#edf7fb,#ebf8f4);isolation:isolate}
  .algo-stage .algo-map>svg{position:absolute;inset:0;width:100%;height:100%}
  .algo-stage .algo-map .algo-btn{position:absolute;width:54px;height:50px;min-height:40px;padding:2px;gap:0;margin:-25px 0 0 -27px;border-radius:47% 47% 42% 42%;box-shadow:0 3px 0 #96c4bd,0 6px 0 #bcdad2;font-size:18px}
  .algo-stage .algo-map .algo-btn .algo-label{font-size:11px}
  .algo-stage .algo-bars{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:6px;width:100%;height:110px}
  .algo-stage .algo-bar{width:75%;max-width:56px;background:linear-gradient(to right,#ffc866 43%,#ffecbc 43% 57%,#ffc866 57%);border:1.5px solid #b78834;border-radius:4px 4px 0 0}
  .algo-stage .algo-good .algo-bar{background:#77cab5;border-color:#449d89}
  .algo-stage .algo-meter{height:25px;border-radius:8px;background:#eaf1f2;width:100%;display:flex;gap:3px;overflow:hidden;margin-top:12px}
  .algo-stage .algo-meter i{display:block;flex:1}
  @container cloudpost (max-width:480px){
  .algo-art{width:22%}
  .algo-sky{padding:8px 10px;min-height:62px}
  .algo-sky strong{font-size:15px}
  .algo-sky small,.algo-stage .algo-note{font-size:13px}
  .algo-grid{gap:5px}
  .algo-stage .algo-btn,.algo-stage .algo-tile{padding:7px 3px;font-size:14px}
  .algo-stage .algo-chip{min-width:25px;padding:6px 5px;font-size:13px}
  .algo-stage .algo-actions .algo-btn{padding:9px 12px}
  .algo-stage .algo-big{font-size:18px}
  .algo-stage .algo-lane{padding:6px 3px}
  .algo-stage .algo-rail{gap:4px}
  .algo-stage .algo-map .algo-btn{width:46px;height:46px;margin:-23px 0 0 -23px;font-size:16px}
  .algo-stage .algo-wrap{grid-template-columns:repeat(2,minmax(0,1fr))}
  .algo-stage .algo-search{grid-template-columns:repeat(6,minmax(0,1fr))}
  }
  @container cloudpost (max-width:345px){.algo-art{display:none}.algo-stage .algo-label{font-size:11px}.algo-stage .algo-note{padding:7px 8px}.algo-stage .algo-lane{font-size:13px}}
  `;
  const art=`<svg class="algo-art" viewBox="0 0 200 76" aria-hidden="true">
  <path fill="#fff" opacity=".78" d="M2 54q0-8 11-8c1-14 20-18 25-4q13-4 15 10h-51M149 26c-2-9 9-12 16-11 5-15 21-11 23 2q12-2 13 9Z"/>
  <path d="m126 53 11 13 16 8 12-11 17-10z" fill="#637c85"/><path d="m128 53 13 4 11 16 2-17 18 4 8-9z" fill="#94b3ae"/><ellipse cx="154" cy="52" rx="29" ry="6" fill="#7bbda2"/>
  <path d="M141 52V36h22v16" stroke="#36576a" fill="#fff5d8" stroke-width="1.5"/><path d="m136 37 16-12 16 12z" fill="#e86743" stroke="#924b36" stroke-width="1.3"/><path d="M148 52V41h7v11" fill="#396373"/>
  <path d="M173 52V25" stroke="#286375" stroke-width="1.8"/><path d="m174 25 13 4-13 5z" fill="#e05e3e"/>
  <g transform="rotate(-7 85 30)" stroke="#2e5964" stroke-width="1.6" stroke-linejoin="round">
  <path d="M63 39 70 53H92L103 39" fill="none"/><path d="M66 47h28l-4 10H72z" fill="#bd6b3c"/>
  <path d="M43 28 26 14v29z" fill="#da6e51"/><path d="M34 29c23-29 79-29 96 0-15 23-66 32-96 0z" fill="#ffd46a"/>
  <path d="M34 29q48-12 96 0-48 16-96 0" fill="#fff5cd"/><path d="M57 14q-11 16 2 29M104 13q16 13 2 30" fill="none" stroke="#b88038"/>
  <rect x="70" y="21" width="25" height="17" rx="3" fill="white"/><path d="m71 23 11.5 8L94 23" fill="none"/></g>
  <path d="M46 64Q94 78 124 53" fill="none" stroke="#58a99f" stroke-width="2" stroke-dasharray="4 4"/></svg>`;
  const sky=(head,sub)=>`<div class="algo-sky"><div><strong>${head}</strong><small>${sub}</small></div>${art}</div>`;
  const big=s=>`<span class="algo-big">${s}</span>`, small=s=>`<span class="algo-label">${s}</span>`;
  const tile=(s,c='')=>`<div class="algo-tile ${c?'algo-'+c:''}">${s}</div>`;
  const b=(id,s,c='')=>`<button type="button" class="algo-btn ${c?'algo-'+c:''}" data-act="${id}">${s}</button>`;
  const note=s=>`<div class="algo-note">${s}</div>`, row=s=>`<div class="algo-actions">${s}</div>`;
  const grid=(n,arr,extra='')=>`<div class="algo-grid ${extra?'algo-'+extra:''}" style="--n:${n}">${arr.join('')}</div>`;
  const chip=(x,c='')=>`<span class="algo-chip ${c}">${x}</span>`;
  const rail=(label,arr,fn=()=>'',empty='等待中')=>`<div class="algo-block algo-rail"><b>${label}</b>${arr.length?arr.map((x,i)=>chip(x,fn(i))).join(''):small(empty)}</div>`;
  const env=(color='#fff0c5')=>`<svg viewBox="0 0 46 33" class="algo-mail" aria-hidden="true" fill="${color}" stroke="#526d73" stroke-width="1.6"><rect x="1" y="2" width="44" height="29" rx="4"/><path d="m3 29 15-14m25 14L28 15M2 5l21 15L44 5" fill="none"/><circle cx="23" cy="19" r="4" fill="#da765a" stroke="none"/></svg>`;
  const bad=s=>({bad:s}), win=s=>({win:s});
  const undo=()=>b('undo','撤销一步');
  function play(el,api,init,view,step){
    let state=init,done=false,history=[];
    function draw(){
      el.innerHTML='<style>'+css+'</style><div class="algo-stage">'+view(state)+'</div>';
    }
    function click(e){
      const target=e.target.closest('button[data-act]');
      if(!target||!el.contains(target)||done)return;
      const a=target.dataset.act;
      if(a==='undo'){
        if(!history.length){api.note('还没有可撤销的操作。','bad');return}
        state=JSON.parse(history.pop());draw();api.note('已恢复上一步的状态。');return;
      }
      const before=JSON.stringify(state);
      const r=step(state,a);
      if(r.bad){state=JSON.parse(before);api.note(r.bad,'bad');return}
      history.push(before);draw();
      if(e.detail===0){const buttons=Array.from(el.querySelectorAll('button[data-act]'));(buttons.find(x=>x.dataset.act===a)||buttons[0])?.focus({preventScroll:true});}
      if(r.win){done=true;api.win(r.win)}
      else api.note(r);
    }
    el.addEventListener('click',click);draw();
    return ()=>el.removeEventListener('click',click);
  }
  function add(source,path,level){
    courses.push({...level,source,url:'https://github.com/krahets/hello-algo/blob/e6bd76fb753374929829a9cfb1d330d4c85ad82e/docs/'+path+'.md'});
  }
  add('4.1 数组','chapter_array_and_linkedlist/array',{
    title:'星字急件', topic:'数组插入与索引',
    goal:'把「星」插在编号 2 的格子里。点旧信件让它右移一格，原有信件的相对顺序要保持不变。',
    lesson:'数组就像一排编号连续的信格，第一格编号是 0。已知编号，能直接找到对应位置。中间插入一封信时，先确认末尾有空位，再从最后一封旧信往前依次右移。若直接写进有人用的格子，原来的内容就会被覆盖。',
    hint:'尾部空格是 5，先把 4 号的「站」移过去。接着移「航」「夜」，空位到了 2 就能投递。',
    recap:'插到编号 2，右边三封信各挪了一次。最坏情况下，向数组开头插入需要移动全部 n 个元素，时间复杂度是 O(n)。',
    solve:['4','3','2','send'],
    mount(el,api){
      return play(el,api,{a:['云','海','夜','航','站',null]},s=>
        sky('新信「星」 · 目的格 2','每格只容一封信。空位会随着搬信向左移动。')+
        grid(6,s.a.map((v,i)=>v===null?tile(small('格 '+i)+big('空'),'fog'):b(i,small('格 '+i)+env(i===2?'#ffd46a':undefined)+big(v),i===2?'now':'')))+
        row(b('send','把「星」投进 2 号格','dark')+undo())+note('目标地址　云 海 星 夜 航 站'),(s,a)=>{
          if(a==='send'){
            if(s.a[2]!==null)return bad('2 号格还有「'+s.a[2]+'」。先把它右移，避免覆盖收件地址。');
            s.a[2]='星';return win('云海星夜航站收到急件！3 次搬移和 1 次写入，旧信全部保留。');
          }
          const i=Number(a);
          if(i<2)return bad('插入点之前的信可以留在原地。');
          if(i===5)return bad('已经到数组末尾。请找空位左边紧挨着的信。');
          if(s.a[i+1]!==null)return bad((i+1)+' 号格还有「'+s.a[i+1]+'」，先腾出它占用的位置。');
          s.a[i+1]=s.a[i];s.a[i]=null;
          return '「'+s.a[i+1]+'」移到 '+(i+1)+' 号格。'+(i===2?'现在可以投递新信了。':'现在 '+i+' 号格空出来了。');
        });
    }
  });
  const goalStack=[2,4,3,1];
  add('5.1 栈','chapter_stack_and_queue/stack',{
    title:'吊舱调度',topic:'栈 · 后进先出',
    goal:'货箱按 1、2、3、4 号到达。用入栈和出栈两种操作，按 2、4、3、1 号发货。',
    lesson:'吊舱只在顶部开口。每次入栈，新货箱都压在旧货箱上。出栈只能取走最上面一个。先放入 1、2，再取一次，出来的是 2，1 仍留在栈底。这种顺序也用在画图软件的撤销历史中。',
    hint:'2 号到顶就出栈，留下 1 号。再让 3 号和 4 号依次进舱，接着连续出栈。若压住急件，先撤销。',
    recap:'同一批货箱，只要改变入栈和出栈的时机，就能得到不同的发货顺序。每次只操作栈顶，常见的入栈与出栈操作是 O(1) 或均摊 O(1)。',
    solve:['in','in','out','in','in','out','out','out'],
    mount(el,api){return play(el,api,{line:[1,2,3,4],stack:[],n:0},s=>
      sky('发货顺序　2 → 4 → 3 → 1',s.n<4?'下一单要 '+goalStack[s.n]+' 号。注意顶部是否被新货箱盖住。':'全部发运')+
      rail('待入舱',s.line,i=>!i?'hot':'','已空')+
      grid(2,['<div class="algo-lane"><b>吊舱 · 顶部开口</b><div class="algo-stack">'+(s.stack.map(x=>'<span class="algo-box">'+x+' 号</span>').join('')||small('空舱'))+'</div></div>',
      '<div class="algo-lane"><b>已发出 '+s.n+' / 4</b>'+goalStack.map((x,i)=>chip((i<s.n?'已发 ':i===s.n?'下件 ':'等待 ')+x+' 号',i<s.n?'done':i===s.n?'hot':'')).join('')+'</div>'])+
      row(b('in','入栈'+(s.line.length?' · '+s.line[0]+' 号':''),'dark')+b('out','出栈发货','now')+undo()),(s,a)=>{
        if(a==='in'){
          if(!s.line.length)return bad('待入舱队列已空。检查栈顶，若顺序有误可以撤销。');
          const x=s.line.shift();s.stack.push(x);
          return x+' 号来到栈顶。'+(s.stack.slice(0,-1).includes(goalStack[s.n])?'下一单被压住了，可以撤销这次入栈。':'只有它能先出栈。');
        }
        if(!s.stack.length)return bad('空栈取不出货箱。先把待入舱的货箱放进去。');
        const top=s.stack.at(-1);
        if(top!==goalStack[s.n])return bad('栈顶是 '+top+' 号，订单要 '+goalStack[s.n]+' 号。'+(s.stack.includes(goalStack[s.n])?'它被压住了，点撤销退回。':'让后面的货箱入栈试试。'));
        s.stack.pop();s.n++;
        return s.n===4?win('分拣完成。1 号最先入栈，最后离开吊舱。'):top+' 号已出栈。现在'+(s.stack.length?'栈顶是 '+s.stack.at(-1)+' 号。':'栈空了。');
      });}
  });
  const names=['松','风','芽','海'];
  add('5.2 队列','chapter_stack_and_queue/queue',{
    title:'轮班盖邮戳',topic:'队列 · 先进先出',
    goal:'点队首的邮袋盖一个戳，再为它选择去处。还缺戳的回到队尾，盖完的直接登船。',
    lesson:'队列的入口在队尾，出口在队首，先排队的先办事。这间邮局每轮只给一袋盖一个戳，再把没办完的送回队尾。假如甲、乙各需要两次，服务顺序就是甲、乙、甲、乙。计算机也能用这种办法分配处理时间。',
    hint:'最左边是队首。先点松袋，盖完一枚仍缺一枚，选回队尾。再点风袋，戳已齐，选登船。',
    recap:'出队取走队首，入队把仍有工作的邮袋加到队尾。轮流获得一次服务，让很小的任务也有机会尽早完成。',
    solve:['0','again','1','ship','2','again','3','ship','0','ship','2','again','2','ship'],
    mount(el,api){return play(el,api,{q:[0,1,2,3],left:[2,1,3,1],done:[],log:[],hand:null},s=>
      sky('队首在左 · 每次盖一枚','盖完 '+s.log.length+' / 7 枚邮戳。先看手中的邮袋还差几枚。')+
      (s.q.length?grid(4,s.q.map(i=>b(i,env()+big(names[i]+'岛')+small('缺 '+s.left[i]+' 枚')+small('点按盖戳')))):note('队列已清空'))+
      (s.hand===null?'':row('<b>'+names[s.hand]+'岛 · '+(s.left[s.hand]?'缺 '+s.left[s.hand]+' 枚':'戳已齐')+'</b>'+b('again','回队尾','now')+b('ship','登船','dark'))) +
      rail('盖戳记录',s.log,()=> 'done','还没有邮戳')+rail('已登船',s.done,()=> 'hot','码头空闲'),(s,a)=>{
        if(s.hand!==null){
          const i=s.hand;
          if(a!=='again'&&a!=='ship')return bad('先处理手中的'+names[i]+'岛邮袋。给它选回队尾或登船。');
          if(a==='ship'&&s.left[i])return bad('还缺 '+s.left[i]+' 枚戳，先让它回队尾等待下一轮。');
          if(a==='again'&&!s.left[i])return bad('邮戳已经齐全，无需再次排队。');
          if(s.left[i])s.q.push(i);else s.done.push(names[i]);
          s.hand=null;
          return s.q.length?names[i]+'岛邮袋'+(s.left[i]?'回到队尾。':'已登船。')+'现在队首是'+names[s.q[0]]+'岛。':win('四袋邮件全部上船！只需要一枚戳的风岛邮袋最早办完。');
        }
        const i=Number(a);
        if(i!==s.q[0])return bad(names[i]+'岛还在等候。先处理左边的'+names[s.q[0]]+'岛邮袋，避免插队。');
        s.q.shift();s.log.push(names[i]);s.left[i]--;s.hand=i;
        return names[i]+'岛已盖一枚戳，'+(s.left[i]?'还差 '+s.left[i]+' 枚。':'邮戳已齐。')+'现在选它的去处。';
      });}
  });
  const emails=[9,4,10,7];
  add('6.2 哈希冲突','chapter_hashing/hash_collision',{
    title:'环形信柜',topic:'哈希冲突与线性探测',
    goal:'按邮号除以 5 的余数确定起点，点柜门试投。若已占用，逐个往右试，4 号柜之后回到 0 号。',
    lesson:'哈希函数把邮号映射到柜号。例如 14 除以 5 余 4，先去 4 号柜。不同邮号可能得到同一个起点，这叫冲突。碰到冲突时，按固定步长逐格检查，直到找到空位，这种办法叫线性探测。以后查找也要沿相同路径。',
    hint:'9 和 4 的余数都是 4。投递 4 号邮件时，先点 4 号柜确认冲突，再绕回 0 号柜。10 号邮件从 0 号柜开始。',
    recap:'有冲突时，哈希值只给出查找起点。柜子越满，连续占用的区间可能越长，查找就需要试更多次。',
    solve:['4','4','0','0','1','2'],
    mount(el,api){return play(el,api,{boxes:Array(5).fill(null),n:0,path:[],checks:0},s=>
      sky(s.n<4?'本次邮号 '+emails[s.n]+'　÷ 5 余几？':'四件已存入','首次从余数开始。碰到满柜就向右一格，4 → 0 循环。')+
      rail('投递单',emails,i=>i<s.n?'done':i===s.n?'hot':'')+
      grid(5,s.boxes.map((x,i)=>b(i,small('柜 '+i)+(x===null?big('空'):env('#e0f5ee')+big(x)),s.path.includes(i)?'now':x!==null?'good':'')))+
      rail('本件已试',s.path,()=> 'hot','还未试投')+note('共检查 '+s.checks+' 次柜门。先点起点柜，即使它已经有信。'),(s,a)=>{
        const x=emails[s.n],i=Number(a),target=(x%5+s.path.length)%5;
        if(i!==target)return bad(s.path.length?'上一柜是 '+s.path.at(-1)+'，每次只走一格。4 号之后回到 0 号。':x+' = 5 × '+Math.floor(x/5)+' + '+x%5+'，先检查余数对应的柜门。');
        s.checks++;
        if(s.boxes[i]!==null){s.path.push(i);return '冲突！'+i+' 号柜已有邮号 '+s.boxes[i]+'。保留原信，再往右试一格。'}
        s.boxes[i]=x;s.n++;s.path=[];
        return s.n===4?win('4 封信共检查了 '+s.checks+' 次柜门，绕过了 2 次冲突。'):x+' 号信已存进 '+i+' 号柜。下一封重新计算余数。';
      });}
  });
  const vault=[7,12,18,23,31,44,49,51,76,79,88],targetNum=51;
  add('10.1 二分查找','chapter_searching/binary_search',{
    title:'失踪的 51 号',topic:'二分查找与有序区间',
    goal:'信封里的邮号从左到右递增。翻开候选区间的中间一封，再选择保留左段还是右段，找出 51 号。',
    lesson:'二分查找依赖有序排列。中间邮号比目标小，它和左边所有信件就都能排除。若比目标大，同理排除右边。用左右边界编号相加再除以二，向下取整得到中间位置。每次检查最多剩下一半候选。',
    hint:'第一步翻开位置 5，读到 44，目标更大，保留右段。接着看 6 到 10 的中点。只有两个位置时先翻靠左的。',
    recap:'11 封信只翻了 4 封。候选数量每次减半，查找时间是 O(log n)。如果邮号没有排序，这种排除法就不可靠了。',
    solve:['5','R','8','L','6','R','7'],
    mount(el,api){return play(el,api,{lo:0,hi:10,front:null,opened:[]},s=>
      sky('寻找 51 号 · 已翻 '+s.opened.length+' 封','候选位置 '+s.lo+' 到 '+s.hi+'，含两端。'+(s.front===null?'点中间位置，遇到两个中点选左边。':'中间读到 '+vault[s.front]+'，目标是 51。'))+
      grid(11,vault.map((v,i)=>{
        const seen=s.opened.includes(i),out=i<s.lo||i>s.hi;
        const inside=small('位 '+i)+(seen?big(v):out?'—':env())+small(out?'排除':seen?'邮号':'翻看');
        return out?tile(inside,'fog'):b(i,inside,seen?'now':'');
      }),'search')+(s.front!==null&&vault[s.front]!==targetNum?row(b('L','保留左段','dark')+b('R','保留右段','dark')):note('位置编号印在外面，邮号藏在里面。每次只翻一封。')),(s,a)=>{
        const mid=Math.floor((s.lo+s.hi)/2),v=vault[mid];
        if(s.front===null){
          if(Number(a)!==mid)return bad('先算位置中点。('+s.lo+' + '+s.hi+') ÷ 2 向下取整得到 '+mid+'。');
          s.front=mid;s.opened.push(mid);
          return v===targetNum?win('找到了！51 号信在位置 '+mid+'，共翻开 '+s.opened.length+' 封。'):'位置 '+mid+' 的邮号是 '+v+'。目标 51 比它'+(targetNum>v?'大':'小')+'，该保留哪一段？';
        }
        if(!['L','R'].includes(a))return bad('已经读到 '+v+'，先用下方按钮选出需要保留的一段。');
        if((a==='L')!==(targetNum<v))return bad((a==='L'?'左段邮号都小于 ':'右段邮号都大于 ')+v+'，里面不可能有 51。');
        if(a==='L')s.hi=mid-1;else s.lo=mid+1;
        s.front=null;return '现在只剩 '+(s.hi-s.lo+1)+' 封候选信，再找新区间的中间位置。';
      });}
  });
  add('11.2 选择排序','chapter_sorting/selection_sort',{
    title:'码头秤台',topic:'选择排序',
    goal:'货箱要从轻到重装船。点尚未装船的最轻箱，它会与金色装船位的箱子交换。重复到全列有序。',
    lesson:'选择排序把数组分成已排好和待排序两段。每轮从右侧待排序的部分挑出最小值，换到这一段的开头，再把边界向右推一格。如果最小值已经在开头，也要确认它。最后只有一件货时，它自然就在正确位置。',
    hint:'第一轮点 2 吨，观察原先的 7 吨去了哪里。下一轮忽略已装船的绿色货箱，在余下五箱里找 3 吨。',
    recap:'每轮确定一个最终位置。即使本来就排得很好，常规选择排序仍要逐轮扫描剩余元素，比较次数约为 n²/2，时间复杂度 O(n²)。',
    solve:['3','5','5','4','4'],
    mount(el,api){return play(el,api,{v:[7,4,9,2,6,3],n:0},s=>
      sky('装船进度　'+s.n+' / 6','金色是待装船位置。每轮点剩余货箱中最轻的一箱。')+
      grid(6,s.v.map((x,i)=>b(i,'<span class="algo-bars">'+big(x)+'<span class="algo-bar" style="height:'+x*8+'px"></span></span>'+small('吨')+small(i<s.n?'已装':i===s.n?'装船位':'候选'),i<s.n?'good':i===s.n?'now':'')))+
      note('所有货箱底部对齐。数值越小，箱体越矮。'),(s,a)=>{
        const i=Number(a),v=s.v,k=s.n,m=Math.min(...v.slice(k));
        if(i<k)return bad('前 '+k+' 箱已经排好了。只看从金色位置开始的剩余货箱。');
        if(v[i]!==m)return bad(v[i]+' 吨还不够轻，余下货箱中有比它更矮的。');
        const prev=v[k];[v[i],v[k]]=[v[k],v[i]];s.n++;
        if(s.n===v.length-1){s.n++;return win('装船顺序为 '+v.join('、')+' 吨，最后一箱自动就位。')}
        return m+' 吨已装船。'+(i===k?'它正好就在装船位。':'原来的 '+prev+' 吨已交换到后面。');
      });}
  });
  add('11.6 归并排序','chapter_sorting/merge_sort',{
    title:'双港合流',topic:'归并排序 · 稳定合并',
    goal:'东西两港都已按邮号升序排好。从各港队首选一封发出，合成一个有序队列。邮号相同时西港先发。',
    lesson:'归并排序先递归地把一列拆成更短的列，再自底向上成对合并。本关练习最后的合并。每列最小的都在队首，所以只比较两个队首就够了。若西港代表原来排在前面的半列，让它在相等时先发就能保持原次序。',
    hint:'东港的 1 先发，西港的 2 紧跟。两个 5 相遇时，先选西港的 5，再选东港的 5。',
    recap:'每次取走一件，合并共 n 件只需 O(n) 时间。完整归并排序有约 log₂ n 层合并，整体为 O(n log n)。同值邮件的相对次序也得到了保留。',
    solve:['1','0','0','1','1','0','0','1'],
    mount(el,api){return play(el,api,{q:[[2,5,8,9],[1,5,6,11]],log:[]},s=>
      sky('转运带　'+s.log.length+' / 8','比较两个队首，邮号小的先走。相同则西港优先。')+
      grid(2,s.q.map((q,i)=>'<div class="algo-lane"><b>'+['西港','东港'][i]+'</b>'+(q.length?b(i,env(i?'#d6e8ff':'#fff0c5')+big('发 '+q[0]+' 号'),'now')+'<div class="algo-rail">'+(q.slice(1).map(x=>chip(x)).join('')||small('后面无信'))+'</div>':small('已发完'))+'</div>'))+
      rail('已发出',s.log,()=> 'done','等第一封信'),(s,a)=>{
        const i=Number(a),x=s.q[i][0],other=s.q[1-i][0];
        if(x>other)return bad('另一个队首是 '+other+'。先发 '+x+' 就无法保证升序了。');
        if(x===other&&i===1)return bad('邮号相同。为了保留原先的相对顺序，先发西港的这封信。');
        s.q[i].shift();s.log.push(['西','东'][i]+x);
        return s.log.length===8?win('两港合流完成！西 5 仍然排在东 5 前面。'):'取出 '+x+' 号，'+(s.q[i].length?'这个港的新队首是 '+s.q[i][0]+'。':'这个港已经清空，剩下的按顺序发出。');
      });}
  });
  function map(nodes,coords,edges,status,decor=()=>'',route=[]){
    const lines=edges.map(([a,b])=>{
      const [x,y]=coords[a],[u,v]=coords[b],active=route.includes(a+'-'+b)||route.includes(b+'-'+a);
      return '<line x1="'+x+'%" y1="'+y+'%" x2="'+u+'%" y2="'+v+'%" stroke="'+(active?'#11846f':'#82a6b0')+'" stroke-width="'+(active?5:2.5)+'"/>';
    }).join('');
    return '<div class="algo-map"><svg aria-hidden="true">'+lines+'</svg>'+nodes.map((x,i)=>{
      const [left,top]=coords[i];
      return b(i,x+small(decor(i)),status(i)).replace('<button ','<button style="left:'+left+'%;top:'+top+'%" ');
    }).join('')+'</div>';
  }
  const tree=['风','竹','光','岩','雨','月','星'],inorder=[3,1,4,0,5,2,6];
  const branches=[[0,1],[0,2],[1,3],[1,4],[2,5],[2,6]];
  add('7.2 二叉树遍历','chapter_tree/binary_tree_traversal',{
    title:'风岛分局',topic:'二叉树 · 中序遍历',
    goal:'从顶端风岛的组织图出发，按中序点亮七座分局。每棵树都要先办完整的左子树，再办自己，最后办右子树。',
    lesson:'中序遍历是一种深度优先遍历。遇到一个节点时，先沿左分支向下找。没有左孩子了，才给自己盖章。接着递归处理右子树，再返回上一级。比如竹岛的左边是岩岛，右边是雨岛，这三座岛的盖章顺序是岩、竹、雨。',
    hint:'沿左线走到底，先点岩岛。完成竹岛整棵子树后才能点风岛。右侧光岛的分局沿用相同的左、根、右规则。',
    recap:'你从最左端开始，在两个子树之间处理它们的根。普通二叉树的中序结果由结构决定。遇到二叉搜索树，中序遍历还能按键值从小到大输出。',
    solve:inorder.map(String),
    mount(el,api){return play(el,api,{v:[]},s=>
      sky('中序邮戳　'+s.v.length+' / 7','左子树 → 自己 → 右子树。未处理完左边，就先别给自己盖章。')+
      map(tree,[[50,15],[26,49],[74,49],[12,84],[38,84],[62,84],[88,84]],branches,
      i=>s.v.includes(i)?'good':'',i=>s.v.includes(i)?'第'+(s.v.indexOf(i)+1)+'站':!i?'总局':'分局')+
      rail('盖章顺序',s.v.map(i=>tree[i]),()=> 'done','沿左分支一直找到底'),(s,a)=>{
        const i=Number(a),n=s.v.length;
        const why=['从风到竹，还能继续往左到岩。','岩岛没有子节点，返回它的上一层竹岛。','竹岛处理完，先去它的右分局雨岛。','整棵左子树已经办完，回到风岛。','进入光岛的子树，先找到它的左分局月岛。','月岛办完，回到它的上级光岛。','光岛只剩最右侧的星岛。'];
        if(s.v.includes(i))return bad(tree[i]+'岛已经盖过章了。'+why[n]);
        if(i!==inorder[n])return bad('还没轮到'+tree[i]+'岛。'+why[n]);
        s.v.push(i);return n===6?win('七座分局全部盖章，风岛刚好排在左、右子树之间。'):tree[i]+'岛盖章完成。'+['回到上级分局。','再处理它的右边。','左子树已经完成。','进入右子树，先往左找。','回到这棵子树的根。','还有一个右分局。'][n];
      });}
  });
  const ports=['A','B','C','D','E','F','G'];
  const lanes=[[0,1],[0,2],[1,3],[1,4],[2,4],[2,5],[3,4],[4,6],[5,6]];
  const nearby=i=>lanes.filter(e=>e.includes(i)).map(e=>e[0]===i?e[1]:e[0]);
  function advance(s){
    while(s.q.length&&!nearby(s.q[0]).some(j=>s.dist[j]===null))s.q.shift();
  }
  function pathEdges(s){
    const edges=[];
    for(let i=6;s.parent[i]!=null;i=s.parent[i])edges.push(s.parent[i]+'-'+i);
    return edges;
  }
  add('9.3 图的遍历','chapter_graph/graph_traversal',{
    title:'雾中航线',topic:'图 · 广度优先搜索',
    goal:'从 A 发出广播。点金色岛屿直接相连的白色岛屿，把它们加入队尾。新邻居全部入队后会自动换岛，直到全图收到广播。',
    lesson:'每条航线都耗时一班。广度优先搜索用队列逐层向外扩展，先处理近处岛屿，再处理更远的。白岛首次入队时就标记，记下前一座岛和距离，避免在环路里重复访问。与当前岛直接相连的新岛，比当前岛多一班路程。',
    hint:'A 先通知 B 和 C，顺序不限。如果 B 先入队，接着由它通知 D、E。轮到 C 时，E 已经收到广播，只需再通知 F。',
    recap:'首次发现 G 时，它的距离已经是 3。队列保证近的岛屿先被展开，所以首次发现就是最少班次。若各航线耗时不同，最少班次未必最快。',
    solve:['1','2','3','4','5','6'],
    mount(el,api){return play(el,api,{q:[0],dist:[0,null,null,null,null,null,null],parent:Array(7).fill(null)},s=>
      sky(s.q.length?'当前发信岛　'+ports[s.q[0]]+' · 距 A '+s.dist[s.q[0]]+' 班':'全岛收到广播','白色待通知，绿色已发现。金色岛处理完所有白色邻居后自动出队。')+
      map(ports,[[10,50],[33,21],[33,79],[63,15],[63,50],[63,85],[90,60]],lanes,
      i=>s.q[0]===i?'now':s.dist[i]!==null?'good':'',i=>s.dist[i]===null?'未知':s.dist[i]+'班',pathEdges(s))+
      rail('待处理队列',s.q.map(i=>ports[i]),i=>!i?'hot':'done','已经清空'),(s,a)=>{
        const i=Number(a),curr=s.q[0];
        if(s.dist[i]!==null)return bad(ports[i]+' 已发现，不必重复入队。找与 '+ports[curr]+' 直连的白色岛屿。');
        if(!nearby(curr).includes(i))return bad(ports[curr]+' 与 '+ports[i]+' 没有直达航线。广播每次只能沿连线飞一班。');
        s.q.push(i);s.dist[i]=s.dist[curr]+1;s.parent[i]=curr;advance(s);
        if(!s.q.length){
          let path=['G'];for(let j=6;j!==0;){j=s.parent[j];path.unshift(ports[j])}
          return win('抵达 G 最少要 '+s.dist[6]+' 班。你找到的路线是 '+path.join(' → ')+'。');
        }
        return ports[i]+' 距 A 为 '+s.dist[curr]+' + 1 = '+s.dist[i]+' 班。'+(curr!==s.q[0]?'现在从队首 '+ports[s.q[0]]+' 继续。':'继续通知 '+ports[curr]+' 的其他白色邻居。');
      });}
  });
  const rods=['A','B','C'];
  add('12.4 汉诺塔问题','chapter_divide_and_conquer/hanota_problem',{
    title:'三座货塔',topic:'分治与递归 · 汉诺塔',
    goal:'把 A 塔三只箱子全部搬到 C 塔。先点起点塔，再点终点塔。一次搬一只顶箱，大箱不能压在小箱上面。',
    lesson:'先把任务缩小。若要把三只箱子从 A 搬到 C，先设法把上面的两只搬到 B，再把最大箱搬到 C，最后把 B 的两只搬到 C。两箱问题也能照样拆，直到只需要移动一个箱子。这个拆法就是递归。',
    hint:'先搬小箱 A → C，中箱 A → B，再把小箱 C → B，这样就能把大箱 A → C 了。最后用 A 作临时中转。',
    recap:'搬三只等于搬两只、搬大箱、再搬两只。最少步数符合 T(n) = 2T(n−1) + 1，T(1) = 1，所以三只只需 7 步。箱数每多一个，最少步数就翻倍再加一。',
    solve:['0','2','0','1','2','1','0','2','1','0','1','2','0','2'],
    mount(el,api){return play(el,api,{t:[[3,2,1],[],[]],from:null,n:0},s=>
      sky('搬运 '+s.n+' 次 · 终点 C 塔',s.from===null?'点一座塔选中顶箱。最少可以用 7 次搬完。':'已选 '+rods[s.from]+' 塔，点目标塔放下。再点原塔可取消。')+
      grid(3,s.t.map((t,i)=>b(i,rods[i]+' 塔'+(i===2?' · 终点':'')+'<span class="algo-stack">'+t.map(x=>'<span class="algo-box" style="width:'+([0,40,67,94][x])+'%">'+['','小','中','大'][x]+'</span>').join('')+'</span>'+small(s.from===i?'已选中':t.length?'顶箱可搬':'空塔'),s.from===i?'now':i===2?'good':'')))+
      row(undo())+note('把上面两只暂存在 B 塔，就能给最大箱让路。'),(s,a)=>{
        const i=Number(a),j=s.from;
        if(j===null){
          if(!s.t[i].length)return bad(rods[i]+' 塔是空的。先选一个有箱子的起点。');
          s.from=i;return '已选 '+rods[i]+' 塔的'+['','小','中','大'][s.t[i].at(-1)]+'箱，点另一座塔试着放下。';
        }
        if(j===i){s.from=null;return '已取消选中，箱子停在原地。'}
        if(s.t[i].length&&s.t[j].at(-1)>s.t[i].at(-1))return bad('这里顶上的箱子更小。仍选中原箱，尝试放到空塔或更大的箱子上。');
        const x=s.t[j].pop();s.t[i].push(x);s.from=null;s.n++;
        if(s.t[2].length===3)return win('三只货箱平稳落在 C 塔，共搬了 '+s.n+' 次。'+(s.n===7?'恰好达到最少步数！':'最少可以用 7 次。'));
        return rods[j]+' → '+rods[i]+' 已完成。'+(s.t[1].join(',')==='2,1'&&s.t[0][0]===3?'已转移两箱，最大箱可以直达 C 塔。':'每一步都只动最上面一只箱子。');
      });}
  });
  const costs=[2,5,1,3,1,2,7,2,8,1,3,2],inner=[5,6,7,9,10,11];
  function bestRoute(s){
    const path=[];
    if(s.n===inner.length)for(let i=11;i!=null;i=s.prev[i])path.unshift(i);
    return path;
  }
  add('14.3 DP 解题思路','chapter_dynamic_programming/dp_solution_pipeline',{
    title:'穿越风暴',topic:'动态规划 · 最小路径和',
    goal:'飞艇从左上飞到右下，只能向右或向下。请为金色格点选上方或左方的前一站，让累计油耗最小。首行首列已填好。',
    lesson:'每格有经过它的油耗，起点也计费。想知道到达某格的最低总油耗，只需要知道从起点到上格和左格的最低总油耗，取较小的再加本格油耗。把每个算出的最低总量存起来，后面的格子可以直接复用。首行和首列的路线唯一。',
    hint:'大号数字是到该格的最低总油耗，小字是本格费用。首个金格比较上方 7 与左方 3，点左方 3，得到 3 + 2 = 5。',
    recap:'到终点只耗 11。每格的答案都建立在已经解决的两个小问题之上。对 m 行 n 列的路线图，逐格计算一次只要 O(mn) 时间。',
    solve:['4','5','3','5','9','10'],
    mount(el,api){return play(el,api,{dp:[2,7,8,11,3,null,null,null,11,null,null,null],n:0,prev:[null,0,1,2,0,null,null,null,4,null,null,null]},s=>{
        const k=inner[s.n],path=bestRoute(s);
        return sky('最低油耗表　'+s.n+' / 6','大字是累计最低油耗，小字是本格消耗。点金格左边或上边的格子。')+
          grid(4,costs.map((fee,i)=>b(i,small((i===0?'起点 ':i===11?'终点 ':'')+'耗 '+fee)+big(s.dp[i]??(i===k?'?':'·')),
          path.includes(i)?'dark':i===k?'now':i===k-1||i===k-4?'good':s.dp[i]===null?'fog':'')))+
          note(k!=null?'比较相邻两个绿色格的累计值，选较小的，再加 '+costs[k]+'。':'深青色标出了最省油的一条完整路线。');
      },(s,a)=>{
        const i=Number(a),k=inner[s.n],l=k-1,u=k-4;
        if(i!==l&&i!==u)return bad('前一站只能是金色格正上方或正左方。点绿色格，金色格会自动填入结果。');
        const alt=i===l?u:l;
        if(s.dp[i]>s.dp[alt])return bad('到这里已耗 '+s.dp[i]+'，另一条前路只耗 '+s.dp[alt]+'。比较累计油耗，不能只看单格。');
        s.dp[k]=s.dp[i]+costs[k];s.prev[k]=i;s.n++;
        const eq=s.dp[i]+' + '+costs[k]+' = '+s.dp[k];
        return s.n===inner.length?win('终点最低油耗为 '+eq+'。跟随记录的前一站，就能还原整条航线。'):'取较小的累计油耗，'+eq+'。这个结果可供后面的格子复用。';
      });}
  });
  const bulk=[['棉花',6,30],['茶叶',3,24],['花粉',2,12],['矿盐',5,20]];
  const rate=i=>bulk[i][2]/bulk[i][1],tints=['#60aca3','#f0bd48','#d67655','#94a8c5'];
  add('15.2 分数背包问题','chapter_greedy/fractional_knapsack_problem',{
    title:'最后一班艇',topic:'贪心算法 · 分数背包',
    goal:'艇舱限重 8 吨。货物可以拆分，每点一种就尽量装满，剩余空间不足时自动分装。让总运费达到 51 金币。',
    lesson:'如果货物可以任意分装，收入与重量成正比，就看每吨能赚多少。整批收入除以整批吨数就是每吨运费。每次优先装单价最高的货，装到没有空间为止。把一吨低价货换成一吨价高的货，收入只会增加。',
    hint:'茶叶每吨 8，花粉每吨 6，棉花每吨 5，矿盐每吨 4。先装茶叶和花粉，余下 3 吨装部分棉花。',
    recap:'茶叶 24、花粉 12、半批棉花 15，合计 51。能拆分是关键条件。若每批必须整批装卸，按单价优先就未必最优了，可以考虑 0-1 背包的动态规划。',
    solve:['1','2','0'],
    mount(el,api){return play(el,api,{used:[],score:0},s=>
      sky('载重 '+s.used.length+' / 8 吨　·　'+s.score+' / 51 金币','每格一吨。按每吨运费装货。')+
      '<div class="algo-meter">'+Array.from({length:8},(_,i)=>'<i style="background:'+(tints[s.used[i]]||'#dce7ec')+'"></i>').join('')+'</div>'+
      grid(4,bulk.map(([name,w,val],i)=>{
        const n=s.used.filter(x=>x===i).length;
        return b(i,'<span style="width:56%;border-radius:3px;height:6px;background:'+tints[i]+'"></span>'+big(name)+small(w+' 吨 / '+val+' 金币')+(n?'已装 '+n+' 吨':'装入货舱'),n?'good':'');
      }),'wrap')+
      row(undo())+note(s.used.length===8&&s.score<51?'舱满，请撤销。还差 '+(51-s.score)+' 金币。':'每吨单价 = 整批运费 ÷ 吨数。'),(s,a)=>{
        const i=Number(a),[name,w]=bulk[i];
        if(s.used.length===8)return bad('货舱已满，请先撤销。可以优先装单价更高的货。');
        if(s.used.includes(i))return bad(name+'已经全部装完。试试其他货物。');
        const n=Math.min(8-s.used.length,w);
        s.used.push(...Array(n).fill(i));s.score+=n*rate(i);
        if(s.score===51)return win('满载 8 吨，收入 51 金币！最后 3 吨装了半批棉花。');
        return name+'每吨 '+rate(i)+' 金币，装 '+n+' 吨赚 '+n*rate(i)+'。'+(s.used.length===8?'未达到目标，试着撤销并优先装高单价货。':'还有 '+(8-s.used.length)+' 吨空位。');
      });}
  });
  window.COURSES=window.COURSES||{};
  window.COURSES.algo=courses;
})();
