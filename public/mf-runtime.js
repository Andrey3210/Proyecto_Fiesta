(()=>{const mensajes={"400":["El enlace está incompleto","Abre MondeFan desde el inicio para entrar al juego."],"401":["Hace falta iniciar sesión","Abre el enlace desde una cuenta con acceso."],"403":["Acceso restringido","Comprueba que tienes permiso para abrir este enlace."],"404":["Por aquí no hay partida","Puede que el enlace haya cambiado. Vuelve al inicio para jugar."],"410":["Este enlace ya no está disponible","Entra desde la página principal de MondeFan."],"429":["Vamos un poco rápido","Espera un momento antes de volver a intentarlo."],"500":["La fiesta está en pausa","El servidor tuvo un problema al abrir el juego. Vuelve a intentarlo en un momento."],"502":["No pudimos conectar con el juego","El servidor no recibió una respuesta válida. Inténtalo de nuevo en unos segundos."],"503":["El juego está tomando un descanso","El servicio no está disponible por ahora. Vuelve a intentarlo en unos minutos."],"504":["El servidor tardó demasiado","Espera unos segundos y vuelve a intentar la conexión."],"red":["Sin conexión","Revisa el wifi o los datos móviles y vuelve a intentarlo."],"espera":["La conexión se está demorando","El juego tardó demasiado en responder. Prueba otra vez en unos segundos."],"carga":["Faltó una parte del juego","No pudimos descargar todos los archivos. Revisa tu conexión y recarga la página."],"grafica":["Se pausaron los gráficos","Cierra otras pestañas y vuelve a intentarlo. Si se repite, prueba otro navegador compatible con WebGL."],"memoria":["No pudimos guardar los nombres","Puedes seguir jugando en esta pestaña. Si la cierras, podrías perder los últimos cambios. Revisa el espacio disponible y los permisos del navegador."],"partida":["Se interrumpió la partida","Algo falló al mostrar el juego. Al recargar podrías perder el turno actual."],"otro":["Algo salió mal","Vuelve a intentarlo. Si se repite, comparte los detalles técnicos con quien gestiona el juego."]};function elegir(k){return Object.hasOwn(mensajes,k)?k:k===408?'espera':k>=500&&k<600?500:'otro'};function mostrar(k,ref='',demo=false){
 const [titulo,desc]=mensajes[elegir(k)], modal=document.createElement('dialog');
 document.getElementById('mf-error')?.remove();
 modal.id='mf-error';modal.setAttribute('aria-labelledby','mf-title');
 modal.innerHTML=`<style>
 #mf-error{box-sizing:border-box;border:1px solid #47426a;color:#fff;background:radial-gradient(ellipse at 50% -20%,#422672,transparent 66%),#111328;border-radius:28px;width:min(404px,92vw);max-height:90dvh;padding:clamp(19px,5vw,32px);text-align:center;font:16px/1.48 system-ui,sans-serif;margin:auto;box-shadow:0 20px 90px #02031388;color-scheme:dark}
 #mf-error::backdrop{background:radial-gradient(circle at 30% 30%,#22174c,#050816 75%)}
 #mf-error *{box-sizing:border-box}#mf-error header{font-size:12px;letter-spacing:4px;font-weight:850;color:#b5eaff}
 #mf-error svg{display:block;width:120px;margin:18px auto 12px}
 #mf-error h1{font:800 clamp(23px,6vw,29px)/1.12 system-ui;letter-spacing:-.8px;color:white;margin:0;text-wrap:balance}
 #mf-error p{font-size:15px;margin:14px 0 22px;color:#d5d6ed;text-wrap:pretty}
 #mf-error button,#mf-error a,#mf-error select{display:block;width:100%;border:0;border-radius:15px;padding:13px 9px;font:700 16px/1.45 system-ui;cursor:pointer;text-decoration:none}
 #mf-error button{background:linear-gradient(110deg,#91effe,#c3abff 85%);color:#10102c}
 #mf-error a{color:#dbd8ff;margin-top:4px}#mf-error summary{cursor:pointer;font-size:13px;color:#bbc2de;padding:9px}
 #mf-error code{font-size:12px;overflow-wrap:anywhere;color:#e2e8ff;user-select:all}#mf-error select{margin-top:14px;background:#222543;color:white;font-size:14px}
 </style><header>MONDEFAN</header>
 <svg viewBox="0 0 140 100" aria-hidden="true"><g stroke-linecap="round" stroke-width="4" fill="none"><path stroke="#fb98ce" d="M13 61l7-4M110 17l5-7M27 22l-6-5"/><path stroke="#76edff" d="M124 46h10m-5-5v10M19 81l6-3"/><path stroke="#ffda80" d="M42 10v10m-5-5h10M113 79l7 6"/></g><g transform="rotate(-10 70 50)"><rect x="33" y="18" width="74" height="74" rx="22" fill="#8060e5"/><rect x="33" y="12" width="74" height="73" rx="22" fill="#cebbff"/><g fill="#281854"><circle cx="53" cy="42" r="5"/><circle cx="87" cy="42" r="5"/></g><path d="M58 64q12-10 24 0" stroke="#281854" stroke-width="5" fill="none" stroke-linecap="round"/></g></svg>
 <h1 id="mf-title"></h1><p></p><button type="button"></button><a href="/">Volver al inicio</a><details><summary>Detalles técnicos</summary><code></code></details>`;
 const q=s=>modal.querySelector(s);
 q('h1').textContent=titulo;q('p').textContent=desc;
 q('code').textContent=(/^\d+$/.test(k)?'HTTP ':'MondeFan · ')+k+(ref?' · Request ID: '+ref:'');
 const aviso=k==='memoria';
 q('button').textContent=aviso?'Seguir jugando':'Reintentar';
 q('button').onclick=()=>demo?mostrar(k,ref,true):aviso?modal.close():location.reload();
 if(aviso)q('a').remove();
 if(demo){
 if(!aviso)q('a').onclick=e=>{e.preventDefault();mostrar('500','',true)};
 const list=document.createElement('select');list.setAttribute('aria-label','Vista previa de errores');
 for(const key of Object.keys(mensajes))list.add(new Option('Demo · '+key+' — '+mensajes[key][0],key));
 list.value=k;list.onchange=()=>mostrar(list.value,'',true);modal.append(list)
 }
 if(!aviso||demo)modal.oncancel=e=>e.preventDefault();
 document.body.append(modal);modal.showModal();
};
let fatal=false;
function show(key){
 if(fatal)return;
 if(key!=='memoria')fatal=true;
 if(document.body)mostrar(key);else document.addEventListener('DOMContentLoaded',()=>mostrar(key),{once:true});
}
window.addEventListener('mf-fallo',e=>show(e.detail));
window.addEventListener('vite:preloadError',()=>show('carga'));
window.addEventListener('webglcontextlost',()=>show('grafica'),true);
window.addEventListener('error',e=>{
 if(e.target instanceof HTMLScriptElement||e.target instanceof HTMLLinkElement&&e.target.rel==='stylesheet')show(navigator.onLine?'carga':'red');
 else if(e instanceof ErrorEvent&&/webgl|graphics context/i.test(e.message))show('grafica');
 else if(e instanceof ErrorEvent&&e.error)show('partida');
},true);
window.addEventListener('unhandledrejection',e=>{
 if(e.reason?.name==='AbortError')return;
 show(!navigator.onLine?'red':/import|module|chunk/i.test(String(e.reason))?'carga':'partida');
});
setTimeout(()=>{if(!document.getElementById('root')?.firstElementChild)show(navigator.onLine?'carga':'red')},20000);
})();;(()=>{
 const tag=document.createElement('button');
 tag.type='button';tag.setAttribute('aria-live','polite');
 tag.style.cssText='position:fixed;bottom:calc(12px + env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);z-index:99999;background:#151731;color:#c1f6ff;border:1px solid #534890;border-radius:19px;padding:9px 15px;font:600 13px system-ui;width:max-content;max-width:90vw;box-shadow:0 4px 20px #0005';
 let timer,seq=0;
 function notice(msg,action,ms=3300){
  clearTimeout(timer);tag.style.pointerEvents=action?'auto':'none';tag.tabIndex=action?0:-1;tag.textContent=msg;tag.onclick=action||(()=>tag.remove());document.body.append(tag);timer=setTimeout(()=>tag.remove(),ms);
 }
 function check(sw){
  return new Promise(resolve=>{
   const ch=new MessageChannel(),t=setTimeout(()=>resolve(null),4500);
   ch.port1.onmessage=e=>{clearTimeout(t);resolve(e.data)};
   sw.postMessage('MF_CHECK',[ch.port2]);
  })
 }
 const sw=navigator.serviceWorker;
 let registration,lastAttempt=0,changed=false;
 const oldController=sw?.controller;
 function updated(){
  changed=true;
  notice('✓ Actualización lista para la próxima apertura',null,5500);
 }
 function refresh(){
  if(!registration||!navigator.onLine||Date.now()-lastAttempt<60000)return;
  lastAttempt=Date.now();
  registration.update().catch(()=>{lastAttempt=0});
 }
 async function init(){
  const token=++seq;
  if(!sw||!window.isSecureContext){notice('Modo sin conexión no disponible en este navegador');return}
  notice('Preparando el juego sin conexión…',null,25000);
  try{
   const reg=registration=await sw.register('/sw.js',{updateViaCache:'none'}).catch(()=>sw.getRegistration());
   if(!reg)throw Error();
   if(navigator.onLine&&oldController)refresh();
   const ready=await Promise.race([sw.ready,new Promise((_,reject)=>setTimeout(reject,25000))]);
   if(!ready.active||!await check(ready.active))throw Error();
   if(token!==seq||changed)return;
   notice(navigator.onLine?'✓ Listo para jugar sin conexión':'✓ Jugando sin conexión');
  }catch{if(token===seq&&!changed)notice('Descarga sin completar · Reintentar',init,16000)}
 }
 sw?.addEventListener('controllerchange',()=>{
  if(oldController&&sw.controller&&sw.controller!==oldController){++seq;updated()}
 });
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()});
 window.addEventListener('pageshow',e=>{if(e.persisted)refresh()});
 window.addEventListener('online',()=>{lastAttempt=0;init()});
 window.addEventListener('offline',()=>{if(registration?.active)check(registration.active).then(ok=>{if(ok)notice('✓ Jugando sin conexión')})});
 window.addEventListener('load',init);
 document.querySelectorAll('img').forEach(img=>{if(img.complete&&!img.naturalWidth&&img.src.startsWith('https://api.dicebear.com/'))img.src='/mf-avatar.svg'});
 window.addEventListener('error',e=>{
  const img=e.target;
  if(img instanceof HTMLImageElement&&img.src.startsWith('https://api.dicebear.com/'))img.src='/mf-avatar.svg';
 },true);
})();