const fs=require('node:fs'),path=require('node:path');
const dir=path.resolve(__dirname,'../planificacion_web_educativa');
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
function inline(s){return esc(s).replace(/\[([^\]]+)\]\([^)]+\)/g,'<button class="text-link" data-source>$1</button>').replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/`([^`]+)`/g,'<code>$1</code>');}
function formula(s){if(s.includes('pmatrix'))return '<div class="formula">σ = <math aria-label="Permutación: 1 a 2, 2 a 3, 3 a 4, 4 a 1"><mrow><mo>(</mo><mtable><mtr>'+[1,2,3,4].map(i=>'<mtd><mn>'+i+'</mn></mtd>').join('')+'</mtr><mtr>'+[2,3,4,1].map(i=>'<mtd><mn>'+i+'</mn></mtd>').join('')+'</mtr></mtable><mo>)</mo></mrow></math> = (1, 2, 3, 4)</div>';
 if(s.includes('sigma\\tau'))return '<div class="formula">a[(στ)ν] = [(aσ)τ]ν = (aσ)(τν) = a[σ(τν)]</div>';
 if(s.includes('D_4'))return '<div class="formula">D₄ = {e, r, r², r³, s, rs, r²s, r³s}<br>r⁴ = e · s² = e · srs = r⁻¹</div>';
 if(s.includes('varepsilon'))return '<div class="formula">(rᵏsᵋ)(rˡsᵟ) = r<sup>k + (−1)ᵋℓ</sup>s<sup>ε + δ</sup></div>';
 return '<div class="formula">'+esc(s)+'</div>';
}
function markdown(text){const lines=text.split(/\r?\n/),out=[];let i=0;while(i<lines.length){let l=lines[i].trim();if(!l){i++;continue;}
 if(l==='\\['){let m=[];i++;while(i<lines.length&&lines[i].trim()!=='\\]')m.push(lines[i++]);i++;out.push(formula(m.join('\n')));continue;}
 if(l.startsWith('|')&&lines[i+1]?.match(/^\|[\s:|\-]+\|$/)){const rows=[];while(i<lines.length&&lines[i].trim().startsWith('|'))rows.push(lines[i++]);const cells=s=>s.trim().slice(1,-1).split(/(?<!\\)\|/).map(t=>inline(t.trim().replace(/\\\|/g,'|')));out.push('<div class="table-scroll"><table><thead><tr>'+cells(rows[0]).map(c=>'<th scope="col">'+c+'</th>').join('')+'</tr></thead><tbody>'+rows.slice(2).map(r=>'<tr>'+cells(r).map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>');continue;}
 if(/^#{1,6} /.test(l)){const n=Math.min(5,l.match(/^#+/)[0].length+1);out.push('<h'+n+'>'+inline(l.replace(/^#+\s*/,''))+'</h'+n+'>');i++;continue;}
 if(/^[-*] /.test(l)){out.push('<ul>');while(i<lines.length&&/^[-*] /.test(lines[i].trim()))out.push('<li>'+inline(lines[i++].trim().slice(2))+'</li>');out.push('</ul>');continue;}
 if(/^(Laboratorio:|Interacción:|Entrada visual:|Texto de entrada:|Actividad:)/.test(l)){i++;continue;}
 let p=[l];i++;while(i<lines.length&&lines[i].trim()&&!/^(#|\||\\\[|[-*] )/.test(lines[i].trim()))p.push(lines[i++].trim());out.push('<p>'+inline(p.join(' '))+'</p>');}
return out.join('\n');}
const academic=fs.readFileSync(path.join(dir,'01_contenido_academico.md'),'utf8');
const chapters=[...academic.matchAll(/^## M(\d{2}) · (.+)\r?\n([\s\S]*?)(?=^## M\d{2}|$(?![\s\S]))/gm)].map(m=>({id:Number(m[1]),title:m[2],html:markdown(m[3])}));
if(chapters.length!==13)throw Error('Faltan capítulos: '+chapters.length);
chapters.push({id:13,title:'Aplicación: transforma una imagen con permutaciones',html:markdown(fs.readFileSync(path.join(dir,'17_aplicacion_imagenes.md'),'utf8'))});
const bank=fs.readFileSync(path.join(dir,'08_banco_de_ejercicios.md'),'utf8');
const quizzes=[...bank.matchAll(/^### E(\d{2}) · ([^\n]+)\n([\s\S]*?)(?=^### E\d{2}|^## Reglas de corrección|$(?![\s\S]))/gm)].map(m=>{
 const block=m[3],prompt=block.match(/\*\*Enunciado:\*\*([\s\S]*?)\*\*Respuesta(?: modelo)?:\*\*/)?.[1]?.trim();
 const answer=block.match(/\*\*Respuesta(?: modelo)?:\*\*([^\n]+)/)?.[1]?.trim();
 const hints=block.match(/\*\*Pistas:\*\*([^\n]+)/)?.[1]?.split(/(?:^|\s)[123]\)\s+/).map(s=>s.trim()).filter(Boolean)||[];
 const solution=block.match(/\*\*Solución:\*\*([\s\S]*)/)?.[1]||answer;
 if(!prompt||!answer||hints.length!==3)throw Error('Ejercicio incompleto E'+m[1]);
 return {id:Number(m[1]),title:m[2].split(' — ')[0],level:Number(m[1])<=8?1:Number(m[1])<=18?2:3,prompt:markdown(prompt),answer:markdown(answer),hints,solution:markdown(solution)};
});
if(quizzes.length!==24)throw Error('Faltan ejercicios');
const references=markdown(fs.readFileSync(path.join(dir,'11_referencias_bibliograficas.md'),'utf8').replace(/Archivo: \[[^\]]+\]\([^\n]+\)\.?/g,''));
fs.writeFileSync(path.join(__dirname,'dist/content.js'),'/* Contenido derivado de la planificación académica local. */\nwindow.LearningData='+JSON.stringify({chapters,quizzes,references})+';\n');
fs.mkdirSync(path.join(__dirname,'dist/lecturas'),{recursive:true});
for(const name of ['01_contenido_academico.md','08_banco_de_ejercicios.md','11_referencias_bibliograficas.md','14_registro_de_notaciones.md','17_aplicacion_imagenes.md'])fs.copyFileSync(path.join(dir,name),path.join(__dirname,'dist/lecturas',name));
console.log('Preparados: '+chapters.length+' capítulos, '+quizzes.length+' ejercicios y referencias.');
