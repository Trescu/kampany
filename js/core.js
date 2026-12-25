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
 function inTopic(x,cat){return x.cat===cat||!!x.relatedTopics?.[cat]}
 function topicViews(x,cats){const out=[];if(cats.includes(x.cat))out.push(x);for(const [cat,subtopic] of Object.entries(x.relatedTopics||{})){if(cat!==x.cat&&cats.includes(cat))out.push({...x,cat,subtopic})}return out}
 function filter(items,cats,levels,types,subtopic="all"){const out=[];for(const x of items){if(!levels.includes(x.level)||(x.type&&!types.includes(x.type)))continue;const view=topicViews(x,cats).find(v=>subtopic==="all"||v.subtopic===subtopic);if(view)out.push(view)}return out}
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
 function translationIndex(items,normalize){
 const maps={"hu-es":new Map(),"es-hu":new Map()};
 const key=(x,v)=>(x.type||"")+"|"+normalize(v);
 for(const x of items){
  for(const [dir,from,to] of [["hu-es","hu","es"],["es-hu","es","hu"]]){
   const f=[x[from],...(x["accepted_"+from]||[])],t=[x[to],...(x["accepted_"+to]||[])];
   for(const p of f){const k=key(x,p);let set=maps[dir].get(k);if(!set)maps[dir].set(k,set=new Set());for(const v of t)set.add(v)}
  }
 }
 return {get:(x,dir,prompt)=>[...(maps[dir].get(key(x,prompt))||[])]}
}
 function balancedQueue(q,limit=Infinity,randomize=a=>shuffle(a)){
 const map=new Map();
 for(const it of q){const cat=it.x.cat,src=it.x.source==="pattern"?"pattern":"other";if(!map.has(cat))map.set(cat,{pattern:[],other:[]});map.get(cat)[src].push(it)}
 const groups=randomize([...map.values()]).map(g=>({pattern:randomize(g.pattern),other:randomize(g.other),turn:Math.random()<.5?"pattern":"other"}));
 const out=[];let active=groups;
 while(active.length&&out.length<limit){const next=[];for(const g of active){
  if(out.length>=limit)break;
  const first=g.turn,other=first==="pattern"?"other":"pattern";const a=g[first].length?first:other;
  if(g[a].length){out.push(g[a].pop());g.turn=a==="pattern"?"other":"pattern"}
  if(g.pattern.length||g.other.length)next.push(g)
 }active=next}
 return out
}
 function encodeProgress(s){
 return {format:2,r:Object.fromEntries(Object.entries(s.reviews).map(([k,v])=>[k,[v.attempts,v.correct,v.incorrect,v.streak,v.stage,v.last,v.next,v.lastCorrect?1:0]])),d:s.days}
}
 function decodeProgress(s){
 if(!s||s.format!==2)return s;
 if(!s.r||typeof s.r!=="object"||!s.d||typeof s.d!=="object")return null;
 const reviews={};for(const [k,v] of Object.entries(s.r)){if(!Array.isArray(v)||v.length!==8||!v.slice(0,7).every(n=>Number.isSafeInteger(n)&&n>=0)||![0,1].includes(v[7]))continue;reviews[k]={attempts:v[0],correct:v[1],incorrect:v[2],streak:v[3],stage:v[4],last:v[5],next:v[6],lastCorrect:!!v[7]}}
 return {reviews,days:s.d}
}
 function isCardinalItem(x){return x?.cat==="numbers"&&/^\d+$/.test(x.hu)&&Number(x.hu)<=9999}
 function numberLevel(n){return n<=100?"A1":n<=999?"A2":"B1"}
 function countingQueue(end,direction,makeItem){if(!Number.isInteger(end)||end<0||end>9999||!["hu-es","es-hu","mixed"].includes(direction))return [];return Array.from({length:end+1},(_,n)=>({x:makeItem(n),dir:direction==="mixed"?(n%2?"es-hu":"hu-es"):direction}))}
 function practiceItems(items,cfg){
 const cats=cfg.cats||[], levels=cfg.levels||[], selected=cfg.types||[], allTypes=["declarative","question","exclamation"];
 const special=new Set(["expressions","proverbs","romance"]),review=["srs","mistakes"].includes(cfg.mode), sentenceMode=["order","fill","translate"].includes(cfg.mode);
 if(sentenceMode&&!selected.length)return [];
 const phrase=x=>x.practiceKind==="expression"||x.id.startsWith("action-")||special.has(x.cat)&&!x.type&&x.practiceKind!=="word";
 const native=x=>x.nativeExpression||phrase(x)&&!x.type;
 const bases=x=>x.practiceBases||(x.source==="pattern"?["expression"]:["word"]);
 const out=[];
 for(const x of items){
  if(!levels.includes(x.level)||(cfg.source&&cfg.source!=="all"&&x.source!==cfg.source))continue;
  for(const v of topicViews(x,cats)){
   if(cfg.subtopic&&cfg.subtopic!=="all"&&v.subtopic!==cfg.subtopic)continue;
   if(review){if(x.type&&selected.length&&!selected.includes(x.type))continue;out.push(v);break}
   const asSentence=selected.length>0||v.cat==="sentences";
   if(asSentence){if(!x.type||!(selected.length?selected:allTypes).includes(x.type)||!bases(x).includes(cfg.expressions?"expression":"word"))continue;}
   else if(special.has(v.cat)){if(!native(x)&&!(x.practiceKind==="word"&&!x.type&&!cfg.expressions))continue;}
   else if(x.type||phrase(x)!==!!cfg.expressions)continue;
   out.push(v);break
  }
 }
 return out
}
 function practiceDescription(cfg){
 if(["number","date","counting"].includes(cfg.mode))return "Generált feladatok · a speciális gyakorlási mód szabályai szerint";
 if(["mistakes","srs"].includes(cfg.mode))return "Korábbi válaszok ismétlése · minden kiválasztott tartalomfajta";
 const types=cfg.types||[];
 const special=(cfg.cats||[]).some(c=>["expressions","proverbs","romance","sentences"].includes(c));
 if(types.length)return cfg.expressions?"Kifejezésekből épített mondatok":"Szókincsre épülő mondatok";
 return (cfg.expressions?"Önálló tematikus kifejezések":"Önálló szótári elemek")+(special?" · a kifejezés- és mondattémák saját alapanyagával":"")
}
 return {normalize,answer,review,number,hungarianNumber,numberAnswer,shuffle,filter,keyboardAction,translationIndex,balancedQueue,encodeProgress,decodeProgress,isCardinalItem,numberLevel,countingQueue,inTopic,topicViews,practiceItems,practiceDescription};
})();if(typeof module!=="undefined")module.exports=TrainerCore;else window.TrainerCore=TrainerCore;