// Python-100-Days. Zero-based indices match CATALOG.py and existing saves.
// Mark the editable part(s) of a working program with «…». Each run starts
// with fresh Python variables. Examples use plain data, never executable JS.
const pyLabs = (() => {
  const labs = {};
  function add(index, names, goal, learn, hint, template, ...examples) {
    if (Object.hasOwn(labs, index)) throw Error('Duplicate Python lab ' + index);
    const parts = /«([^«»]+)»/g;
    const solution = template.replace(parts, '$1');
    const starter = template.replace(parts, '___');
    const cases = examples.map(([value, expected]) => {
      const args = names.split(', ');
      const values = args.length === 1 ? [value] : value;
      const prelude = args.map((key, i) => key + ' = ' + JSON.stringify(values[i])).join('\n');
      return [prelude, String(expected)];
    });
    labs[index] = {goal, learn, hint, starter, solution, cases};
  }

  // 起风邮局 · 从第一行输出到对象协作
  add(0, 'port', '解释器已经读入站名 port。让它原样打印站名，试投三站。',
    '脚本里要用 print 显示值。给变量名加引号会把它当作固定文字。',
    '把变量 port 放进括号。', 'print(«port»)',
    ['云港','云港'], ['北塔','北塔'], ['C7','C7']);
  add(1, 'gate', '每张票只打印一行“登机口 编号”，两者之间留一个空格。保留代码里的说明。',
    '井号后的说明不参与执行。print 同时接收多个值时，默认用空格分隔。',
    '在固定文字后用逗号传入 gate。', '# 打印登机条\nprint("登机口", «gate»)',
    [7,'登机口 7'], [12,'登机口 12'], [0,'登机口 0']);
  add(2, 'zip_code, count', '保留邮编前导零，把件数字符串转为整数，补录一件。输出邮编和新件数。',
    '需要保留原格式的编号可以用字符串存储，需要加减的数量先转成整数。',
    '给 count 套上 int(...)。', 'total = «int(count)» + 1\nprint(zip_code, total)',
    [['007','9'],'007 10'], [['032','0'],'032 1'], [['420','11'],'420 12']);
  add(3, 'n, capacity', '每袋最多装 capacity 封，输出装完 n 封信至少要几个袋子。空批次不用袋子。',
    '整除给出满袋数，余数非零时再开一袋。也可以把分子先加上容量减一，再整除。',
    '用 n // capacity 求满袋数，n % capacity 检查余量。',
    'bags = «n // capacity»\nif «n % capacity != 0»:\n    bags += 1\nprint(bags)',
    [[17,5],4], [[12,4],3], [[0,7],0], [[2,3],1]);
  add(4, 'w', '包裹重量为正。1 千克以内收费 5 元，超过 1 到 3 千克收 8 元，更重收 12 元。输出费用。',
    '从较小的上限开始判断。进入 elif 时，前一个条件已经不成立。',
    '两处上限都包含等号。', 'if «w <= 1»:\n    print(5)\nelif «w <= 3»:\n    print(8)\nelse:\n    print(12)',
    [1,5], [2,8], [3,8], [4,12]);
  add(5, 'stop', '按顺序扫描 1 至 9 号。到 stop 号前停止，跳过维修中的 3 号。打印扫描到的编号列表。',
    'break 结束循环，continue 跳过这一轮。要先检查停机条件，才能处理 3 号恰为终点的情况。',
    '遇到 stop 用 break，遇到 3 用 continue。',
    'seen = []\nfor i in range(1, 10):\n    if i == stop:\n        «break»\n    if i == 3:\n        «continue»\n    seen.append(i)\nprint(seen)',
    [7,'[1, 2, 4, 5, 6]'], [3,'[1, 2]'], [1,'[]'], [10,'[1, 2, 4, 5, 6, 7, 8, 9]']);
  add(6, 'n', '前两班邮车各载 1 袋。之后每班等于前两班之和，输出第 n 班载量。班次从 1 开始。',
    '用 a 和 b 保存相邻两班。一次并行赋值能让两个新值都用到更新前的数。',
    '初始 a 已在第 1 班，只向前移动 n−1 次。', 'a, b = 1, 1\nfor i in range(«n - 1»):\n    a, b = «b, a + b»\nprint(a)',
    [1,1], [2,1], [5,5], [8,21]);
  add(7, 'route', '去掉航线首尾两个总站，输出中途站的列表。航线最少有两站。',
    '切片保留起点，不包含终点。下标 −1 指向最后一个元素。',
    '从下标 1 开始，在下标 −1 之前结束。', 'print(route[«1:-1»])',
    [[1,4,3,8],'[4, 3]'], [[9,5],'[]'], [[7,2,4],'[2]']);
  add(8, 'weights', '保留重量至少 3 的包裹，重量翻倍后从重到轻输出列表。',
    '推导式既能筛选又能变换元素。sorted 接收 reverse=True 时按降序排列。',
    '把变换放在 for 前，筛选放在 if 后。', 'out = [«w * 2» for w in weights if «w >= 3»]\nprint(sorted(out, reverse=True))',
    [[3,1,4,2],'[8, 6]'], [[1,2],'[]'], [[5,7,5],'[14, 10, 10]']);
  add(9, 'label', '标签已打包为“站名、起点、终点”。解包元组并输出站名和里程差（终点减起点）。',
    '左侧变量按次序接收对应位置的值。元组可以整体传入，按字段读取。',
    '用三个变量接住 t，最后做一次减法。', 't = tuple(label)\n«port, start, end» = t\nprint(port, «end - start»)',
    [['云港',7,9],'云港 2'], [['南站',1,14],'南站 13'], [['北门',4,4],'北门 0']);
  add(10, 'tag', '去掉标签两端空白，把字母改成大写，删去短横线。保留编号中的零。',
    '字符串方法会生成新值，可以串联起来逐步清洗。',
    '先 strip()，再 upper()，最后 replace("-", "")。', 'print(tag.«strip().upper().replace("-", "")»)',
    [' ab-007 ','AB007'], ['X-y-2','XY2'], [' sz90','SZ90']);
  add(11, 'old, today', '昨天和今天的站号都有重复。找出仅今天新增的站号，升序输出，不重复。',
    '集合差 A − B 表示属于 A 但不属于 B 的元素。集合本身没有排序保证。',
    '把两份列表转为集合，用今天减昨天。', 'new = «set(today) - set(old)»\nprint(sorted(new))',
    [[[1,2],[2,3,3]],'[3]'], [[[3,4],[4]],'[]'], [[[],[9,2,2]],'[2, 9]']);
  add(12, 'sites, target', '统计每个站点的来信数，再输出 target 站的数量。没收到信就输出 0。',
    '字典的 get 可以为缺失的键指定初值，再把加一后的计数写回去。',
    '累加和查询都要应对没见过的键。', 'counts = {}\nfor site in sites:\n    counts[site] = «counts.get(site, 0) + 1»\nprint(«counts.get(target, 0)»)',
    [[['北','南','北'],'北'],2], [[['西'],'南'],0], [[['东','南'],'东'],1]);
  add(13, 'n, vip_base', '定义运费函数，每件 2 元，默认基础费 3 元。一次输出普通价和指定基础费的会员价。',
    '默认参数让调用方可以省略一个实参。return 交回计算结果，外层再统一打印。',
    'base 默认设为 3，让返回值同时用到 base 和 count。', 'def fee(count, base=«3»):\n    return «base + 2 * count»\nprint(fee(n), fee(n, vip_base))',
    [[4,1],'11 9'], [[0,0],'3 0'], [[9,2],'21 20']);
  add(14, 'hours', '统计一组非空运输时长。输出最短、最长和极差，彼此用空格分隔。',
    '把统计过程封装进函数，可以先求两个极值，再把差作为第三个返回值。',
    '用 min、max 取极值。极差等于最大值减最小值。', 'def stats(xs):\n    lo, hi = «min(xs), max(xs)»\n    return lo, hi, «hi - lo»\na, b, c = stats(hours)\nprint(a, b, c)',
    [[8,1,3,4],'1 8 7'], [[2],'2 2 0'], [[4,4,7],'4 7 3']);
  add(15, 'bags', '每条记录依次包含站名、重量。按重量降序投递，同重保持原顺序，输出以空格分隔的站名。',
    '排序键只返回重量。Python 的稳定排序让键值相同的记录保留原有相对顺序。',
    '用 lambda row: row[1] 取得重量。', 'ordered = sorted(bags, key=«lambda row: row[1]», reverse=True)\nprint(" ".join(row[0] for row in ordered))',
    [[['西',3],['北',1],['南',3]],'西 南 北'], [[['Z',1],['A',1]],'Z A'], [[['X',2],['Y',7]],'Y X']);
  add(16, 'n', '给计价函数套上审计装饰器。先打印“已核价”，再由外层打印原函数返回的邮资。',
    '装饰器接收函数并返回包装函数。包装层做完额外工作，还要把原结果交回调用方。',
    '先调用 fn(x) 保存结果，记录后返回它。', 'def audit(fn):\n    def wrapped(x):\n        result = «fn(x)»\n        print("已核价")\n        return «result»\n    return wrapped\n@audit\ndef fee(x):\n    return 2 * x + 1\nprint(fee(n))',
    [0,'已核价\n1'], [4,'已核价\n9'], [7,'已核价\n15']);
  add(17, 'n', '两只邮袋都从空袋开始。甲袋收 n 封，乙袋收 1 封，按甲乙顺序输出各自计数。',
    '构造方法为每个实例单独创建计数。对象调用方法时，self 指向当前对象。',
    '初始化和更新都写 self.count。', 'class Bag:\n    def __init__(self):\n        «self.count = 0»\n    def put(self):\n        «self.count += 1»\na, b = Bag(), Bag()\nfor i in range(n):\n    a.put()\nb.put()\nprint(a.count, b.count)',
    [0,'0 1'], [1,'1 1'], [6,'6 1']);
  add(18, 'grams', '运单对象用克存重量，柜台只读整千克数（舍去余量）。实现 kg 属性并输出结果。',
    '用 @property 把一段计算包装成读取属性的接口，可以避免存两份相同含义的数据。',
    '在属性方法里让 self.grams 整除 1000，读取 kg 时不用括号。', 'class Parcel:\n    def __init__(self, g):\n        self.grams = g\n    @property\n    def kg(self):\n        return «self.grams // 1000»\np = Parcel(grams)\nprint(«p.kg»)',
    [999,0], [1000,1], [3750,3]);
  add(19, 'orders', '一名固定岗领 3000 元，若干计件岗每单 4 元。orders 记录各计件岗单量，输出本月工资总和。',
    '不同对象只要提供同名方法，汇总程序就能用统一的方式调用，具体公式由各类决定。',
    '计件岗乘以单价，循环里统一调用 pay()。', 'class Fixed:\n    def pay(self):\n        return 3000\nclass Courier:\n    def __init__(self, n):\n        self.n = n\n    def pay(self):\n        return «self.n * 4»\nteam = [Fixed()] + [Courier(n) for n in orders]\nprint(sum(«person.pay()» for person in team))',
    [[80],3320], [[3,0,5],3032], [[],3000]);

  // 语言应用 · 对文件和网络只处理给定的离线数据
  add(20, 'lines', '运单文件已读成文本行。合计能转成整数的件数，跳过破损行，输出总数。',
    '每行单独尝试转换，遇到 ValueError 只跳过这一条，随后仍可处理下一行。',
    'try 内调用 int，except 后写 ValueError。', 'total = 0\nfor line in lines:\n    try:\n        total += «int(line)»\n    except «ValueError»:\n        continue\nprint(total)',
    [['3','坏','04'],7], [['?','0'],0], [[' 5 ','3'],8], [['1','2','3'],6]);
  add(21, 'record', '把交接字典中的整数 id 和 n 按顺序写成紧凑 JSON 文本，只含这两个字段，不留空格。',
    'JSON 对象的键用双引号包围，整数不用引号。此处只练习固定字段的整数编码，真实数据可用 json.dumps。',
    '用 str 把两个整数变成文本，再插进已经给出的固定格式。', 'print(\'{"id":\' + «str(record["id"])» + \',"n":\' + «str(record["n"])» + "}")',
    [{id:7,n:2},'{"id":7,"n":2}'], [{id:1,n:0},'{"id":1,"n":0}'], [{id:82,n:14},'{"id":82,"n":14}']);
  add(22, 'code, address', '制作两栏 CSV。首栏纯数字编号保留前导零，地址一律用双引号包围，内部双引号写两遍。',
    '逗号是字段分隔符。用双引号包住含逗号的字段，并转义字段内的引号，读者才知道哪里换列。',
    '用 replace 把每个双引号替换成两个。', 'safe = address.replace(\'"\', «\'""\'»)\nprint(code + \',"\' + safe + \'"\')',
    [['007','河,北'],'007,"河,北"'], [['01','A"B'],'01,"A""B"'], [['9','塔楼'],'9,"塔楼"']);
  add(23, 'sheet, row', '旧表格已读成二维列表，首行是标题。row 是从 1 开始的工作表行号。读出这一行 B 列的件数。',
    '工作表从第 1 行、第 1 列计数。二维列表和 xlrd 的位置下标都从 0 开始。',
    '先减去一得到行下标，再取列下标 1。', 'print(sheet[«row - 1»][«1»])',
    [[[['站','件'],['北',8],['南',2]],2],8], [[[['站','件'],['西',1],['南',6]],3],6], [[[['站','件'],['东',0]],2],0]);
  add(24, 'last', '新清册从 B2 到 B 列第 last 行。给末尾合计格生成 Excel 公式文本，形如 =SUM(B2:B5)。',
    '公式中的单元格引用沿用表内行号。合计格本身在数据区之后，不能也算进去。',
    '把 last 的文字形式拼接在第二个 B 后面。', 'print("=SUM(B2:B" + «str(last)» + ")")',
    [5,'=SUM(B2:B5)'], [2,'=SUM(B2:B2)'], [103,'=SUM(B2:B103)']);
  add(25, 'kind, site', '离线制作公文操作单。Word 的站名写成“加粗 站名”，PPT 的站名写成“标题 站名”。',
    '文档按段落中的文字片段设置字形，演示文稿常用标题占位符。先按输出格式选择操作。',
    '用字典把格式名映射到动作名。', 'actions = {"Word": "加粗", "PPT": "标题"}\nprint(«actions[kind]», site)',
    [['Word','南'],'加粗 南'], [['PPT','北'],'标题 北'], [['PPT','云港'],'标题 云港']);
  add(26, 'pages, stamp', 'PDF 页已简化为页名列表。按原顺序给每页叠加邮戳，输出以空格分隔的“页名+戳名”。',
    '先合成单页，再依次把合成结果交给输出器。这里用字符串模拟图层次序。',
    '把 page、加号文字和 stamp 拼接后追加到 out。', 'out = []\nfor page in pages:\n    out.append(«page + "+" + stamp»)\nprint(" ".join(out))',
    [[['A','B'],'红'],'A+红 B+红'], [[['C'],'蓝'],'C+蓝'], [[['3','1','2'],'S'],'3+S 1+S 2+S']);
  add(27, 'x, y, w, h', '裁剪邮票图。给定左上角 x、y 和宽高 w、h，输出 Pillow 裁剪框的左、上、右、下四个坐标。',
    '右边界和下边界不包含在裁剪区域里，横向取到 x+w 之前即可。',
    '右边界用 x+w，下边界用 y+h。', 'print(x, y, «x + w», «y + h»)',
    [[10,20,80,60],'10 20 90 80'], [[0,0,1,1],'0 0 1 1'], [[4,3,2,8],'4 3 6 11']);
  add(28, 'channel, code', '仅预览通知草稿。邮件以“主题”开头，短信以“提醒”开头，后接空格和保留前导零的取件号。',
    '通知模板可单独保存。渠道决定所用模板，数据填充后先预览再交给发送系统。',
    '判断 channel 是否等于 mail，使用两种不同的前缀。', 'prefix = "主题" if «channel == "mail"» else "提醒"\nprint(prefix, code)',
    [['mail','009'],'主题 009'], [['sms','002'],'提醒 002'], [['sms','103'],'提醒 103']);
  add(29, 'code', '模拟整串匹配 [A-Z]{2}[0-9]{3}。只接受两个大写英文字母加三个半角数字，打印 True 或 False。',
    '完整匹配要求长度和每个位置都合格。逐个比较字符上下界，可以在离线练习中复现这个固定模式。',
    '先检查长度，再要求前两位都介于 A 和 Z，后三位都介于 0 和 9。',
    'letters = all(«"A" <= c <= "Z"» for c in code[:2])\ndigits = all(«"0" <= c <= "9"» for c in code[2:])\nprint(«len(code) == 5» and letters and digits)',
    ['AB007','True'], ['Az007','False'], ['AA1234','False'], ['BC1X8','False'], ['ZZ999','True']);


  // 进阶、数据库与 Django · 用本地记录复现关键步骤
  add(30, 'nums', '平方生成器已启动。先打印第一个平方，再打印剩余平方的列表，最后再次转成列表并打印。输入非空。',
    '生成器每取一次就前进一次，耗尽后不会自动倒回起点。', 'next 先取一项，list 再取走余下所有项。',
    'g = (x * x for x in nums)\nprint(«next(g)»)\nprint(«list(g)»)\nprint(list(g))',
    [[2,3,4],'4\n[9, 16]\n[]'], [[7],'49\n[]\n[]'], [[0,1],'0\n[1]\n[]']);
  add(31, 'site', '把不含特殊字符的站名放进网页一级标题，输出完整的 HTML 片段。',
    '起始标签和结束标签一起标识标题层级。真实网页处理外部文本时还需要 HTML 转义。',
    '给站名加上 <h1> 和 </h1>。', 'print(«"<h1>" + site + "</h1>"»)',
    ['南港','<h1>南港</h1>'], ['Gate 1','<h1>Gate 1</h1>'], ['A','<h1>A</h1>']);
  add(32, 'sites', '模拟 Linux 的 sort | uniq -c。按站号字母升序输出每站一行“次数 站号”。',
    '同站记录排在一起后才能正确统计连续重复项。在 Python 中可先取不同站号再逐一统计。',
    '遍历 sorted(set(sites))，用 count 求出现次数。',
    'for s in «sorted(set(sites))»:\n    print(«sites.count(s)», s)',
    [['B','A','B'],'1 A\n2 B'], [['Z'],'1 Z'], [['C','C','B','A'],'1 A\n1 B\n2 C']);
  add(33, 'schema, db', '模拟选择数据库后的表清单。schema 将库名映射到表名列表。按字母序输出 db 的所有表名，用空格分隔。',
    '可先选中一个数据库，再列出其中的表。其他库的同名表不会自动并到当前库。',
    '先按 db 取列表，再对表名执行 sorted。', 'tables = «schema[db]»\nprint(" ".join(«sorted(tables)»))',
    [[{mail:['site','bag'],test:['log']},'mail'],'bag site'], [[{mail:['site'],test:['log']},'test'],'log'], [[{t:['y','b','c']},'t'],'b c y']);
  add(34, 'rows', '检查建表约束。每行是编号和站名。要求编号唯一、站名不为 None。输入中的短横线代表缺失值，合法才打印 True。',
    '主键唯一性需要跨行比较。非空约束则要逐行验证，本关用约定的标记替代数据库的 NULL。',
    '比较去重前后长度，再用 all 检查每行第二列。',
    'ids = [r[0] for r in rows]\nunique = «len(ids) == len(set(ids))»\nprint(unique and all(«r[1] != "-"» for r in rows))',
    [[[1,'南'],[2,'南']],'True'], [[[1,'西'],[1,'北']],'False'], [[[2,'-']],'False']);
  add(35, 'rows, target, weight', '模拟一条带 WHERE 条件的更新。行里依次是唯一编号、重量。只改 target 的重量，然后按原顺序打印全部重量列表。',
    'UPDATE 的筛选条件决定哪些行改变。条件没有命中时表仍需保持原样。',
    '比较 r[0] 和 target，只更新匹配行的 r[1]。', 'for r in rows:\n    if «r[0] == target»:\n        «r[1] = weight»\nprint([r[1] for r in rows])',
    [[[[1,2],[3,8]],3,5],'[2, 5]'], [[[[2,5]],8,3],'[5]'], [[[[7,3],[2,1]],7,4],'[4, 1]']);
  add(36, 'rows, minimum', '每行包含站号和签收标志（1 已签收）。输出达到 minimum 件签收量的站号列表，按数字升序。',
    'WHERE 先筛选行，GROUP BY 再分组，HAVING 最后按组筛选。这里用计数字典实现同样的结果。',
    '只累加已签收的记录，再筛出达到下限的站。',
    'counts = {}\nfor s, done in rows:\n    if «done == 1»:\n        counts[s] = counts.get(s, 0) + 1\nprint(sorted(s for s in counts if «counts[s] >= minimum»))',
    [[[[1,1],[1,0],[2,1],[2,1]],2],'[2]'], [[[[7,1],[3,1]],1],'[3, 7]'], [[[[5,0]],1],'[]']);
  add(37, 'grants, revoke', '本地模拟报表员的授权表。删除本次撤销的权限后，打印是否仍持有 SELECT。',
    '撤销某个授权只影响指定权限。集合差可以复现仅有直接授权时的这一步。',
    '把两份记录转成集合，取差后检查成员。', 'remaining = «set(grants) - set(revoke)»\nprint(«"SELECT" in remaining»)',
    [[['SELECT','UPDATE'],['UPDATE']],'True'], [[['SELECT'],['SELECT']],'False'], [[[],[]],'False']);
  add(38, 'scores, x', '按照件数从高到低做 SQL RANK 排名。同分同名次，后一位会跳号。输出成绩 x 对应的名次。',
    '名次等于严格高于该成绩的人数加一。无需去重，高分并列仍然占用多席。',
    '统计 v > x 的人数。', 'rank = 1 + sum(1 for v in scores if «v > x»)\nprint(rank)',
    [[[9,9,4],4],3], [[[9,9,4],9],1], [[[4,8,2,4],4],2]);
  add(39, 'records', '模拟只读视图。原表每条记录含站号、件数和内部备注。输出仅保留前两列的二维列表。',
    '视图可以把常用的列选择封装起来，调用方只拿到查询结果中选定的字段。',
    '对每条记录取前两项，切片右边界填 2。', 'def report(rows):\n    return [«r[:2]» for r in rows]\nprint(report(records))',
    [[[1,2,'A'],[3,4,'B']],'[[1, 2], [3, 4]]'], [[], '[]'], [[[9,0,'C']],'[[9, 0]]']);
  add(40, 'filters', '联合索引按 site、day、id 排列。filters 是等值条件字段。算出能从最左端连续匹配多少列。',
    '普通索引前缀查找从第一列开始，遇到缺失列就停止。条件在查询里的书写次序不影响本题。',
    '遍历索引字段，遇到第一个未提供的字段就 break。',
    'n = 0\nfor col in ["site", "day", "id"]:\n    if «col not in filters»:\n        break\n    n += 1\nprint(n)',
    [['day','id'],0], [['site','id'],1], [['day','site'],2], [['id','site','day'],3]);
  add(41, 'old, changes', '模拟数据库事务。库存从 old 开始，按序应用增减量。任何一步库存为负就整批回滚，打印最终库存。',
    '事务可以把多次更新一起提交或全部撤回。保留原数，在临时副本上试算。',
    '中途出现负数时恢复 old 并结束循环。',
    'stock = old\nfor delta in changes:\n    stock += delta\n    if «stock < 0»:\n        stock = «old»\n        break\nprint(stock)',
    [[5,[2,-4]],3], [[2,[-3,5]],2], [[7,[-4,-3]],0]);
  add(42, 'label', '模拟 Hive 的拆分和标准化。输入为“站码-编号”，站码改成大写，编号去掉前导零。输出两栏。',
    '同一原始字符串可以拆成多个字段。编号转整数只适合本题明确要丢弃前导零的场合。',
    '按短横线拆分，再用 upper 和 int。', 'site, num = label.«split("-")»\nprint(«site.upper()», int(num))',
    ['ab-007','AB 7'], ['Z-1','Z 1'], ['cd-000','CD 0']);
  add(43, 'n', '模拟 Django 文本模板，把唯一占位符 {{ n }} 替换成当天件数，打印渲染结果。',
    '视图准备上下文，模板负责布局。这里仅模拟单个整数占位符，不执行模板代码。',
    '用 replace 替换完整占位符，件数先转为字符串。',
    'template = "今日 {{ n }} 件"\nprint(template.replace("{{ n }}", «str(n)»))',
    [0,'今日 0 件'], [7,'今日 7 件'], [42,'今日 42 件']);
  add(44, 'bags, site', '模拟 ORM 的 filter。每条邮袋记录含编号、所属站点。按原顺序输出该站所有邮袋编号的列表。',
    '按站点筛选可能返回多条结果，也可能一条都找不到。列表可以表示这种查询的输出。',
    '先用第二列比较站点，选中后保留第一列。', 'print([«row[0]» for row in bags if «row[1] == site»])',
    [[[[8,'N'],[3,'E'],[2,'N']],'N'],'[8, 2]'], [[[[5,'W']],'S'],'[]'], [[[[1,'E']],'E'],'[1]']);
  add(45, 'count, statuses', '模拟 Ajax 点赞按钮。按顺序读响应状态码，每次 2xx 才把当前数字加一。输出最后显示的数。',
    '异步请求完成后要检查结果。页面按约定只为成功响应更新局部状态。',
    '2xx 从 200 开始，到 300 之前结束。', 'for status in statuses:\n    if «200 <= status < 300»:\n        count += 1\nprint(count)',
    [[3,[200,404,204]],5], [[7,[300,500]],7], [[0,[201]],1]);
  add(46, 'sessions, sid', '浏览器只提供会话编号 sid。模拟后端查表，输出对应昵称，无效编号显示“游客”。',
    '采用数据库会话时，浏览器保存标识，服务端用它查询会话内容。这里的编号都是模拟数据。',
    '用 sessions.get 提供游客这个默认值。', 'print(«sessions.get(sid, "游客")»)',
    [[{a:'北风',b:'小云'},'a'],'北风'], [[{},'z'],'游客'], [[{s:'小满'},'s'],'小满']);
  add(47, 'amounts', '制作文本日报的合计行。输出“合计 件数”，件数用零补齐至少四位，超过四位不截断。',
    '报表先做数值汇总，最后一步才处理显示格式。zfill 能按指定宽度补零。',
    '先求和，再对字符串调用 zfill(4)。', 'total = «sum(amounts)»\nprint("合计", str(total).«zfill(4)»)',
    [[2,3],'合计 0005'], [[], '合计 0000'], [[9999,12],'合计 10011']);
  add(48, 'n', '日志显示列表查一次，每个邮袋再单独查一次站点。改成一次联表后，输出优化前查询次数、节省次数。',
    '这类 N+1 查询里，主查询只发生一次，逐条关联查询的成本随着记录数增长。',
    '优化前为 1+n，节省次数等于优化前减去 1。', 'before = «1 + n»\nprint(before, «before - 1»)',
    [20,'21 20'], [0,'1 0'], [3,'4 3']);
  add(49, 'layers', '模拟中间件日志。进入时按列表顺序记录名称，中间打印 V 表示视图，退出时反序记录。各项用空格分隔。',
    '中间件层层包裹视图，最先进入的一层最后返回。倒序切片可以复现返回路线。',
    '把 layers 的倒序副本加到列表尾部。', 'log = layers + ["V"] + «layers[::-1]»\nprint(" ".join(log))',
    [['A','B'],'A B V B A'], [[], 'V'], [['X'],'X V X']);
  add(50, 'data', '前端收到结构固定的接口响应。读取 rows 数组，输出其中所有记录的 n 字段之和。',
    '对象按字段名取值，数组需要逐条遍历。接口两边要使用一致的字段名。',
    '取 data["rows"]，再累加每项的 row["n"]。', 'rows = «data["rows"]»\nprint(sum(«row["n"]» for row in rows))',
    [{rows:[{site:'N',n:4},{site:'W',n:7}]},11], [{rows:[]},0], [{rows:[{site:'S',n:3}]},3]);
  add(51, 'method, bag_id', '组装模拟 REST 请求行。POST 发往集合 /bags/，GET 和 PATCH 发往 /bags/编号/。方法与路径中间一个空格。',
    '同一资源可以用不同 HTTP 方法操作。此处创建作用于集合，读取和部分更新作用于单个对象。',
    '只有 method 不是 POST 时才加上编号和末尾斜杠。', 'path = "/bags/"\nif «method != "POST"»:\n    path += «str(bag_id) + "/"»\nprint(method, path)',
    [['POST',0],'POST /bags/'], [['GET',8],'GET /bags/8/'], [['PATCH',17],'PATCH /bags/17/']);
  add(52, 'ids, page, size', '邮袋已过滤但顺序打乱。先按编号升序排好，再按从 1 开始的页码，输出本页列表。',
    '分页前需要稳定的顺序。先跳过前面各页，再截取一页，末页允许不满。',
    '起始位置是 (page−1)×size，右边界再加一页。',
    'start = «(page - 1) * size»\nprint(sorted(ids)[«start:start + size»])',
    [[[7,1,5,2,9],2,2],'[5, 7]'], [[[3,1,2],2,2],'[3]'], [[[4],3,1],'[]'], [[[9,6],1,2],'[6, 9]']);
  add(53, 'requests', '模拟初始为空且不失效的缓存。只有首次访问某站才去数据库读取，输出数据库查询次数和缓存命中次数。',
    '缓存未命中时查询并回填。重复访问相同键时能复用上次结果。',
    '用集合保存已读过的站号，命中数等于总数减去未命中数。',
    'seen = set()\nfor key in requests:\n    if key not in seen:\n        «seen.add(key)»\nprint(len(seen), «len(requests) - len(seen)»)',
    [[1,2,1,1],'2 2'], [[], '0 0'], [[3,4,5],'3 0']);
  add(54, 'number, code', '短信服务仅接受 to 和 code 两个字段。构造离线请求字典，依次打印接收号与验证码，保留前导零。',
    '第三方接口约定字段名和类型。把号码作为文本传递，能保留前导零。这里只准备虚构草稿。',
    'to 对应 number，code 对应同名变量。', 'body = {"to": «number», "code": «code»}\nprint(body["to"], body["code"])',
    [['T01','0090'],'T01 0090'], [['T02','6001'],'T02 6001'], [['T03','0000'],'T03 0000']);
  add(55, 'jobs, now', '模拟定时任务，每项为“触发分钟、任务号”。按列表原顺序输出截至 now 已到期的任务号列表。',
    '计划时刻早于或等于当前时刻的任务都可以进入待执行队列，未来任务继续等待。',
    '如果 minute <= now 就收下 job。', 'print([«job» for minute, job in jobs if «minute <= now»])',
    [[[[2,8],[7,1],[5,3]],5],'[8, 3]'], [[[[4,1]],3],'[]'], [[[[1,2],[2,3]],7],'[2, 3]']);
  add(56, 'w', '为邮资单元测试编写期望值。重量非正输出 ValueError，正数至 1 千克输出 5，更重输出 8。',
    '单元测试的期望结果来自需求，边界值和无效输入都要覆盖。此处用文字记录期望的异常名。',
    '先单独处理 w <= 0，再判断 1 千克边界。',
    'if «w <= 0»:\n    print("ValueError")\nelse:\n    print(«5 if w <= 1 else 8»)',
    [-1,'ValueError'], [0,'ValueError'], [1,5], [2,8]);
  add(57, 'checks', '模拟上线闸门。检查结果 1 表示通过、0 表示失败。输出首个失败步骤的编号，从 1 计数。全部通过输出 OK。',
    '上线步骤有依赖关系，失败后要停在最早出错的步骤，后续检查不能掩盖先前的故障。',
    '用 enumerate(checks, 1) 编号，找到 0 后 break。', 'result = "OK"\nfor i, ok in «enumerate(checks, 1)»:\n    if not ok:\n        result = i\n        break\nprint(result)',
    [[1,1,1,1],'OK'], [[1,0,0,1],2], [[0,1,1,1],1]);


  // 采集与并发 · 仅调度题内给定的数据
  add(58, 'paths', '协议只允许读取 /public/ 下的班表。输入为已规范化的站内路径列表，统计范围内的路径数，不发请求。',
    '先按明确授权范围限制候选列表。路径前缀末尾的斜杠可以排除名称相近的目录。',
    '用 startswith 检查完整前缀 /public/。',
    'print(sum(1 for p in paths if «p.startswith("/public/")»))',
    [['/public/1','/private/2'],1], [['/publicity/3','/public'],0], [['/public/x','/public/y'],2]);
  add(59, 'nodes', '页面已解析成节点字典。只保留标签为 a 且类名恰为 port 的节点，按顺序打印它们的 href，每行一个。',
    '先按标签和属性筛选节点，再从命中节点提取链接。此处每个节点只有一个类名。',
    '标签和类名要同时成立，最后读取 href。',
    'for node in nodes:\n    if «node["tag"] == "a" and node["class"] == "port"»:\n        print(«node["href"]»)',
    [[{tag:'a',class:'port',href:'/7'},{tag:'a',class:'info',href:'/3'}],'/7'],
    [[{tag:'p',class:'port'},{tag:'a',class:'port',href:'/A'}],'/A'],
    [[{tag:'a',class:'port',href:'/1'},{tag:'a',class:'port',href:'/2'}],'/1\n/2']);
  add(60, 'status, body', '模拟请求班表。仅当状态码为 200 才读取 body 中的 n。其他状态一律输出 ERR。',
    '先核对接口约定的成功状态，再提取字段。错误响应可能使用完全不同的结构。',
    '判断状态码后再访问 body["n"]。', 'if «status == 200»:\n    print(«body["n"]»)\nelse:\n    print("ERR")',
    [[200,{n:7}],7], [[404,{}],'ERR'], [[200,{n:0}],0], [[500,{n:3}],'ERR']);
  add(61, 'stock, requests', '模拟已由同一把锁保护的取件过程。每次请求领一封，有货才扣减，输出成功次数和剩余库存。',
    '检查库存与扣减必须在同一临界区内完成。串行模拟一次只允许一个请求修改库存。',
    '只有 stock 大于 0 才能同时增加成功次数、减少库存。',
    'ok = 0\nfor i in range(requests):\n    if «stock > 0»:\n        «stock -= 1»\n        ok += 1\nprint(ok, stock)',
    [[2,4],'2 0'], [[5,3],'3 2'], [[0,1],'0 0']);
  add(62, 'queue', '子进程结果已送入队列，每项是进程号和件数。按到达次序逐项取出，输出处理的记录数与件数总和。',
    '父进程汇总时每条结果只消费一次。这里用列表模拟已经收齐的消息，pop(0) 取队首。',
    '解包第一个元素，累加它的第二栏。', 'n = total = 0\nwhile queue:\n    pid, count = «queue.pop(0)»\n    n += 1\n    total += «count»\nprint(n, total)',
    [[[2,3],[1,5]],'2 8'], [[], '0 0'], [[[7,0]],'1 0']);
  add(63, 'pages, slots, seconds', '每页耗时相同，同时最多处理 slots 页。忽略额外开销，求获准班表全部读完的最少秒数。',
    '一轮可以处理一整批页面，末批就算只有一页也要等完整一轮。',
    '页数除以并发位数后向上取整，再乘每轮秒数。',
    'rounds = «(pages + slots - 1) // slots»\nprint(rounds * seconds)',
    [[4,2,2],4], [[5,2,3],9], [[0,4,2],0], [[2,4,5],5]);
  add(64, 'tasks', '模拟 asyncio.gather。每项为任务名和耗时，全部同时开始，无依赖。按提交顺序输出任务名，最后打印一行总秒数。',
    '结果按提交顺序返回，等待时间由最慢的任务决定。输入至少有一项。',
    '第一行取每项名称，用空格连接。第二行取耗时的最大值。',
    'print(" ".join(«name» for name, t in tasks))\nprint(«max(t for name, t in tasks)»)',
    [[['A',5],['B',1]],'A B\n5'], [[['X',3]],'X\n3'], [[['Z',1],['C',4],['F',2]],'Z C F\n4']);
  add(65, 'states', '测试页每秒采样一次，首帧为第 0 秒。每帧记录按钮是否可见、是否启用，1 表示是。输出首次可点击的秒数，始终不可点输出 -1。',
    '显式等待检查目标状态。按钮已经可见时，仍可能尚未启用。',
    '同时检查两个条件，第一次满足后就停止。',
    'hit = -1\nfor t, pair in enumerate(states):\n    if «pair[0] and pair[1]»:\n        hit = t\n        break\nprint(hit)',
    [[[0,0],[1,0],[1,1]],2], [[[1,1],[1,1]],0], [[[0,1],[1,0]],-1]);
  add(66, 'items', '模拟 Scrapy 数据管道。丢弃空白站名，去掉站名两端空白并按首次出现顺序去重，输出用空格分隔的结果。',
    '采集回调提取字段后，管道还可以负责清洗、过滤和去重。先清洗再比较。',
    'strip 后检查是否非空，且尚未收录。', 'out = []\nfor item in items:\n    name = «item.strip()»\n    if «name and name not in out»:\n        out.append(name)\nprint(" ".join(out))',
    [[' B ','A','B'],'B A'], [[' ','X'],'X'], [['N','N',' S '],'N S']);

  // 数据分析与可视化 · 纯 Python 复现数组和表格运算
  add(67, 'hours', '统计慢件占比。运输严格超过 24 小时才算慢件。样本非空，输出整数百分数，舍去小数，不带百分号。',
    '先定阈值，再按同一批样本计算分子分母。先乘 100 再整除可保留到整数百分数。',
    '统计小时数大于 24 的记录，用全部样本数作分母。',
    'slow = sum(1 for t in hours if «t > 24»)\nprint(«slow * 100 // len(hours)»)',
    [[20,25,24],33], [[24,18],0], [[36,40],100], [[1,26],50]);
  add(68, 'required, installed', '开工前检查分析环境。给定所需包名与已装包名，按字母序输出缺少的包，用空格分隔。全部齐备输出 OK。',
    '依赖清单与当前环境的包名作集合差，可快速定位缺项。本题只检查名称。',
    '用 set 去重求差，再排序输出。', 'missing = «set(required) - set(installed)»\nprint(" ".join(sorted(missing)) if missing else "OK")',
    [[['numpy','pandas'],['numpy']],'pandas'], [[['numpy'],['numpy','extra']],'OK'], [[['scipy','pandas','numpy'],['pandas']],'numpy scipy']);
  add(69, 'a, col', '用嵌套列表模拟 NumPy 二维数组取列。col 从 0 开始，按原行顺序输出这一列的列表。',
    '数组的 a[:, col] 表示所有行、指定列。用列表实现时需要遍历每一行。',
    '在推导式中从 row 取下标 col。', 'print([«row[col]» for row in a])',
    [[[[2,5,8],[1,4,7]],1],'[5, 4]'], [[[[3],[8],[4]],0],'[3, 8, 4]'], [[[[6,7]],0],'[6]']);
  add(70, 'a', '每行是一站，每列是一天。模拟 NumPy sum(axis=0)，输出每天跨站合计的列表。输入是非空矩形表。',
    '沿第 0 轴求和时，行这一维被合并，列仍保留。zip(*a) 可把同列各项聚在一起。',
    '对 zip(*a) 产生的每个列元组求和。', 'print([«sum(column)» for column in «zip(*a)»])',
    [[[1,5],[3,7]],'[4, 12]'], [[[2,3,4]],'[2, 3, 4]'], [[[8],[2],[1]],'[11]']);
  add(71, 'a, offset', '模拟按列广播。给矩阵每行都加同一条补贴向量 offset，长度与列数相同。输出更新后的二维列表。',
    '一维向量按最后一个维度对齐，同一列在每一行使用相同的补贴。',
    '遍历每行，再让 row 与 offset 用 zip 配对相加。',
    'out = []\nfor row in a:\n    out.append([«x + y» for x, y in «zip(row, offset)»])\nprint(out)',
    [[[[1,2],[3,4]],[1,0]],'[[2, 2], [4, 4]]'], [[[[5,4,1]],[2,3,8]],'[[7, 7, 9]]'], [[[[0],[7]],[3]],'[[3], [10]]']);
  add(72, 'a, price', '每行记录一条路线的各类邮袋数量，price 是各类单价。模拟矩阵乘向量，输出各路线总价列表。',
    '逐行计算点积，每类数量乘对应单价后求和。单价的次序需和数量列一致。',
    '对 zip(row, price) 的每一对求乘积并累加。',
    'totals = []\nfor row in a:\n    totals.append(sum(«n * p» for n, p in zip(row, price)))\nprint(totals)',
    [[[[2,1],[1,3]],[4,5]],'[13, 19]'], [[[[3,0]],[0,2]],'[0]'], [[[[1],[5],[2]],[8]],'[8, 40, 16]']);
  add(73, 'a, b', '模拟两份 Series 按站名对齐相加。缺失项按零处理，按站名字母序输出合计数列表。',
    '先找出两边所有标签，再逐个标签取值。这样只出现了一天的站点也能保留。',
    '用集合并集列出键，在两张表中都用 get 补零。',
    'keys = sorted(«set(a) | set(b)»)\nprint([«a.get(k, 0) + b.get(k, 0)» for k in keys])',
    [[{N:2,S:5},{S:1,W:4}],'[2, 6, 4]'], [[{X:3},{}],'[3]'], [[{A:1,B:4},{B:8,A:5}],'[6, 12]']);
  add(74, 'rows, label, pos', '模拟 loc 和 iloc。每行包含唯一数字标签与件数。按给定标签和从 0 开始的位置各查一次，输出两次件数。',
    'loc 根据标签，iloc 根据位置。数字标签与所在行的位置可以不同，两次查询都保证存在。',
    'dict(rows) 可按标签查值，rows[pos] 取出整行后再取第二列。',
    'by_label = dict(rows)\nprint(«by_label[label]», «rows[pos][1]»)',
    [[[[10,2],[20,8],[30,4]],20,0],'8 2'], [[[[9,5],[2,7]],9,1],'5 7'], [[[[8,0]],8,0],'0 0']);
  add(75, 'rows', '每行是单号、记录时间、重量。时间不重复，重量 -1 表示缺失。仅检查各单最新一条，按升序输出缺失重量的单号列表。',
    '应先按时间选出最新记录，再判断缺失。提前丢掉缺失行会错误恢复过期数据。',
    '按时间升序遍历，用新重量覆盖旧重量，再筛选 -1。',
    'latest = {}\nfor key, t, w in sorted(rows, key=«lambda r: r[1]»):\n    latest[key] = w\nprint(sorted(k for k in latest if «latest[k] == -1»))',
    [[[1,3,-1],[1,1,5],[2,2,4]],'[1]'], [[[9,1,-1],[9,2,0]],'[]'], [[[8,2,-1],[2,1,-1]],'[2, 8]']);
  add(76, 'rows', '模拟分组汇总，每行记录站名和件数。输出总量最大的站名与总件数。输入非空且冠军唯一。',
    '先组内求和再跨组比较。单笔数量最多的站未必拥有最高的总量。',
    '字典按站累计，max 的 key 使用 totals.get。',
    'totals = {}\nfor s, n in rows:\n    totals[s] = «totals.get(s, 0) + n»\nsite = max(totals, key=«totals.get»)\nprint(site, totals[site])',
    [[['N',2],['S',5],['N',4]],'N 6'], [[['A',0]],'A 0'], [[['A',8],['B',9]],'B 9']);
  add(77, 'counts', '月件数已按时间排序，至少三个月。输出最新三月合计和本月相较上月增加的件数，允许负数。',
    '滚动窗口只覆盖最近几项。差分使用相邻两期的值，保留增减方向。',
    '用 [-3:] 截最后三项，再用最后一项减去倒数第二项。',
    'print(«sum(counts[-3:])», «counts[-1] - counts[-2]»)',
    [[80,100,120],'300 20'], [[9,4,2,1],'7 -1'], [[2,2,2],'6 0']);
  add(78, 'rows, site, day', '模拟双层索引。每行是站名、日期编号、件数。按站名和日期一起查件数，找不到时输出 -1。',
    '站名或日期单独都可能重复。把两个值组为元组，便能作为唯一的字典键。',
    '建表和查询时都用相同顺序的二元组。',
    'table = {«(s, d)»: n for s, d, n in rows}\nprint(table.get(«(site, day)», -1))',
    [[[['N',1,4],['N',2,9]],'N',2],9], [[[['S',1,0]],'S',1],0], [[[['N',2,4]],'S',2],-1]);
  add(79, 'values', '给柱状图准备等比例柱高。以最大值对应 100 像素，其他值向下取整。数据非负且至少有一个正数。输出高度列表。',
    '柱高用同一个比例尺并从零开始，才能按长度比较。先放大再整除可保留小数带来的贡献。',
    '让每个数乘 100 再整除最大值。', 'peak = max(values)\nprint([«v * 100 // peak» for v in values])',
    [[0,3,6],'[0, 50, 100]'], [[1,3],'[33, 100]'], [[8,8],'[100, 100]']);
  add(80, 'n', '气泡图要求面积和件数成正比。1 件对应半径 3，件数均为完全平方数。输出整数半径。',
    '圆面积与半径的平方成正比。件数增长四倍时，半径只需增长两倍。',
    '用 n ** 0.5 取平方根，乘 3 后转为整数。', 'print(int(«3 * n ** 0.5»))',
    [1,3], [4,6], [9,9], [25,15]);
  add(81, 'rows', '给交互图准备横轴标签和数值。输入为站名与件数的行列表。第一行输出空格分隔的站名，第二行输出对应件数列表。',
    '横轴和系列数据必须按相同顺序提取。单独给其中一列排序会让标签指向错误的数据。',
    '两次遍历 rows 分别取索引 0、1。',
    'print(" ".join(«r[0]» for r in rows))\nprint([«r[1]» for r in rows])',
    [[['B',2],['A',7]],'B A\n[2, 7]'], [[['N',0]],'N\n[0]'], [[['W',9],['E',3]],'W E\n[9, 3]']);

  // 机器学习 · 小样本手算与验证
  add(82, 'labels', '已知训练标签。空列表表示无标签聚类，有标签且首个是字符串做分类，全是数字做回归。打印“聚类”“分类”或“回归”。',
    '这批数据约定数字为连续目标，文字为类别。实际任务还需核对目标含义，数字也能编码类别。',
    '先排除空列表，再用 isinstance 判断首项是不是 str。',
    'if «not labels»:\n    print("聚类")\nelif «isinstance(labels[0], str)»:\n    print("分类")\nelse:\n    print("回归")',
    [[], '聚类'], [['西','东'],'分类'], [[4,7,3],'回归']);
  add(83, 'points, x', '用一维 3 近邻给新站 x 分线。历史记录是坐标和 0 或 1 两种线路。按绝对距离取最近三站，投票后输出线路。等距时保持原顺序。',
    '先按距离选邻居，再用邻居的标签表决。二值标签求和达到 2，表示有至少两票投给 1。',
    '以 abs(p[0] - x) 为排序键，取前三条。',
    'near = sorted(points, key=«lambda p: abs(p[0] - x)»)[:3]\nvotes = sum(p[1] for p in near)\nprint(«1 if votes >= 2 else 0»)',
    [[[[1,1],[4,0],[7,1],[8,1]],5],1], [[[[4,0],[1,1],[5,0],[0,1]],4],0], [[[[1,0],[3,1],[5,1]],2],1]);
  add(84, 'n, votes', '森林前两棵树各投 0 或 1，第三棵在件数严格超过 20 时投 1。至少两票才加车。输出“加车”或“照常”。',
    '树的分裂条件决定走哪条分支。等权硬投票时统计最终类别票数即可。',
    '给 n > 20 的分支一票，再和前两票相加。',
    'third = 1 if «n > 20» else 0\nprint("加车" if «sum(votes) + third >= 2» else "照常")',
    [[20,[1,0]],'照常'], [[21,[1,0]],'加车'], [[1,[1,1]],'加车'], [[90,[0,0]],'照常']);
  add(85, 'prior, urgent, normal', '来信含“急”。快件先验百分数为 prior，两类出现该字的条件百分数为 urgent、normal。输出后验较大的类别，平局归“普通”。',
    '分别用先验乘条件概率。两类共享归一化分母，比较时可省略，百分数因子也能约去。',
    '普通件先验为 100 减 prior。比较两个乘积。',
    'fast = «prior * urgent»\nslow = «(100 - prior) * normal»\nprint("快件" if fast > slow else "普通")',
    [[20,60,10],'快件'], [[10,80,20],'普通'], [[50,10,10],'普通']);
  add(86, 'rows', '模型用 2×距离+5 预测分钟。每行包含距离和实际分钟。求平均绝对误差的整数部分。样本非空。',
    '每次预测与实际值相减后先取绝对值，才能避免正负误差互相抵消。',
    '逐笔用 abs 取差值大小，最后整除记录数。',
    'errors = [«abs(2 * x + 5 - y)» for x, y in rows]\nprint(«sum(errors) // len(rows)»)',
    [[[1,8],[3,14]],2], [[[2,9]],0], [[[1,4],[2,11],[4,18]],3]);
  add(87, 'points, a, b', '做一轮一维 K-Means。各点归到较近中心，等距归 a。两组非空且均值为整数。按 a、b 顺序输出新中心。',
    '先用旧中心分配完全部样本，再对每组求平均。分配过程中不移动中心。',
    '比较到 a 和 b 的绝对距离，分别累加到两个列表。',
    'left, right = [], []\nfor x in points:\n    if «abs(x - a) <= abs(x - b)»:\n        left.append(x)\n    else:\n        right.append(x)\nprint(sum(left) // len(left), «sum(right) // len(right)»)',
    [[[1,3,8,10],1,8],'2 9'], [[[1,5,9],1,9],'3 9'], [[[2,4,6,8],8,2],'7 3']);
  add(88, 'base, residuals, rate', '模拟提升法。初始预测 base，每轮加上该轮残差预测乘学习率 rate（整数百分数）。每步增量都恰好是整数，输出最终预测。',
    '提升法按轮次修正当前预测。这里各轮给出已训练好的修正量，学习率控制每次迈多远。',
    '每轮加 delta * rate // 100。',
    'value = base\nfor delta in residuals:\n    value += «delta * rate // 100»\nprint(value)',
    [[10,[4,-2],50],11], [[20,[-5,10],20],21], [[7,[],40],7]);
  add(89, 'x, w, bias', '模拟一个神经元。输入与权重一一相乘并求和，加上偏置，再经过 ReLU，输出结果。',
    'ReLU 把负数截成零，保留正数。先合并所有特征和偏置，再施加激活函数。',
    '用 zip 对齐两个向量，最后取 0 和 z 的较大者。',
    'z = sum(«a * b» for a, b in zip(x, w)) + bias\nprint(«max(0, z)»)',
    [[[2,3],[1,-2],1],0], [[[1,2],[2,3],-1],7], [[[0],[3],5],5]);
  add(90, 'text, word', '留言已用空格分词。统计某词出现次数，再输出它首次出现的位置（从 0 起），没有则为 -1。用空格分隔。',
    '词袋只保留次数。加入首次出现的位置，能区别一些词频相同但顺序不同的留言。',
    '先 split 分词，检查成员后再调用 index。',
    'tokens = text.split()\nfirst = «tokens.index(word) if word in tokens else -1»\nprint(«tokens.count(word)», first)',
    [['甲 寄给 乙','甲'],'1 0'], [['乙 寄给 甲','甲'],'1 2'], [['乙 乙','甲'],'0 -1'], [['甲 甲','甲'],'2 0']);
  add(91, 'weeks, hold', '按周排序的样本要留下最后 hold 周评估。仅用更早的样本均值填补缺失值。输出该均值的整数部分，训练样本非空且非负，hold 为正。',
    '如果最终评估数据参与估计均值，未来信息就泄露到了训练流程中。应先切分，再计算训练统计量。',
    '取 weeks[:-hold]，在这个切片内求和与计数。',
    'train = «weeks[:-hold]»\nprint(«sum(train) // len(train)»)',
    [[[2,4,100],1],3], [[[8,6,0,0],2],7], [[[12,1],1],12]);


  // 团队协作与上线演练
  add(92, 'ours, theirs', '合并分支前先排查两边都修改过的文件。按字母升序打印这些文件名，用空格分隔。无交集则打印 OK。',
    '同时改动同一文件值得检查。即使有交集，只要改的是不同位置，也可能自动合并。',
    '对两组文件名取集合交集，再排序。',
    'shared = «set(ours) & set(theirs)»\nprint(" ".join(sorted(shared)) if shared else "OK")',
    [[['app.py','tests.py'],['app.py']],'app.py'], [[['log.py'],['ui.py']],'OK'], [[['b','a'],['a','b','c']],'a b']);
  add(93, 'changed', '镜像有四层，依次为复制依赖表、安装依赖、复制源码、构建应用。changed 是变更层的编号列表，从 1 开始。输出需要重建的层数。',
    '模拟线性构建缓存。某层变更后，该层与依赖它的全部后续层都要重建。无变化时无需重建。',
    '找到最早的变更层，从这层数到第 4 层。',
    'if changed:\n    first = «min(changed)»\n    print(«5 - first»)\nelse:\n    print(0)',
    [[3],2], [[1,3],4], [[],0], [[4],1]);
  add(94, 'times, start, end', '按微秒时间戳查某日发件数。start 是当日零点，end 是次日零点，恰好次日零点的记录不计。',
    '用左闭右开区间能覆盖当日最后一微秒，同时避免把第二天的记录重复算入。直接比较时间列也便于范围查询。',
    '使用 start <= t < end。', 'print(sum(1 for t in times if «start <= t < end»))',
    [[[9,10,19,20],10,20],2], [[[0,4,9],4,5],1], [[[1,8],2,8],0]);
  add(95, 'client, parcel_id', '两端共用包裹详情接口。无论移动端还是桌面端，都根据 parcel_id 输出 /api/parcels/编号/。',
    '用业务资源与标识符建立稳定地址。客户端名称只说明请求来自哪里，不需要写进路径。',
    '将 parcel_id 转为字符串，放在资源名后面。', 'print("/api/parcels/" + «str(parcel_id)» + "/")',
    [['mobile',7],'/api/parcels/7/'], [['desktop',7],'/api/parcels/7/'], [['mobile',14],'/api/parcels/14/'], [['desktop',2],'/api/parcels/2/']);
  add(96, 'name, weight', '模拟 Django 表单清洗。去掉收件人首尾空格。收件人非空且重量为正才打印清洗后的名字与重量，否则打印 ERR。',
    '表单校验要对规范化后的数据作判断，空白字符串不能当成有内容的名字。',
    '先 strip，再同时检查姓名与重量。', 'clean = «name.strip()»\nif «clean and weight > 0»:\n    print(clean, weight)\nelse:\n    print("ERR")',
    [[' 黄云 ',2],'黄云 2'], [[' ',4],'ERR'], [['小满',0],'ERR'], [['云雀',3],'云雀 3']);
  add(97, 'trips', '测试要求同站转运免费，不同站收 3 元。修好函数，让批量回归测试按顺序输出所有费用的列表。',
    '先写覆盖新需求和旧行为的样本，再实现满足两者的代码，重构时重新跑一遍。',
    '只有起点与终点相同时，返回 0。', 'def fee(src, dst):\n    return «0 if src == dst else 3»\nprint([fee(a, b) for a, b in trips])',
    [[['A','A'],['A','B']],'[0, 3]'], [[['B','A']],'[3]'], [[['N','N'],['S','S']],'[0, 0]']);
  add(98, 'stock, orders', '模拟带库存条件的原子更新。按顺序处理每笔正数订单，库存足够才整单扣减。输出成功单数和剩余库存。',
    '把检查与扣减放在同一次操作中。失败订单不扣库存，之后较小的订单仍有机会成功。',
    '库存至少等于本单数量才更新。只跳过失败单，不停止整批。',
    'ok = 0\nfor qty in orders:\n    if «stock >= qty»:\n        stock -= qty\n        «ok += 1»\nprint(ok, stock)',
    [[1,[1,1]],'1 0'], [[5,[6,2,1]],'2 2'], [[0,[1]],'0 0']);
  add(99, 'workers, requests', '模拟反向代理按轮询顺序向 workers 个健康进程发请求，从第 0 个进程开始。按编号输出各进程收到的请求数列表。',
    '取余能把递增序号映射到一组循环位置。这里假设进程等权且始终可用。',
    '每次把下标 i % workers 对应的计数加一。', 'load = [0] * workers\nfor i in range(requests):\n    «load[i % workers] += 1»\nprint(load)',
    [[3,7],'[3, 2, 2]'], [[2,0],'[0, 0]'], [[4,2],'[1, 1, 0, 0]']);
  add(100, 'used', '核对脚本依赖。已知本批只涉及所列标准库或第三方包。去掉标准库，按字母升序输出不重复的第三方包名，无需安装时打印 OK。',
    '标准库随相应 Python 发行版提供。项目依赖清单通常只声明额外需要安装的包。',
    '用 set(used) 减去给出的标准库集合，然后排序。',
    'stdlib = {"math", "json", "csv", "pathlib"}\nextra = «set(used) - stdlib»\nprint(" ".join(sorted(extra)) if extra else "OK")',
    [['math','json','pandas'],'pandas'], [['csv','pathlib'],'OK'], [['requests','numpy','requests','math'],'numpy requests']);
  add(101, 'x, step', '结业数学练习。损失为 x 的平方，梯度是 2x。用百分数 step 作为学习率做一步梯度下降。更新量保证为整数，输出新的 x。',
    '沿梯度的反方向更新参数。先由当前位置计算梯度，再减去学习率与梯度的乘积。',
    '更新量为 grad * step // 100，负梯度也按原符号计算。',
    'grad = «2 * x»\nx = «x - grad * step // 100»\nprint(x)',
    [[10,10],8], [[-8,25],-4], [[6,50],0]);

  // 番外、公开课与学习资源
  add(102, 'weight, base', '模拟 Canvas 选区改写。仅修好函数体，让邮资为基础费加每千克 2 元，保留调用方的“合计”输出。',
    '局部重写时要保持函数签名和返回约定。计算放在函数里，界面文字留给调用方。',
    '相加时把重量乘 2，再用 return 交回结果。',
    'def cost(w, fee):\n    «return fee + 2 * w»\nprint("合计", cost(weight, base))',
    [[3,5],'合计 11'], [[0,4],'合计 4'], [[7,0],'合计 14']);
  add(103, 'words', '把给定英文单词转换为 PEP 8 常用的函数名格式。全部小写，单词之间用下划线连接。',
    '描述函数动作的多个单词常用小写加下划线连接。此处输入只含英文字母。',
    '逐个调用 lower，再用 "_" 连接。', 'print(«"_".join(w.lower() for w in words)»)',
    [['Sort','Mail'],'sort_mail'], [['GET','Route','ID'],'get_route_id'], [['Run'],'run']);
  add(104, 'items, limit', '按“可读性很重要”重构运单筛选。把可投递条件命名为 ready，要求重量为正且不超过 limit，输出所有合格重量。',
    '给业务规则一个名称，调用处就能直接读出筛选目的。函数内集中处理边界。',
    '条件使用 0 < w <= limit，列表中调用 ready(w)。',
    'def ready(w):\n    return «0 < w <= limit»\nprint([w for w in items if «ready(w)»])',
    [[[0,2,5,6],5],'[2, 5]'], [[[-1,8],3],'[]'], [[[2,1],2],'[2, 1]']);
  add(105, 'books, topic', '给分馆做选书器。每项依次是书号、主题、难度。输出指定主题中难度最低的书号，同难度选先到的书。保证有候选。',
    '先按学习目标缩小候选范围，再根据当前水平选书。稳定排序可保留同分先后次序。',
    '过滤第二字段，再按第三字段升序选第一项。',
    'options = [b for b in books if «b[1] == topic»]\nprint(sorted(options, key=«lambda b: b[2]»)[0][0])',
    [[[['A','web',1],['B','data',3],['C','data',2]],'data'],'C'], [[[['Z','py',1],['A','py',1]],'py'],'Z'], [[[['X','web',3]],'web'],'X']);
  add(106, 'sites, counts', '按站点顺序补齐件数。counts 可能比站点短，缺项填 None，真实的 0 要保留。输出与站点等长的件数列表。',
    '长度不同时，普通 zip 会在较短一端耗尽时结束。按站点下标逐个取值可以显式补空。',
    '先检查 i 是否仍小于件数列表长度。', 'out = [«counts[i] if i < len(counts) else None» for i in range(len(sites))]\nprint(out)',
    [[['北','南','西'],[3,0]],'[3, 0, None]'], [[['东'],[]],'[None]'], [[['A','B'],[0,2]],'[0, 2]']);
  add(107, 'module, sites', '模拟模块入口。只有 module 为 __main__ 且清单包含北站时才打印“发车”，否则打印“待命”。',
    '实际脚本用 __name__ 区分直接执行和被导入。这里用 module 模拟这个值，避免导入时意外启动业务。',
    '用 and 连接入口检查和成员检查。',
    'if «module == "__main__" and "北" in sites»:\n    print("发车")\nelse:\n    print("待命")',
    [['__main__',['北','西']],'发车'], [['service',['北']],'待命'], [['__main__',[]],'待命'], [['__main__',['南']],'待命']);
  add(108, 'durations', '协程只需等待 I/O，全部同时启动。忽略调度开销。先输出串行总时长，再输出并发节省的时长。至少有一个任务。',
    '串行要逐项等待，并发时等待区间可以重叠。一起完成的理想时刻由耗时最长的任务决定。',
    '串行取 sum，并发取 max，二者相减。',
    'serial = «sum(durations)»\nprint(serial, «serial - max(durations)»)',
    [[2,2,2],'6 4'], [[4,1,2],'7 3'], [[5],'5 0']);
  add(109, 'commands', '预览 Hexo 构建清单，不执行命令。把 g、s、d 分别还原为 generate、server、deploy。按原顺序每行打印一条完整命令，均以 hexo 开头。',
    '生成静态文件、本地预览和部署有不同作用。用映射表可以把简写转成便于审核的全称。',
    '按每个简称从表中取出对应动作。',
    'verbs = {"g": "generate", "s": "server", "d": "deploy"}\nfor key in commands:\n    print("hexo", «verbs[key]»)',
    [['g'],'hexo generate'], [['g','s'],'hexo generate\nhexo server'], [['g','d'],'hexo generate\nhexo deploy']);
  add(110, 'plan, done', '学习路线按先后顺序存放。给出已完成清单，输出下一项未完成的任务。全学完打印“毕业”。',
    '完成记录适合做成员检查，路线本身仍需按既定顺序遍历。',
    '发现首个不在 done 的任务就 break。',
    'answer = "毕业"\nfor task in plan:\n    if «task not in done»:\n        answer = task\n        break\nprint(answer)',
    [[['语法','SQL','API'],['语法']],'SQL'], [[['部署','监控'],[]],'部署'], [[['分析'],['分析']],'毕业']);
  add(111, 'tags', '模拟 pandas 字符串列清洗。去掉首尾空格，提取首个连字符前的站名，保持原顺序，用空格分隔输出。',
    '一整列的字符串可以按统一步骤清洗。只拆分一次可避免把后面包含连字符的编号继续拆散。',
    '先 strip，再 split("-", 1) 取第一段。',
    'sites = [«s.strip().split("-", 1)[0]» for s in tags]\nprint(" ".join(sites))',
    [[' 北-007 ','南-8'],'北 南'], [['A-3-Z'],'A'], [['C-1','B-2','C-3'],'C B C']);
  add(112, 'statuses', '合作接口回放了一批状态码。首次收到 429 就暂停。输出暂停前已成功收到的 200 响应数，其他状态不计。',
    '遇到限流信号先停止后续请求，遵守平台约定。此练习只读取本地数字，不访问网络。',
    '碰到 429 立即 break，碰到 200 才计数。',
    'n = 0\nfor status in statuses:\n    if «status == 429»:\n        break\n    if «status == 200»:\n        n += 1\nprint(n)',
    [[200,503,429,200],1], [[429,200],0], [[200,200,200],3]);
  add(113, 'draw', '核验抽签结果。必须正好抽到三个不同的 1 至 10 号柜。合法时打印升序列表，否则打印 ERR。',
    '抽样结果可以先用固定案例验证，分开检查数量、是否重复和取值范围。',
    '总长度与集合长度都要等于 3，再检查每个编号。',
    'ok = «len(draw) == len(set(draw)) == 3»\nif ok and all(«1 <= n <= 10» for n in draw):\n    print(sorted(draw))\nelse:\n    print("ERR")',
    [[10,2,1],'[1, 2, 10]'], [[4,4,8],'ERR'], [[1,3,11],'ERR'], [[1,2,3,3],'ERR'], [[5,7,6],'[5, 6, 7]']);
  add(114, 'method, data', '按接口文档预览请求。GET 只输出 /api/agents/?page=页码，POST 只输出请求体中的 name 值。',
    '本接口用查询参数分页，用请求体携带新对象的字段。两种请求的数据结构不同。',
    '先判断方法，只读取该方法约定的键。',
    'if method == "GET":\n    print("/api/agents/?page=" + «str(data["page"])»)\nelse:\n    print(«data["name"]»)',
    [['GET',{page:2}],'/api/agents/?page=2'], [['POST',{name:'云'}],'云'], [['GET',{page:1}],'/api/agents/?page=1']);
  add(115, 'free, special, normal', 'free 为 1 时采用优惠价 special，否则用原价 normal。优惠价即使是 0 也要如实打印。',
    '用 and 和 or 模拟条件表达式会把零价误当成假值。直接根据标志选择分支就能保留零。',
    '表达式写作 special if free else normal。', 'def price():\n    return «special if free else normal»\nprint(price())',
    [[1,0,8],0], [[0,0,8],8], [[1,2,9],2]);
  add(116, 'skills, jobs', '给实习生匹配作业。每项含作业名、所需技能列表。全部技能齐备才可领取，按原顺序输出可领作业名，用空格分隔。无匹配输出“补课”。',
    '要求的所有技能都应在掌握范围内。用集合的子集关系可以检查是否满足全部先修条件。',
    '使用 set(need) <= set(skills) 判断是否完全覆盖。',
    'ready = [name for name, need in jobs if «set(need) <= set(skills)»]\nprint(" ".join(ready) if ready else "补课")',
    [[['py'],[['脚本',['py']],['报表',['py','sql']]]],'脚本'], [[[],[['接口',['web']]]],'补课'], [[['py','sql'],[['查询',['sql']],['工具',['py']]]],'查询 工具']);
  add(117, 'n, v', '创建 n 行两列的独立邮筐，初值为零。只把第一行第二格改为 v，打印完整二维列表。n 至少为 1。',
    '直接重复同一行列表会共享引用。每次循环创建新行，修改时才互相独立。',
    '用列表推导式逐次创建 [0, 0]。',
    'grid = «[[0, 0] for _ in range(n)]»\ngrid[0][1] = v\nprint(grid)',
    [[3,9],'[[0, 9], [0, 0], [0, 0]]'], [[1,4],'[[0, 4]]'], [[2,1],'[[0, 1], [0, 0]]']);
  add(118, 'n', '给正整数 n 贴标签。3 的倍数贴 Fizz，5 的倍数贴 Buzz，两者都满足拼成 FizzBuzz，都不满足打印原数。',
    '两个条件分别成立就各追加一段文字，最后统一处理没有标签的情况。',
    '用两次独立的 if，检查取余是否为零。',
    'label = ""\nif «n % 3 == 0»:\n    label += "Fizz"\nif «n % 5 == 0»:\n    label += "Buzz"\nprint(label or n)',
    [3,'Fizz'], [10,'Buzz'], [15,'FizzBuzz'], [7,7]);
  add(119, 'samples', 'IPython 已记录多轮相同操作的耗时，单位为微秒。为性能报告打印最小值和中位数。测量次数为正奇数。',
    '排序后正中间的数是奇数个样本的中位数。与单看最快一轮相比，它更能反映一组典型耗时。',
    '先排序，取首项和下标 len(xs) // 2 对应的项。',
    'xs = «sorted(samples)»\nprint(xs[0], «xs[len(xs) // 2]»)',
    [[8,2,4],'2 4'], [[7],'7 7'], [[6,5,99,4,2],'2 5']);
  add(120, 'total', '只用 2 元和 5 元两种邮票，恰好凑成 total 元。两种票张数都允许为 0，输出不同配法的数量。',
    '枚举 5 元票张数，剩余金额能被 2 整除时，2 元票的张数也就唯一确定。',
    '从 0 枚举到 total // 5，包含右端点。',
    'ways = 0\nfor y in range(«total // 5 + 1»):\n    if «(total - 5 * y) % 2 == 0»:\n        ways += 1\nprint(ways)',
    [12,2], [1,0], [5,1], [20,3], [0,1]);
  add(121, 'graph, end', '在给定有向树上从 A 出发。按邻居顺序做深度优先搜索，输出到 end 的首条路径，站名用空格分隔。无路则打印 ERR。',
    '每次进站把站名压栈。分支走不通时把该站弹出，再试下一个分支。题内无环。',
    '递归成功时保留路径返回 True，全部失败后调用 path.pop()。',
    'path = []\ndef visit(node):\n    path.append(node)\n    if node == end:\n        return True\n    for child in graph.get(node, []):\n        if «visit(child)»:\n            return True\n    «path.pop()»\n    return False\nprint(" ".join(path) if visit("A") else "ERR")',
    [[{A:['B','C'],C:['D']},'D'],'A C D'], [[{A:['B']},'C'],'ERR'], [[{},'A'],'A'], [[{A:['B'],B:['C']},'C'],'A B C']);
  add(122, 'entries, keyword', '给学习资料清单加搜索。每项含标题和编号，忽略英文字母大小写做标题子串匹配，按原顺序输出命中编号列表。',
    '把关键词和候选标题统一转为小写后再比较，用户输入不同大小写也能找到对应资源。',
    '将 keyword.lower() 放在 in 左边，标题也转为小写。',
    'hits = [i for title, i in entries if «keyword.lower() in title.lower()»]\nprint(hits)',
    [[[['Python 手册',7],['SQL 练习',1],['PYTHON 示例',2]],'python'],'[7, 2]'], [[[['算法',3]],'图形'],'[]'], [[[['Pandas 入门',6]],'PAN'],'[6]']);

  return labs;
})();
