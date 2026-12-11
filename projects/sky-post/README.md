# 云海邮局

一款供中文初学者自学的单人网页游戏。[下载 SkyPost.html](https://raw.githubusercontent.com/Muwei-TA/MY-Game-Anything/main/projects/sky-post/SkyPost.html)，保存后用新版 Chrome 或 Edge 打开。游戏与判题可离线运行，访问原始教材需要网络。

![云海邮局的四座浮空岛](sky.png)

## 逐篇闯关

点击「逐篇闯关」选择教材，或从岛上的「出发」开始。四套教材共 **2,660 个逐篇任务**，另保留 **57 个经典主线任务**。每个逐篇任务都有自己的来源、规则、操作和复盘。点开随身手册学习规则，答错或使用提示后可到本书的「复习」重练。逐篇邮戳与主线邮票分别统计，可以一起导出。旧存档可继续使用。

[逐篇清单与统计口径](COVERAGE.md) · [来源路径](sources.tsv) · 用 `python3 check_lessons.py` 查看已接入篇数。

## M10 · 从上次的篇目继续

选中教材和玩法，在搜索框输入井号和本书篇号就能直达，例如 `#2016`。也可以搜 AI 课程的中文要点、手册和分步解释。75 篇原先缺少分步解释的 AI 关卡补写了 225 步中文决策与反馈。其它部分课程仍保留英文原题。

| 动手写一段代码 | 推演一次查找 | 诊断一次内存不足 |
| --- | --- | --- |
| [![Python 装袋](docs/python-workshop.jpg)](docs/python-workshop.jpg) | [![二分查找](docs/binary-search.jpg)](docs/binary-search.jpg) | [![内存不足](docs/cache-inspection.jpg)](docs/cache-inspection.jpg) |
| Python 基础 → 实操工坊 → `#4` | 算法与结构 → 实操工坊 → `#52` | AI 工程 → 错件稽查 → `#2016` |

每本书的稽查与工坊各自记住最近进入的篇目。再次进入对应目录，点黄色条可以继续未完成的篇目。完成后优先找下一个未过关的篇目。使用章节、查询或收藏筛选时，继续按钮只在筛选结果内选关。重开会重新生成题面，已获星数保留。点击「邮票册」可导出与合并进度。

[查看离线版验收记录及限制](qa/m10.md)

## M9 · 实操工坊

打开「逐篇闯关 → 实操工坊」后，目录只保留能实操的篇目。可以先试起风邮局第 4 天，装袋时处理空袋、整除和有余量三种情况。想练二分查找，到齿轮钟楼搜「二分查找」。要做模型手算，在 AI 工程选择「练习 · 手算与排错」。

| 教材 | 关联篇目 | 在工坊里做什么 |
| --- | ---: | --- |
| Python-100-Days | 123 | 编辑并运行 Python，395 组输入对照输出。点样例看实际差异，点击「下个空位」可定位待填写代码 |
| Hello 算法 | 100 | 根据当前数组、图、子问题或操作记录逐步推演。重开可换一组数据 |
| PythonPark | 139 | 在仓储、图像处理、机器学习等情境中处理离线样本 |
| AI Engineering | 447 | 在资源预算、模型计算和评估中验证决策，含 51 篇手算与排错练习 |

工坊覆盖 **809 篇**。PythonPark 与 AI 工程的 586 个入口复用 116 个参数化实验，相近主题可以用新数据重练。工坊与基础关、稽查分别计分，不增加来源数。脱离手册独立练习时可以先想好答案再操作。首次独立通过得 3 星，出错或请求提示最高得 2 星，查看 Python 参考解法最高得 1 星。每篇保留最高星，重开可以补星。代码草稿仅留在当前关卡，导出存档不包含代码。

Python 练习在本机运行。网站、数据库、网络采集、机器学习等章节用普通变量和小型样本模拟其中一条规则，不会连接真实服务或训练模型。

## M8 · 故障现场与职业实践

在「逐篇闯关 → AI 工程」按章节筛选「故障现场」、「职业实践」或「术语专题」。原有的 2,583 篇顺序保持不变。追加的第 2014 至 2073 篇是 60 个现场案例，后面是项目验收、推理工程师面试和 15 篇术语专题。先看症状，依据日志和测量数据判断原因，再决定如何验证。例如，第 2016 篇需要解释为什么缓存池只用了 5% 仍会内存不足。案例使用教材版本的实验条件，数值不能直接套用到其他机器。

## M7 · 错件稽查

进入「逐篇闯关 → 错件稽查」，选一篇点「挑战」。四套教材的 2,660 篇都能玩。每张运单至少有一处错误，玩家需要检查整张运单。配对和排序靠交换两张标签修正，分流和工单靠替换标签修正。排序题遇到多余卡，就把它换进「不装船」。

- 带三枚封签出发。可以反复修改、撤销，确认后点「盖章发车」。误交扣一枚，只报告剩余错误数。点「修一处」则花一枚让领班改正一处，不能用掉最后一枚。
- 每枚剩余封签换一星。重开会重新打乱运单。通关保留历史最高星，点「补星」可以重练低分和失败的篇目。点击「下一篇」沿当前筛选继续。
- 稽查复用每篇的知识点和素材，采用整单判定。它与基础投递独立计分，不增加教材篇数。中途离开不保存草稿。存档依旧兼容 M6，合并时每篇取最高星数。

## 怎么玩

从起风邮局开始。先用积木拼出程序，接着试手写。算法、实战与 AI 航线可以独立选关。每枚邮票代表完成了一个任务，每关可重复练习。完成四条航线后，进入「邮票册 → 联合夜航」挑战综合投递。遇到错误或请求提示后，关卡会进入「待复习」。重开后独立过关可将它移出。

建议每次选两关。先读任务描述并试一次，再展开知识手册。通关后用不同数据解释一次，最后打开「逐篇闯关」给自己写一封回信。清除网页数据或换设备前，请在「邮票册」导出存档。合并时保留已有的同章回信。

## 教材与内容

| 航线 | 经典主线 | 逐篇任务 | 来源与版本 |
| --- | ---: | ---: | --- |
| 起风邮局 | 20 | 123 | [骆昊 · Python-100-Days](https://github.com/jackfrued/Python-100-Days/tree/44b2575bf42a02d0a38d9dada3f60335c95c5ec2) |
| 齿轮钟楼 | 12 | 100 | [Krahets · Hello 算法](https://github.com/krahets/hello-algo/tree/e6bd76fb753374929829a9cfb1d330d4c85ad82e) |
| 青叶货港 | 12 | 347 | [Jack Cui · PythonPark](https://github.com/Jack-Cherish/PythonPark/tree/68ce4fdd3896a461d8c1a7024921a708ba28087d) |
| 星轨天文台 | 12 | 2,090 | [Rohit Ghumare · AI Engineering from Scratch](https://github.com/rohitg00/ai-engineering-from-scratch/tree/01eb60d5c8146f802016a4190e9a1952139eb2d8) |
| 联合夜航 | 1 | — | 条件筛选、排队、去重与阈值判断 |

逐篇任务用一个小场景练习该篇的关键概念，包含步骤排序、信件配对、货物分流和多步修复。长项目的每一阶段有独立任务，练习使用模拟数据，完整项目实现、原课实验和阅读需回到原仓库。

Python 的合并天数及分篇按文章计数。第 59、60、100 天为导读，练习按导读指向的主题设计。PythonPark 的条目包括技术文章、视频、随笔与资源分享，按专栏主题编写，链接定位到作者目录行，未逐篇核实外部平台全文。算法相关改编内容按 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) 提供，改动包括中文叙事、交互操作与反馈。其余材料的权利以各自作者的声明为准。供个人非商业学习。

AI 部分按固定版本的 MIT 授权选用课程练习、选项、解释与术语表，改编为中文导读、连线和多步判断。英文原题保留了上游的技术用语和时间语境。认证练习供自学。授权见 [AI-Engineering.txt](licenses/AI-Engineering.txt)。

## 构建与调试

在本目录（`projects/sky-post/`）用 Python 3.9 或更新版运行以下命令。构建使用标准库，不下载依赖。

~~~sh
python3 build.py
~~~

输出的 SkyPost.html 可以单独分发给学习者，亦会生成一份带 ga.json 的 game-anything/sky-post-browser 游戏目录。没有外部服务、CDN 或模型密钥依赖。Python 关卡在 Web Worker 里运行 Skulpt 1.2.0 的 Python 3 子集，按每题至少三组样本对照打印结果。没有文件、网络或第三方导入练习。请只输入自己的练习代码。其余课程使用小型离线数据，旨在展示计算机制。样例通过不能证明对所有输入都正确，也不能衡量学习迁移。

使用 [HKUDS/Game-Anything](https://github.com/HKUDS/Game-Anything/tree/929cb38c57d500941ce1c23708132a995ba445a2) 0.1.1 创建工作区与浏览器工程，游戏规则及界面为独立实现，面向真人。调试时可在仓库根目录完成 npm ci 后，在本目录运行以下命令。限定在生成的 game 子目录。

~~~sh
node ../../harness/cli/ga.mjs serve game-anything/sky-post-browser/game --raw
~~~

也可直接打开 HTML。Game-Anything 默认的隔离预览会阻止 Skulpt 动态编译。无需更改浏览器安全设置。本作没有接入训练环境，也没有申请 GameHub 发布认证。

## 源码与测试

- shell.html、base.css、game.js 构成地图、关卡导航、存档及复习逻辑。sky.png 是原创地图插画。
- py.js、algo.js、park.js、ai.js 和 finale.js 分别提供五段关卡。每关包含目标、讲解、提示、复盘、来源、交互和测试路径。catalog.js 保留首版索引顺序。新增单元保存在 lessons/ 下，atlas.js 与 atlas.css 提供逐篇交互。构建时把关卡和书目按固定顺序嵌入 HTML。
- worker.js、pybuiltins.js 与 py-engine/ 下的 Skulpt 运行时共同处理 Python。程序在本机新建的工作线程里执行，有输出上限和运行超时。组件授权见 licenses/ 和游戏内的「帮助」。
- challenges.js 处理稽查、实操入口与独立星数。lab.js 和 lab.css 提供实操界面，py-lab.js、algo-lab.js、data-lab.js 提供练习。verify-inspection.cjs 和 verify-lab.cjs 验证成品，两种宽度都要测。
- verify.cjs 逐步操作 57 关经典主线。verify-atlas.cjs 在两种宽度下逐篇操作，每关先故意选错、用提示、重试，再验证正确路径与存档恢复。journey.cjs 检验错误答案、提示、手写代码、收藏、复习、回信、导出和跨浏览器上下文恢复。qa/ 保存本次测试结果。测试采用 Chromium 视口模拟，尚未在实体手机、Safari 或 Firefox 上验证。

运行自动化测试需提前安装 Node.js、Playwright 1.65.1 及它使用的 Chromium。仅游玩无需安装这些依赖。

~~~sh
(cd ../.. && npm ci && npx --no-install playwright install --only-shell chromium)
python3 check_lessons.py --complete
node verify.cjs
node journey.cjs
node verify-atlas.cjs
node verify-inspection.cjs
node test-py-lab.cjs
node test-algo-lab.cjs
node test-data-lab.cjs
node verify-lab.cjs
node verify-resume.cjs
~~~

