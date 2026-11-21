// Ajuste de tabelas no celular: rotula cada célula com o nome da coluna
new MutationObserver(()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}}).observe(document,{childList:true,subtree:true})

{
const CATS={entrada:['Manutenção e reparo','Formatação e instalação','Redes e Wi-Fi','Programação','Venda de peças','Outras entradas'],saida:['Peças e componentes','Ferramentas e equipamentos','Internet e telefone','Transporte','Cursos e livros','Software e assinaturas','DAS','Outras saídas'],prolabore:['Pró-labore']};
const MESES=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
const MESES_L=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const limiteDe=a=>a<=2026?81000:a===2027?110000:140000;
const brl=new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'});
const R=v=>brl.format(v||0);const R0=v=>brl.format(Math.round(v||0)).replace(/,00$/,'');
const mil=v=>'R$ '+(v/1000).toLocaleString('pt-BR',{maximumFractionDigits:0})+' mil';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=v=>{v=String(v??'').trim().replace(/\s|R\$/g,'');if(v.includes(','))v=v.replace(/\./g,'').replace(',','.');const n=parseFloat(v);return isFinite(n)?n:0};
const $=id=>document.getElementById(id);
const hoje=new Date();const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const DEF={proLabore:0,custoVida:0,metaMeses:12,reservaPessoal:0,metaCaixa:0,caixaEmpresa:0,das:0,dasPagos:{}};
let real={tx:[],cfg:{...DEF}},demoData=null,demo=false,store=null,tipo='entrada',ano=hoje.getFullYear(),mes=hoje.getMonth(),lastDel=null,toastT,pctAtual=0;
const D=()=>demo?demoData:real;
const mk=(a,m)=>a+'-'+String(m+1).padStart(2,'0');
function somas(l){let e=0,s=0,p=0;for(const t of l){if(t.tipo==='entrada')e+=t.valor;else if(t.tipo==='saida')s+=t.valor;else p+=t.valor}return{e,s,p,l:e-s}}
const doMes=(a,m)=>D().tx.filter(t=>t.data.slice(0,7)===mk(a,m));
const doAno=a=>D().tx.filter(t=>t.data.slice(0,4)===String(a));
function toast(m,undo){$('toastMsg').textContent=m;$('toastBtn').hidden=!undo;$('toast').hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>$('toast').hidden=true,undo?6000:3000)}
const setStatus=m=>$('status').textContent=m;

