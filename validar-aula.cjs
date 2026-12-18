// Ejecutar con node validar-aula.cjs. Simula el almacenamiento y los controles del aula.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const memory=new Map();
for(const offline of [false,true]){
 const controls=new Map();
 const elem={innerText:'',querySelector(s){if(!controls.has(s)) controls.set(s,{...elem});return controls.get(s)},focus(){},select(){},classList:{add(){}}};
 const env=vm.createContext({document:{querySelector:()=>elem},location:{hash:''},window:{addEventListener(){},scrollTo(){}},localStorage:{getItem:k=>memory.get(k),setItem:(k,v)=>memory.set(k,v)},assert});
 const code=offline?[...fs.readFileSync('capricornio-offline.html','utf8').matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n'):['talleres','aula'].map(n=>fs.readFileSync('js/'+n+'.js','utf8')).join('\n');
 vm.runInContext(code,env);
 vm.runInContext(`
 assert.equal(total(),0);
 for(let i=0;i<8;i++)for(let j=0;j<10;j++){
   practice(i,j);
   assert.equal(talleres[i][6+j%5].length,8);assert.ok(talleres[i][6+j%5][j<5?2:5].includes("|"));
   const submit=()=>app.querySelector('form').onsubmit({preventDefault(){}});
   const field=app.querySelector('input');
   field.value='xxx';submit();
   assert.equal(total(),i*10+j);
   app.querySelector('#show').onclick();
   assert.equal(total(),i*10+j);
   field.value=talleres[i][6+j%5][j<5?3:6];
   assert.ok(field.value);
   submit();submit();
   assert.equal(total(),i*10+j+1);
 }
 assert.ok(check("select titulo from cursos where cupos>0;",talleres[5][7][3],5,1));
 assert.ok(!check("rwx","r--",0,0));
 assert.equal(JSON.parse(localStorage.getItem(key)).length,80);
 `,env);
 memory.clear();
 console.log(offline?'Sin conexión':'Web','80 retos OK');
}
