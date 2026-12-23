const test=require('node:test'),assert=require('node:assert/strict');
const G=require('../dist/group.js'),M=require('../dist/image-group.js');
test('Acción fiel de D4: ocho biyecciones y todas las 64 composiciones',()=>{
 assert.equal(new Set(Object.values(M.maps).map(p=>p.join(','))).size,8);
 for(const a of G.D){assert.ok(G.valid(M.maps[a.id]));assert.equal(M.maps[a.id].length,16);
  // Las cuatro esquinas pixel 13,16,4,1 corresponden a los vértices 1,2,3,4.
  const corners=[13,16,4,1];assert.deepEqual(corners.map(n=>M.maps[a.id][n-1]),a.p.map(n=>corners[n-1]));
  for(const b of G.D){const ab=G.identify(G.compose(a.p,b.p));assert.deepEqual(M.product([a.id,b.id]),M.maps[ab.id]);}
 }
});
test('Identidad, inversos bilaterales, órdenes y asociatividad sobre 16 posiciones',()=>{
 assert.deepEqual(M.maps.rho0,M.I);
 for(const a of G.D){const inv=G.identify(G.inverse(a.p)).id;assert.deepEqual(M.product([a.id,inv]),M.I);assert.deepEqual(M.product([inv,a.id]),M.I);assert.equal(G.order(M.maps[a.id]),G.order(a.p));
 for(const b of G.D)for(const c of G.D)assert.deepEqual(G.compose(G.compose(M.maps[a.id],M.maps[b.id]),M.maps[c.id]),G.compose(M.maps[a.id],G.compose(M.maps[b.id],M.maps[c.id])));}
});
test('Dibujos asimétricos, patrón simétrico y comparación separada de colores e identidades',()=>{
 for(const name of ['f','arrow'])assert.equal(new Set(G.D.map(g=>M.colorsAt(M.presets[name],M.maps[g.id]).join(','))).size,8,name);
 const q=M.compare(M.presets.symmetric,M.I,M.maps.mu1);assert.equal(q.sameColors,true);assert.equal(q.sameMap,false);assert.ok(q.witness);assert.equal(q.witness.pixel,1);assert.equal(q.witness.b,4);
 const ab=M.product(['rho1','mu1']),ba=M.product(['mu1','rho1']);assert.equal(M.identify(ab).id,'delta2');assert.equal(M.identify(ba).id,'delta1');assert.equal(M.compare(M.presets.f,ab,ba).sameColors,false);
});
test('H es cerrado sobre el mosaico y K tiene un producto fuera',()=>{
 const H=['rho0','rho1','rho2','rho3'];for(const a of H)for(const b of H)assert.ok(H.includes(M.identify(M.product([a,b])).id));
 assert.equal(M.identify(M.product(['mu1','mu2'])).id,'rho2');assert.equal(G.subgroup(['rho0','mu1','mu2','delta1','delta2']).ok,false);
});
