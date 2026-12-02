import*as f from'fs';
const{MAKEFUN_INPUT_DIR:IN='/input',MAKEFUN_OUTPUT_DIR:OU='/output'}=process.env;
const e=t=>t?.e;
const[V,D,X,Y,A,U,H]='#VALUE! #DIV/0! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(t=>({e:t}));
const q=t=>isFinite(t)?t:U,EP=-.22091616e13;
const O=(v,k)=>{
if(typeof v=='number')return k?k-1?v!==0:''+ +v.toPrecision(15):v;
if(v==null)return k?k-1?false:'':0;
if(e(v))return v;
if(typeof v=='boolean')return k?k-1?v:v?'TRUE':'FALSE':v?1:0;
if(k==1)return v;
if(k==2)return{TRUE:true,FALSE:false}[v.toUpperCase()]??V;
let s=v.trim(),p=s.at(-1)=='%';if(p)s=s.slice(0,-1).trim();return/^[+-]?([\d.]+)(e[+-]?\d+)?$/i.test(s)?p?+s/100:+s:V;
}
const C=(a,b)=>{
const z=(x,y)=>x==null?(typeof y=='number'?0:typeof y=='string'?'':false):x;
a=z(a,b);b=z(b,a);
const x=typeof a,y=typeof b;
if(x!=y)return x=='number'||y=='boolean'?-1:1;
if(x=='string')return a.toLowerCase().localeCompare(b.toLowerCase());
return a<b?-1:a>b?1:0;
}
const W=/([\d.]+)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|([A-Za-z_]\w*)|(<>|<=|>=|[-+*/^&=<>%(),])/g;
const TF=[v=>+v,v=>v.slice(1,-1).replace(/""/g,'"'),v=>v.replace(/\$/g,''),v=>v.toUpperCase(),v=>v];
const tk=s=>[...s.matchAll(W)].map(m=>{for(let k=0;k<5;k++)if(m[k+1]!==undefined)return[k,TF[k](m[k+1])]})
const PS='1=1<1>2&3+3-4*4/5^6%1<>1<=1>=';
let T=[],P=0;
const p=m=>{
let l,t=T[P];
if(t?.[0]==4&&'-+'.includes(t[1])){P++;const u=p(7);l=t[1]=='-'?[4,'-',[u]]:u}else l=r();
for(;;){
const n=T[P];
if(!n||n[0]!=4)break;
const s=+PS[PS.indexOf(n[1])-1];
if(!s||s<m)break;
P++;
if(s==6){l=[5,0,[l]];continue}
l=[3,n[1],[l,p(s+1)]];
}
return l;
}
const cc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const r=()=>{
const t=T[P++];
if(t[0]<2)return[0,t[1]];
if(t[0]==2){
const s=t[1].split(':');
if(s.length<2)return[1,...cc(s[0])];
const a=cc(s[0]),b=cc(s[1]);
return[2,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];
}
if(t[0]==3){
if(T[P]?.[1]=='('){
P++;const a=[];
while(T[P]?.[1]!=')')if(a.push(p(0)),T[P]?.[1]==',')P++;
P++;return[6,t[1],a];
}
return{TRUE:[0,true],FALSE:[0,false]}[t[1]]||[7,t[1]];
}
const n=p(0);P++;return n;
}
let c=null;
const g=w=>{
const k=w[0];
if(k<2)return k?c(w[1],w[2]):w[1];
if(k==2)return V;
if(k==7)return Y;
if(k==6)return Object.hasOwn(Q,w[1])?Q[w[1]](w[2]):Y;
if(k>3){const x=O(g(w[2][0]),0);return e(x)?x:k==4?-x||0:x/100}
const o=w[1],a=g(w[2][0]),b=g(w[2][1]);
if(e(a))return a;if(e(b))return b;
if(o=='&')return O(a,1)+O(b,1);
if(PS[PS.indexOf(o)-1]=='1'){const n=C(a,b);return{'=':n==0,'<>':n!=0,'<':n<0,'>':n>0,'<=':n<=0,'>=':n>=0}[o]}
const x=O(a,0);if(e(x))return x;const u=O(b,0);if(e(u))return u;
if(o!='^')return u==0&&o=='/'?D:q(o=='+'?x+u:o=='-'?x-u:o=='*'?x*u:x/u);
if(x==0)return u==0?U:u<0?D:0;
return q(x**u);
}
const w=n=>n[0]==2?n.slice(1):n[0]==1?[n[1],n[2],n[1],n[2]]:null;
const ex=x=>{const n=w(x);return n?s(n):[g(x)]};
const s=n=>{const o=[];for(let r=n[1],u;r<=n[3];r++)for(u=n[0];u<=n[2];u++)o.push(c(u,r));return o}
const m=a=>{
const o=[];
for(const x of a){
const n=w(x);
for(const t of ex(x)){const u=n?t:O(t,0);if(e(u))return u;typeof u=='number'&&o.push(u)}
}
return o;
}
const L=(v,l,t)=>{
const ok=x=>x!=null&&!e(x)&&typeof x==typeof v;
let f=-1;
for(let k=0;k<l.length;k++){
const x=l[k];
if(!ok(x))continue;
const o=C(x,v);
if(t==0){if(o==0)return k}
else if(t==1?o<=0:o>=0)f=k;
else break;
}
return f;
}
const N=a=>(t=>e(t)?t:Math.trunc(t))(O(g(a),0));
const ac=(a,l,h)=>a.length<l||a.length>h;
const i=(a,l)=>{
if(ac(a,1,2))return V;
const t=O(g(a[0]),1);if(e(t))return t;
let n=N(a[1]||[0,1]);if(e(n))return n;
if(n<0)return V;
return l?t.slice(0,n):n?t.slice(-n):'';
}
const j=(a,k)=>{
if(ac(a,1,1))return V;
let n=N(a[0]);if(e(n))return n;
if(n<61||n>2958465)return U;
const d=new Date(EP+n*864e5);
return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];
}
const mm=(a,n)=>{const x=m(a);if(e(x))return x;return x.length?Math[n?'min':'max'](...x):0};
const Q={
SUM(a){const x=m(a);return e(x)?x:q(x.reduce((s,t)=>s+t,0))},
AVERAGE(a){const x=m(a);return e(x)?x:x.length?q(Q.SUM(a)/x.length):D},
MIN(a){return mm(a,1)},
MAX(a){return mm(a,0)},
COUNT(a){let n=0;for(const x of a){const t=w(x);for(const u of ex(x))n+=t?typeof u=='number':u!=null&&!e(O(u,0))}return n},
IF(a){if(ac(a,2,3))return V;const t=O(g(a[0]),2);if(e(t))return t;return t?g(a[1]):g(a[2]||[0,false])},
VLOOKUP(a){
if(ac(a,3,4))return V;
const t=g(a[0]);if(e(t))return t;if(t==null)return A;
const n=w(a[1]);if(!n)return V;
let u=N(a[2]);if(e(u))return u;
const f=O(g(a[3]||[0,true]),2);if(e(f))return f;
if(u<1)return V;
if(u>n[2]-n[0]+1)return X;
const k=L(t,s([n[0],n[1],n[0],n[3]]),f?1:0);
if(k<0)return A;
return c(n[0]+u-1,n[1]+k)},
INDEX(a){
if(ac(a,2,3))return V;
const n=w(a[0]);if(!n)return V;
let r=N(a[1]);if(e(r))return r;
let u=N(a[2]||[0,1]);if(e(u))return u;
if(!a[2]&&n[1]==n[3]&&n[2]>n[0]){u=r;r=1}
if(r<1||u<1)return V;
if(r>n[3]-n[1]+1||u>n[2]-n[0]+1)return X;
return c(n[0]+u-1,n[1]+r-1)},
MATCH(a){
if(ac(a,2,3))return V;
const t=g(a[0]);if(e(t))return t;if(t==null)return A;
const n=w(a[1]);if(!n)return V;
let u=N(a[2]||[0,1]);if(e(u))return u;u=Math.sign(u);
if(n[1]!=n[3]&&n[0]!=n[2])return A;
const k=L(t,s(n),u);
return k<0?A:k+1},
CONCAT(a){let t='';for(const x of a)for(const u of ex(x)){if(e(u))return u;t+=O(u,1)}return t},
LEFT(a){return i(a,1)},
RIGHT(a){return i(a,0)},
LEN(a){if(ac(a,1,1))return V;const t=O(g(a[0]),1);return t.length??t},
DATE(a){
if(ac(a,3,3))return V;
const n=a.map(N),z=n.find(e);if(z)return z;
if(n[0]<1900||n[0]>9999)return U;
n[1]--;
const s=(Date.UTC(...n)-EP)/864e5;
return s>=61&&s<=2958465?s:U},
YEAR(a){return j(a,0)},
MONTH(a){return j(a,1)},
DAY(a){return j(a,2)},
};
const x=(n,s)=>{
const k=n[0];
if(k==1)s.push(n[2]*32+n[1]);
else if(k==2)for(let r=n[2];r<=n[4];r++)for(let u=n[1];u<=n[3];u++)s.push(r*32+u);
else if(k>2&&k<7)for(const a of n[2])x(a,s);
}
const b=t=>{
const M={},L=[];
for(const l of t.split('\n')){
if(!l)continue;
const[f,y]=l.split('\t');
const n=y[0]=='='?(T=tk(y.slice(1)),P=0,p(0)):null;
const h=[...cc(f),n,n?null:y[0]=="'"?y.slice(1):{TRUE:true,FALSE:false}[y]??(/^-?\d+(\.\d+)?$/.test(y)?+y:y),f];
M[h[1]*32+h[0]]=h;
if(n)L.push(h);
}
const cy=(o,h,n)=>{const s=[];x(h[2],s);return s.some(k=>{const g=M[k];if(!g||!g[2]||n.has(g))return false;if(g===o)return true;n.add(g);return cy(o,g,n)})}
for(const h of L)if(cy(h,h,new Set))h[5]=1;
c=(d,r)=>{const h=M[r*32+d];if(!h)return null;if(!h[2]||h[5])return h[2]?H:h[3];return h[3]??=g(h[2])??0};
let s='';
for(const h of L){const v=c(h[0],h[1]);s+=h[4]+'\t'+(e(v)?v.e:typeof v=='string'?JSON.stringify(v):O(v,1))+'\n'}
return s;
}
f.readdirSync(IN).forEach(d=>{f.mkdirSync(OU+'/'+d,{recursive:true});f.writeFileSync(OU+'/'+d+'/values.txt',b(f.readFileSync(IN+'/'+d+'/workbook.txt','utf8')))});
