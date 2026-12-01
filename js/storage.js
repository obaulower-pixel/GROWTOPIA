window.GB={pages:{},act:{},after:{},T:null};
(function(G){
const K='growblox_v1';
const RB=()=>[[400,50000,0],[800,90000,1],[1000,120000,0],[2000,200000,0]].map((a,i)=>({id:'R'+(i+1),amt:a[0],price:a[1],pop:a[2],on:1}));
const RICH=()=>[['wang',9,58,14,189.58],['CEOSHOP',2,86,37,122.86],['GokongV2',0,95,85,80.96],['Dcaprio',6,52,39,66.52],['P1nda',9,133,5,60.33],['hnki',0,0,0,0]].map((a,i)=>({id:'P'+(i+1),name:a[0],bgl:a[1],dl:a[2],wl:a[3],tot:a[4],on:1,d:0}));
const PRD=()=>[
{id:'WL',name:'World Lock',code:'WL',cat:'Lock',price:1000,stock:0,on:1,best:1,nb:1},
{id:'DL',name:'Diamond Lock',code:'DL',cat:'Lock',price:100000,stock:0,on:1,best:0,nb:1},
{id:'BGL',name:'Blue Gem Lock',code:'BGL',cat:'Lock',price:40000,stock:5,on:1,best:0},
{id:'DVW',name:'Davinci Wings',code:'DVW',cat:'Item',price:250000,stock:1,on:1,best:0},
{id:'RBGL',name:'Blue Gem Lock',code:'RBGL',lab:'BGL RGT',g:'rgt',cat:'Lock',price:100000,stock:10,on:1,best:0},
{id:'RDL',name:'Diamond Lock',code:'RDL',lab:'DL RGT',g:'rgt',cat:'Lock',price:1000,stock:500,on:1,best:0},
{id:'RWL',name:'World Lock',code:'RWL',lab:'WL RGT',g:'rgt',cat:'Lock',price:0,stock:0,on:1,best:0,nb:1}];
G.seed=()=>({patches:8,robux:RB(),rich:RICH(),richT:Date.now(),users:[],session:null,orders:[],notifs:[],log:[],products:PRD(),
set:{name:'GROWBLOX SHOP',desc:'Trusted Growtopia item marketplace.',qris:'',wa:'',dc:'',foot:'Data toko tersimpan di browser ini dan tidak tersinkron ke perangkat lain.'}});
G.OWNER={username:'owner',h:'1fbdd81067019d0cd8c8622a2311ef5c217520c4ed00d76932c32cf11bf85b9f',b:'Z2J4Old0WExYdlRqVzRGYXgz'};
G.clean=d=>{d.users=d.users.filter(u=>u.username.toLowerCase()!==G.OWNER.username);d.users.forEach(u=>u.admin=false);if(!d.patches){const b=d.products.find(p=>p.id==='BGL');if(b)b.stock=0;d.patches=1}if(d.patches<2){const l=d.products.find(p=>p.id==='DL');if(l)l.stock=17;d.patches=2}if(d.patches<3){const pr={WL:2000,DL:200000,BGL:2000000};d.products.forEach(p=>{if(pr[p.id])p.price=pr[p.id]});d.robux=RB();d.patches=3}if(d.patches<4){const pr={WL:1000,DL:100000,BGL:0};d.products.forEach(p=>{if(p.id in pr)p.price=pr[p.id]});const l=d.products.find(p=>p.id==='DL');if(l)l.stock=13;d.patches=4}if(d.patches<5){const w=d.products.find(p=>p.id==='WL');if(w)w.stock=1247;d.patches=5}if(d.patches<6){(d.robux||[]).forEach(r=>{r.price=r.amt*150});d.patches=6}if(d.patches<7){const f=i=>d.products.find(p=>p.id===i);['WL','DL'].forEach(i=>Object.assign(f(i)||{},{stock:0,nb:1}));const b=f('BGL');if(b){b.price=40000;b.stock=b.stock||5}PRD().forEach(n=>{if(!f(n.id))d.products.push(n)});const r=d.rich||[];if(r.length===9&&r[0].name==='MWTSTORE123'&&r[0].dl===72){d.rich=RICH();d.richT=Date.now()}d.patches=7}if(d.patches<8){const T={400:[50000,0],800:[90000,1],1000:[120000,0],2000:[200000,0]},R=d.robux=d.robux||[];R.forEach(r=>{if(T[r.amt])r.price=T[r.amt][0];else if(r.amt===100&&r.price===15000)r.on=0});for(const a in T)if(!R.some(r=>r.amt==a))R.push({id:'R'+a,amt:+a,price:T[a][0],pop:T[a][1],on:1});R.sort((x,y)=>x.amt-y.amt);d.patches=8}if(!d.robux)d.robux=RB();if(!d.rich){d.rich=RICH();d.richT=Date.now()}return d};
G.db=(()=>{try{const d=JSON.parse(localStorage.getItem(K));if(d&&d.users&&d.products&&d.set)return G.clean(d)}catch(e){}return G.seed()})();
G.save=()=>{try{localStorage.setItem(K,JSON.stringify(G.db));return true}catch(e){G.toast('Penyimpanan penuh. Ekspor backup lalu hapus data lama.','bad');return false}};
G.uid=p=>p+Date.now().toString(36).toUpperCase().slice(-5)+Math.random().toString(36).slice(2,5).toUpperCase();
G.rp=n=>'Rp'+Math.round(n).toLocaleString('id-ID');
G.esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
G.GUEST={id:'GUEST',username:'Guest',email:'Pembeli tanpa akun',admin:false,guest:true,t:0};
G.me=()=>G.db.session==='OWNER'?{id:'OWNER',username:G.OWNER.username,email:'Owner account',admin:true,owner:true,t:0}:G.db.users.find(u=>u.id===G.db.session)||G.GUEST;
G.log=m=>{G.db.log.unshift({t:Date.now(),m});G.db.log=G.db.log.slice(0,100)};
G.fmt=t=>new Date(t).toLocaleString('id-ID',{dateStyle:'medium',timeStyle:'short'});
G.fd=f=>Object.fromEntries(new FormData(f));
G.img=(file,max)=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>{const i=new Image();i.onload=()=>{const s=Math.min(1,max/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*s;c.height=i.height*s;c.getContext('2d').drawImage(i,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',.85))};i.onerror=rej;i.src=r.result};r.onerror=rej;r.readAsDataURL(file)});
})(GB);
