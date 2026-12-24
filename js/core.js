const TrainerCore=(function coreFactory(){
 const intervals=[0,600000,86400000,259200000,604800000,1209600000,2592000000,5184000000];
 const normalize=s=>String(s??"").normalize("NFC").toLocaleLowerCase().trim().replace(/[¿?¡!.,;:]/g,"").replace(/\s+/g," ");
 const unaccent=s=>normalize(s).normalize("NFD").replace(/\u0301|\u0308/g,"").normalize("NFC");
 const edit=(a,b)=>{let r=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){let p=r[0];r[0]=i;for(let j=1;j<=b.length;j++){let old=r[j];r[j]=Math.min(r[j]+1,r[j-1]+1,p+(a[i-1]===b[j-1]?0:1));p=old}}return r[b.length]};
 const answer=(value,expected)=>{const a=normalize(value),list=expected.map(normalize);if(a&&list.includes(a))return "correct";if(a&&list.some(b=>unaccent(a)===unaccent(b)))return "accent";if(a.length>=4&&list.some(b=>edit(a,b)<=1))return "typo";return "wrong"};
 const review=(old={},ok,now=Date.now())=>{const stage=ok?Math.min(7,(old.stage||0)+1):1;return {attempts:(old.attempts||0)+1,correct:(old.correct||0)+(ok?1:0),incorrect:(old.incorrect||0)+(ok?0:1),streak:ok?(old.streak||0)+1:0,stage,last:now,next:now+intervals[stage],lastCorrect:ok}};
 const units=["cero","uno","dos","tres","cuatro","cinco","seis","siete","ocho","nueve","diez","once","doce","trece","catorce","quince","dieciséis","diecisiete","dieciocho","diecinueve","veinte","veintiuno","veintidós","veintitrés","veinticuatro","veinticinco","veintiséis","veintisiete","veintiocho","veintinueve"],tens=["","","","treinta","cuarenta","cincuenta","sesenta","setenta","ochenta","noventa"],hundreds=["","ciento","doscientos","trescientos","cuatrocientos","quinientos","seiscientos","setecientos","ochocientos","novecientos"];
 function number(n){if(!Number.isInteger(n)||n<0||n>9999)throw Error("range");if(n<30)return units[n];if(n<100)return tens[Math.floor(n/10)]+(n%10?" y "+number(n%10):"");if(n===100)return "cien";if(n<1000)return hundreds[Math.floor(n/100)]+(n%100?" "+number(n%100):"");return (n<2000?"mil":number(Math.floor(n/1000))+" mil")+(n%1000?" "+number(n%1000):"")}
 const shuffle=(a)=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
 const filter=(items,cats,levels,types)=>items.filter(x=>cats.includes(x.cat)&&levels.includes(x.level)&&(x.cat!=="sentences"||types.includes(x.type)));
 function hungarianNumber(n){
 if(!Number.isInteger(n)||n<0||n>9999)throw Error("range");
 const u=["nulla","egy","kettő","három","négy","öt","hat","hét","nyolc","kilenc"],t=["","","","harminc","negyven","ötven","hatvan","hetven","nyolcvan","kilencven"];
 const prefix=k=>k===2?"két":u[k];
 function under(k){if(k<10)return u[k];if(k===10)return "tíz";if(k<20)return "tizen"+u[k-10];if(k===20)return "húsz";if(k<30)return "huszon"+u[k-20];if(k<100)return t[Math.floor(k/10)]+(k%10?u[k%10]:"");return (k<200?"":prefix(Math.floor(k/100)))+"száz"+(k%100?under(k%100):"")}
 if(n<1000)return under(n);
 return (n<2000?"":prefix(Math.floor(n/1000)))+"ezer"+(n%1000?(n>2000?"-":"")+under(n%1000):"");
}
 function numberAnswer(value,n){
 const s=String(value??"").normalize("NFC").toLocaleLowerCase("hu").trim();
 if(/^\d+$/.test(s)||/^\d{1,3}(?:[ \u00a0\u202f]\d{3})+$/.test(s))return Number(s.replace(/\s/g,""))===n?"correct":"wrong";
 const compact=x=>x.replace(/[\s-]/g,"");
 const a=compact(s),canonical=compact(hungarianNumber(n));
 const aliases=[canonical];if(canonical.endsWith("kettő"))aliases.push(canonical.slice(0,-5)+"két");if(n===0)aliases.push("zéró");
 return aliases.includes(a)?"correct":aliases.some(x=>x.normalize("NFD").replace(/\p{M}/gu,"")===a.normalize("NFD").replace(/\p{M}/gu,""))?"accent":"wrong";
}
 function keyboardAction(e,state){
 if(!state||e.isComposing||e.keyCode===229||e.ctrlKey||e.altKey||e.metaKey||e.shiftKey)return null;
 if(e.key==="Enter"&&e.repeat)return "ignore";
 if(e.repeat||state.editable||state.outside)return null;
 if(state.result){if(e.key==="Enter"&&!state.button)return "next";return null}
 if(state.mode==="choice"&&/^[1-4]$/.test(e.key)&&Number(e.key)<=state.choiceCount)return "choice-"+(Number(e.key)-1);
 if(state.mode==="cards"){
  if(state.revealed&&e.key==="1")return "rate-0";
  if(state.revealed&&e.key==="2")return "rate-1";
  if(!state.revealed&&(e.key==="Enter"||e.key===" ")&&!state.button)return "reveal";
 }
 if(state.mode==="order"&&state.complete&&e.key==="Enter"&&!state.button)return "checkorder";
 return null;
}
 return {normalize,answer,review,number,hungarianNumber,numberAnswer,shuffle,filter,keyboardAction};
})();if(typeof module!=="undefined")module.exports=TrainerCore;else window.TrainerCore=TrainerCore;