/* a orla: jangada = faturamento, farol = teto */
const sea=$('seaSvg');
function drawSea(){
  const W=sea.clientWidth,H=sea.clientHeight;if(!W||!H)return;
  const lim=limiteDe(ano),pad=Math.max(28,W*.05),hz=Math.round(H*.46),small=W<560;
  const xp=p=>pad+(W-2*pad)*Math.min(Math.max(p,0),125)/125,fx=xp(100),jx=xp(pctAtual);
  const k=small?.42:.58;
  const wave=(y,amp,step,c,w)=>{let d='M0 '+y;for(let x=0;x<W+step;x+=step)d+=' q'+step/4+' '+(-amp)+' '+step/2+' 0 t'+step/2+' 0';return '<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" opacity=".5"/>'};
  let s='<rect width="'+W+'" height="'+hz+'" fill="var(--sky)"/>';
  s+='<circle cx="'+Math.max(pad+40,W*.16)+'" cy="'+hz*.5+'" r="'+Math.min(hz*.32,64)+'" fill="var(--sol)"/>';
  s+='<rect y="'+hz+'" width="'+W+'" height="'+(H-hz)+'" fill="var(--fundo)"/><rect y="'+hz+'" width="'+W+'" height="'+(H-hz)*.3+'" fill="var(--raso)"/>';
  s+='<rect x="'+fx+'" y="'+hz+'" width="'+(W-fx)+'" height="'+(H-hz)+'" fill="#C8481B" opacity=".8"/>';
  for(let i=0;i<4;i++){const rx=fx+18+i*((W-fx-18)/4);s+='<path d="M'+rx+' '+(hz+(H-hz)*.3)+' l12 -18 l14 6 l10 12 z" fill="#16252E" opacity=".55"/>'}
  s+=wave(hz+(H-hz)*.5,5,48,'#fff',3)+wave(hz+(H-hz)*.72,4,64,'#fff',2.5);
  s+='<path d="M'+pad+' '+(hz+10)+' L'+Math.max(pad,jx-30*k)+' '+(hz+10)+'" stroke="#fff" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/>';
  if(!small)[25,50,75].forEach(p=>{s+='<text x="'+xp(p)+'" y="'+(H-16)+'" fill="#fff" font-size="13" font-weight="600" text-anchor="middle" font-family="Figtree,sans-serif">'+mil(lim*p/100)+'</text><line x1="'+xp(p)+'" x2="'+xp(p)+'" y1="'+(H-38)+'" y2="'+(H-30)+'" stroke="#fff" stroke-width="2"/>'});
  const fh=small?62:86,fy=hz+6;
  s+='<g><polygon points="'+(fx-11)+','+fy+' '+(fx+11)+','+fy+' '+(fx+6)+','+(fy-fh)+' '+(fx-6)+','+(fy-fh)+'" fill="#fff" stroke="#16252E" stroke-width="2.5" stroke-linejoin="round"/>';
  s+='<polygon points="'+(fx-9.4)+','+(fy-fh*.28)+' '+(fx+9.4)+','+(fy-fh*.28)+' '+(fx+8.1)+','+(fy-fh*.46)+' '+(fx-8.1)+','+(fy-fh*.46)+'" fill="#C8481B"/><polygon points="'+(fx-7.4)+','+(fy-fh*.64)+' '+(fx+7.4)+','+(fy-fh*.64)+' '+(fx+6.6)+','+(fy-fh*.8)+' '+(fx-6.6)+','+(fy-fh*.8)+'" fill="#C8481B"/>';
  s+='<rect x="'+(fx-8)+'" y="'+(fy-fh-14)+'" width="16" height="14" rx="3" fill="var(--sol)" stroke="#16252E" stroke-width="2.5"/><path d="M'+(fx-6)+' '+(fy-fh-18)+' L'+fx+' '+(fy-fh-26)+' L'+(fx+6)+' '+(fy-fh-18)+' Z" fill="#16252E"/></g>';
  const right=fx>W-130;
  s+='<text x="'+(right?fx-16:fx+16)+'" y="'+(fy-fh+2)+'" text-anchor="'+(right?'end':'start')+'" font-family="Figtree,sans-serif" font-weight="700" font-size="'+(small?13:15)+'" fill="var(--ink)">Teto '+mil(lim)+'</text>';
  s+='<g transform="translate('+(jx-103*k)+' '+(hz+16-166*k)+') scale('+k+')"><g class="boat"><line x1="72" y1="22" x2="72" y2="148" stroke="#16252E" stroke-width="7" stroke-linecap="round"/><path d="M78 26 L78 140 L158 140 Z" fill="#FFFDF7" stroke="#16252E" stroke-width="6" stroke-linejoin="round"/><path d="M88 128 L104 110 L116 118 L136 94" fill="none" stroke="#D9541E" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M36 150 L170 150 Q164 166 146 166 L58 166 Q42 166 36 150 Z" fill="#8A4A22" stroke="#16252E" stroke-width="6" stroke-linejoin="round"/></g></g>';
  sea.innerHTML=s;
  sea.setAttribute('aria-label','Jangada em '+pctAtual.toFixed(0)+'% do caminho até o farol, que marca o teto de '+mil(lim));
}
const seaRO=new ResizeObserver(drawSea);seaRO.observe(sea);

