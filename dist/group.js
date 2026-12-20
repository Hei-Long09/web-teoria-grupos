/* Convención Fraleigh: a(pq) = (ap)q, primero p y después q. */
(function(root){
 'use strict';
 const I=[1,2,3,4];
 const equal=(p,q)=>p.length===q.length&&p.every((v,i)=>v===q[i]);
 const valid=p=>Array.isArray(p)&&p.length>0&&p.every(Number.isInteger)&&new Set(p).size===p.length&&p.every(x=>x>=1&&x<=p.length);
 function compose(p,q){if(!valid(p)||!valid(q)||p.length!==q.length)throw Error('Se requieren dos permutaciones del mismo conjunto.');return p.map(v=>q[v-1]);}
 function inverse(p){if(!valid(p))throw Error('No es una permutación.');const q=[];p.forEach((v,i)=>q[v-1]=i+1);return q;}
 function power(p,n){if(!Number.isInteger(n))throw Error('Exponente no entero.');if(n<0)return power(inverse(p),-n);let q=p.map((_,i)=>i+1);for(let i=0;i<n;i++)q=compose(q,p);return q;}
 function order(p){let q=p.map((_,i)=>i+1);for(let k=1;k<=10000;k++){q=compose(q,p);if(q.every((v,i)=>v===i+1))return k;}throw Error('Orden fuera del límite educativo.');}
 function cycleArrays(p){if(!valid(p))throw Error('No es una permutación.');const seen=new Set(),out=[];for(let a=1;a<=p.length;a++){if(seen.has(a))continue;let v=a,c=[];do{seen.add(v);c.push(v);v=p[v-1];}while(v!==a);out.push(c);}return out;}
 const cycles=p=>cycleArrays(p).filter(c=>c.length>1).map(c=>'('+c.join(', ')+')').join('')||'i';
 function permutations(a){if(!a.length)return [[]];return a.flatMap((v,i)=>permutations(a.filter((_,j)=>j!==i)).map(p=>[v,...p]));}
 const defs=[
 ['rho0','ρ₀','Identidad','Giro de 0°',[1,2,3,4],0,null,'e'],
 ['rho1','ρ₁','Giro de 90°','Antihorario',[2,3,4,1],90,null,'r'],
 ['rho2','ρ₂','Giro de 180°','Media vuelta',[3,4,1,2],180,null,'r²'],
 ['rho3','ρ₃','Giro de 270°','Antihorario',[4,1,2,3],270,null,'r³'],
 ['mu1','μ₁','Reflexión vertical','Eje x = 0',[2,1,4,3],null,'vertical','s'],
 ['mu2','μ₂','Reflexión horizontal','Eje y = 0',[4,3,2,1],null,'horizontal','r²s'],
 ['delta1','δ₁','Reflexión diagonal','Diagonal 2–4 · y = −x',[3,2,1,4],null,'down','r³s'],
 ['delta2','δ₂','Reflexión diagonal','Diagonal 1–3 · y = x',[1,4,3,2],null,'up','rs']
 ];
 const D=defs.map(([id,symbol,title,description,p,angle,axis,word])=>({id,symbol,title,description,p,angle,axis,word}));
 const byId=id=>D.find(g=>g.id===id);
 const identify=p=>D.find(g=>equal(g.p,p));
 const label=p=>identify(p)?.symbol||cycles(p);
 const product=ids=>ids.reduce((p,id)=>compose(p,byId(id).p),I.slice());
 function subgroup(ids){const E=ids.map(byId);if(E.some(x=>!x))throw Error('Elemento desconocido');const has=p=>E.some(e=>equal(e.p,p));const identity=has(I),missingInverse=E.find(e=>!has(inverse(e.p)));let missingProduct=null;for(const a of E){for(const b of E){const p=compose(a.p,b.p);if(!has(p)){missingProduct={a,b,result:identify(p)};break;}}if(missingProduct)break;}return {ok:identity&&!missingInverse&&!missingProduct,identity,missingInverse,missingProduct};}
 const all=permutations(I);
 const G={I,D,byId,identify,valid,equal,compose,inverse,power,order,cycleArrays,cycles,permutations,all,label,product,subgroup};
 root.Group=G;if(typeof module!=='undefined'&&module.exports)module.exports=G;
})(globalThis);
