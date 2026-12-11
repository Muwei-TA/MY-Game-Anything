
import base64,json,shutil,pathlib,sys,hashlib
from pathlib import Path as P
def read(n):return P(n).read_text()
if P('generated_images').is_dir():image=next(P('generated_images').glob('*.png'))
else:image=P('sky.png')
from check_lessons import load
catalog,lessons=load(complete=True)
readsl=['py.js','algo.js','park.js','ai.js','finale.js']
worker=read('py-engine/package/dist/skulpt.min.js').split('//# sourceMappingURL=')[0]+'\n'+read('pybuiltins.js')+'\n'+read('worker.js')
credits='Skulpt 1.2.0\n'+read('licenses/Skulpt.txt')+'\nGame-Anything 0.1.1\n'+read('licenses/Game-Anything.txt')+'\nAI Engineering from Scratch\n'+read('licenses/AI-Engineering.txt')
data='window.CREDITS='+json.dumps(credits,ensure_ascii=False)+';\n'
data+='\nwindow.CATALOG='+json.dumps(catalog,ensure_ascii=False,separators=(',',':')).replace('<',r'\u003c')+';'
data+='\nwindow.LESSONS='+json.dumps(lessons,ensure_ascii=False,separators=(',',':')).replace('<',r'\u003c')+';'
data+='\n'+'\n'.join(read(f) for f in readsl)
extensions = ['atlas.js','py-lab.js','algo-lab.js','data-lab.js','lab.js','challenges.js']
game=read('game.js').replace('/*ATLAS*/','\n'.join(read(f) for f in extensions))
assert '</script' not in data.lower()+worker.lower()+game.lower()
style=(read('base.css')+'\n'+read('atlas.css')+'\n'+read('challenges.css')+'\n'+read('lab.css')).replace('MAPFILE','data:image/png;base64,'+base64.b64encode(image.read_bytes()).decode())
html=read('shell.html').replace('/*STYLE*/',style).replace('/*WORKER*/',worker).replace('/*DATA*/',data).replace('/*GAME*/',game)
p=P('SkyPost.html')
p.write_text(html)
print(len(html),hashlib.sha256(p.read_bytes()).hexdigest())
root=P('game-anything/sky-post-browser')
(root/'game').mkdir(exist_ok=True,parents=True)
shutil.copyfile(p,root/'game/index.html')
(root/'ga.json').write_text(json.dumps(dict(id='sky-post',version='2.4.0',title='云海邮局',engine='plain',entry='game/index.html',genre='interactive programming puzzles',domain='programming',knowledgeGoal='Apply Python expressions, algorithm operations, data processing and AI rules to deliver mail.',minutes=8,viewport=dict(width=1366,height=850),i18n=dict(locales=['zh-CN'],default='zh-CN'),claims=dict(agents=False,knowledge=True),look=dict(dimension='2d',style='pixel-art',stylisation='Air mail islands',palette=['#173552','#107869','#fffdf6','#ffd469','#de6749'])),ensure_ascii=False,indent=2))
(root/'requirements.json').write_text(json.dumps(dict(version=1,userWords='将以下教材游戏化供人类学习',requirements=[]),ensure_ascii=False))