function renderTop(){
  const lim=limiteDe(ano),txA=doAno(ano),fat=somas(txA).e,pct=fat/lim*100;pctAtual=pct;
  $('mesLabel').textContent=MESES_L[mes]+' '+ano;
  $('anoLabel').textContent='Faturado em '+ano+' até agora';
  $('fatAno').textContent=R0(fat);
  const decorridos=ano<hoje.getFullYear()?12:ano>hoje.getFullYear()?0:hoje.getMonth()+1,rest=12-decorridos,falta=lim-fat;let msg;
  if(pct>120)msg='<b>Você passou mais de 20% do teto.</b> O desenquadramento do MEI volta a janeiro. Procure um contador o quanto antes.';
  else if(pct>100)msg='<b>Você passou do farol, mas ainda dentro dos 20% de tolerância.</b> Segue MEI até dezembro pagando DAS complementar sobre o que passou, e vira ME em janeiro.';
  else{const proj=decorridos?fat/decorridos*12:0;
    msg=fat?'Faltam <b>'+R0(falta)+'</b> até o teto de '+mil(lim)+(rest?', em média <b>'+R0(falta/rest)+' por mês</b> até dezembro':'')+'.':'Nenhuma entrada em '+ano+' ainda. Anote o primeiro serviço e a jangada sai do porto.';
    if(decorridos&&fat)msg+=proj>lim?' <b>Nesse ritmo você fecha o ano em '+R0(proj)+', passando do teto.</b>':' Nesse ritmo, você fecha o ano em '+R0(proj)+'.'}
  if(ano===2026)msg+=' Em 2027 o teto sobe para R$ 110 mil.';
  $('limMsg').innerHTML=msg;
  const prog=txA.filter(t=>t.tipo==='entrada'&&t.cat==='Programação').reduce((a,t)=>a+t.valor,0);
  $('progMsg').hidden=!prog;
  if(prog)$('progMsg').innerHTML='<b>'+R0(prog)+' ('+(prog/fat*100).toFixed(0)+'% do faturamento) veio de programação.</b> Essa atividade não é permitida ao MEI. Enquanto for pontual, acompanhe; quando ficar frequente, planeje a migração para ME com um contador.';
  drawSea();
}

function renderMes(){
  const cfg=D().cfg,a=somas(doMes(ano,mes)),pm=mes?[ano,mes-1]:[ano-1,11],b=somas(doMes(...pm)),saldo=a.l-a.p;
  const dif=(x,y,bom)=>{if(!y)return 'Sem lançamentos em '+MESES_L[pm[1]]+' para comparar.';const d=(x-y)/Math.abs(y)*100;return (d>=0?'▲ ':'▼ ')+Math.abs(d).toFixed(0)+'% em relação a '+MESES_L[pm[1]]+'.'};
  $('mesTitle').textContent=MESES_L[mes][0].toUpperCase()+MESES_L[mes].slice(1)+' de '+ano;
  const rows=[['Entrou',a.e,'in',dif(a.e,b.e)],['Saiu',a.s,'out',dif(a.s,b.s)],['Lucro',a.l,a.l<0?'out':'',dif(a.l,b.l)],['Pró-labore retirado',a.p,'pl',cfg.proLabore?(a.p>=cfg.proLabore?'Salário do mês completo.':'Faltam '+R(cfg.proLabore-a.p)+' para o salário de '+R(cfg.proLabore)+'.'):'Defina seu salário em Pró-labore e reservas.']];
  $('ledger').innerHTML=rows.map(([n,v,c,e])=>'<li><span>'+n+'</span><b class="num '+c+'">'+R(v)+'</b><em>'+e+'</em></li>').join('')+'<li class="total"><span>Ficou na empresa</span><b class="num '+(saldo<0?'out':'ok')+'">'+R(saldo)+'</b><em>Lucro menos pró-labore.</em></li>';
}

function renderChart(){
  const ms=MESES.map((_,m)=>somas(doMes(ano,m))),max=Math.max(1,...ms.map(x=>Math.max(x.e,x.s)));
  $('anoTitle').textContent=ano+', mês a mês';
  $('chart').innerHTML=ms.map((x,m)=>'<button class="col'+(m===mes?' on':'')+'" data-m="'+m+'" aria-label="'+MESES_L[m]+': entrou '+R(x.e)+', saiu '+R(x.s)+'"><i style="height:'+x.e/max*100+'%"></i><i style="height:'+x.s/max*100+'%"></i></button>').join('');
  $('mlab').innerHTML=MESES.map((m,i)=>'<span class="'+(i===mes?'on':'')+'">'+m+'</span>').join('');
}

