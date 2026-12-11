
self.onmessage = async ({data:{key,inputs,code,preludes}})=>{
 let results=[];
 for(let value of inputs){
  const prelude=preludes?preludes[results.length]:key+' = '+JSON.stringify(value);
  let printed='';
  try{
   if(code.length>3600||/\b(import|open|eval|exec|input|__import__|compile|js_eval)\b/.test(code))throw Error('本关限用内置计算与输出，请移除导入、文件或输入操作。');
   Sk.configure({__future__:Sk.python3,output:s=>{printed+=s;if(printed.length>1500)throw Error('输出过长，请检查循环。')},execLimit:650,read:f=>{if(Sk.builtinFiles.files[f])return Sk.builtinFiles.files[f]; throw Error('本关仅使用 Python 内置功能。')}});
   await Sk.misceval.asyncToPromise(()=>Sk.importMainWithBody('<课内练习>',false,prelude+'\n'+code,true));
   results.push({value:printed.replace(/\n$/,'')})
  }catch(e){let err=String(e);err=err.replace(/on line (\d+)/,(_,n)=>'第 '+Math.max(1,Number(n)-prelude.split('\n').length)+' 行');results.push({error:err.slice(0,140)})}
 }
 self.postMessage(results);
};
