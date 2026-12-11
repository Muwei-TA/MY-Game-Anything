// No browser needed. Recompute the 51 practice answers from the displayed
// fixtures, independently of the generator's internal variables.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const labs=vm.runInNewContext(fs.readFileSync(__dirname+'/data-lab.js','utf8')+'\ndataLabs');
const count=name=>JSON.parse(fs.readFileSync(__dirname+'/lessons/'+name+'.json','utf8')).length;
const packs=['ai','cert','project','manual','interview','practice','sheet','compare','glossary'];
const limits={ai:packs.reduce((sum,k)=>sum+count(k),0),park:count('park')};
assert.equal(packs.slice(0,5).reduce((n,k)=>n+count(k),0),1773);
assert.equal(count('practice'),51);
for(let i=1773;i<1824;i++)assert.equal(typeof labs.ai[i],'function','missing ai-'+i);
function seeded(seed){
  if(seed===0)return ()=>0;
  if(seed===1)return ()=>1-Number.EPSILON;
  let x=Math.imul(seed,0x9e3779b1);
  return ()=>((x=(Math.imul(1664525,x)+1013904223)>>>0)/4294967296);
}
const numbers=t=>(t.replaceAll('−','-').match(/-?\d+(?:\.\d+)?/g)||[]).map(Number);
const ratio=s=>{const [n,d=1]=s.split('/').map(Number);return n/d};
function practice(i,steps){
  const board=steps[0].state;
  const [a,b,c,d,e,f]=numbers(board);
  const [x,y]=steps.map(s=>s.options[0]);
  function expect(w,z){
    for(const [s,ans] of [[x,w],[y,z]]){
      if(typeof ans==='number')assert(Math.abs(ratio(s)-ans)<1e-5,board+' · '+s+' vs '+ans);
      else if(typeof ans==='string')assert.equal(s,ans,board);
      else assert.deepEqual(numbers(s),ans,board);
    }
  }
  switch(i){
    case 1773: return expect(d/2,d);
    case 1774: return expect((a+b)/2,d-c);
    case 1775: {
      const scores=[[a,b,'A'],[c,d,'B'],[e,f,'C']].sort((i,j)=>j[0]-i[0]).slice(0,2);
      return expect(scores.map(s=>s[2]).join('、'),scores.sort((i,j)=>j[0]/j[1]-i[0]/i[1])[0][2]);
    }
    case 1776: return expect(a+b,(b+1)/(1+b/(2*a)));
    case 1777: return expect(2*a+b,4*a+3*b-(2*a+b));
    case 1778: return expect(a*b,a*(b-1));
    case 1779: return expect(Math.hypot(...(c?[c,d]:[e,f])),c?'A':'B');
    case 1780: return expect(b*Math.sqrt(a),Math.sqrt(a)*b+Math.sqrt(1-a)*c);
    case 1781: return expect(b+e*c,a+e*b+e**2*c);
    case 1782: return expect(a-b-c+d,e*(a-b-c+d));
    case 1783: return expect(a-c,b+' × exp(−'+(c-a)+') + 1');
    case 1784: return expect(1-a,(1-a)**b);
    case 1785: return expect(c-d,a+b*(c-d));
    case 1786: {
      const g=1-(a/(a+b))**2-(b/(a+b))**2;
      return expect(g,'甲，下降 '+g);
    }
    case 1787: {
      const g=2*a*(a*c-b);
      return expect(g,c-g*d);
    }
    case 1788: return expect(a/b,b/a);
    case 1789: return expect((a+b)/2,steps[1].prompt.startsWith('乙')?1:-1);
    case 1790: return expect(a/127,127*b/a);
    case 1791: return expect(a*c/b,a);
    case 1792: return expect(Math.abs(a-d)<=Math.abs(b-d)?'A':'B',(c+d)/2);
    case 1793: return expect(b+c-1,a-b-c);
    case 1794: return expect((b+c)/2-a,((b-c)/2)**2);
    case 1795: {
      const v=numbers(board),best=Math.min(...v.slice(3,6));
      return expect(v[v.indexOf(best)-3],v.at(-1)-best);
    }
    case 1796: return expect(2**(b-1)-1,a*b/8);
    case 1797: return expect((a-b)/d,'exp('+(a-b)/d+')');
    case 1798: return expect(f-e,(f-e)/e<0.05?'并发 2':'测到 4 仍未饱和');
    case 1799: return expect(a-(a+b)/2,(a*a+b*b)/2);
    case 1800: return expect((0.5-b)*a,c-d*(0.5-b)*a);
    case 1801: return expect(a*c,a*c+b*c);
    case 1802: return expect('A 和 C',a/(a+c));
    case 1803: return expect(c*d,a*c*d);
    case 1804: return expect(c/d,[a,d,b,c/d]);
    case 1805: return expect(Math.abs(c-a)+Math.abs(d-b),Math.hypot(a-c,b-d));
    case 1806: return expect([a*c,b*d],[1,0]);
    case 1807: return expect(1+b,Math.min(a*c,(1+b)*c));
    case 1808: return expect(a+b*Math.max(d,e),a+b*d);
    case 1809: return expect(1/(a+c),2/(a+c));
    case 1810: return expect(b-a,a*(1-d)+b*d);
    case 1811: return expect([-b,a],[-a,-b]);
    case 1812: return expect(b/Math.sqrt(a),[1,0]);
    case 1813: return expect(a*c+b,d-e*(a*c+b));
    case 1814: {
      const idx=['0','π/2','π','3π/2'].indexOf(board.split('\n')[0].split(' ')[1]);
      assert(idx>=0);
      const phase=j=>[Math.sin(j*Math.PI/2),Math.cos(j*Math.PI/2)].map(t=>Math.round(t)||0);
      return expect(phase(idx),phase(idx+1));
    }
    case 1815: return expect(a,'ln('+a+')');
    case 1816: return expect(Math.min(1,b/a),a*c<b?'接收':'拒绝并重采样');
    case 1817: return expect('count 改成 '+b,b>a?'整单拒绝':'发出 '+b+' 枚');
    case 1818: return expect((a+b)+'%',[a,a+b,a+b+c].findIndex(t=>t>=e)+1);
    case 1819: {
      const chars=board.trim().split(/\s+/).at(-1);
      const next=[...chars.slice(1)].filter((_,idx)=>chars[idx]==='A');
      return expect(next.length,next.filter(t=>t==='B').length/next.length);
    }
    case 1820: return expect(a*b+b,b*(a+1)+c*(b+1));
    case 1821: return expect(a*b+b,b*c);
    case 1822: return expect(b*c,a*b+b*c+c*d);
    case 1823: return expect(Number(a!==b),Number(a===b));
    default: throw Error('No check for '+i);
  }
}

