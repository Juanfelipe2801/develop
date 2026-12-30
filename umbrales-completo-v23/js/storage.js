export const fresh=()=>({schemaVersion:1,updated:0,profile:{name:'Juan Felipe',lang:'es',theme:'dark',muted:false},xp:0,rank:1,done:{},draft:{},tests:[],days:[],weekly:{},rewards:[],lastExport:0,custom:{skills:[],missions:[]},retry:'',onboarded:false,notes:{},gain:{},reviews:{}});
const open=()=>new Promise((ok,no)=>{const r=indexedDB.open('umbrales',1);r.onupgradeneeded=()=>r.result.createObjectStore('s');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
async function run(mode,fn){const db=await open();return new Promise((ok,no)=>{const tx=db.transaction('s',mode),r=fn(tx.objectStore('s'));tx.oncomplete=()=>ok(r.result);tx.onerror=tx.onabort=()=>no(tx.error)})}
export async function load(){const s=await run('readonly',o=>o.get('state'));navigator.storage?.persist?.();const x={...fresh(),...s};if(Array.isArray(x.weekly))x.weekly={};return x}
export const save=s=>{s.updated=Date.now();return run('readwrite',o=>o.put(s,'state'))};