function filtrados(){const per=$('fltPer').value,q=$('fltBusca').value.trim().toLowerCase();let l=per==='mes'?doMes(ano,mes):per==='ano'?doAno(ano):D().tx.slice();if(q)l=l.filter(t=>(t.desc+' '+t.cat).toLowerCase().includes(q));return l.sort((a,b)=>b.data.localeCompare(a.data)||(b.criado||0)-(a.criado||0))}
function renderLista(){
  const per=$('fltPer').value,l=filtrados();
  $('listTitle').textContent='Lançamentos'+(per==='mes'?' de '+MESES_L[mes]:per==='ano'?' de '+ano:'');
  if(!l.length){$('lista').innerHTML='<div class="empty">'+(D().tx.length?'Nada encontrado nesse período. Mude o filtro ou a busca.':'Nenhum lançamento ainda. Anote o primeiro serviço no formulário'+(demo?'':', ou <button class="lnk" id="demoOn">veja o app com dados de exemplo</button>')+'.')+'</div>';return}
  const sig={entrada:['+','in','Entrada'],saida:['−','out','Saída'],prolabore:['−','pl','Pró-labore']},t=somas(l);
  $('lista').innerHTML='<table class="stack"><thead><tr><th>Data</th><th>Descrição</th><th>Categoria</th><th style="text-align:right">Valor</th><th></th></tr></thead><tbody>'+
    l.map(x=>{const[s,c,n]=sig[x.tipo];return '<tr><td class="num">'+x.data.split('-').reverse().join('/')+'</td><td>'+esc(x.desc||'Sem descrição')+'</td><td>'+esc(x.cat)+'<br><span class="tag">'+n+'</span></td><td class="v num '+c+'"><b>'+s+' '+R(x.valor)+'</b></td><td style="text-align:right"><button class="lnk" data-del="'+esc(x.id)+'" aria-label="Excluir '+esc(x.desc||x.cat)+'">Excluir</button></td></tr>'}).join('')+
    '</tbody></table><p class="sum">'+l.length+' lançamentos. Entrou '+R(t.e)+', saiu '+R(t.s)+', pró-labore '+R(t.p)+'.</p>';
}

const agua=(v,meta)=>'<div class="agua'+(v>=meta?' cheio':'')+'"><i style="width:'+(meta?Math.min(v/meta*100,100):0)+'%"></i></div>';
function renderCfg(){
  const c=D().cfg;
  for(const el of document.querySelectorAll('[data-cfg]'))if(document.activeElement!==el){const v=c[el.dataset.cfg];el.value=v?String(v).replace('.',','):''}
  const ret=somas(doMes(ano,mes)).p,med=[1,2,3].map(k=>{const d=new Date(ano,mes-k,1);return somas(doMes(d.getFullYear(),d.getMonth())).l}).reduce((a,b)=>a+b,0)/3;
  $('plBox').innerHTML=c.proLabore?'<b class="num">'+R(ret)+'</b> de '+R(c.proLabore)+' em '+MESES_L[mes]+agua(ret,c.proLabore)+'<span class="note">'+(ret<c.proLabore?'Falta transferir '+R(c.proLabore-ret)+'.':'Salário do mês transferido.')+'</span>':'<span class="note">Defina um valor fixo.'+(med>0?' Seu lucro médio dos últimos 3 meses foi '+R(med)+'; até '+R0(med*.8)+' deixa folga no caixa.':'')+'</span>';
  const metaP=c.custoVida*c.metaMeses;
  $('resPBox').innerHTML=metaP?'<b class="num">'+R(c.reservaPessoal)+'</b> de '+R(metaP)+agua(c.reservaPessoal,metaP)+'<span class="note">'+(c.reservaPessoal>=metaP?'Meta batida. Pai d’égua!':'Dá para '+(c.reservaPessoal/c.custoVida).toFixed(1).replace('.',',')+' meses. Faltam '+R(metaP-c.reservaPessoal)+'.')+'</span>':'<span class="note">Informe o custo de vida e a meta em meses. Para quem é autônomo, perto de 12 meses é o ideal.</span>';
  $('cxBox').innerHTML=c.metaCaixa?'<b class="num">'+R(c.caixaEmpresa)+'</b> de '+R(c.metaCaixa)+agua(c.caixaEmpresa,c.metaCaixa)+'<span class="note">'+(c.caixaEmpresa>=c.metaCaixa?'Meta batida.':'Faltam '+R(c.metaCaixa-c.caixaEmpresa)+'. Guarde em aplicação com resgate diário.')+'</span>':'<span class="note">Defina quanto quer ter guardado para o negócio.</span>';
}

