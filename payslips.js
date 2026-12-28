'use strict';
// Local archive. No network, server, or account is used.
let payDocs=[],payDocStatus='new',payDocError='',payDocFilter='all',payDB=null,payPreviewURL=null;
const PAYDOC_MAX=20*1024*1024;
function payDocDB(){
 if(payDB)return payDB;
 payDB=new Promise((resolve,reject)=>{
  try{
   const req=indexedDB.open('miturno-paydocs-v1',1);
   req.onupgradeneeded=()=>{const db=req.result;if(!db.objectStoreNames.contains('documents'))db.createObjectStore('documents',{keyPath:'id'})};
   req.onsuccess=()=>{const db=req.result;db.onversionchange=()=>{db.close();payDB=null};resolve(db)};
   req.onerror=()=>reject(req.error);req.onblocked=()=>reject(new Error('Cierra otras pestañas de Mi Turno.'));
  }catch(e){reject(e)}
 }).catch(e=>{payDB=null;throw e});
 return payDB;
}
async function payDocTransaction(mode,action){
 const db=await payDocDB();
 return new Promise((resolve,reject)=>{let tx=db.transaction('documents',mode),result;try{const req=action(tx.objectStore('documents'));if(req)req.onsuccess=()=>result=req.result}catch(e){tx.abort();reject(e);return}tx.oncomplete=()=>resolve(result);tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error||new Error('Operación cancelada'))});
}
function documentType(file){
 const allowed=['application/pdf','image/jpeg','image/png','image/webp','image/heic','image/heif','image/gif'];
 if(allowed.includes(file.type))return file.type;
 if(file.type&&file.type!=='application/octet-stream')return '';
 return ({pdf:'application/pdf',jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',webp:'image/webp',heic:'image/heic',heif:'image/heif',gif:'image/gif'})[file.name.split('.').pop().toLowerCase()]||'';
}
async function refreshPayDocs(){
 payDocStatus='loading';
 try{payDocs=await payDocTransaction('readonly',store=>store.getAll());payDocs.sort((a,b)=>b.month.localeCompare(a.month)||b.created-a.created);payDocStatus='ready';payDocError=''}
 catch(e){payDocStatus='error';payDocError='No se puede acceder al archivo local. Comprueba los permisos y el espacio del navegador.'}
 if(tab==='nominas')render();
}
function payDocSize(x){return (x/1024/1024).toLocaleString('es-ES',{maximumFractionDigits:2})+' MB'}
function payslipsView(){
 if(payDocStatus==='new')refreshPayDocs();
 let years=[...new Set(payDocs.map(x=>x.month.slice(0,4)))].sort().reverse();
 let items=payDocs.filter(x=>payDocFilter==='all'||x.month.startsWith(payDocFilter));
 let groups=[...new Set(items.map(x=>x.month))];
 let body=payDocStatus==='error'?'<div class="notice warning">'+esc(payDocError)+'</div>'+button('Reintentar','refreshPayDocs()','secondary'):payDocStatus==='loading'?'<div class="empty"><p>Cargando documentos…</p></div>':!items.length?'<div class="card empty">'+ico('file')+'<h3>Todavía no hay nóminas'+(payDocFilter==='all'?'':' de ese año')+'</h3><p>Guarda los PDF o las fotografías que te envíen.</p>'+button('Añadir nómina','openPayDocUpload()','secondary','plus')+'</div>':groups.map(m=>'<section class="card"><div class="week-head"><h2>'+monthLabel(m)+'</h2><span class="pill">'+items.filter(x=>x.month===m).length+'</span></div>'+items.filter(x=>x.month===m).map(x=>'<div class="paydoc-row"><span class="paydoc-icon">'+ico('file')+'</span><div class="paydoc-info"><h3>'+esc(x.title||x.name)+'</h3><div class="muted-note">'+esc(x.name)+' · '+payDocSize(x.blob.size)+'</div></div><div class="paydoc-actions">'+button('Ver',"viewPayDoc('"+x.id+"')",'secondary small')+'<button class="icon-btn" onclick="deletePayDoc(\''+x.id+'\')" aria-label="Eliminar documento">'+ico('trash')+'</button></div></div>').join('')+'</section>').join('');
 return heading('Archivo de nóminas','Consulta y conserva tus nóminas por mes.',button('Añadir','openPayDocUpload()','primary','plus'))+'<div class="layout"><div class="stack"><div class="section-title"><h2>Documentos'+(payDocStatus==='ready'?' · '+payDocs.length:'')+'</h2><select aria-label="Filtrar por año" onchange="payDocFilter=this.value;render()"><option value="all">Todos los años</option>'+years.map(y=>'<option '+(payDocFilter===y?'selected':'')+' value="'+y+'">'+y+'</option>').join('')+'</select></div>'+body+'</div><div class="stack"><div class="card padded"><h2>Tu archivo es privado</h2><p class="muted">Los documentos solo se guardan en este navegador. Quienes abran el enlace en otro navegador o dispositivo tendrán su propio archivo. No se envían documentos a ningún servidor.</p><div class="section-sep"></div><h3>Copia de seguridad del archivo</h3><p class="muted">Si borras los datos de Safari o cambias de dispositivo, puedes perder los documentos. Guarda una copia privada; contiene las nóminas completas, sin cifrar.</p><div class="inline-actions">'+button('Exportar archivo','backupPayDocs()','secondary small','download')+'<label class="btn secondary small" for="restore-payslips">Importar copia</label><input id="restore-payslips" type="file" accept=".json,application/json" hidden onchange="restorePayDocs(this.files[0])"></div></div></div></div>';
}
function openPayDocUpload(){modal('Añadir nómina','<div class="form-grid">'+field('Mes de cobro','pdmonth',payMonth,'month')+field('Título (opcional)','pdtitle','','text','maxlength="100" placeholder="Ej. Nómina ordinaria"')+'</div><label class="upload-zone" for="pdfile">'+ico('file')+'<strong>Elige uno o varios documentos</strong><span class="muted">PDF o imágenes · hasta 20 MB por archivo</span><input id="pdfile" type="file" multiple accept="application/pdf,image/jpeg,image/png,image/webp,image/heic,image/heif,image/gif" onchange="showSelectedPayDocs()"><span class="btn secondary">Seleccionar archivos</span></label><p id="pdselected" class="muted-note"></p><p class="muted-note">Archivos sensibles: se almacenan solo en este dispositivo.</p>',button('Cancelar','closeModal()','secondary')+button('Guardar documentos','savePayDocs()','primary','check'))}
function showSelectedPayDocs(){let n=$('#pdfile').files;$('#pdselected').textContent=Array.from(n).map(f=>f.name+' ('+payDocSize(f.size)+')').join(' · ')}
async function savePayDocs(){let files=Array.from($('#pdfile').files),m=$('#pdmonth').value,title=$('#pdtitle').value.trim();if(!/^\d{4}-(0[1-9]|1[0-2])$/.test(m)||!files.length)return toast('Selecciona el mes y al menos un documento.');if(files.some(f=>!documentType(f)||f.size>PAYDOC_MAX||!f.size))return toast('Usa PDF o imágenes válidas de hasta 20 MB.');let unique=()=>globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
 try{await payDocTransaction('readwrite',store=>{for(let f of files)store.put({id:unique(),month:m,title:title||f.name,name:f.name,created:Date.now(),blob:f.slice(0,f.size,documentType(f))})});closeModal();payDocFilter='all';toast('Nóminas guardadas');await refreshPayDocs()}catch(e){toast('No se pudieron guardar. Comprueba el espacio de almacenamiento.')}
}
function viewPayDoc(id){let doc=payDocs.find(x=>x.id===id);if(!doc)return;closePayPreview();payPreviewURL=URL.createObjectURL(doc.blob);let url=esc(payPreviewURL);modal(esc(doc.title||doc.name),'<div class="paydoc-preview">'+(doc.blob.type==='application/pdf'?'<iframe src="'+url+'" title="Vista previa de la nómina"></iframe>':'<img src="'+url+'" alt="Nómina de '+esc(monthLabel(doc.month))+'">')+'</div><p class="muted-note">Si la vista previa no se muestra en tu iPhone, pulsa Abrir documento.</p><div class="inline-actions"><a class="btn secondary" href="'+url+'" target="_blank" rel="noopener">Abrir documento</a><a class="btn primary" href="'+url+'" download="'+esc(doc.name)+'">'+ico('download')+'Descargar</a></div>',button('Cerrar','closeModal()','secondary'))}
function closePayPreview(){if(payPreviewURL){let old=payPreviewURL;payPreviewURL=null;setTimeout(()=>URL.revokeObjectURL(old),60000)}}
async function deletePayDoc(id){let doc=payDocs.find(x=>x.id===id);if(!doc||!confirm('¿Eliminar esta nómina del archivo local?'))return;try{await payDocTransaction('readwrite',s=>s.delete(id));toast('Nómina eliminada');await refreshPayDocs()}catch(e){toast('No se pudo eliminar. Inténtalo de nuevo.')}}
function payDocToData(blob){return new Promise((resolve,reject)=>{let r=new FileReader();r.onload=()=>resolve(String(r.result).split(',')[1]);r.onerror=()=>reject(r.error);r.readAsDataURL(blob)})}
async function backupPayDocs(){try{let docs=await payDocTransaction('readonly',s=>s.getAll());if(!docs.length)return toast('No hay documentos para exportar.');let records=[];toast('Preparando copia privada…');for(let {blob,...meta} of docs)records.push({...meta,type:blob.type,data:await payDocToData(blob)});dl('mi-turno-nominas-'+today()+'.json',JSON.stringify({format:'miturno-paydocs-v1',records}),'application/json');toast('Copia de nóminas preparada')}catch(e){toast('No se pudo exportar el archivo.')}}
async function restorePayDocs(file){if(!file)return;try{let b=JSON.parse(await file.text());if(b.format!=='miturno-paydocs-v1'||!Array.isArray(b.records))throw Error();let docs=[];for(let x of b.records){if(!/^[a-zA-Z0-9-]{1,100}$/.test(x.id)||!/^\d{4}-(0[1-9]|1[0-2])$/.test(x.month)||typeof x.name!=='string'||typeof x.title!=='string'||typeof x.data!=='string'||x.data.length>PAYDOC_MAX*1.35||documentType({type:x.type,name:x.name})!==x.type)throw Error();let raw=atob(x.data),bytes=Uint8Array.from(raw,c=>c.charCodeAt(0));if(bytes.length>PAYDOC_MAX||!bytes.length)throw Error();docs.push({id:x.id,month:x.month,name:x.name,title:x.title,created:Number(x.created)||Date.now(),blob:new Blob([bytes],{type:x.type})})}if(!confirm('¿Importar '+docs.length+' documentos? Las nóminas nuevas se añadirán y las ya importadas con el mismo identificador se actualizarán.'))return;await payDocTransaction('readwrite',s=>{for(let x of docs)s.put(x)});payDocFilter='all';toast('Copia de nóminas importada');await refreshPayDocs()}catch(e){toast('No se pudo importar. Comprueba que sea una copia válida y que haya espacio.')}finally{let input=$('#restore-payslips');if(input)input.value=''}}
