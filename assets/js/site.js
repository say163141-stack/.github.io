(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});n.addEventListener('click',function(e){if(e.target.tagName==='A'){n.classList.remove('open');b.setAttribute('aria-expanded','false')}})}
var t0=Date.now();
// предвыбор позиции из ?product= / ?topic= и кнопок «Предзаказать»
function pick(v){var s=document.querySelector('.js-lead select[name=product]');if(!s||!v)return;for(var i=0;i<s.options.length;i++){if(s.options[i].value.indexOf(v)>-1||s.options[i].text.indexOf(v)>-1){s.selectedIndex=i;return}}}
var q=new URLSearchParams(location.search);pick(q.get('product')||q.get('topic'));
document.querySelectorAll('.js-pick').forEach(function(x){x.addEventListener('click',function(){var f=document.getElementById('preorder');pick(x.dataset.product);if(f)f.scrollIntoView({behavior:'smooth'});else location.href='focus.html?product='+encodeURIComponent(x.dataset.product)+'#preorder'})});
document.querySelectorAll('.js-lead').forEach(function(f){f.addEventListener('submit',function(e){
e.preventDefault();var m=f.querySelector('.form-msg'),btn=f.querySelector('button[type=submit]');
function say(t,ok){m.textContent=t;m.className='form-msg '+(ok?'ok':'err')}
var g=function(k){var el=f.elements[k];return el?String(el.value||'').trim():''};
if(!g('name')||!g('contact')){say('Укажите имя и телефон или Telegram.');return}
if(!f.elements.consent.checked){say('Нужно согласие на обработку персональных данных.');return}
var pk=f.querySelector('input[name=pack]:checked');
var dir=f.dataset.kind+': '+(g('product')||'без выбора')+(g('qty')?' × '+g('qty')+' шт.':'')+(pk?' · упаковка: '+pk.value:'');
var body={site:'bakibar',name:g('name'),contact:g('contact'),direction:dir.slice(0,80),message:(dir.length>80?dir+'\n':'')+g('message')+'\nСтраница: '+location.pathname,consent:true,company:g('company'),elapsed:Date.now()-t0};
btn.disabled=true;say('Отправляем…',true);
fetch(window.BAKIBAR_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}).then(function(r){return r.json().catch(function(){return{}}).then(function(j){
if(r.ok&&j.ok){say('Спасибо! Заявка отправлена — мы свяжемся с вами в течение дня.',true);f.reset()}else{say((j&&j.error)||'Не получилось отправить. Напишите нам в Telegram @barry63.')}})}).catch(function(){say('Нет связи. Напишите нам в Telegram @barry63 или позвоните.')}).finally(function(){btn.disabled=false})
})});
})();
