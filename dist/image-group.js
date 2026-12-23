/* Acción de D4 sobre una cuadrícula 4x4; listas de imágenes, primero izquierda. */
(function(root){
 'use strict';
 const G=root.Group||(typeof require==='function'?require('./group.js'):null);
 const I=Array.from({length:16},(_,i)=>i+1);
 function map(id){return I.map(v=>{const r=Math.floor((v-1)/4),c=(v-1)%4;
   const [a,b]=({rho0:[r,c],rho1:[3-c,r],rho2:[3-r,3-c],rho3:[c,3-r],mu1:[r,3-c],mu2:[3-r,c],delta1:[c,r],delta2:[3-c,3-r]})[id]||[];
   if(a===undefined)throw Error('Simetría desconocida');return a*4+b+1;});}
 const maps=Object.fromEntries(G.D.map(g=>[g.id,map(g.id)]));
 const product=ids=>ids.reduce((p,id)=>{if(!maps[id])throw Error('Simetría desconocida');return G.compose(p,maps[id]);},I.slice());
 const identify=p=>G.D.find(g=>G.equal(maps[g.id],p));
 function colorsAt(colors,p){if(colors.length!==16||!G.valid(p)||p.length!==16)throw Error('Se requieren 16 píxeles');const out=[];p.forEach((v,i)=>out[v-1]=colors[i]);return out;}
 function compare(colors,a,b){const diff=I.filter((v,i)=>a[i]!==b[i]);return {sameMap:!diff.length,sameColors:G.equal(colorsAt(colors,a),colorsAt(colors,b)),diff,witness:diff.length?{pixel:diff[0],a:a[diff[0]-1],b:b[diff[0]-1]}:null};}
 const presets={f:[1,1,1,0,1,0,0,0,1,1,0,0,1,0,0,0],arrow:[0,2,0,0,2,2,2,0,0,2,0,0,0,2,0,0],symmetric:[0,0,0,0,0,3,3,0,0,3,3,0,0,0,0,0],blank:Array(16).fill(0)};
 const M={I,maps,product,identify,colorsAt,compare,presets};root.ImageGroup=M;if(typeof module!=='undefined'&&module.exports)module.exports=M;
})(globalThis);