function renderDas(){
  const c=D().cfg,pagos=c.dasPagos||{};
  $('dasTitle').textContent='Guias do DAS de '+ano;
  $('das').innerHTML=MESES.map((m,i)=>{const k=mk(ano,i),venc=new Date(ano,i+1,20),pg=!!pagos[k],late=!pg&&venc<hoje;
    return '<label class="'+(pg?'pago':late?'late':'')+'"><input type="checkbox" data-das="'+k+'"'+(pg?' checked':'')+'><span>'+MESES_L[i][0].toUpperCase()+MESES_L[i].slice(1,3)+'<small>'+(pg?'Paga':late?'Atrasada':'Vence 20/'+String(venc.getMonth()+1).padStart(2,'0'))+'</small></span></label>'}).join('');
  const n=MESES.filter((_,i)=>pagos[mk(ano,i)]).length;
  $('dasn').innerHTML='<b>'+n+' de 12 guias pagas</b>'+(c.das?' ('+R(n*c.das)+')':'')+'. A declaração anual de '+ano+' (DASN-SIMEI) vence em <b>31/05/'+(ano+1)+'</b>. Faturamento a declarar até agora: <b class="num">'+R(somas(doAno(ano)).e)+'</b>.';
}

function render(){$('demoBar').hidden=!demo;renderTop();renderMes();renderChart();renderLista();renderCfg();renderDas()}
function setCats(){$('fCat').innerHTML=CATS[tipo].map(c=>'<option>'+c+'</option>').join('');for(const b of document.querySelectorAll('[data-tipo]'))b.setAttribute('aria-pressed',b.dataset.tipo===tipo)}

async function saveCfg(){try{await store.saveCfg({...real.cfg})}catch(e){toast('Não salvou. Tente de novo.')}}
async function addTx(t,msg){demo=false;real.tx.push(t);render();if(msg)toast(msg);try{await store.addTx(t)}catch(e){real.tx=real.tx.filter(x=>x.id!==t.id);render();toast(e&&e.code==='quota_exceeded'?'Limite de lançamentos atingido.':'Não salvou o lançamento. Tente de novo.')}}
async function delTx(id){if(demo){demoData.tx=demoData.tx.filter(x=>x.id!==id);render();return}const t=real.tx.find(x=>x.id===id);if(!t)return;real.tx=real.tx.filter(x=>x.id!==id);lastDel=t;render();toast('Lançamento excluído',true);try{await store.delTx(id)}catch(e){real.tx.push(t);render();toast('Não excluiu. Tente de novo.')}}

function makeDemo(){
  const tx=[],y=hoje.getFullYear(),r=(a,b)=>Math.round(a+Math.random()*(b-a));let n=0;
  const add=(m,d,tp,cat,desc,v)=>tx.push({id:'d'+(n++),data:mk(y,m)+'-'+String(d).padStart(2,'0'),tipo:tp,cat,desc,valor:v,criado:n});
  for(let m=0;m<=hoje.getMonth();m++){
    add(m,3,'entrada','Manutenção e reparo','Troca de SSD e limpeza, Dona Fátima',r(250,420));add(m,8,'entrada','Formatação e instalação','Formatação e backup, escritório de contabilidade',r(180,300));
    add(m,12,'entrada','Redes e Wi-Fi','Roteadores da loja de confecções',r(300,650));add(m,19,'entrada','Manutenção e reparo','Preventiva mensal, clínica odontológica',r(400,800));
    if(m>7)add(m,24,'entrada','Programação','Site da padaria do bairro',r(600,1200));
    add(m,5,'saida','Peças e componentes','SSDs e pasta térmica',r(150,380));add(m,10,'saida','Internet e telefone','Internet e celular',140);add(m,15,'saida','Transporte','Gasolina da moto',r(180,260));
    if(m%3===0)add(m,22,'saida','Cursos e livros','Curso de JavaScript',97);add(m,20,'saida','DAS','DAS do mês anterior',81);add(m,28,'prolabore','Pró-labore','Transferência para a conta pessoal',1500);
  }
  const pagos={};for(let m=0;m<hoje.getMonth();m++)pagos[mk(y,m)]=true;
  return{tx,cfg:{proLabore:1500,custoVida:2500,metaMeses:12,reservaPessoal:8200,metaCaixa:5000,caixaEmpresa:2300,das:81,dasPagos:pagos}};
}

