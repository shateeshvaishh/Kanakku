const assert = require('node:assert/strict');
const source = require('node:fs').readFileSync(__dirname+'/../index.html','utf8').split('<script>')[1].split('</script>')[0];
const fields = {count:{value:'20'},school:{value:''}};
const mock = {
 getElementById(id){return fields[id]??={selectedIndex:0,replaceChildren(){this.pages=[]},append(p){this.pages.push(p.innerHTML)}}},
 createElement(){return {querySelector(){return {}}}}
};
const {problems,generate,render}=Function('document',source+';return {problems,generate,render}')(mock);
let total=0;
for(let op=0;op<5;op++)for(let level=0;level<3;level++)for(let count of [8,12,16,20]){
 for(let run=0;run<100;run++){
  const rows=problems(op,level,count);
  assert.equal(new Set(rows.map(String)).size,count);
  for(const [a,s,b,r] of rows){
   assert.equal(r,{'+':a+b,'−':a-b,'×':a*b,'÷':a/b}[s]);
   assert(Number.isInteger(r)&&r>0);
   if(op)assert.equal(s,' +−×÷'[op]);
   else assert.equal(rows.filter(q=>q[1]===s).length,count/4);
   total++;
  }
 }
}
generate();
const first=fields.preview.pages[0].split('class="grid"')[1].split('<footer>')[0];
for(let i=0;i<3;i++)for(let j=0;j<3;j++){
 fields.lang.selectedIndex=i;
 fields.mode.selectedIndex=j;
 render();
 const pages=fields.preview.pages;
 assert.equal(pages.length,j===1?2:1);
 if(j!==2)assert(pages[0].includes(first));
 if(j!==0)assert.equal(pages.at(-1).match(/<b>\d+/g).length,20);
}
console.log(total,'calculations and 9 language/output settings passed');
for(let op=0;op<5;op++)for(let level=0;level<3;level++)for(const count of [8,12,16,20]){
 fields.op.selectedIndex=op;
 fields.level.selectedIndex=level;
 fields.count.value=String(count);
 fields.mode.selectedIndex=1;
 generate();
 const saved=fields.preview.pages.slice();
 const code=saved[0].match(/K1-\d{3}-[A-Z0-9]{6}/)[0];
 assert(saved[1].includes(code));
 generate();
 fields.restore.value=code.toLowerCase();
 fields.openSheet.onclick();
 assert.deepEqual(fields.preview.pages,saved);
 fields.restore.value='K1-999-ABC123';
 fields.openSheet.onclick();
 assert.deepEqual(fields.preview.pages,saved);
}
console.log('All 60 worksheet and answer key pairs reopened correctly. Invalid codes preserved the current worksheet.');
