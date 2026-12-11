(()=>{
const scenarios=[];
function task(day,title,topic,goal,lesson,hint,recap,key,inputs,targets,pattern,correct,extras){
let ref=CATALOG.py.find(row=>row[1].startsWith('Day '+String(day).padStart(2,'0')+'　'));
let tiles=[...correct,...extras].map((s,i)=>[s,i]);
let seed=day*73+scenarios.length*11;
for(let i=tiles.length-1;i>0;i--){seed=(seed*9301+49297)%233280;let j=seed%(i+1);[tiles[j],tiles[i]]=[tiles[i],tiles[j]]}
scenarios.push({title,topic,goal,lesson,hint,recap,source:ref[1],url:ref[2],solve:[...correct.map((s,i)=>'t'+i),'run'],mount(el,api){return mount(el,api,{key,inputs,targets,pattern,tiles,correct})}})
}
task(2,'寄出第一封信','输出与变量','点击下方积木填入两个空位，打印每封信的收件人，再点「运行投递」。','每封信到达时，邮局已经把收件人存进 name。print 是输出指令，把变量放进括号即可读出内容。比如 city = "青岛" 时，print(city) 会打印青岛，print("city") 则会打印字面上的 city。','第一个空填负责输出的 print，第二个空直接读 name。','把 name 换成地址变量也能打印地址。引号包住的内容会被当成文字。','name',['小满','阿云','北斗'],['小满','阿云','北斗'],'◇(◇)',['print','name'],['"name"','len']);
task(3,'补足邮资','变量赋值','每封信已经贴好 paid 元邮票，再贴 2 元。输出新的总邮资。','等号右侧先计算，再把结果存到左边的名字里。price = old + 1 会让 price 比 old 大 1。打印变量时不用引号。','先读 paid 并加上 2，再打印新变量 total。','程序会为每批邮件重新读取 paid，所以同一段程序可以处理不同邮资。','paid',[1,3,9],[3,5,11],'total = ◇ ◇ 2\nprint(◇)',['paid','+','total'],['-','"paid"','*']);
task(4,'整箱出发','整除与取余','每箱装 4 件。先输出能装满的箱数，再输出散件数，两行分开。','当件数为正整数，// 只取完整的份数，% 给出分完剩下多少。11 // 3 得 3，11 % 3 得 2。两者配合能核对有没有漏件。','第一行求商，第二行求余。普通 / 会保留小数。','在非负整数上，满箱数 × 容量 + 散件数等于原件数。','n',[9,12,3],['2\n1','3\n0','0\n3'],'print(n ◇ 4)\nprint(n ◇ 4)',['//','%'],['/','*']);
task(5,'分流岔口','条件分支','重量 w 不超过 5 千克的邮件走 A 航线，其他走 B。试试刚好 5 千克的包裹。','if 判断一个条件是否成立，成立时执行下方缩进的代码，否则执行 else 下的代码。<= 包含边界，< 不包含。文字要写在引号内。','看第二件货。w 等于 5 时也要去 A，所以比较符需要包含等号。','用小于、等于、大于边界的三件货做测试，比只试轻件更可靠。','w',[2,5,8],['A','A','B'],'if w ◇ 5:\n    print(◇)\nelse:\n    print(◇)',['<=','"A"','"B"'],['<','>','"C"']);
task(6,'挂上舷号','range 循环','为每艘飞艇打印从 1 到 n 的舷号，每个编号单独一行。','for i in range(start, stop) 会依次取从 start 开始、小于 stop 的整数。比如 range(3, 6) 给出 3、4、5。每取出一次，就执行一遍缩进的代码。','从 1 开始，终点多写 1。每次打印正在变化的 i。','循环结束值不包含在内。下一次要打印 0 到 9，可以直接使用 range(10)。','n',[1,3,4],['1','1\n2\n3','1\n2\n3\n4'],'for i in range(◇, ◇):\n    print(◇)',['1','n + 1','i'],['0','n','n - 1']);
task(7,'夜航记账','循环与条件','每袋内有多件邮件，统计其中重量严格大于 5 的件数。','先把计数器归零，再逐一检查包裹。每遇到一次符合条件的重量，计数器就加 1。用 += 是把增量加回原变量。循环完成后再输出总数。','只有 w > 5 才把 hits 加 1。重量等于 5 不算。','计数累加 1，称重求和则累加 w。只改一处就能改变账本含义。','bag',[[5,7,8],[2,5],[]],[2,0,0],'hits = ◇\nfor w in bag:\n    if w ◇ 5:\n        hits += ◇\nprint(hits)',['0','>','1'],['>=','w','2']);
task(8,'队尾急件','列表索引','先打印队尾的急件，再打印队首的普通件。队列不为空。','列表用方括号按位置取值。起点的索引为 0，从尾部则可以反着数，-1 是最后一项。读取不会让那项消失，只有一件时两次读到相同的值。','先从末尾倒数一个，再取索引为零的项。','当队伍长短不定，负索引省去了先计算长度的步骤。','queue',[['南','北','东'],['西','中'],['星']],['东\n南','中\n西','星\n星'],'print(queue[◇])\nprint(queue[◇])',['-1','0'],['1','-2']);
task(9,'装载顺序','列表方法','追加 4 千克的新包裹，再按重量从小到大排列并打印整个列表。','append(x) 会在列表末尾放入一个新元素。sort() 会直接修改列表本身，默认升序排序。不要把 sort() 的返回值当成排好序的列表。','先 append，再 sort，最后打印 bag。','就地修改会保留同一个列表。如果还需要原始顺序，可以用 sorted 得到新列表。','bag',[[6,1],[],[4,3]],['[1, 4, 6]','[4]','[3, 4, 4]'],'bag.◇(4)\nbag.◇()\nprint(bag)',['append','sort'],['remove','reverse']);
task(9,'轻件专线','列表推导式','保留重量小于 4 的邮件，按原顺序输出它们的重量列表。','列表推导式把循环和筛选写在一起。[x for x in xs if x > 0] 收集所有正数。第一个 x 决定收集什么，末尾的条件负责放行。','收集原数值 w，使用 < 4 过滤。','把前面的 w 改成 w * 2 就能同时完成筛选和换算。','bag',[[6,2,4,1],[5,4],[3]],['[2, 1]','[]','[3]'],'print([◇ for w in bag if w ◇ 4])',['w','<'],['w * 2','<=','>']);
task(10,'交换停机坪','元组解包','输入是左、右两座停机坪的编号。交换它们，用一个空格分隔输出。','用逗号分隔两个名字就能一次接收两个值。比如 x, y = [3, 5]，得到 x 为 3、y 为 5。交换两个变量时先读取右侧的值，再整体赋给左侧。','交换语句右侧先写 right，逗号后再写 left。','解包要求位置和数量匹配。交换后编号相同的两架飞机也应原样输出。','pair',[[2,9],[7,1],[3,3]],['9 2','1 7','3 3'],'left, right = pair\nleft, right = ◇, ◇\nprint(left, right)',['right','left'],['pair','0']);
task(11,'修复航线码','字符串清理','去掉航线码两边的空白并转成大写。保留中间的空格和数字。','字符串方法会返回一段新文字。strip() 处理首尾空白，upper() 把英文字母换成大写。链式调用能让前一步的结果成为下一步的输入。','依次试试 strip 和 upper。顺序互换在这三批中也能工作。','中间的空格可能属于航线名。清理格式时要留意哪些字符需要保留。','code',[' az7 ','b 9 ',' Fox'],['AZ7','B 9','FOX'],'print(code.◇().◇())',['strip','upper'],['lower','title']);
task(12,'重复邮戳','集合去重','同一邮局可能盖了好几次章。输出不同邮局的数量。','set 会把可哈希、相等的元素合并。len 给出元素数量。比如来自 A、B、A 的三个邮戳，转换为集合后只有两个来源。','先把 names 转为 set，再对结果使用 len。','集合适合判断是否见过某项，不保存重复次数和原本的排列。','names',[['A','B','A'],['C','C'],[]],[2,1,0],'print(◇(◇(names)))',['len','set'],['list','sum','str']);
task(13,'查询价目表','字典查找','根据目的地 city 查询运费，未收录的城市统一显示 9。','字典把名称和价格一一对应。d.get(key, default) 在键不存在时返回备用值。查表时传入变量，例如 city 代表这次真正要查的城市。','get 的第一个参数用 city，第二个用 9。','如果一条航线恰好免费，get 仍会返回 0，不能把免费和未知混为一谈。','city',['南','北','东'],[4,0,9],'fee = {"南": 4, "北": 0}\nprint(fee.get(◇, ◇))',['city','9'],['"city"','0','"南"']);
task(14,'封装运费','函数与返回值','把计价规则封装成函数。基础费 2 元，每千克再收 3 元，最终仅打印一次总价。','def 定义可以复用的函数，形参 w 接收每次传入的重量。return 把结果交给调用方，print 把结果展示出来。二者职责不同。','函数内用 return 交回结果，重量乘 3 再加 2。','换用新的 weight，函数体仍然有效。以后要改费率也只改这一个地方。','weight',[1,4,0],[5,14,2],'def fee(w):\n    ◇ 2 + w ◇ 3\nprint(fee(◇))',['return','*','weight'],['print','+','w']);
task(15,'等分信袋','最大公约数','红信和蓝信分别有 a、b 封。两种信都要平均分配且不剩，最多可以装几个相同的袋子？','辗转相除法反复把两个数换成较小的数和余数。比如 12、8 变成 8、4，再变成 4、0。后一个数为 0 时，前一个数就是最大公约数。','循环条件是 b 非零。每轮用 b 和 a % b 代替原来的一对数。','同一方法可用于求两个尺寸能共同容纳的最大方块边长。','pair',[[12,8],[15,5],[7,3]],[4,5,1],'a, b = pair\nwhile ◇:\n    a, b = b, a ◇ b\nprint(a)',['b','%'],['a','//','+']);
task(16,'急件优先','排序键与 lambda','每张单据写着编号和剩余小时数。找出最早到期的编号，平局时保留原顺序。','sorted 可通过 key 让每条记录先算出一个用于比较的值。lambda r: r[1] 读取第二栏。稳定排序能使相同键的记录保持原先的先后次序。','按第 1 号索引即剩余小时排序。取排好后第一条记录的第 0 号索引。','同一张清单可以按期限排，也可以改用编号排序。区别就在排序键。','jobs',[[['A',8],['B',2]],[['Z',1],['C',1]],[['F',3]]],['B','Z','F'],'s = sorted(jobs, key=lambda r: r[◇])\nprint(s[0][◇])',['1','0'],['-2','2']);
task(17,'递归灯塔','递归调用','第 n 层有 n 盏灯，依次减少到第 1 层。输出总灯数，0 层时没有灯。','递归把问题变成更小的同类问题。要有一个可以直接答出的终点，还要让每次调用都更接近它。三层灯数等于 3 加两层灯数。','终点返回 0。其他层用 n 加上 lights(n - 1)。','每次调用把 n 减 1 才能到达终点；深度很大时也可使用循环。','h',[3,0,5],[6,0,15],'def lights(n):\n    if n == 0:\n        return ◇\n    return n ◇ lights(◇)\nprint(lights(h))',['0','+','n - 1'],['1','*','n + 1']);
task(18,'独立的信箱','类与实例','两个信箱分别放入 2 封和 n 封信。给第二个信箱追加 1 封，打印两个信箱各自的数量。','类是一组对象共同的创建方式。构造时 self 指向当前实例。把数量存在 self.count，两个信箱就可以各自维护自己的状态。','在构造函数中把 x 写入 self.count。只修改 b 的数量。','不同对象能使用同样的属性名。更新 b.count 不会改变 a.count。','n',[3,0,8],['2 4','2 1','2 9'],'class Box:\n    def __init__(self, x):\n        ◇ = x\na, b = Box(2), Box(n)\n◇.count += 1\nprint(a.count, b.count)',['self.count','b'],['count','a','x']);
task(21,'破损称重单','异常处理','把文本重量转为整数。遇到无法转换的标记打印 ERR，正常的零必须保留。','int 可把由数字组成的字符串变为整数。遇到非法文本会引发 ValueError。try 放可能失败的语句，except 只处理预期的异常。','转换函数用 int，捕获 ValueError，异常时输出带引号的 ERR。','处理异常能让下一批邮件继续流转。只捕获了解的错误，其他问题仍需排查。','text',['004','?','0'],['4','ERR','0'],'try:\n    print(◇(text))\nexcept ◇:\n    print(◇)',['int','ValueError','"ERR"'],['str','KeyError','0']);
task(23,'港口对账','简单分隔数据','清单每行是城市、件数、单价。读取后两列并输出总价，字段不含引号或内嵌逗号。','在这种受限格式里，split(",") 按逗号拆出三个字符串。第 2、3 栏对应索引 1、2。对字符串做乘法前，要先转成数字。','用英文逗号分隔，然后 int 读出数量和单价相乘。','带引号、换行或字段内含逗号的 CSV 要交给 csv.reader 等解析器，直接 split 只适合本关的简化数据。','row',['SZ,3,4','BJ,5,8','XA,0,3'],[12,40,0],'f = row.split(◇)\nprint(int(f[◇]) * int(f[◇]))',['","','1','2'],['" "','0','3']);

const workerURL=URL.createObjectURL(new Blob([document.getElementById('python-engine').textContent],{type:'text/javascript'}));
const E=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function mount(el,api,d){
let selected=Array(d.correct.length).fill(null),active=0,typed=false,src='',busy=false,worker,timer,results=[],dead=false;
const source=()=>d.pattern.split('◇').map((s,i)=>s+(i<selected.length?(d.tiles.find(t=>t[1]===selected[i])?.[0]||'___'):'')).join('');
const cell=(v)=>E(String(v).replaceAll('\n',' ↵ '));
function render(){
let n=0;
const slots=d.pattern.split('◇').map((s,i)=>{if(i===selected.length)return E(s);const item=d.tiles.find(t=>t[1]===selected[i]);return E(s)+`<button class="py-slot ${item?'filled':''} ${i===active?'active':''}" data-act="s${i}" aria-label="第${i+1}个空位">${item?E(item[0]):'···'}</button>`}).join('');
el.innerHTML=`<div class="py-zone"><div class="py-tests">${d.inputs.map((inp,i)=>{
const r=results[i],ok=r&&!r.error&&r.value===String(d.targets[i]);return `<div class="py-mail ${r?ok?'pass':'miss':''}"><div class="py-cap">信件 0${i+1}<span>${r?ok?'✓':'×':'✉'}</span></div><code>${d.key} = ${E(JSON.stringify(inp))}</code><div class="py-target">目标 <b>${cell(d.targets[i])}</b></div>${r?`<div class="py-result">输出　${r.error?'报错':cell(r.value||'（空）')}</div>`:''}</div>`}).join('')}</div>
<div class="py-ide"><div class="py-head"><span><i></i> dispatch.py</span><button data-act="mode">${typed?'返回拼图':'手写代码'} ⇄</button></div>
${typed?`<textarea class="py-text" aria-label="手写 Python" autocomplete="off" autocapitalize="off" spellcheck="false" rows="${Math.min(9,Math.max(4,src.split('\n').length+1))}">${E(src)}</textarea>`:`<pre class="py-code">${slots}</pre>`}</div>
${typed?'<div class="py-help">每封信会先自动赋值。替换 ___，用 print 输出。可按 Ctrl / ⌘ + Enter 运行。</div>':`<div class="py-tray">${d.tiles.map(([s,i])=>`<button data-act="t${i}" class="py-tile" ${selected.includes(i)?'disabled':''}>${E(s)}</button>`).join('')}</div>`}
<div class="py-footer"><span>${typed?'Python 3 语法 · Skulpt':selected.includes(null)?'点击积木填空，点已填位置可取回':'程序就绪，试跑三封信'}</span><button data-act="run" class="primary" ${busy?'disabled':''}>▶　${busy?'投递中…':'运行投递'}</button></div></div>`;
if(typed)el.querySelector('textarea').oninput=e=>src=e.target.value
}
function stop(){clearTimeout(timer);worker?.terminate();busy=false}
function fail(message){stop();if(!dead){render();api.note(message,'bad')}}
function run(){
 if(busy)return;
 if(!typed&&selected.includes(null)){active=selected.indexOf(null);render();api.note('还有一个或多个蓝色空位。先点下面的积木把程序补全。');return}
 busy=true;results=[];render();
 try{
 worker=new Worker(workerURL);timer=setTimeout(()=>fail('运行超时。检查循环是否能结束，再重新投递。'),3200);
 worker.onerror=()=>fail('浏览器未能启动离线 Python。请把 HTML 下载后用新版 Chrome 或 Edge 打开。');
 worker.onmessage=({data})=>{
  stop();if(dead)return;
  if(data.some(r=>/EvalError|Content Security Policy|unsafe-eval/i.test(r.error||''))){fail('当前预览不支持运行 Python。请下载完整 HTML，用 Chrome 或 Edge 直接打开。');return}
  results=data;render();let j=data.findIndex((x,i)=>x.error||x.value!==String(d.targets[i]));
  if(j<0){api.win('三封信都准确送达。相同的程序通过了三组输入。');return}
  const e=data[j].error,more=e?(/TimeLimit|maximum call|Recursion/i.test(e)?'检查循环或递归的终止条件。':/NameError/.test(e)?'变量要先赋值，文字要加引号。':/Syntax|Indent/.test(e)?'检查冒号、缩进和括号。':/TypeError/.test(e)?'检查变量类型与运算符是否匹配。':/IndexError/.test(e)?'索引超出列表范围，第一项编号是 0。':''):'';
  api.note('信件 0'+(j+1)+'　'+(e?more+' '+e:'收到「'+(data[j].value||'空白').slice(0,60)+'」，应为「'+d.targets[j]+'」。'+(data[j].value==='name'?'试着去掉 name 外的引号。':'对照输入修改程序。')),'bad')
 };
 worker.postMessage({key:d.key,inputs:d.inputs,code:typed?src:source()})
 }catch(e){fail('Python 运行器无法启动，请在独立浏览器打开本文件。')}
}
function click(e){
 const a=e.target.closest('[data-act]')?.dataset.act;if(!a||busy)return;
 if(a==='run')return run();
 results=[];
 if(a==='mode'){if(!typed)src=source();typed=!typed;render();if(typed){const ta=el.querySelector('textarea');ta.focus();let k=src.indexOf('___');if(k>=0)ta.setSelectionRange(k,k+3)}return}
 if(a[0]==='s'){active=+a.slice(1);selected[active]=null}
 if(a[0]==='t'){if(active===-1){api.note('先点击要更换的积木，再选新积木。');return}selected[active]=+a.slice(1);active=selected.indexOf(null)}
 render()
}
function key(e){if(typed&&e.key==='Enter'&&(e.metaKey||e.ctrlKey)){e.preventDefault();run()}if(typed&&e.key==='Tab'&&e.target.matches('textarea')&&!e.shiftKey){e.preventDefault();e.target.setRangeText('    ',e.target.selectionStart,e.target.selectionEnd,'end');src=e.target.value}}
el.addEventListener('click',click);el.addEventListener('keydown',key);render();
return ()=>{dead=true;stop();el.removeEventListener('click',click);el.removeEventListener('keydown',key)}
}
window.COURSES.py=scenarios;
})();
