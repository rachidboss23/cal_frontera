(function(){
  const views=[...document.querySelectorAll('.view')];
  const navLinks=[...document.querySelectorAll('[data-nav]')];
  const menu=document.getElementById('menu'),toggle=document.querySelector('.menu-toggle'),scrim=document.querySelector('.scrim');
  function closeMenu(){menu.classList.remove('open');toggle.classList.remove('open');scrim.classList.remove('show');toggle.setAttribute('aria-expanded','false')}
  toggle.addEventListener('click',()=>{const o=!menu.classList.contains('open');menu.classList.toggle('open',o);toggle.classList.toggle('open',o);scrim.classList.toggle('show',o);toggle.setAttribute('aria-expanded',String(o))});
  scrim.addEventListener('click',closeMenu);
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
  function route(){
    let h=decodeURIComponent(location.hash.slice(1))||'inicio';
    let view=document.getElementById('view-'+h), anchor=null;
    if(!view){anchor=document.getElementById(h); view=anchor?anchor.closest('.view'):document.getElementById('view-inicio')}
    views.forEach(v=>v.classList.toggle('active',v===view));
    const section=view.id.replace('view-','').replace(/^producto-.*/,'productos');
    navLinks.forEach(a=>a.classList.toggle('active',a.dataset.nav===section));
    closeMenu();
    if(anchor&&anchor.tagName==='DETAILS')anchor.open=true;
    if(anchor&&anchor!==view){anchor.scrollIntoView({block:'start'})}else{window.scrollTo(0,0)}
    if(view.dataset.title)document.title=view.dataset.title+' · Cal Frontera';else document.title='Cal Frontera · Enmiendas agrícolas con origen trazable';
  }
  window.addEventListener('hashchange',route);route();
  // "Cotizar este producto" preselects the product
  document.addEventListener('click',e=>{const a=e.target.closest('[data-quote]');if(a){document.getElementById('q-prod').value=a.dataset.quote}});
  // Quote form → WhatsApp / mail (links rebuilt on every change)
  const f=document.getElementById('quoteForm'),msg=document.getElementById('formMsg'),wa=document.getElementById('sendWa'),ml=document.getElementById('sendMail');
  const L=[['Producto','producto'],['Toneladas','toneladas'],['Cultivo','cultivo'],['Superficie','superficie'],['Fecha de entrega','fecha'],['Comuna','comuna'],['Región','region'],['Análisis de suelo','analisis'],['Nombre','nombre'],['Empresa','empresa'],['Teléfono','telefono'],['Correo','correo'],['Comentarios','mensaje']];
  function build(){const d=new FormData(f);const body='Solicitud de cotización · Cal Frontera\n\n'+L.filter(([,k])=>(d.get(k)||'').trim()).map(([t,k])=>t+': '+d.get(k).trim()).join('\n');
    wa.href='https://wa.me/56941298583?text='+encodeURIComponent(body);
    ml.href='mailto:contacto@calfrontera.cl?subject='+encodeURIComponent('Cotización '+d.get('producto'))+'&body='+encodeURIComponent(body);return d}
  f.addEventListener('input',build);f.addEventListener('change',build);
  const MSG0=msg.textContent,ML0=ml.textContent,t0=Date.now();
  function showErr(){msg.classList.remove('ok');msg.textContent=MSG0;msg.style.display='block';msg.scrollIntoView({block:'center'})}
  function valido(d){return d.get('nombre').trim()&&(d.get('telefono')||'').replace(/\D/g,'').length>=8}
  wa.addEventListener('click',e=>{const d=build();if(!valido(d)){e.preventDefault();showErr()}else msg.style.display='none'});
  // Correo: se envía desde el hosting (enviar.php). Si falla, abre el programa de correo (mailto) como respaldo.
  ml.addEventListener('click',e=>{
    e.preventDefault();const d=build();
    if(!valido(d)){showErr();return}
    msg.style.display='none';ml.style.pointerEvents='none';ml.textContent='Enviando…';
    const fd=new FormData(f);fd.append('ts',String(Date.now()-t0));
    const volver=()=>{ml.style.pointerEvents='';ml.textContent=ML0};
    fetch('enviar.php',{method:'POST',body:fd}).then(r=>r.json()).then(j=>{
      volver();
      if(j&&j.ok){msg.classList.add('ok');msg.textContent='Solicitud enviada. Te contactaremos a la brevedad.';msg.style.display='block';f.reset();build()}
      else{location.href=ml.href}
    }).catch(()=>{volver();location.href=ml.href});
  });
  document.addEventListener('click',e=>{if(e.target.closest('[data-quote]'))setTimeout(build,0)});
  build();
})();
