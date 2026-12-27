const assert=require('node:assert/strict');
const source=require('node:fs').readFileSync(__dirname+'/../fractions.html','utf8').split('<script>')[1].split('</script>')[0];
function element(){return {children:[],setAttribute(){},replaceChildren(){this.children=[]},append(item){this.children.push(item)}}}
const elements={};
const document={documentElement:{},getElementById(id){return elements[id]??=element()},createElement:element};
const sets=Function('document','location',source+';return sets')(document,{search:''});
function value(choice){
 const [f,w]=choice.split(' ').reverse();
 const [a,b]=f.split('/').map(Number);
 return Number(w||0)+a/(b||1);
}
let checks=0;
for(let l=0;l<3;l++){
 elements.lang.selectedIndex=l;
 for(const [k,examples] of sets.entries()){
  elements.tabs.children[k].onclick();
  for(const [d,b] of examples){
   while(!elements.minus.disabled)elements.minus.onclick();
   let n=k===0?d:1;
   while(true){
    const result=[n/d,1/d+n/b,n*b][k];
    const choices=elements.choices.children;
    assert.equal(new Set(choices.map(x=>value(x.textContent))).size,3);
    const correct=choices.filter(x=>Math.abs(value(x.textContent)-result)<1e-8);
    assert.equal(correct.length,1);
    choices.find(x=>x!==correct[0]).onclick();
    assert(elements.feedback.textContent);
    correct[0].onclick();
    assert(!elements.steps.hidden);
    assert.equal(elements.choices.children.filter(x=>x.className==='good').length,1);
    checks++;
    if(elements.plus.disabled)break;
    assert(++n<=20);
    elements.plus.onclick();
   }
   elements.next.onclick();
  }
 }
}
console.log(checks,'visual exercise settings passed');
