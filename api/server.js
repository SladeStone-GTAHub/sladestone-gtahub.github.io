/* ===== Pestaña PEDIDOS (compartido por Webhook de Discord + etiqueta REALIZADO) ===== */
(()=>{
'use strict';
const TAGS={
  no_urgente:{label:'No urgente',color:'#43d17b'},
  moderada:{label:'Urgencia moderada',color:'#f5be58'},
  urgente:{label:'Urgente',color:'#ff4d5e'},
  realizado:{label:'REALIZADO',color:'#60a5fa'}
};
const KEYS=Object.keys(TAGS);
const WEIGHT={urgente:0,moderada:1,no_urgente:2,realizado:3};
const MANAGER_ROLE_IDS=['1582598018534740029','1582597932983517347'];
let orders=[],editingId=null,filter='all',lastAccess=null,loadingOrders=false;
let view=localStorage.getItem('gtahub_orders_view')==='gallery'?'gallery':'list';
const $=id=>document.getElementById(id);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=v=>String(v||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const fmt=iso=>{const d=new Date(iso);return Number.isNaN(d.getTime())?'—':new Intl.DateTimeFormat('es-AR',{timeZone:'UTC',day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(d)+' UTC';};
const empty=(t,m)=>`<div class="gm-empty"><strong>${esc(t)}</strong>${esc(m)}</div>`;
const loggedIn=()=>Boolean(authToken&&currentUser);
const canManage=()=>loggedIn()&&[currentUser.rankRoleId,...(currentUser.roleIds||currentUser.roles||[])].filter(Boolean).map(String).some(id=>MANAGER_ROLE_IDS.includes(id));
const apiBase=()=>DISCORD_API_BASE.replace(/\/+$/,'');

function ensureTagPicker(){
  const picker=document.querySelector('#order-form .order-tag-picker');
  if(!picker)return;
  picker.innerHTML=KEYS.map(k=>`<label class="order-tag-option" style="--tag:${TAGS[k].color}"><input type="radio" name="order-tag" value="${k}"><span>${esc(TAGS[k].label)}</span></label>`).join('');
}

function card(o){
  const t=TAGS[o.tag]||TAGS.no_urgente;
  const edited=o.updatedAt&&o.updatedAt!==o.createdAt?` · Editado por ${esc(o.updatedBy?.name||'—')} (${fmt(o.updatedAt)})`:'';
  const actions=canManage()?`<div class="order-actions"><button class="order-icon-btn" type="button" data-edit="${esc(o.id)}" aria-label="Editar pedido" title="Editar">✎</button><button class="order-icon-btn danger" type="button" data-delete="${esc(o.id)}" aria-label="Borrar pedido" title="Borrar">🗑</button></div>`:'';
  return `<article class="order-card" style="--tag:${t.color}"><span class="order-tag">${esc(t.label)}</span>${actions}<div class="order-body"><h3 class="order-title">${esc(o.title)}</h3>${o.description?`<p class="order-desc">${esc(o.description)}</p>`:''}<div class="order-meta">Creado por ${esc(o.createdBy?.name||'—')} · ${fmt(o.createdAt)}${edited}</div></div></article>`;
}

function render(){
  ensureTagPicker();
  const manage=canManage();
  const counts={all:orders.length};KEYS.forEach(k=>{counts[k]=orders.filter(o=>o.tag===k).length;});
  const chip=(key,label,color)=>`<button type="button" class="orders-chip${filter===key?' active':''}" data-filter="${key}" style="--chip:${color}" aria-pressed="${filter===key}"><i></i>${esc(label)} <em>${counts[key]}</em></button>`;
  $('orders-filters').innerHTML=chip('all','Todos','#d6dbe5')+KEYS.map(k=>chip(k,TAGS[k].label,TAGS[k].color)).join('');
  $('orders-view-list').classList.toggle('active',view==='list');
  $('orders-view-gallery').classList.toggle('active',view==='gallery');
  $('orders-new').hidden=!manage;
  $('orders-role-tag').textContent=manage?'✎ Podés crear y editar':loggedIn()?'🔒 Solo lectura':'Iniciá sesión';
  const hint=document.querySelector('#orders-panel .gallery-status');
  if(hint)hint.textContent='Los pedidos se sincronizan mediante el webhook de Discord y se comparten entre los miembros del panel.';
  const wrap=$('orders-wrap');wrap.className=`orders-wrap is-${view}`;
  if(!loggedIn()){
    wrap.innerHTML=empty('Iniciá sesión con Discord','Iniciá sesión con tu cuenta de Blood Moon para ver los pedidos compartidos.');
    return;
  }
  if(loadingOrders&&!orders.length){
    wrap.innerHTML=empty('Cargando pedidos…','Consultando los pedidos guardados en Discord.');
    return;
  }
  const q=norm($('orders-search').value);
  const shown=orders.filter(o=>(filter==='all'||o.tag===filter)&&(!q||norm(`${o.title} ${o.description}`).includes(q)))
    .sort((a,b)=>(WEIGHT[a.tag]-WEIGHT[b.tag])||String(b.createdAt).localeCompare(String(a.createdAt)));
  wrap.innerHTML=shown.length?shown.map(card).join(''):orders.length?empty('Sin resultados','Probá con otra etiqueta o búsqueda.'):empty('Todavía no hay pedidos',manage?'Creá el primero con el botón ＋ Nuevo pedido.':'No hay pedidos publicados todavía.');
}

async function fetchOrders(silent=false){
  if(!loggedIn()){orders=[];render();return;}
  loadingOrders=true;
  if(!silent)render();
  try{
    const res=await fetch(`${apiBase()}/api/orders`,{
      method:'GET',
      cache:'no-store',
      headers:{'Accept':'application/json','Authorization':`Bearer ${authToken}`}
    });
    const data=await res.json().catch(()=>({}));
    if(!res.ok)throw new Error(data.error||`Error ${res.status}`);
    orders=Array.isArray(data.orders)?data.orders:[];
    render();
  }catch(err){
    render();
    if(!silent)flashStatus('status-orders',err.message||'No se pudieron cargar los pedidos.',true);
  }finally{
    loadingOrders=false;
  }
}

function formStatus(message,isError){const st=$('order-form-status');st.textContent=message||'';st.classList.toggle('error',Boolean(isError));st.classList.toggle('show',Boolean(message));}
function openForm(order){
  ensureTagPicker();
  editingId=order?order.id:null;
  $('order-form-title').textContent=order?'Editar pedido':'Nuevo pedido';
  $('order-title').value=order?order.title:'';$('order-desc').value=order?order.description:'';
  document.querySelectorAll('input[name="order-tag"]').forEach(r=>{r.checked=r.value===(order?order.tag:'no_urgente');});
  formStatus('');
  const b=$('order-modal-backdrop');b.classList.add('open');b.setAttribute('aria-hidden','false');$('order-title').focus();
}
function closeForm(){const b=$('order-modal-backdrop');b.classList.remove('open');b.setAttribute('aria-hidden','true');editingId=null;}

async function save(event){
  event.preventDefault();
  if(!canManage())return formStatus('No tenés permiso para guardar pedidos.',true);
  const title=$('order-title').value.trim().slice(0,80),description=$('order-desc').value.trim().slice(0,1000),tag=document.querySelector('input[name="order-tag"]:checked')?.value;
  if(!title)return formStatus('Escribí un título.',true);
  if(!tag)return formStatus('Elegí una etiqueta.',true);
  const editing=editingId;
  const url=editing?`${apiBase()}/api/orders/${encodeURIComponent(editing)}`:`${apiBase()}/api/orders`;
  const method=editing?'PATCH':'POST';
  try{
    const res=await fetch(url,{
      method,
      headers:{'Content-Type':'application/json','Authorization':`Bearer ${authToken}`},
      body:JSON.stringify({title,description,tag})
    });
    const data=await res.json().catch(()=>({}));
    if(!res.ok)throw new Error(data.error||`Error ${res.status}`);
    if(data.order){
      orders=editing
        ?orders.map(o=>o.id===editing?data.order:o)
        :[data.order,...orders];
    }
    closeForm();
    render();
    flashStatus('status-orders',editing?'✓ Pedido actualizado en Discord.':'✓ Pedido enviado a Discord.');
  }catch(err){
    formStatus(err.message||'No se pudo guardar el pedido.',true);
  }
}

async function remove(id){
  const order=orders.find(o=>o.id===id);
  if(!order||!canManage())return;
  if(!window.confirm(`¿Borrar el pedido “${order.title}”? Esta acción borrará el mensaje de Discord.`))return;
  try{
    const res=await fetch(`${apiBase()}/api/orders/${encodeURIComponent(id)}`,{
      method:'DELETE',
      headers:{'Authorization':`Bearer ${authToken}`}
    });
    const data=await res.json().catch(()=>({}));
    if(!res.ok)throw new Error(data.error||`Error ${res.status}`);
    orders=orders.filter(o=>o.id!==id);
    render();
    flashStatus('status-orders','✓ Pedido borrado de Discord.');
  }catch(err){
    flashStatus('status-orders',err.message||'No se pudo borrar el pedido.',true);
  }
}

{
  ensureTagPicker();
  $('orders-filters').addEventListener('click',e=>{const b=e.target.closest('[data-filter]');if(b){filter=b.dataset.filter;render();}});
  $('orders-wrap').addEventListener('click',e=>{
    const edit=e.target.closest('[data-edit]'),del=e.target.closest('[data-delete]');
    if(edit&&canManage())openForm(orders.find(o=>o.id===edit.dataset.edit));
    if(del)remove(del.dataset.delete);
  });
  $('orders-search').addEventListener('input',render);
  $('orders-view-list').addEventListener('click',()=>{view='list';localStorage.setItem('gtahub_orders_view',view);render();});
  $('orders-view-gallery').addEventListener('click',()=>{view='gallery';localStorage.setItem('gtahub_orders_view',view);render();});
  $('orders-new').addEventListener('click',()=>{if(canManage())openForm(null);});
  $('order-form').addEventListener('submit',save);
  $('order-form-close').addEventListener('click',closeForm);
  $('order-cancel').addEventListener('click',closeForm);
  $('order-modal-backdrop').addEventListener('click',e=>{if(e.target.id==='order-modal-backdrop')closeForm();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('order-modal-backdrop').classList.contains('open'))closeForm();});
  setInterval(()=>{
    const access=`${loggedIn()}|${canManage()}`;
    if(access!==lastAccess){
      lastAccess=access;
      render();
      if(loggedIn())fetchOrders(true);
    }
  },1500);
  setInterval(()=>{if(loggedIn()&&!document.getElementById('orders-panel').hidden)fetchOrders(true);},20000);
  render();
}
})();