const seeds=256, families=new Set();
let levels=0,moves=0;
for(const [book,chapters] of Object.entries(labs)){
  for (const [key,make] of Object.entries(chapters)) {
    assert(+key>=0&&+key<limits[book]&&Number.isInteger(+key));
    const states=new Set();
    for(let seed=0;seed<seeds;seed++){
      const tag=book+'-'+key+' seed '+seed;
      const lvl=make(seeded(seed));
      if(seed<4)assert.deepEqual(lvl,make(seeded(seed)),tag);
      families.add(lvl.goal);
      states.add(lvl.steps[0].state);
      assert(lvl.steps.length>=2&&lvl.steps.length<=12,tag);
      for(const s of lvl.steps){
        assert(s.options.length>=2&&s.options.length<=6,tag);
        assert.equal(new Set(s.options).size,s.options.length,tag);
        for(const t of [lvl.goal,lvl.hint,lvl.learn,s.state,s.prompt,s.why,...s.options]){
          assert.equal(typeof t,'string',tag);
          assert(t.trim()&&!/NaN|undefined|null|Infinity|\[object/.test(t),tag);
        }
        moves++;
      }
      if(book==='ai'&&+key>=1773&&+key<1824)practice(+key,lvl.steps);
    }
    assert(states.size>1,'fixed board '+book+'-'+key);
    levels++;
  }
}
console.log('Data experiments:',levels,'chapter links,',families.size,'models ×',seeds,'seeds,',moves,'decisions checked. All 51 practice formulas verified.');
