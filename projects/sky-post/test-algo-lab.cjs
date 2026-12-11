// Exercise the same factories as the standalone HTML without a browser or globals.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const labs = vm.runInNewContext(fs.readFileSync(__dirname+'/algo-lab.js','utf8')+'\nalgoLabs');
const catalog = JSON.parse(fs.readFileSync(__dirname+'/lessons/algo.json','utf8'));
assert.equal(catalog.length,100);
assert.equal(Object.keys(labs).length,catalog.length);

function seeded(seed) {
  if(seed===0)return ()=>0;
  if(seed===1)return ()=>1-Number.EPSILON;
  let x=Math.imul(seed,0x9e3779b1);
  return ()=>((x=(Math.imul(1664525,x)+1013904223)>>>0)/4294967296);
}
const numbers = s => (s.match(/\d+/g)||[]).map(Number);
const answers = steps => Array.from(steps,s=>s.options[0]);
function crossCheck(id,steps){
  const first=steps[0].state, a=answers(steps), nums=numbers(first);
  const chosen=a.map(Number);
  switch(id){
    case 4:
      assert.deepEqual(chosen,nums.slice(1).map((_,i)=>nums.slice(1,i+2).reduce((s,x)=>s+x,0))); break;
    case 14:
      assert.equal(parseInt(a[1],2)+nums[0],256); break;
    case 17:
      assert.equal(chosen.at(-1),first.split('\n')[0].split('1').length-1); break;
    case 27:
      assert.deepEqual(numbers(a[0]),nums.slice(0,2));
      assert.deepEqual(numbers(a[1]),nums.slice(2).reverse()); break;
    case 41:
      assert.deepEqual(chosen,[nums[4],nums[1],nums[3]]); break;
    case 43: case 45:{
      const seen=nums.slice(0,-1), k=id===43?2:3;
      for(const [i,step] of steps.entries()){
        seen.push(numbers(step.state).at(-1));
        assert.equal(chosen[i],[...seen].sort((x,y)=>y-x)[k-1]);
      }
      break;
    }
    case 46:{
      const edges=first.split('\n').map(s=>s.split(' → '));
      const node=steps[0].prompt[0];
      assert.deepEqual(chosen,[edges.filter(a=>a[1]===node).length,edges.filter(a=>a[0]===node).length,edges.length]);break;
    }
    case 51: case 71:{
      const [arr,target]=first.split('\n');
      const hit=numbers(arr).includes(numbers(target)[0]);
      assert.equal(hit,id===51);
      assert.equal(a.at(-1),hit?'命中':'未找到'); break;
    }
    case 56:{
      const [arr,target]=first.split('\n');
      assert.equal(chosen.at(-1),numbers(arr).findIndex(x=>x>=numbers(target)[0]));break;
    }
    case 59:
      assert.deepEqual(chosen,nums.sort((x,y)=>x-y).slice(0,3)); break;
    case 64:
      assert.deepEqual(chosen,nums.sort((x,y)=>y-x).slice(0,3)); break;
    case 67:
      assert.deepEqual(numbers(a.at(-1)),nums.sort((x,y)=>x-y)); break;
    case 77:{
      const letters=first.split(' ')[1];
      const perms=new Set();
      for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j)perms.add(letters[i]+letters[j]+letters[3-i-j]);
      assert.equal(chosen.at(-1),perms.size);break;
    }
    case 79:{
      const cols=[first.split('Q')[0].split('·').length,...chosen];
      for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
        assert.notEqual(cols[i],cols[j]); assert.notEqual(Math.abs(cols[i]-cols[j]),j-i);
      }
      break;
    }
    case 84:{
      const [p,q,r,s,t,u]=nums;
      assert.equal(chosen.at(-1),Math.min(p+q+r+u,p+q+t+u,p+s+t+u));break;
    }
    case 87:{
      const [x,y]=steps.at(-1).state.split('\n')[0].split(' → ');
      // Equal length 2: at most two substitutions; a single edit must be a substitution.
      assert.equal(chosen.at(-1),Number(x[0]!==y[0])+Number(x[1]!==y[1]));break;
    }
    case 92:{
      const a=numbers(first.split('\n')[0]);let best=0;
      for(let i=0;i<a.length;i++)for(let j=0;j<i;j++)best=Math.max(best,(i-j)*Math.min(a[i],a[j]));
      assert.equal(chosen.at(-1),best);break;
    }
  }
}
let moves=0;
const seeds=256;
for(let id=0;id<catalog.length;id++){
  assert.equal(typeof labs[id],'function');
  const signatures=new Set();
  for(let seed=0;seed<seeds;seed++){
    const tag='algo-'+id+' seed '+seed, lv=labs[id](seeded(seed));
    assert.deepEqual(lv,labs[id](seeded(seed)),tag);
    assert(lv.steps.length>=2&&lv.steps.length<=12,tag);
    signatures.add(JSON.stringify(answers(lv.steps)));
    for(const s of lv.steps){
      moves++;
      assert(s.options.length>=2&&s.options.length<=6,tag+' '+JSON.stringify(s));
      assert.equal(new Set(s.options).size,s.options.length,tag);
      for(const text of [lv.goal,lv.hint,lv.learn,s.state,s.prompt,s.why,...s.options]){
        assert.equal(typeof text,'string',tag);
        assert(text.trim()&&!/NaN|undefined|null|Infinity|\[object/.test(text),tag+' '+text);
      }
    }
    crossCheck(id,lv.steps);
  }
  assert(signatures.size>1,'fixed answers at '+id);
}
console.log('Hello Algo:',catalog.length,'labs ×',seeds,'seeds,',moves,'decisions checked');
