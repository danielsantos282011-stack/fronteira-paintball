'use client';import {useState,useEffect} from 'react';import {upload} from '@vercel/blob/client';
const F=[['Cores','Cor principal (amarelo)','theme.y','color'],['Cores','Fundo do site','theme.bg','color'],['Cores','Neon rosa','theme.pk','color'],['Cores','Neon azul','theme.cy','color'],['Cores','Neon verde','theme.lm','color'],
['Textos','Título principal','texts.hero','text'],['Textos','Subtítulo','texts.sub','area'],['Textos','Texto do Paintball Neon','texts.neon','area'],['Textos','Texto do Paintball Tradicional','texts.trad','area'],['Textos','Faixa rolante','texts.marquee','text'],['Textos','Avaliações (uma por linha: Nome | texto)','reviews','area'],
['Preços (R$)','Neon: entrada','neon.p','text'],['Preços (R$)','Neon: recarga 50','neon.r50','text'],['Preços (R$)','Tradicional: entrada','trad.p','text'],['Preços (R$)','Tradicional: recarga 50','trad.r50','text'],['Preços (R$)','Tradicional: recarga 100','trad.r100','text'],['Preços (R$)','Gel Blaster Kids: entrada por criança','gel.p','text'],['Preços (R$)','Gel Blaster Kids: recarga 500 bolinhas','gel.r','text'],['Preços (R$)','Gel Blaster Neon: entrada por criança','gneon.p','text'],
['Horários','Neon (separe por vírgula)','neon.h','text'],['Horários','Tradicional (separe por vírgula)','trad.h','text'],['Horários','Gel Blaster Kids (separe por vírgula)','gel.h','text'],['Horários','Gel Blaster Neon (separe por vírgula)','gneon.h','text'],
['Pix e contato','Chave Pix (só números ou e-mail)','pix.key','text'],['Pix e contato','Chave exibida','pix.show','text'],['Pix e contato','Nome do titular exibido','pix.titular','text'],['Pix e contato','Nome no Pix (sem acento, máx 25)','pix.nome','text'],['Pix e contato','Cidade no Pix (sem acento, máx 15)','pix.cid','text'],['Pix e contato','WhatsApp (55 + DDD + número)','wa','text'],['Pix e contato','Minutos para pagar o Pix','min','text'],
['Imagens e vídeos','Logo','media.logo','file'],['Imagens e vídeos','Neon: foto 1','media.neon1','file'],['Imagens e vídeos','Neon: foto 2','media.neon2','file'],['Imagens e vídeos','Neon: foto 3','media.neon3','file'],['Imagens e vídeos','Neon: vídeo 1','media.vneon1','file'],['Imagens e vídeos','Neon: vídeo 2','media.vneon2','file'],['Imagens e vídeos','Tradicional: foto 1','media.trad1','file'],['Imagens e vídeos','Tradicional: foto 2','media.trad2','file'],['Imagens e vídeos','Tradicional: foto 3','media.trad3','file'],['Imagens e vídeos','Tradicional: vídeo','media.vtrad','file'],['Imagens e vídeos','Vídeo de fundo do topo','media.vhero','file'],['Imagens e vídeos','Gel Blaster Kids: foto','media.gel1','file'],['Imagens e vídeos','Gel Blaster Neon: foto','media.gneon1','file']];
const I={width:'100%',padding:8,margin:'4px 0 10px',background:'#222',color:'#fff',border:'1px solid #444',borderRadius:8,boxSizing:'border-box'};
const g=(c,p)=>p.split('.').reduce((o,k)=>o?.[k],c)??'';
export default function A(){const [ok,setOk]=useState(null),[c,setC]=useState(null),[pw,setPw]=useState(''),[m,setM]=useState(''),[v,setV]=useState(0);
const load=async()=>{const r=await fetch('/api/config');if(r.ok){setC(await r.json());setOk(true)}else setOk(false)};useEffect(()=>{load()},[]);
const login=async()=>{const r=await fetch('/api/login',{method:'POST',body:JSON.stringify({password:pw})});r.ok?load():setM('Senha incorreta')};
const set=(p,val)=>setC(o=>{const n=structuredClone(o),a=p.split('.'),l=a.pop();a.reduce((x,k)=>x[k],n)[l]=val;return n});
const save=async()=>{setM('Salvando...');const r=await fetch('/api/config',{method:'POST',body:JSON.stringify(c)});setM(r.ok?'Salvo! O site já está atualizado.':'Erro ao salvar. Confira se o banco (Upstash Redis) está conectado.');setV(x=>x+1)};
const up=async(p,f)=>{if(!f)return;setM('Enviando arquivo...');try{const b=await upload(f.name,f,{access:'public',handleUploadUrl:'/api/upload'});set(p,b.url);setM('Arquivo enviado. Clique em Salvar.')}catch(e){setM('Erro no envio: '+e.message)}};
if(ok===null)return <p style={{padding:20}}>Carregando...</p>;
if(!ok)return <div style={{maxWidth:340,margin:'80px auto',padding:20}}><h2>Admin</h2><input type="password" placeholder="Senha" style={I} value={pw} onChange={e=>setPw(e.target.value)} onKeyDown={e=>e.key=='Enter'&&login()}/><button onClick={login} style={{...I,background:'#f2b705',color:'#000',fontWeight:700}}>Entrar</button><p>{m}</p></div>;
let last='';
return <div style={{display:'flex',flexWrap:'wrap'}}><div style={{flex:'1 1 380px',padding:20,maxHeight:'100vh',overflow:'auto',boxSizing:'border-box'}}>
<h2>Admin do site</h2><button onClick={save} style={{...I,background:'#f2b705',color:'#000',fontWeight:700,position:'sticky',top:0}}>Salvar e publicar</button><p>{m}</p>
{F.map(([s,l,p,t])=>{const h=s!=last;last=s;return <div key={p}>{h&&<h3 style={{color:'#f2b705'}}>{s}</h3>}<label style={{fontSize:13,color:'#aaa'}}>{l}</label>
{t=='color'&&<input type="color" value={g(c,p)} onChange={e=>set(p,e.target.value)} style={{...I,height:40,padding:2}}/>}
{t=='text'&&<input style={I} value={g(c,p)} onChange={e=>set(p,e.target.value)}/>}
{t=='area'&&<textarea rows={4} style={I} value={g(c,p)} onChange={e=>set(p,e.target.value)}/>}
{t=='file'&&<input type="file" accept="image/*,video/*" style={I} onChange={e=>up(p,e.target.files[0])}/>}</div>})}<Agenda c={c}/><Senha/></div>
<iframe key={v} src={'/?v='+v} style={{flex:'1 1 420px',height:'100vh',border:0,background:'#000'}}/></div>}