async function init(){
  let db=null,uid=null;
  try{if(typeof claude!=='undefined'&&claude.use){db=await claude.use('db');const u=await claude.use('user');uid=u?await u.id():null}}catch(e){db=null}
  if(db&&uid){
    const base='data/users/'+uid,cfgRef=db.doc(base+'/config'),col=db.doc(base+'/ledger').collection('tx');
    store={saveCfg:c=>cfgRef.set(c),addTx:t=>col.doc(t.id).set(t),delTx:id=>col.doc(id).delete()};
    let ok=0;const timer=setTimeout(()=>{if(ok<2)setStatus('Seus dados ainda não chegaram. Confira a internet; o que aparece pode estar desatualizado.')},10000);
    const done=s=>{if(!s.metadata.fromCache&&++ok>=2){clearTimeout(timer);setStatus('Salvo na sua conta. Só você vê esses dados.')}};
    const fail=()=>{clearTimeout(timer);setStatus('Não foi possível abrir seus dados agora. Recarregue a página mais tarde.')};
    cfgRef.onSnapshot(s=>{real.cfg={...DEF,...(s.exists?s.data():{})};done(s);render()},fail);
    col.onSnapshot(q=>{real.tx=q.docs.map(d=>d.data());done(q);render()},fail);
  }else{
    const K='financas-mei-v1';
    try{const j=JSON.parse(localStorage.getItem(K)||'null');if(j){real.tx=j.tx||[];real.cfg={...DEF,...j.cfg}}}catch(e){}
    const put=()=>{try{localStorage.setItem(K,JSON.stringify(real))}catch(e){}};
    store={saveCfg:async()=>put(),addTx:async()=>put(),delTx:async()=>put()};
    setStatus('Salvo só neste navegador.');render();
  }
}

$('fData').value=iso(hoje);setCats();render();
document.querySelector('.seg').addEventListener('click',e=>{const b=e.target.closest('[data-tipo]');if(b){tipo=b.dataset.tipo;setCats()}});
$('addForm').addEventListener('submit',e=>{e.preventDefault();const v=num($('fValor').value),d=$('fData').value;
  if(v<=0){toast('Informe um valor maior que zero.');$('fValor').focus();return}if(!d){toast('Informe a data.');return}
  const t={id:'t'+Date.now().toString(36)+Math.random().toString(36).slice(2,7),data:d,tipo,cat:$('fCat').value,desc:$('fDesc').value.trim().slice(0,80),valor:Math.round(v*100)/100,criado:Date.now()};
  const[y,m]=d.split('-').map(Number);ano=y;mes=m-1;addTx(t,'Lançamento anotado');$('fValor').value='';$('fDesc').value='';$('fValor').focus()});
$('prev').addEventListener('click',()=>{if(--mes<0){mes=11;ano--}render()});
$('next').addEventListener('click',()=>{if(++mes>11){mes=0;ano++}render()});
$('chart').addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(b){mes=+b.dataset.m;$('fltPer').value='mes';render();$('lancamentos').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}});
$('fltPer').addEventListener('change',renderLista);$('fltBusca').addEventListener('input',renderLista);
$('lista').addEventListener('click',e=>{const b=e.target.closest('[data-del]');if(b)delTx(b.dataset.del);if(e.target.id==='demoOn'){demoData=makeDemo();demo=true;render();scrollTo(0,0)}});
$('demoOff').addEventListener('click',()=>{demo=false;render()});
$('toastBtn').addEventListener('click',()=>{if(lastDel){const t=lastDel;lastDel=null;$('toast').hidden=true;addTx(t,'Lançamento restaurado')}});
document.addEventListener('change',e=>{const el=e.target;
  if(el.dataset.cfg){if(demo){toast('Saia do exemplo para salvar.');render();return}const k=el.dataset.cfg,v=k==='metaMeses'?Math.max(0,Math.round(num(el.value))):Math.max(0,num(el.value));if(real.cfg[k]!==v){real.cfg[k]=v;render();saveCfg()}}
  if(el.dataset.das){if(demo){el.checked=!el.checked;toast('Saia do exemplo para salvar.');return}const p={...(real.cfg.dasPagos||{})};if(el.checked)p[el.dataset.das]=true;else delete p[el.dataset.das];real.cfg.dasPagos=p;render();saveCfg()}});
$('copyCsv').addEventListener('click',async()=>{const l=filtrados();const csv=['data;tipo;categoria;descricao;valor',...l.map(t=>[t.data,t.tipo,t.cat,'"'+(t.desc||'').replace(/"/g,'""')+'"',String(t.valor).replace('.',',')].join(';'))].join('\n');
  try{await navigator.clipboard.writeText(csv);toast(l.length+' lançamentos copiados. Cole na planilha.')}catch(e){toast('Este navegador não deixou copiar.')}});
init();
}
