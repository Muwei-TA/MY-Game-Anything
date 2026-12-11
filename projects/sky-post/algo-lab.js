// Each factory generates one reproducible trace. The caller owns the seed,
// controls, progress and shuffling. No state is shared between runs.
const algoLabs = (() => {
  const labs = {};
  const line = a => '[' + a.join(' ') + ']';
  const sum = a => a.reduce((s, x) => s+x, 0);
  const range = (n, start=0) => Array.from({length:n}, (_,i) => start+i);
  const asc = a => [...a].sort((x,y)=>x-y);
  const binary = n => n.toString(2).padStart(8,'0');
  function lab(id, goal, learn, hint, generate) {
    labs[id] = rng => {
      const steps = [];
      const int = (lo,hi) => lo + Math.floor(rng()*(hi-lo+1));
      const pick = a => a[int(0,a.length-1)];
      const draw = (n, source=range(9,1)) => {
        const pool = [...source];
        return range(n).map(()=>pool.splice(int(0,pool.length-1),1)[0]);
      };
      function ask(state,prompt,correct,others,why) {
        const options = [...new Set([correct,...others].map(String))];
        steps.push({state,prompt,options,why});
      }
      function num(state,prompt,value,why,alts=[value+1,value-1,value+2]) {
        ask(state,prompt,value,alts.filter(x=>x>=0),why);
      }
      generate({int,pick,draw,ask,num});
      return {goal,learn,hint,steps};
    };
  }

  // 0–5 · Run a tiny procedure by hand.
  lab(0,'开一条扫描线，按从左到右的次序找件。','数组保存编号，线性查找逐件核对，检查次数衡量工作量。','从最左一格开始计次，命中那格也要计入。',({draw,int,ask,num})=>{
    const a=draw(5), i=int(2,4), state='信柜 '+line(a)+'\n寻找 '+a[i];
    ask(state,'第一封要检查哪件？',a[0],a.slice(1),'从队首开始，不能预设编号已经排好。');
    num(state+'\n已检查 '+a[0],'到命中为止共要检查几次？',i+1,'共经过 '+line(a.slice(0,i+1))+'，包括目标本身。');
  });
  lab(1,'跟着两行示例预演取件，再核对剩余清单。','列表的 pop() 会删除并返回最后一项。','把最右一格移交给 x，再读剩下的格子。',({draw,ask})=>{
    const a=draw(4), state='bag = ['+a.join(', ')+']\nx = bag.pop()';
    ask(state,'x 收到哪个编号？',a[3],a.slice(0,3),'没有指定位置时，取走尾项。');
    ask(state+'\nx = '+a[3],'现在 print(bag) 中的编号顺序？',line(a.slice(0,3)),[line(a),line(a.slice(1))],'取出的编号从原列表消失。');
  });
  lab(2,'修复首件出库的错误报告。','调试时固定输入，分别记录预期和实际输出，找出最早的差异。','下标从 0 开始，比较被移走的是哪一端。',({draw,ask})=>{
    const a=draw(4), state='原单 '+line(a)+'\n需求　删除首件';
    ask(state,'先预测剩余清单。',line(a.slice(1)),[line(a.slice(0,-1)),line(a)],'首件 '+a[0]+' 离开，其余保持顺序。');
    ask(state+'\n实测 '+line(a.slice(0,-1)),'只改删除语句，换成哪一行？','bag.pop(0)',['bag.pop()','bag.pop(1)'],'实测丢了尾件。指定下标 0 才能删首件。');
  });
  lab(3,'把一封插队的信放回已排序的信架。','插入时从右端找位置，比新件大的旧件都右移一格。','碰到比新件小的就停。',({draw,num,ask})=>{
    const [a,b,c,d,e]=asc(draw(5)), rack=[a,b,d,e], s='信架 '+line(rack)+'\n新件 '+c;
    ask(s,'从右往左，先移动哪件？',e,[a,b,d],'最右边的 '+e+' 先给左邻让位。');
    num(s+'\n已移 '+e,'再移动几件就能插入？',1,d+' 右移后，'+b+' 比新件小，到此为止。');
    ask(s,'插入后的顺序？',line([a,b,c,d,e]),[line([a,c,b,d,e]),line([a,b,d,c,e])],'有序前缀现在多了一件。');
  });
  lab(4,'每过一道秤就更新累计重量。','累计值始终等于已经处理的所有包裹之和。','旧总量加本件，未过秤的先不计。',({draw,num})=>{
    const a=draw(4);
    a.forEach((x,i)=>num('累计 '+sum(a.slice(0,i))+' kg\n待称 '+line(a.slice(i)),'称完最左件，累计多少千克？',sum(a.slice(0,i+1)),'本次加上 '+x+' kg，余下 '+(3-i)+' 件。'));
  });
  lab(5,'同一批件换两种存法，比较查找路径。','二分查找依赖有序性。无序清单从头逐项扫描即可。','奇数长度只有一个正中位置。',({draw,ask,num})=>{
    const a=draw(5), b=asc(a), s='进站顺序 '+line(a)+'\n查 '+b[2];
    num(s,'按进站顺序从左逐件查，几次命中？',a.indexOf(b[2])+1,'目标之前每一件都要检查。');
    ask('已排序 '+line(b)+'\n查 '+b[2],'二分第一次取哪个编号？',b[2],b,'有序表先看中间，这批件一次就命中。');
  });

  // 6–11 · Complexity and recursion.
  lab(6,'为逐封扫描估算时间与占用。','耗时取决于总操作数，峰值空间取决于同时占用的格数。','同一个计数器可以反复写入。',({int,num})=>{
    const n=int(4,12), t=int(2,5), s=n+' 封，每封 '+t+' ms\n复用 1 格计数器';
    num(s,'串行处理全部邮件用多少毫秒？',n*t,'总时间是件数乘每件耗时。',[n,t,n+t,n*t+1]);
    num(s,'不计输入，计数器峰值占几格？',1,'写入 '+n+' 次也只需要同一格。',[n,0,t]);
  });
  lab(7,'接回递归计数机的返回值。','F(1)=1，F(n)=n+F(n−1)。最后调用的层先返回。','保留上一层的计算结果，再加当前层编号。',({int,num})=>{
    const n=int(3,6); let f=1;
    for(let i=2;i<=n;i++){
      num('等待返回 '+line(range(n-i+1,i).reverse())+'\nF('+(i-1)+') = '+f,'本层 F('+i+') 返回多少？',f+i,f+' + '+i+' = '+(f+i)+'，本层出栈。');
      f+=i;
    }
  });
  lab(8,'给两台分拣机加倍工作量，预测增幅。','单次扫描做 n 步，两层独立的 n 次循环做 n² 步。','代入加倍后的 n，再和原来的总步数相除。',({int,num})=>{
    const n=int(3,9), s='邮件 '+n+' → '+2*n+' 封';
    num(s+'\n甲　每封记一次','甲的新步数？',2*n,'每件恰好处理一次。',[n,n*n,4*n]);
    num(s+'\n乙　每封都扫全表（含自己）','乙的新步数？',4*n*n,'两层各增长到原来的 2 倍。',[2*n*n,n*n,2*n]);
    num('乙　'+n*n+' 步 → '+4*n*n+' 步','现在是原来的几倍？',4,'平方增长让两次翻倍相乘。',[2,8,1]);
  });
  lab(9,'排查调用栈的峰值内存。','每层递归有独立的局部变量。父调用返回前占用的空间仍在。','把当前未返回层数乘每层占用。',({int,num})=>{
    const n=int(3,7), m=int(2,5);
    for(const level of [n,n-2,1]) num('最深 '+n+' 层，每层 '+m+' 格\n已返回 '+(n-level)+' 层','当前共占几格？',level*m,'栈中还有 '+level+' 层，共 '+level*m+' 格。');
  });
  lab(10,'为重复查询核算建表成本。','索引要先建立，再用较低的单次成本换取重复查询的收益。','建表费用只收一次。',({int,num,ask})=>{
    const n=int(5,12), q=int(2,5), s=n+' 封，查询 '+q+' 次\n扫描全表和建表均需 '+n+' 步\n建表后每次查询 1 步';
    num(s,'每次都扫全表，共几步？',n*q,'每次要看 '+n+' 封。');
    num(s,'改用索引，连建表共几步？',n+q,'一次建表加上 '+q+' 次查询。');
    ask(s+'\n若只查一次','哪种步数少？','直接扫描',['建立索引','步数相同'],'一次扫描只花 '+n+' 步，建表再查多一步。');
  });
  lab(11,'滚动更新两格斐波那契计数器。','每轮同时赋值 (a,b) ← (b,a+b)，右侧用更新前的值。','先抄旧 b 到左格，再写两格旧值之和。',({int,ask})=>{
    let a=0,b=1;
    for(let i=0,n=int(2,6);i<n;i++) [a,b]=[b,a+b];
    for(let i=0;i<3;i++){
      ask('a = '+a+'　b = '+b,'前进一轮后的 [a b]？',line([b,a+b]),[line([a,a+b]),line([a+b,b]),line([b,2*b])],'旧值相加得到 '+(a+b)+'，这一项进入右格。');
      [a,b]=[b,a+b];
    }
  });

  // 12–17 · Representation.
  lab(12,'从分散的仓位恢复排队顺序。','链中每格的 next 决定逻辑次序，相邻地址不一定相连。','从头地址开始，沿箭头查下一格。',({draw,ask})=>{
    const a=draw(4), s=asc(a).map(v=>v+' → '+(a[a.indexOf(v)+1]??'空')).join('\n');
    for(const i of [0,1,2]) ask(s+'\n当前 '+a[i],'下一件在哪个地址？',a[i+1],a,'沿 '+a[i]+' 的链接转到 '+a[i+1]+'。');
  });
  lab(13,'把分拣结果写进 Java 的基本类型字段。','件数用 int，小数可用 double，开关用 boolean，单个英文字母可用 char。','按表达式的结果类型填，使用 Java 默认数字字面量。',({int,draw,ask})=>{
    const a=int(2,9), b=int(2,9), types=['int','double','boolean','char'];
    const examples=[a+' + '+b,a+' / '+b+'.0',a+' > '+b,"'"+draw(1,'SKY')[0]+"'"];
    for(const i of draw(4,range(4))) ask('字段 = '+examples[i]+';','表达式的结果类型？',types[i],types,['两个 int 相加仍为 int。','除数是 double，执行浮点除法。','比较得到真或假。','单引号括住一个英文字母。'][i]);
  });
  lab(14,'给温度探头编码一个负数。','8 位补码取负时，先翻转全部 8 位，再加 1。','只保留低 8 位。',({int,ask})=>{
    const x=int(2,31), s='目标 −'+x+'\n正值 '+binary(x);
    ask(s,'逐位取反得到？',binary(255-x),[binary(256-x),binary(x+128)],'每位 0 和 1 互换。');
    ask(s+'\n取反 '+binary(255-x),'加一后的编码？',binary(256-x),[binary(255-x),binary(254-x)],'编码的无符号值是 256 − '+x+'。');
  });
  lab(15,'测试几种 UTF-8 标签能否装入信头。','此处英文字符各占 1 字节，汉字各占 3 字节。','按码点累加，注意不计引号。',({int,num})=>{
    const a=int(1,4), b=int(1,3), label='POST'.slice(0,a)+'云海岛'.slice(0,b);
    num('标签 '+label,'标签占多少字节？',a+3*b,a+' 个英文字符加 '+b+' 个汉字。',[a+b,2*(a+b),a+3*b+1]);
    num('标签 '+label+'　'+(a+3*b)+' 字节\n追加 港','现在占多少字节？',a+3*b+3,'新增一个汉字，再留 3 字节。');
  });
  lab(16,'让 8 位有符号计数器越过正数上限，再解释读数。','该计数器只保留低 8 位。补码最高位为 1 时，无符号值减 256。','127 的下一格是 10000000。',({int,num,ask})=>{
    const n=int(120,127), m=int(9,16), t=n+m;
    num('读数 '+n+'　增加 '+m,'不考虑位宽，实际和是多少？',t,'和已经超出 127。');
    ask('低 8 位 '+binary(t)+'\n无符号值 '+t,'按补码解读的读数？',t-256,[t,127,-t],'最高位为 1，因此 '+t+' − 256 = '+(t-256)+'。');
  });
  lab(17,'用移位计数器清点标签里的 1。','最低位是除以 2 的余数。整除 2 会移走这一位。','每次只读最右一位，读完再右移。',({int,num})=>{
    let x=int(8,31), count=0;
    while(x){
      const bit=x%2;
      num('剩余 '+x.toString(2)+'\n已数 '+count+' 个 1','再读一位，累计多少个 1？',count+bit,'最低位是 '+bit+'，将它加进计数器。');
      x=Math.floor(x/2); count+=bit;
    }
  });

  // 18–23 · Arrays and lists.
  lab(18,'定位连续信柜，再反查下标。','数组从 0 开始编号。地址等于首址加下标乘格宽。','地址之差除以格宽，得到相隔的格数。',({int,pick,num})=>{
    const base=100*int(1,5), w=pick([2,4,8]), i=int(1,4), j=int(5,9), s='首址 '+base+'　每格 '+w+' 字节';
    num(s,'下标 '+i+' 的地址？',base+i*w,'跳过 '+i+' 格，共 '+i*w+' 字节。',[base+i,base+(i+1)*w,base+(i-1)*w]);
    num(s,'地址 '+(base+j*w)+' 对应哪个下标？',j,'地址差 '+j*w+' 除以 '+w+' 得 '+j+'。');
  });
  lab(19,'在单链表的中段插入一座新站。','没有临时变量时，先把旧后继记到新站，再改旧链接。','先接后半段，避免断链。',({draw,ask})=>{
    const [a,b,c,x]=draw(4,'ABCDE'), s=a+' → '+b+' → '+c+'\n把 '+x+' 插到 '+b+' 后面';
    ask(s,'先让 '+x+'.next 指向哪里？',c,[a,b,'空'],'把 '+b+' 原先的后继保存到 '+x+'。');
    ask(s+'\n'+x+' → '+c,'再修改谁的 next 指向 '+x+'？',b,[a,c,x],'新链为 '+[a,b,x,c].join(' → ')+'。');
  });
  lab(20,'连续追加运单，在必要时扩容。','仅当下一次写入越过容量时扩两倍。','满表本身仍能容纳已有元素。',({pick,num})=>{
    let c=pick([2,4,8]), n=c-1;
    for(let i=0;i<3;i++){
      const next=n===c?2*c:c;
      num('已用 '+n+' / '+c,'再追加一件后的容量？',next,n===c?'先扩到 '+next+' 格再写入。':'空格足够，无需搬迁。',[c,2*c,c*4,n+1]);
      n++; c=next;
    }
  });
  lab(21,'追踪只有一块的缓存。','块宽为 4，编号从 0 起按 0–3、4–7 等对齐。换块会挤掉上一块。','把访问编号整除 4，和缓存块号比较。',({int,pick,ask})=>{
    const a=int(0,3)*4, b=a+4, path=[a+1,a+2,pick([a+3,b]),b+2,a];
    let cache=-1;
    for(const x of path){
      const block=Math.floor(x/4);
      ask('缓存 '+(cache<0?'空':cache*4+'–'+(cache*4+3))+'\n读取 '+x,'此次访问？',block===cache?'命中':'未命中',['命中','未命中'],'读取后缓存为 '+block*4+'–'+(block*4+3)+'。');
      cache=block;
    }
  });
  lab(22,'对比删除同一件时两种信架的改动量。','紧凑数组要补齐缺口，单链表若已知前驱只用改一条链接。','只数实际移动或改写，不计查找和释放。',({int,num})=>{
    const n=int(6,9), i=int(1,3), s=n+' 件，删下标 '+i+'（从 0 起）';
    num(s,'紧凑数组要左移多少件？',n-i-1,'被删位置后面的邮件全部左移。');
    num(s+'\n单链表，已知前驱','为跳过该件，要改写几条链接？',1,'令前驱直接指向下一件即可。',[0,2,n-i-1]);
  });
  lab(23,'为十进制运单号加一。','一格只能写一个数字，逢十向左进一。','从个位开始，加到 10 就写 0。',({int,ask})=>{
    const a=[int(1,8),9,9];
    for(let i=2;i>=0;i--){
      const d=a[i], digit=(d+1)%10;
      ask(line(a)+'\n第 '+(i+1)+' 格收到进位 1','写入哪一位数字？',digit,[d,1,0],'本格和为 '+(d+1)+(digit?'，进位结束。':'，再向左进一。'));
      a[i]=digit;
    }
  });

  // 24–33 · Stack, queue and hashing.
  lab(24,'用撤销栈还原编辑历史。','栈从同一端压入和弹出，最后压入的先弹。','右端为栈顶。',({draw,ask})=>{
    const [a,b,c,d]=draw(4), stack=[a,b,c];
    for(const x of [0,d,0,0]){
      if(x){
        ask('栈底 '+line(stack)+' 顶\n新操作 '+x,'记录操作后栈的内容？',line([...stack,x]),[line([x,...stack]),line(stack)],'新操作压在栈顶。');
        stack.push(x);
      }
      else {
        ask('栈底 '+line(stack)+' 顶','下一次撤销移走哪件？',stack.at(-1),[a,b,c,d],'移走最右件，余下 '+line(stack.slice(0,-1))+'。');
        stack.pop();
      }
    }
  });
  lab(25,'在环形队列里完成三次出入库。','队尾空位是 (队首+长度) 对容量取余。出队只移动队首。','格号从 0 起，越过末格就从头算。',({int,num})=>{
    const cap=int(5,8), first=int(cap-2,cap-1), s='容量 '+cap+'　首格 '+first, tail=(first+2)%cap, front=(first+1)%cap;
    num(s+'　长度 2','新件写到第几号格？',tail,'队首加 2 再取余，写入 '+tail+' 号格。',[0,1,2,first]);
    num(s+'　长度 3','发走队首后，谁是新首格？',front,'队首前进一格，更新为 '+front+'。',[0,1,first,front+1>=cap?2:front+1]);
    num('容量 '+cap+'　首格 '+front+'　长度 2','再入一件，写到几号格？',tail+1,'出队没有移动队尾，下一个空位仍在 '+(tail+1)+'。');
  });
  lab(26,'从双端传送带按调度令取件。','左为首，右为尾。两端都可插入或删除。','先确认指令操作哪一端。',({draw,pick,ask})=>{
    const a=draw(5);
    for(let i=0;i<3;i++){
      const head=pick([true,false]), x=head?a[0]:a.at(-1);
      ask('首 '+line(a)+' 尾','从队'+(head?'首':'尾')+'取，得到哪件？',x,a,'从'+(head?'左':'右')+'端移走 '+x+'。');
      head?a.shift():a.pop();
    }
  });
  lab(27,'用同一批件对照先进先出和后进先出。','队列取最早到的件，栈取最近到的件。','两套容器各自独立出库。',({draw,ask})=>{
    const a=draw(4), s='依次到达 '+line(a);
    ask(s,'队列连续取两件，取出顺序？',line(a.slice(0,2)),[line(a.slice(2).reverse()),line(a.slice(0,2).reverse())],'队首向右移动，先到先走。');
    ask(s,'另用空栈接收，再弹两件，顺序？',line(a.slice(2).reverse()),[line(a.slice(0,2)),line(a.slice(2))],'从最后一件开始，倒着弹。');
  });
  lab(28,'用栈补完嵌套封签。','遇到左括号就压栈。右括号要配最近一个未闭合的左括号。','从栈顶往下依次封口。',({pick,ask})=>{
    const pairs={'(':')','[':']','{':'}'}, a=range(3).map(()=>pick(Object.keys(pairs)));
    let seq=a.join('');
    while(a.length){
      const c=pairs[a.pop()];
      ask('封签 '+seq+'…','下一枚右括号？',c,Object.values(pairs),'抵消最内层后，待闭合 '+a.length+' 层。');
      seq+=c;
    }
  });
  lab(29,'更新同号地址，随后撤单。','同键写入覆盖旧值，删除后查这个键会得到缺失标记。','查完整键，忽略其他键的改动。',({draw,ask})=>{
    const [a,b]=draw(2), [x,y,z]=draw(3,'东南西北'), s=a+' → '+x+'　'+b+' → '+y+'\n写入 '+a+' → '+z, choices=[x,y,z,'缺失'];
    ask(s,'查 '+a+' 得到？',z,choices,'新地址覆盖同号的旧记录。');
    ask(s+'\n删除 '+b,'查 '+b+' 得到？','缺失',choices,'键 '+b+' 已移除。');
    ask(s+'\n删除 '+b,'此时查 '+a+' 呢？',z,choices,'另一个键被删除，'+a+' 不受影响。');
  });
  lab(30,'在链式哈希表里找出冲突件。','键除以桶数取余得到桶号。桶内从左向右逐一比较完整键。','相同桶号仍可能对应不同编号。',({int,num})=>{
    const m=int(3,6), b=int(0,m-1), a=range(4,1).map(x=>b+x*m), i=int(1,3);
    num('桶数 '+m+'　查找 '+a[i],'打开几号桶？',b,a[i]+' 除以 '+m+' 余 '+b+'。',range(m));
    num('桶 '+b+'　'+line(a)+'\n查找 '+a[i],'桶内一共比较几次命中？',i+1,'按链顺序比较到 '+a[i]+' 才能确认。',[1,2,3,4]);
  });
  lab(31,'逐位滚动计算邮编哈希。','从 h = 0 起，读一位 d 就更新 h = (3h + d) % 7。','每轮要用上一轮取余后的结果。',({int,num})=>{
    const code=String(int(100,999)); let h=0;
    for(const d of code){
      const t=3*h+Number(d);
      num('邮编 '+code+'\n旧 h = '+h+'　读入 '+d,'更新后的 h？',t%7,t+' 除以 7 余 '+t%7+'。',[(t+1)%7,(t+3)%7,(t+6)%7]);
      h=t%7;
    }
  });
  lab(32,'把冲突链搬进两倍大的新表。','扩容后每个键按新桶数取余，原先同桶的记录可能分离。','旧桶号也可能恰好仍是新桶号。',({int,num})=>{
    const m=int(3,6), b=int(0,m-1);
    for(const k of [b+m,b+m*2,b+m*3]) num('容量 '+m+' → '+2*m+'\n旧桶 '+b+'　键 '+k,'新桶号？',k%(2*m),'用 '+k+' 对 '+2*m+' 取余。',[b,b+m,(b+1)%m]);
  });
  lab(33,'用频次表核销乱序印章。','每用掉一个字母就扣减对应计数。扣到负数说明超额。','同一字母多次出现要逐个扣。',({draw,pick,ask})=>{
    const [a,b]=draw(2,'ACDHK'), n=pick([2,3]), original=a.repeat(n)+b;
    for(const tag of [b+a.repeat(n),b+b+a.repeat(n-1),a.repeat(n)+pick([a,b])]){
      const ok=tag.split(b).length===2;
      ask('原签 '+original+'\n独立副本 '+tag,'忽略顺序，能完全核销吗？',ok?'放行':'退回',['放行','退回'],ok?'每个字母用量都吻合。':b+' 应恰好出现一次。');
    }
  });

  // 34–45 · Trees and heaps.
  lab(34,'在分局树里逆向追溯一封信。','从任意非根节点上行，都有唯一的直属父节点。深度按边数计。','沿箭头反向走，每跳加一。',({draw,num,ask})=>{
    const [a,b,c,d,e]=draw(5,'ABCDEFG'), s=a+' → '+b+'、'+c+'\n'+b+' → '+d+'、'+e;
    ask(s,'从 '+e+' 上报，第一站？',b,[a,c,d],'直属上级是 '+b+'，同级 '+d+' 无需转交。');
    ask(s,'再往上报到哪里？',a,[b,c,d],'到达根节点 '+a+'。');
    num(s,'出发站 '+e+' 的深度？',2,'路径跨越两条边。');
  });
  lab(35,'排好后序交账的站点。','每棵子树内部先左后右，最后访问该子树根。','子树交完账才能向上汇总。',({draw,ask})=>{
    const v=draw(5,'ABCDEFG'),[a,b,c,d,e]=v, s=a+' 左 '+b+' 右 '+c+'\n'+b+' 左 '+d+' 右 '+e, seq=[d,e,b,c,a];
    seq.forEach((x,i)=>ask(s+'\n已交 '+line(seq.slice(0,i)),'下一站？',x,v,'第 '+(i+1)+' 站是 '+x+(i===2||i===4?'，两边都已完成。':'，叶子直接交账。')));
  });
  lab(36,'沿数组表示的树定位孙节点。','下标从 0 起，左孩子为 2i+1，右孩子为 2i+2。','缺失位置也占一格。',({int,pick,num})=>{
    let i=int(1,4);
    for(let j=0;j<2;j++){
      const side=pick([1,2]), next=2*i+side;
      num('当前下标 '+i,'进入'+(side===1?'左':'右')+'子树，下标变为？',next,'2 × '+i+' + '+side+' = '+next,[2*i,2*i+1,2*i+2,i+side]);
      i=next;
    }
  });
  lab(37,'将新键沿搜索树插入首个空位。','键值较小走左，较大走右，无重复键。','每走一层都与当前节点重新比较。',({draw,pick,ask})=>{
    const a=asc(draw(7)), key=pick([a[0],a[2],a[4],a[6]]), root=a[3], child=key<root?a[1]:a[5];
    for(const x of [root,child])ask('根 '+root+'　左 '+a[1]+'　右 '+a[5]+'\n插入 '+key+'　当前 '+x,'从这里往哪边？',key<x?'左':'右',['左','右'],key+(key<x?' 小于 ':' 大于 ')+x+(x===root?'，继续比较。':'，对应空位可以挂接。'));
  });
  lab(38,'用两次旋转修复折线失衡。','左右型先左旋左孩子再右旋根。右左型方向相反。','先把折线拉直，再让中间大小的键升到根。',({draw,pick,ask})=>{
    const a=asc(draw(3)), left=pick([true,false]), [x,y,z]=left?[a[2],a[0],a[1]]:[a[0],a[2],a[1]];
    ask('插入 '+line([x,y,z])+'\n根 '+x+'　孩子 '+y,'先怎样旋转孩子 '+y+'？',left?'左旋':'右旋',['左旋','右旋'],'先提升 '+z+'，把路径变为同向。');
    ask('根 '+x+' → '+z+' → '+y,'接着怎样旋转根 '+x+'？',left?'右旋':'左旋',['左旋','右旋'],'提升 '+z+'，两边各留一个叶子。');
    ask('原始序列 '+line([x,y,z]),'最终根键？',z,[x,y],'中间大小的键正好隔开两侧。');
  });
  lab(39,'核验搜索树祖先范围。','进入左子树会收紧上界，进入右子树会抬高下界。键不能重复。','同时满足祖先和父节点两道约束。',({draw,ask})=>{
    const [a,b,c,d,e]=asc(draw(5)), s='根 '+d+'　左孩子 '+b+'\n填 '+b+' 的右孩子';
    ask(s,'该位置允许哪个键？',c,[a,b,d,e],'必须大于 '+b+' 且小于 '+d+'。');
    ask(s+'\n若填 '+e,'哪条规则首先排除它？','根的左子树上界',['父节点的右子树下界','重复键'],'虽然大于 '+b+'，它也超过了祖先 '+d+'。');
  });
  lab(40,'用中序序列找第 k 小的包裹。','搜索树中序遍历顺序是左子树、根、右子树，所得键递增。','名次从 1 起算。',({draw,int,ask})=>{
    const a=asc(draw(5)),[u,v,w,x,y]=a, s='根 '+x+' 左 '+v+' 右 '+y+'\n'+v+' 左 '+u+' 右 '+w, k=int(2,4);
    ask(s,'先访问哪个键？',u,a,'一路向左到最小值 '+u+'。');
    ask(s+'\n已访问 '+line(a.slice(0,k-1)),'第 '+k+' 小是？',a[k-1],a,'中序次序为 '+line(a)+'。');
  });
  lab(41,'从大顶堆取走最大件并下沉。','先将末件移至根，再与更大的孩子交换，直到恢复堆序。','按数组从上到下、从左到右看堆。',({draw,ask})=>{
    const [a,b,c,d,e]=asc(draw(5)), heap=[e,d,c,b,a];
    ask('大顶堆 '+line(heap)+'\n发走 '+e,'用哪件暂补根？',a,[b,c,d],'取末件 '+a+' 补位，保持完全二叉树形状。');
    ask('大顶堆 '+line([a,d,c,b]),'新根先与谁交换？',d,[b,c],'两个孩子里 '+d+' 较大。');
    ask('大顶堆 '+line([d,a,c,b]),'下沉的 '+a+' 再跟谁交换？',b,[c,d],'唯一孩子 '+b+' 仍更大。最终为 '+line([d,b,c,a])+'。');
  });
  lab(42,'从最后一个非叶节点开始建大顶堆。','数组下标从 0 起。最后非叶在 ⌊n/2⌋−1，依次向前处理。','下沉时和最大的孩子交换。',({draw,num,ask})=>{
    const [a,b,c,d,e]=asc(draw(5)), s=line([a,b,c,d,e]);
    num(s,'从哪个下标开始下沉？',1,'5 整除 2 后减 1 得 1。');
    ask(s+'\n处理下标 1','把哪个键提升到这里？',e,[a,b,c,d],'子节点 '+d+' 和 '+e+' 中选择较大的。');
    ask(line([a,e,c,d,b])+'\n处理下标 0','根完成全部下沉后数组？',line([e,d,c,a,b]),[line([e,a,c,d,b]),line([c,e,a,d,b])],'原根先换 '+e+' 再换 '+d+'，到叶子停止。');
  });
  lab(43,'用容量 2 的小顶堆保留最重的两件。','堆顶是入围门槛，比它重的才替换。','每来一件，取三者中最大的两个，较小者放在根。',({draw,ask})=>{
    const a=draw(6); let heap=asc(a.slice(0,2));
    for(const x of a.slice(2)){
      const next=asc([...heap,x]).slice(1);
      ask('小顶堆 '+line(heap)+'\n新件 '+x,'处理后堆顶是多少？',next[0],[...heap,x],'入围的是 '+line(next)+'，堆顶为较轻的一件。');
      heap=next;
    }
  });
  lab(44,'沿父子关系排查小顶堆。','父键不能大于孩子，兄弟之间没有大小限制。','依次检查下标 0 的两个孩子，再看下标 1 的孩子。',({draw,pick,ask})=>{
    const [a,b,c,d,e]=asc(draw(5)), heap=pick([[a,c,b,d,e],[a,d,c,b,e],[b,a,c,d,e]]);
    for(const i of [0,1]){
      const kids=heap.slice(2*i+1,2*i+3), bad=kids.filter(v=>v<heap[i]);
      ask('数组 '+line(heap)+'\n只查父键 '+heap[i],'哪个孩子破坏堆序？',bad[0]??'都没有',[...kids,'都没有'],'孩子是 '+line(kids)+(bad.length?'，'+bad[0]+' 更小。':'，都不小于父键。'));
    }
  });
  lab(45,'重复重量也占名额，跟踪第三大。','保留最大的三件，按从轻到重展示入围名单。','更新后取入围名单最轻的一件。',({draw,ask})=>{
    const [a,b,c,d,e]=asc(draw(5)); let retained=[a,c,e];
    for(const x of [e,b,d]){
      const next=asc([...retained,x]).slice(1);
      ask('入围 '+line(retained)+'\n新件 '+x,'现在的第三大？',next[0],[a,b,c,d,e],'新名单 '+line(next)+'。重复件分别保留。');
      retained=next;
    }
  });

  // 46–50 · Graphs.
  lab(46,'盘点单向航线的出入度。','出发一次贡献一个出度，到达一次贡献一个入度。','查看箭头方向，最后按边数复核。',({draw,pick,num})=>{
    const [a,b,c,d]=draw(4,'ABCDE'), edges=[[a,b],[c,b],[b,d],[d,a]];
    if(pick([true,false]))edges.push([b,c]);
    if(pick([true,false]))edges.push([d,b]);
    const s=edges.map(([x,y])=>x+' → '+y).join('\n');
    const sources=edges.filter(e=>e[1]===b).map(e=>e[0]), dest=edges.filter(e=>e[0]===b).map(e=>e[1]);
    num(s,b+' 的入度？',sources.length,'从 '+line(sources)+' 各收到一条航线。');
    num(s,b+' 的出度？',dest.length,'发往 '+line(dest)+'。');
    num(s,'全图入度之和？',edges.length,'每条边贡献一次到达，共 '+edges.length+' 条边。');
  });
  lab(47,'维护无向航网的邻接矩阵。','双向通航用一对镜像的 1 表示。没有自环，主对角线为 0。','行列都按屏幕给定顺序。',({draw,ask})=>{
    const nodes=draw(3,'ABCDE'), [a,b,c]=nodes, order=draw(3,nodes);
    const row=neighbours=>order.map(x=>Number(neighbours.includes(x))).join(' ');
    const s='行列顺序 '+order.join(' ')+'\n已有 '+a+'—'+b+'、'+b+'—'+c;
    ask(s+'\n新增 '+a+'—'+c,a+' 行更新为？',row([b,c]),[row([b]),row(nodes),row([a,c])],'把 '+c+' 所在的列也置为 1，保留对角线上的 0。');
    ask(s+'\n新增 '+a+'—'+c+'，再撤 '+b+'—'+c,c+' 行更新为？',row([a]),[row([a,b]),row([b]),row([c])],'镜像位置同步更新，'+c+' 只连 '+a+'。');
  });
  lab(48,'按邻接表顺序进行深度优先巡查。','沿首个未访问邻居深入，走到尽头就退回。到站即标记。','回到旧站不算首次访问。',({draw,ask})=>{
    const v=draw(5,'ABCDE'), [a,b,c,d,e]=v, graph=a+' → '+b+'、'+c+'\n'+b+' → '+d+'　'+d+' → '+a+'\n'+c+' → '+e, order=[a,b,d,c,e];
    order.slice(1).forEach((x,i)=>ask(graph+'\n已访 '+line(order.slice(0,i+1)),'下一个首次到达的站？',x,v,i===2?'环路通向已访站。退回 '+a+'，再向 '+c+' 走。':'沿未访问的下一条边到 '+x+'。'));
  });
  lab(49,'给稀疏航网计算两套存储规模。','无向图邻接矩阵为 n×n，邻接表中每条边被登记两次。','忽略行头等管理空间，数格子或邻居项。',({int,num})=>{
    const n=int(5,9), m=int(n-1,n+2), s=n+' 站　'+m+' 条双向边';
    num(s,'完整邻接矩阵有多少格？',n*n,'行和列各代表全部站点。',[n,2*m,m,n*n-n]);
    num(s,'邻接表合计多少个邻居项？',2*m,'每条边两端各登记对方。',[n,m,n*n]);
  });
  lab(50,'为分散的空岛增设接驳线。','双向相连且彼此可达的站群构成连通分量。连两个不同分量能使总数减一。','孤岛也单独计一个分量。',({draw,int,num})=>{
    const [a,b,c,d,e,...alone]=draw(int(6,8),'ABCDEFGH'), s=a+'—'+b+'—'+c+'　'+d+'—'+e+'\n孤站 '+line(alone);
    num(s,'现有几个连通分量？',2+alone.length,'两组航网和 '+alone.length+' 个孤站。');
    num(s+'\n新增 '+c+'—'+d,'现在从 '+a+' 出发能到几站，含起点？',5,'两群合并，孤站仍然独立。');
    num(s+'\n已有接驳 '+c+'—'+d,'至少还需几条线使全部互通？',alone.length,'可以把每个孤站各接到已通航区域一次。');
  });

  // 51–57 · Search. Boundaries use zero-based indices.
  function bisectTrace({draw,pick,ask}, missing) {
    const raw=asc(draw(8,range(24,1))), i=pick([0,1,2,4,5,6]);
    const target=raw[i], a=missing?raw.filter(x=>x!==target):raw.slice(0,7);
    let l=0, r=a.length-1;
    const moves=['向左查','向右查','命中'];
    while(l<=r){
      const m=Math.floor((l+r)/2), x=a[m], right=x<target, found=x===target;
      const state=line(a)+'\n查 '+target+'　闭区间 ['+l+', '+r+']';
      ask(state,'比较中点（下标向下取整）后怎么做？',moves[found?2:right?1:0],moves,
        '下标 '+m+' 读到 '+x+(found?'，找到目标。':right?'，排除它和左侧。':'，排除它和右侧。'));
      if(found)return;
      if(right)l=m+1;
      else r=m-1;
    }
    ask('查 '+target+'　闭区间 ['+l+', '+r+']','下一次调用如何返回？','未找到',['返回下标 '+l,'继续比较'],'左端已经越过右端，没有候选。');
  }
  lab(51,'用闭区间二分法查找运单。','按升序排列。中点比目标小就只保留右侧，更大就只保留左侧。','下标从 0 起，m = ⌊(L+R)/2⌋。',ctx=>bisectTrace(ctx,false));
  lab(52,'将同号件插到已有同号件之前。','插入点等于严格小于新编号的件数。空档下标从 0 起。','相等的编号不能跳过。',({draw,int,num})=>{
    const [a,b,c,d]=asc(draw(4)), n=int(2,4), rack=[a,...Array(n).fill(b),c,d];
    for(const x of [b,c,d+1]){
      const at=rack.filter(v=>v<x).length;
      num('信架 '+line(rack)+'\n新号 '+x+'　各次独立','最左插入下标？',at,'前面恰有 '+at+' 件编号更小。',[0,1,n+1,n+2,n+3]);
    }
  });
  lab(53,'找出重复运单的完整区间。','下标从 0 起，左端 L 取第一个相同值，右端 U 取第一个更大值，区间为 [L,U)。','右端 U 不计入。',({draw,int,num})=>{
    const [a,b,c]=asc(draw(3)), left=int(1,3), n=int(2,4), end=left+n;
    const s=line([...Array(left).fill(a),...Array(n).fill(b),c])+'\n提取 '+b;
    num(s,'左端 L？',left,'略过开头的 '+left+' 件。');
    num(s+'　L = '+left,'右端 U？',end,'第一个 '+c+' 的下标是 '+end+'。');
    num('区间 ['+left+', '+end+')','本次提取几件？',n,'U − L = '+n+'。');
  });
  lab(54,'从左到右扫描，找出第一对能拼成目标重量的件。','先用目标减当前重量，在哈希表里查差值。未命中再登记当前件。','不能拿当前这件和自己配对。',({draw,num,ask})=>{
    const [a,b,c]=asc(draw(3)), target=a+c, bag=[a,b,c], s=line(bag)+'\n目标 '+target;
    num(s+'\n已存 '+a+'　正读 '+b,'查表应找哪个重量？',target-b,'差值 '+(target-b)+' 不在表中，登记 '+b+'。');
    num(s+'\n已存 '+a+'、'+b+'　正读 '+c,'现在查哪个重量？',a,target+' − '+c+' = '+a+'，命中。');
    ask(s,'配对的两个下标（从 0 起）？','0 和 2',['1 和 2','0 和 1','1 和 1'],'选第一件和第三件，各用一次。');
  });
  lab(55,'在无权航网里找最少飞行次数。','从起点逐层扩展，首次发现某站时所在的层就是最短距离。','每飞一段加一层。先标记已经访问过的站。',({draw,ask,num})=>{
    const [a,b,c,d,e]=draw(5,'ABCDE'), s=a+'—'+b+'—'+c+'—'+d+'\n'+a+'—'+e+'—'+d;
    ask(s,'从 '+a+' 出发，第一层有哪些站？',line([b,e]),[line([b,c]),line([e,d])],'只把直达邻居放到第一层。');
    ask(s+'\n已访 '+line([a,b,e]),'第二层首次到达的站？',line([c,d]),[line([a,c]),line([c,e])],'排除回到起点的边。');
    num(s,'从 '+a+' 到 '+d+' 最少飞几段？',2,'走 '+a+'—'+e+'—'+d+' 即可。');
  });
  lab(56,'在半开区间中收缩到最左插入点。','初始为 [0,n)。中点值小于目标时 L=m+1，否则 R=m。','相等仍向左试探。下标从 0 起。',({draw,pick,ask,num})=>{
    const [a,b,c,d,e]=asc(draw(5)), arr=[a,b,b,c,d,d,e], x=pick([b,c,d]);
    let l=0,r=arr.length;
    while(l<r){
      const m=Math.floor((l+r)/2), right=arr[m]<x;
      ask(line(arr)+'\n找 '+x+'　['+l+', '+r+')　m='+m,'更新哪条边界？',right?'L = '+(m+1):'R = '+m,['L = '+m,'L = '+(m+1),'R = '+m,'R = '+(m+1)],'中点值 '+arr[m]+(right?' 偏小，连中点一起跳过。':' 仍可能是答案，保留为右边界。'));
      if(right)l=m+1;
      else r=m;
    }
    num('L = R = '+l+'\n'+line(arr),'最终插入下标？',l,'两条边界在第一个不小于 '+x+' 的位置会合。');
  });
  lab(57,'同一信架分别查找已到件和未到件。','先求第一个不小于目标的位置，再判断是否相等。下标从 0 起。','相邻两件之间也可能有可插入的编号。',({draw,int,ask})=>{
    const [a,b,c,d]=asc(draw(4)), rack=[a,...Array(int(2,5)).fill(b),d];
    for(const x of [b,c,d+1]){
      const i=rack.filter(z=>z<x).length, found=rack[i]===x;
      ask(line(rack)+'\n查找 '+x,'报告查找结果或插入点。',(found?'命中 ':'插入 ')+i,['命中 '+i,'命中 '+(i-1),'插入 '+i,'插入 '+(i-1)],found?'最左相等项下标为 '+i+'。':'没有相等项，应在下标 '+i+' 处插入。');
    }
  });

  // 58–69 · Sort snapshots.
  const swap=(a,i,j)=>{ [a[i],a[j]]=[a[j],a[i]]; };
  lab(58,'让同号信按到件顺序送达。','稳定升序排序只比较数字，同号件原来的相对顺序保留。','先找最小号中到得最早的。',({draw,pick,ask})=>{
    const [a,b]=asc(draw(2)), [x,y]=pick([['甲','乙'],['乙','甲']]), items=[b+y,a+x,b+x,a+y];
    const order=[a+x,a+y,b+y,b+x];
    order.slice(0,3).forEach((x,i)=>ask('原件 '+line(items)+'\n已送 '+line(order.slice(0,i)),'稳定升序下一个发哪件？',x,items,'编号 '+x[0]+' 的件要按到达先后交付。'));
  });
  lab(59,'执行三轮选择排序，固定前三格。','在未排序区找最小项，与该区首项交换。','确认已固定前缀的长度，不要重复选。',({draw,ask})=>{
    const a=draw(5);
    for(let i=0;i<3;i++){
      const rest=a.slice(i), min=Math.min(...rest);
      ask('已定 '+line(a.slice(0,i))+'\n待排 '+line(rest),'下一格固定哪个编号？',min,rest,'将剩余最小值 '+min+' 换到下标 '+i+'。');
      swap(a,i,a.indexOf(min));
    }
  });
  lab(60,'做完一次从左到右的冒泡扫描。','只交换相邻逆序对。每走一步，把较大的一项送到右侧。','使用上一步更新后的信架。',({draw,ask})=>{
    const a=draw(5);
    for(let i=0;i<4;i++){
      const s=line(a)+'\n比较 '+a[i]+' 和 '+a[i+1], move=a[i]>a[i+1];
      if(move)swap(a,i,i+1);
      ask(s,'升序冒泡，这一对怎样处理？',move?'交换':'保留',['保留','交换'],'更新结果 '+line(a)+'。');
    }
  });
  lab(61,'把新件稳定地插到同号件之后。','只右移严格大于新件的元素。遇到同号立即停下。','从最右侧开始。',({draw,int,ask})=>{
    const [a,b,...tail]=asc(draw(int(3,6))), rack=[a,b+'甲',...tail];
    for(let i=rack.length-1;i>=1;i--){
      ask('新件 '+b+'乙\n未查 '+line(rack.slice(0,i+1))+'\n已移 '+line(rack.slice(i+1)),'检查 '+rack[i]+' 后？',i===1?'停下插入':'右移一格',['停下插入','右移一格'],i===1?'同号无需右移，结果 '+line([a,b+'甲',b+'乙',...tail])+'。':rack[i]+' 更大，向右让位。');
    }
  });
  lab(62,'用基准把邮件分成三段。','按小于、等于、大于基准分区，等值段不用继续排序。','只比较本件与基准，无需比较相邻件。',({draw,ask})=>{
    const [a,b,c,d]=asc(draw(4)), bins=[[],[],[]], labels=['较小区','等值区','较大区'];
    for(const x of draw(5,[a,b,b,c,d])){
      const i=x<b?0:x===b?1:2, s='基准 '+b+'　新件 '+x+'\n'+bins.map(line).join(' | ');
      bins[i].push(x);
      ask(s,'送到哪一区？',labels[i],labels,'分区后 '+bins.map(line).join(' | ')+'。');
    }
  });
  lab(63,'将两条有序传送带归并。','每次只从两条带子的首件中拿较小的。某带清空后另一带可整体接上。','左端是首件。',({draw,ask})=>{
    const a=draw(6), left=asc(a.slice(0,3)), right=asc(a.slice(3)), out=[];
    while(left.length&&right.length){
      const s='甲 '+line(left)+'\n乙 '+line(right)+'\n已装 '+line(out), x=left[0], y=right[0];
      out.push((x<y?left:right).shift());
      ask(s,'下一件装谁？',Math.min(x,y),[x,y],'只比较 '+x+' 与 '+y+'，装好 '+line(out)+'。');
    }
    ask('已装 '+line(out)+'\n余件 '+line([...left,...right]),'如何处理余件？','按现有顺序接到尾部',['逆序接到尾部','丢弃余件'],'合并完成 '+line(asc(a))+'。');
  });
  lab(64,'把大顶堆逐步转换为升序货架。','每轮先交换根与堆尾，再缩短堆区并重新下沉。','分隔线右边的件已经固定。',({draw,ask})=>{
    const [a,b,c,d]=asc(draw(4)), heap=[d,b,c,a];
    for(let n=4;n>=2;n--){
      const x=heap[0], s=line(heap.slice(0,n))+' | '+line(heap.slice(n));
      swap(heap,0,n-1);
      if(n>2){
        const j=n===4&&heap[2]>heap[1]?2:1;
        if(heap[0]<heap[j])swap(heap,0,j);
      }
      ask(s,'这一轮要把哪个键移到已定区？',x,heap,'调整后 '+line(heap.slice(0,n-1))+' | '+line(heap.slice(n-1))+'。');
    }
  });
  lab(65,'用三只等宽桶分拣不同重量。','区间左闭右开。各自排序后按桶号依次拼接。','重量恰在分界线上时进入下一桶。',({int,draw,ask})=>{
    const w=int(3,9), bins=range(3).map(i=>'['+i*w+', '+(i+1)*w+')');
    for(const x of draw(4,[w-1,w,w+1,2*w]))ask('桶宽 '+w+' kg\n当前重量 '+x+' kg','进入哪个区间？',bins[Math.floor(x/w)],bins,x+' 整除 '+w+'，得到桶号 '+Math.floor(x/w)+'。');
  });
  lab(66,'计数排序倒序回填同号票。','累计数等于不大于该键的件数。下标从 0 起，先减一再回填。','同号中后到的先放在靠右的格子。',({int,num})=>{
    const n=int(1,4), input=['2甲',...Array(n).fill(1),'2乙',0], total=n+3;
    num(line(input),'键 1 的累计数？',n+1,'一个 0 加上 '+n+' 个 1。');
    num('键 2 累计 '+total+'\n从右向左读到 2乙','2乙 放进哪个下标？',total-1,'数量减 1 才是最后的下标。');
    num('键 2 累计 '+(total-1)+'\n继续读到 2甲','2甲 的下标？',total-2,'甲在乙左侧，原相对次序保留。');
  });
  lab(67,'按个位、十位、百位执行稳定基数排序。','每轮只看指定数位。该位相同就保留上一轮次序。','用每轮开始时的排列处理同位数字。',({draw,ask})=>{
    const [x,y,z]=asc(draw(3));
    let a=[100*y+10*x+z,100*x+10*y+z,100*z+10*y+x,100*y+10*z+y];
    for(const [i,label] of ['个','十','百'].entries()){
      const digit=v=>Math.floor(v/10**i)%10, b=[...a].sort((x,y)=>digit(x)-digit(y));
      ask(line(a),'按'+label+'位稳定升序后？',line(b),[line(a),line(asc(a)),line([...b].reverse())],'这一位排序后为 '+line(b.map(digit))+'。');
      a=b;
    }
  });
  lab(68,'同一批货分别开动两台排序机。','选择排序固定开头最小项，正向冒泡固定末尾最大项。','两次实验都从原始数组开始。',({draw,ask})=>{
    const [a,b,c,d]=asc(draw(4)), s='原始 '+line([c,d,a,b]), selection=line([a,d,c,b]), bubble=line([c,a,b,d]), all=[selection,bubble,line([a,b,c,d])];
    ask(s,'一轮升序选择排序后？',selection,all,'最小值 '+a+' 与首件交换。');
    ask(s,'一轮从左至右升序冒泡后？',bubble,all,'最大件 '+d+' 依次越过 '+a+' 和 '+b+'。');
  });
  lab(69,'侦查一次跨位交换对同号顺序的影响。','选择排序的跨位交换可能打乱相等元素。只交换严格逆序对的冒泡可保留次序。','跟踪甲、乙两件相对位置。',({draw,ask})=>{
    const [a,b]=asc(draw(2)), x=b+'甲', y=b+'乙', s='原始 '+line([x,y,a]), all=[line([a,y,x]),line([a,x,y]),line([x,a,y])];
    ask(s,'最小项与首件交换后？',all[0],all,'甲直接跨过乙，两件次序翻转。');
    ask(s,'改为从原始顺序完整冒泡两轮，遇同号不换，结果？',all[1],all,'小件逐格左移，同号件没有彼此越过。');
  });

  // 70–81 · Divide, combine and backtrack.
  lab(70,'分头计重，合并两队账单。','把任务等分到单件。父任务把左右的结果相加。','各队只计自己的半段。',({draw,num})=>{
    const a=draw(4), l=sum(a.slice(0,2)),r=sum(a.slice(2)), s='左 '+line(a.slice(0,2))+'　右 '+line(a.slice(2));
    num(s,'左队上报多少千克？',l,'左两件合计 '+l+'。');
    num(s,'右队上报多少千克？',r,'右两件合计 '+r+'。');
    num('左队 '+l+'　右队 '+r,'合并后总重？',l+r,'两队没有重叠，直接相加。');
  });
  lab(71,'让递归二分查找停在正确的返回点。','每次递归只进入一半区间。闭区间的左端越过右端就返回失败。','下标从 0 起，取中点时向下取整。',ctx=>bisectTrace(ctx,true));
  lab(72,'重建一份丢失的分局树。','前序首项是根。根在中序中的位置决定左右子树的规模。','中序先左再根后右，前序先根再左后右。',({draw,ask,num})=>{
    const v=draw(5,'ABCDEFG'),[a,b,c,d,e]=v, s='前序 '+line(v)+'\n中序 '+line([c,b,d,a,e]);
    ask(s,'根节点？',a,v,'前序的第一项是 '+a+'。');
    num(s+'\n根 '+a,'左子树有多少站？',3,'中序里根前有 '+line([c,b,d])+'。');
    ask('左子树前序 '+line([b,c,d])+'\n左子树中序 '+line([c,b,d]),b+' 的右孩子？',d,[b,c,a,e],'中序里 '+b+' 之后仅剩 '+d+'。');
  });
  lab(73,'以最少步数将两层货塔搬到指定柱。','每次只移顶盘，大盘不能压小盘。先让小盘让路，再搬大盘。','要让目标柱先接住大盘。右端为顶。',({draw,ask})=>{
    const [a,b,c]=draw(3,'ABC'), towers={[a]:[2,1],[b]:[],[c]:[]};
    for(const [x,y] of [[a,b],[a,c],[b,c]]){
      const s='目标 '+c+' 柱\n'+Object.entries(towers).map(([k,v])=>k+' '+line(v)).join('　');
      const move=x+' → '+y;
      towers[y].push(towers[x].pop());
      ask(s,'下一步？',move,[a+' → '+b,a+' → '+c,b+' → '+c,c+' → '+a],'移动后 '+y+' 柱为 '+line(towers[y])+'。');
    }
  });
  lab(74,'合并两份不同规模的均重报告。','两组平均数先按件数还原总重，再除以总件数。','先算每组总重，别直接把均值相加除以 2。',({int,num})=>{
    const n=int(3,7),w=int(2,6),h=w+n+1, s='甲 '+n+' 件，均重 '+w+'\n乙 1 件，重量 '+h;
    num(s,'甲队总重？',n*w,'件数和均重相乘。');
    num(s+'\n总重 '+(n*w+h),'总体均重？',w+1,'总重除以 '+(n+1)+' 件，得到 '+(w+1)+'。');
  });
  lab(75,'沿快速幂递归回程恢复计算结果。','指数整除 2 后递归。回程先平方，原指数为奇数还要再乘一次底数。','半次幂只算一次。',({int,num})=>{
    const x=int(2,5), power=int(4,7), half=Math.floor(power/2);
    num('底数 '+x+'　指数 '+power,'子问题的指数？',half,'对指数整除 2。');
    num('已求 '+x+' 的 '+half+' 次方 = '+x**half,'先取平方得到多少？',x**(2*half),'两份相同的幂相乘，指数相加。',[x**half,2*x**half,x**(2*half)+1]);
    num('底数 '+x+'　指数 '+power+'\n平方结果 '+x**(2*half),'最终结果？',x**power,power%2?'原指数为奇数，再乘一次 '+x+'。':'原指数为偶数，平方后无需再乘。',[x**(power-1),x**(power+1),x**power+1]);
  });
  lab(76,'撤销走不通的路径，转向可用航线。','搜索失败后退回分叉点，删除刚才选择的路段。','路径记录的是当前航迹，试过的死路不保留。',({draw,ask})=>{
    const [a,b,c,d]=draw(4,'ABCDE'), s=a+' → '+b+' → '+c+'（断航）\n'+b+' → '+d+'（可达）';
    ask(s+'\n路径 '+line([a,b,c]),'撤销一步后路径？',line([a,b]),[line([a]),line([a,c]),line([a,b,c])],'弹出末站 '+c+'，回到分叉。');
    ask(s+'\n路径 '+line([a,b]),'改走可达分支后？',line([a,b,d]),[line([a,b,c,d]),line([a,d])],'保留共同前缀，再追加 '+d+'。');
  });
  lab(77,'枚举三张标签的所有不同排列。','同一深度跳过相同选择。不同深度仍可以用剩下的另一张同号签。','按首字母分组。剩两张相同标签时只有一种次序。',({draw,pick,num})=>{
    const [a,b,c]=draw(3,'ABCDE'), tags=[a,b,pick([a,b,c])], s='标签 '+tags.join('');
    let total=0;
    for(const x of new Set(tags)){
      const rest=[...tags];rest.splice(rest.indexOf(x),1);
      const count=new Set(rest).size;
      num(s,'首张选 '+x+'，剩下能排几种？',count,'余下 '+rest.join(' 和 ')+(count===1?' 同号，只有一种次序。':' 不同，能交换次序。'));
      total+=count;
    }
    num(s,'合计多少种不同顺序？',total,'按首字母分组后相加，得到 '+total+' 种。',[2,3,4,6]);
  });
  lab(78,'在不重复用件的条件下，沿升序分支拼出目标。','正重量按升序选取，每件限一次。当前和超过目标就回退。','还差目标减去已选，已经选过的不能再拿。',({draw,num,ask})=>{
    const [a,b,c,d]=asc(draw(4)), target=a+c, s='库存 '+line([a,b,c,d])+'\n目标 '+target+'　已选 '+a;
    num(s,'还差多少？',c,'目标减首件得到 '+c+'。');
    ask(s+'\n试取 '+d+'　合计 '+(a+d),'超重，下一步？','撤销 '+d,['继续选更重的','记录成功'],'所有重量为正，不可能靠增重回到目标。');
    ask(s,'只补一件，应该拿谁？',c,[b,d],'组合 '+line([a,c])+' 正好达标。');
  });
  lab(79,'在四行棋盘上逐行放置皇后。','同列或行差与列差绝对值相等时冲突。每行只放一枚。','行列从 1 开始，检查全部已放位置。',({pick,ask})=>{
    const cols=pick([[2,4,1,3],[3,1,4,2]]);
    for(let i=1;i<4;i++){
      const state=cols.slice(0,i).map((x,j)=>'行 '+(j+1)+'　'+'· '.repeat(x-1)+'Q '+'· '.repeat(4-x)).join('\n');
      ask(state,'第 '+(i+1)+' 行唯一安全的列号？',cols[i],[1,2,3,4],'列 '+cols[i]+' 避开了前面全部皇后的列和对角线。');
    }
  });
  lab(80,'在升序候选里找到可以停止的位置。','剩余容量小于当前正重量时，后面更重的候选都可剪去。','恰好达到容量允许记录。',({draw,num,ask})=>{
    const [a,b,c,d]=asc(draw(4)), s='容量 '+(a+b)+'　已选 '+a+'\n候选 '+line([b,c,d]);
    num(s,'剩余容量？',b,'总容量减已选。');
    ask(s,'第一件能恰好装满，如何保存答案？','复制当前组合',['保留对可变路径的引用','只存最后一件'],'撤销选择后，答案副本仍保留原组合。');
    num(s+'\n撤回 '+b+' 后开始检查 '+c,'从当前候选起，可直接剪去几件？',2,c+' 和 '+d+' 都超过余量 '+b+'。');
  });
  lab(81,'回溯生成所有送件顺序。','path 中的站对应 used 标记。离开分支要同步弹出路径末站并清掉标记。','只撤销刚进入的那一层。',({draw,ask})=>{
    const v=draw(3,'ABCDE'), [a,b,c]=v;
    ask('path '+line(v)+'\nused 1 1 1（顺序同上）','记录答案后，先清掉谁的标记？',c,v,'末站 '+c+' 先退出。');
    ask('path '+line([a,b])+'\nused 1 1 0','再退一层，used 变成？','1 0 0',['0 1 0','0 0 0','1 1 1'],'保留 '+a+'，清掉 '+b+'。');
    ask('path '+line([a])+'\n已试过第二站 '+b,'未尝试过的下一分支？',c,[a,b],'恢复后 '+c+' 才能作为第二站重用。');
  });

  // 82–89 · Dynamic programming.
  lab(82,'逐格填好台阶走法表。','每次上 1 级或 2 级。原地和第 1 级都各有 1 种走法。','从前一级和前两级到达的方案数相加。',({int,num})=>{
    const dp=[1,1], n=int(4,7);
    for(let i=2;i<=n;i++){
      const a=dp[i-2], b=dp[i-1];
      num('从第 0 级起 '+line(dp),'到第 '+i+' 级有多少种走法？',a+b,a+' + '+b+' = '+(a+b)+'。');
      dp.push(a+b);
    }
  });
  lab(83,'保留能影响未来票价的状态。','同一站的两条到达路线，若拥有的优惠不同，未来代价也不同。','先分别算两条路线走到底的费用。',({int,num,ask})=>{
    const a=int(2,6), b=a+int(1,3), fare=int(5,9), s='甲已花 '+a+'　乙已花 '+b+'\n末程票价 '+fare+'，仅乙可免票';
    num(s,'走甲到终点共花多少？',a+fare,'没有优惠，末程需另付票价。');
    num(s,'走乙到终点共花多少？',b,'末程免票，只计已付费用。');
    ask(s,'按到站花费只留下甲会怎样？','丢失最优路线',['始终最省','两条路线花费相同'],'还需把是否持券计入状态。乙实际少花 '+(a+fare-b)+'。');
  });
  lab(84,'沿两行三列的格网计算最低运费。只能向下或向右，起终点均收费。','每格的最小累计费用等于本格费用加可用前驱中的较小值。','最上行只能从左来，最左列只能从上来。',({draw,num})=>{
    const [a,b,c,d,e,f]=draw(6), s='上 '+line([a,b,c])+'\n下 '+line([d,e,f]), mid=a+Math.min(b,d)+e;
    num(s,'左下格最低累计费用？',a+d,'从起点直接下行。');
    num(s+'\n前驱 '+line([a+b,a+d]),'下行中间格最低累计费用？',mid,'前驱取较小值，再加 '+e+'。');
    num(s+'\n终点前驱 '+line([a+b+c,mid]),'右下格最低累计费用？',Math.min(a+b+c,mid)+f,'比较从上方和左侧来的成本，加终点费 '+f+'。');
  });
  lab(85,'装入每种只有一件的邮袋。','0-1 背包比较不选和选。选取时只能利用上一轮的剩余容量答案。','按重量组合，不能把同一袋用两遍。',({int,num,ask})=>{
    const a=int(3,7), b=int(4,8), c=a+b+int(-2,2), s='每袋限一件　重 / 值\n甲 2 / '+a+'　乙 3 / '+b+'　丙 4 / '+c;
    ask(s,'一维表处理每件时容量按什么顺序更新？','从大到小',['从小到大','任意顺序'],'避免本轮刚写的值被同一件再次使用。');
    num(s,'仅考虑甲乙，限重 5 的最高价值？',a+b,'两件恰好装下。',[a,b,2*a+b]);
    num(s,'再考虑丙，限重 5 的最高价值？',Math.max(c,a+b),'丙只能单放，与甲乙总价比较。',[a,b,c,a+b,a+b+c]);
  });
  lab(86,'用两种可重复使用的邮票填出最少张数。','每个金额从能到达的前驱金额里取最少张数再加一。金额 0 用 0 张。','每种面值不限量。按金额递增填表。',({pick,num})=>{
    const c=pick([3,4,5]), dp=[0],s='面值 1 和 '+c+'，可重复';
    for(let i=1;i<=c+2;i++){
      const choices=i<c?[dp[i-1]]:[dp[i-1],dp[i-c]], best=Math.min(...choices)+1;
      if(i>=c-1)num(s+'\n从 0 起 '+line(dp),'凑出 '+i+' 最少几张？',best,'前驱张数为 '+line(choices)+'，最小值加一。');
      dp.push(best);
    }
  });
  lab(87,'修正两位站码。每次增、删、替换一个字符花 1 点。','相同末字母沿用左上角。否则取上、左、左上三个代价中的最小值再加一。','空串到长度 n 的串需要 n 次插入。',({draw,num})=>{
    const [a,b,c]=draw(3,'ABCDE'), from=a+b,to=draw(2,[a,b,c]).join('');
    const table=[[0,1,2],[1],[2]];
    for(let i=1;i<3;i++)for(let j=1;j<3;j++){
      const src=[table[i-1][j],table[i][j-1],table[i-1][j-1]], eq=from[i-1]===to[j-1];
      const cost=eq?src[2]:1+Math.min(...src);
      num(from.slice(0,i)+' → '+to.slice(0,j)+'\n上、左、左上 '+line(src),'最小编辑代价？',cost,eq?'末字母相同，沿用左上格。':'末字母不同，最小前驱加一。');
      table[i].push(cost);
    }
  });
  lab(88,'用两格滚动维护相邻站点的最少费用。','每步跨 1 或 2 站。当前最小累计费用只依赖前两站。','先算新费用，再淘汰较早一格。',({draw,ask})=>{
    const [a,b,...rest]=draw(5), buf=[a,b];
    for(const x of rest){
      const [p,q]=buf, best=Math.min(p,q)+x;
      ask('前两站累计 '+line(buf)+'\n下一站收费 '+x,'滚动后两格为？',line([q,best]),[line([p,best]),line([q,p+q+x]),line([best,q])],'较近一站移到左格，右格写入 '+best+'。');
      buf.shift(); buf.push(best);
    }
  });
  lab(89,'切换货源，比较 0-1 背包和完全背包。','只有一箱时，容量再大也只能取一次。无限供应时可反复装到剩余容量不足。','同样的限重分别按两套规则计算。',({int,num})=>{
    const w=int(2,5), v=int(3,8), k=int(2,4), s='单箱重 '+w+'　值 '+v+'\n总限重 '+(w*k+1);
    num(s,'只有一箱，最大价值？',v,'装下仅有的一箱后再无库存。',[0,2*v,k*v]);
    num(s,'无限供应，最多装几箱？',k,'容量整除单箱重量，剩 1 单位。');
    num(s,'无限供应，最大价值？',k*v,k+' 箱乘单价 '+v+'。',[v,(k+1)*v,k*v+1]);
  });

  // 90–95 · Greedy algorithms, with counterexamples.
  lab(90,'审查总取最大面额的找零机。','贪心逐步作出眼前最大选择，是否最优需要单独检查。','比较先拿最大面额和先拿中间面额。',({int,num,ask})=>{
    const x=int(3,7), s='面额 1、'+x+'、'+(x+1)+'\n目标 '+2*x+'，不限张数';
    num(s,'按贪心先取走最大面额，剩多少？',x-1,'余额比中间面额小，只能用 1。');
    num(s,'贪心总共要贴几张？',x,'一张最大面额，加 '+(x-1)+' 张 1。');
    ask(s,'哪种更省？','两张 '+x,['贪心方案','同样多'],'两张恰好凑齐，且不存在单张面额等于目标。');
  });
  lab(91,'将可拆货物按单位重量价值装船。','每种存量有限。先取高单价货，余量由低单价货补齐。','按总值除以重量比较，允许只拿一部分。',({int,num,ask})=>{
    const x=int(2,5), y=x+int(1,4), cap=int(4,6), s='甲 4 kg 值 '+4*x+'\n乙 3 kg 值 '+3*y+'　限载 '+cap+' kg';
    ask(s,'先装哪种货？','乙',['甲','单价相同'],'每千克甲值 '+x+'，乙值 '+y+'。');
    num(s+'\n乙已装完','甲可再装多少千克？',cap-3,'剩余容量为限重减 3。');
    num(s+'\n甲装 '+(cap-3)+' kg','最终总值？',3*y+(cap-3)*x,'乙全部价值加甲实际重量乘其单价。');
  });
  lab(92,'移动双指针，寻找最大蓄水容量。','容量是两墙间距乘较矮墙高度。每轮淘汰较矮的墙。','相邻间距为 1。只看当前范围两端。',({draw,num})=>{
    const a=draw(5), areas=[];let best=0;
    while(a.length>1){
      const left=a[0]<a.at(-1), h=left?a[0]:a.at(-1), area=h*(a.length-1);
      num('当前范围 '+line(a)+'\n已有最大值 '+best,'两端围成的容量？',area,'短墙高 '+h+'，间距 '+(a.length-1)+'。下一步淘汰'+(left?'左':'右')+'端。');
      if(left)a.shift();else a.pop();
      best=Math.max(best,area); areas.push(area);
    }
    num('各轮容量 '+line(areas),'最终可达到的最大容量？',best,'每次只淘汰不可能带来更优答案的短墙。', [...areas,best+1,best-1]);
  });
  lab(93,'切开彩带，最大化正整数段长的乘积。','长段优先切 3，剩下 4 则用 2×2，避免 3×1。','保留最后 4 个单位单独处理。',({int,num,ask})=>{
    const q=int(1,3), n=3*q+4;
    num('总长 '+n+'，末尾留 4','前面能切出几段 3？',q,'先扣除 4，再除以 3。');
    ask('余长 4','如何切使这部分乘积最大？','2 + 2',['3 + 1','2 + 1 + 1'],'2 × 2 大于 3 × 1。');
    num('已有 '+q+' 段 3，另有两段 2','总乘积？',3**q*4,'先求 3 的 '+q+' 次方，再乘 4。');
  });
  lab(94,'用两件整箱货找出密度贪心的局限。','整箱不可拆时，高密度货可能留下无法利用的容量。','分别计算两种单装价值。',({int,draw,ask,num})=>{
    const x=int(2,6), [a,b]=draw(2,'甲乙'), s='限重 4　每种 1 箱\n'+a+'重 3 值 '+3*x+'\n'+b+'重 4 值 '+(3*x+1);
    ask(s,'按密度优先会选谁？',a,[b,'二者密度相同'],a+'密度 '+x+'，'+b+'密度 '+(3*x+1)/4+'。');
    num(s+'\n'+a+'已上船','整箱规则下还能再装几箱？',0,'只剩 1 单位容量，装不下'+b+'。');
    ask(s,'重新装船，要使总价值最大应选？','只装'+b,['只装'+a,'两箱一起'],b+'的单箱价值更高，且能独自装下。');
  });
  lab(95,'同一批货切换可拆与整件规则。','分数背包按单位重量价值装。整件背包要另看不可分割约束。','先确定能否同时装下两整件。',({int,num})=>{
    const x=int(2,5), y=x+1, s='限重 5\n甲重 3 值 '+3*y+'　乙重 5 值 '+5*x;
    num(s,'可拆分，先装完甲，还能装多重的乙？',2,'甲单位价值更高，先用去 3 单位。');
    num(s,'可拆分时最优总值？',3*y+2*x,'甲全部加上 2 单位的乙。');
    num(s,'两件都不可拆时最优总值？',5*x,'两件不能同时装，选总价更高的乙。',[3*y,3*y+2*x,3*y+5*x]);
  });

  // 96–99 · Tooling and everyday structures.
  lab(96,'在模拟终端中运行一次 Python 排序样例。','编辑器保存脚本，解释器运行它。sorted 返回升序的新列表。','解释器已命名为 python3，当前目录就是脚本所在目录。',({draw,pick,ask})=>{
    const name=pick(['post.py','isle.py','bag.py']), a=draw(4), s='已保存 '+name+'\nprint(sorted(['+a.join(',')+']))';
    ask(s,'应在终端输入哪条命令？','python3 '+name,['python3 --version','python3','python3 empty.py'],'在解释器后写脚本文件名。');
    ask(s,'输出里的编号顺序？',line(asc(a)),[line(asc(a).reverse()),line(a.slice(1))],'sorted 把这些编号从小到大排列。');
  });
  lab(97,'模拟把排序样例的一处修复交给上游审阅。','先把工作区改动纳入下一次提交，在本地提交后推送到个人副本，再创建拉取请求。','这里只操作模拟仓库，origin 指向个人副本。',({pick,ask})=>{
    const file=pick(['sort.py','heap.py','queue.py']), branch='fix-'+file.split('.')[0], s='分支 '+branch+'　文件 '+file;
    ask(s+'\n已修改，尚未暂存','只暂存该文件的改动。','git add '+file,['git push','git status'],'暂存区已包含修复。');
    ask(s+'\n修复已暂存','建立本地提交。','git commit -m "fix"',['git push','git status'],'修复保存在当前本地分支。');
    ask(s+'\n本地领先一次提交','发送到个人副本同名分支。','git push origin '+branch,['git push origin main','git fetch origin'],'个人副本已更新，可以从该分支向上游发起拉取请求。');
  });
  lab(98,'读懂英文调度指令，比较三种取件次序。','Stack 后进先出，Queue 先进先出。这里 Priority Queue 先取数值最大的件。','三套容器各放入同一批邮件，取件相互独立。',({draw,ask})=>{
    const [a,b,c]=asc(draw(3)), s='入库顺序 '+line([a,c,b]);
    for(const [label,value,why] of [['Queue',a,'最早入库'],['Stack',b,'最后入库'],['Priority Queue',c,'优先值最大']])ask(s+'\n'+label,'第一件发谁？',value,[a,b,c],value+' '+why+'。');
  });
  lab(99,'同一组站点分别模拟隶属上报和直达通航。','隶属树每个非根节点只有一个上级，航线图可以增加跨级捷径。','上报只能找直属上级。通航可走所有开放边。',({draw,num,ask})=>{
    const [a,b,c,d]=draw(4,'ABCDE'), s='隶属 '+a+' → '+b+' → '+c+' → '+d;
    ask(s,d+' 的直属上级？',c,[a,b,d],'直属上级是树中父节点。');
    num(s,d+' 逐级上报到 '+a+' 经几条边？',3,'上报路径是 '+[d,c,b,a].join(' → ')+'。');
    num('航线 '+a+'—'+b+'—'+c+'—'+d+'\n新增 '+d+'—'+a,'从 '+d+' 飞到 '+a+' 最少几段？',1,'通信图里可走直航边，隶属树不变。');
  });
  return labs;
})();
