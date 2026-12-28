function valid(s){try{const u=new URL(s);return u.protocol==='https:'&&!u.username&&(u.hostname==='dyra.ai'||u.hostname.endsWith('.dyra.ai'))?u.href:null}catch{return null}}
function safeDecode(s){try{return decodeURIComponent(s)}catch{return ''}}
function save(s){try{localStorage.setItem('dyra',s)}catch{}}
const SALOBRE='https://dev.dyra.ai/login/salobre';
function load(){try{return valid(localStorage.getItem('dyra'))||SALOBRE}catch{return SALOBRE}}