function Agenda({c}){const [S,setS]=useState({}),[d,setD]=useState(''),[s,setSec]=useState('neon'),[m,setM]=useState('');
useEffect(()=>{fetch('/api/slots').then(r=>r.json()).then(setS)},[]);
const hs=String(g(c,{neon:'neon.h',tradicional:'trad.h',gel:'gel.h',gelneon:'gneon.h'}[s])).split(',').map(x=>x.trim()).filter(Boolean),bl=(S[d]&&S[d][s])||[];
const save=async n=>{setS(n);const r=await fetch('/api/slots',{method:'POST',body:JSON.stringify({slots:n})});setM(r.ok?'Agenda salva. Já vale para os clientes.':'Erro ao salvar a agenda (banco conectado?)')};
const tog=t=>{if(!d)return setM('Escolha a data primeiro.');const n=structuredClone(S);n[d]=n[d]||{};const a=n[d][s]||[];n[d][s]=a.includes(t)?a.filter(x=>x!=t):[...a,t];if(!n[d][s].length)delete n[d][s];if(!Object.keys(n[d]).length)delete n[d];save(n)};
const B=on=>({padding:'8px 12px',margin:'0 6px 6px 0',borderRadius:8,border:'1px solid #555',background:on?'#c0392b':'#222',color:'#fff',cursor:'pointer'});
return <div style={{marginTop:30,paddingTop:10,borderTop:'2px solid #f2b705'}}><h3 style={{color:'#f2b705'}}>Agenda: horários ocupados</h3>
<p style={{fontSize:13,color:'#aaa'}}>Quando alguém agendar, escolha a data e toque no horário para ocupar. Ele some da lista do cliente. Toque de novo para liberar.</p>
<input type="date" value={d} onChange={e=>setD(e.target.value)} style={{...I,colorScheme:'dark'}}/>
<select value={s} onChange={e=>setSec(e.target.value)} style={I}><option value="neon">Paintball Neon</option><option value="tradicional">Paintball Tradicional</option><option value="gel">Gel Blaster Kids</option><option value="gelneon">Gel Blaster Neon</option></select>
<div>{hs.map(t=><button key={t} onClick={()=>tog(t)} style={B(bl.includes(t)||bl.includes('*'))}>{t}{bl.includes(t)?' (ocupado)':''}</button>)}<button onClick={()=>tog('*')} style={B(bl.includes('*'))}>{bl.includes('*')?'Dia lotado (liberar)':'Marcar dia lotado'}</button></div>
<p>{m}</p>{Object.keys(S).sort().map(k=><div key={k} style={{fontSize:14,margin:'4px 0'}}><b>{k.split('-').reverse().join('/')}</b>{Object.entries(S[k]).map(([q,a])=>' · '+({neon:'Neon',tradicional:'Tradicional',gel:'Gel Blaster Kids',gelneon:'Gel Blaster Neon'}[q]||q)+': '+(a.includes('*')?'DIA LOTADO':a.join(', '))).join('')}</div>)}</div>}

function Senha(){const [a,setA]=useState(''),[n,setN]=useState(''),[m,setM]=useState('');
const go=async()=>{const r=await fetch('/api/password',{method:'POST',body:JSON.stringify({atual:a,nova:n})});const j=await r.json().catch(()=>({}));setM(r.ok?'Senha trocada! Use a nova senha no próximo login.':(j.error||'Erro ao trocar a senha'));if(r.ok){setA('');setN('')}};
return <div style={{marginTop:30,paddingTop:10,borderTop:'2px solid #f2b705',paddingBottom:40}}><h3 style={{color:'#f2b705'}}>Trocar senha do admin</h3>
<input type="password" placeholder="Senha atual" value={a} onChange={e=>setA(e.target.value)} style={I}/>
<input type="password" placeholder="Nova senha (mínimo 6 caracteres)" value={n} onChange={e=>setN(e.target.value)} style={I}/>
<button onClick={go} style={{...I,background:'#f2b705',color:'#000',fontWeight:700}}>Trocar senha</button><p>{m}</p></div>}
