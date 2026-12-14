/* ---------- install hero ----------
   بطاقة تثبيت في أول الصفحة الرئيسية، بنفس أسلوب التطبيق (ذهبي على أسود).
   ملف مستقل عشان مفيش أي تعديل جوه app.js: بيتحقن في #app بعد كل رسم،
   وبيختفي لو التطبيق متثبت بالفعل أو الزائر قفله.
   ولينك التثبيت المباشر: ?install=1 بيفتح شيت التثبيت على طول. */
(function(){
  var HERO_ID='ni-install-hero';
  var OFF_KEY='ni_install_hero_off';

  /* علامة صغيرة للاختبار: هل المتصفح عرض برومبت التثبيت الأصلي؟ */
  window.__niBip=false;
  window.addEventListener('beforeinstallprompt',function(){ window.__niBip=true; });

  function isStandalone(){
    try{
      if(window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) return true;
    }catch(e){}
    return navigator.standalone===true;
  }
  function isIOS(){
    var ua=navigator.userAgent||'';
    return /iPad|iPhone|iPod/.test(ua) || (navigator.platform==='MacIntel' && navigator.maxTouchPoints>1);
  }
  function dismissed(){
    try{ return localStorage.getItem(OFF_KEY)==='1'; }catch(e){ return false; }
  }
  /* الزرار بتاع التطبيق نفسه (#btn-install) هو اللي بيعرف يفتح برومبت كروم
     أو شيت التثبيت، فبنضغطه هو بدل ما نعيد المنطق هنا. */
  function triggerInstall(){
    var chip=document.getElementById('btn-install');
    if(chip && !chip.classList.contains('hide')){ chip.click(); return true; }
    return false;
  }

  function onHome(){
    var h=location.hash||'#/home';
    return h==='#/home' || h==='#' || h==='';
  }

  function build(){
    var wrap=document.createElement('section');
    wrap.id=HERO_ID;
    wrap.setAttribute('dir','rtl');
    wrap.style.cssText='position:relative;margin:12px 0 4px;padding:16px 16px 14px;border-radius:20px;'
      +'background:radial-gradient(120% 140% at 100% 0%,rgba(233,185,73,.16),transparent 58%),linear-gradient(160deg,#141109,#0B0D12);'
      +'border:1px solid rgba(233,185,73,.24);box-shadow:0 16px 34px -22px rgba(0,0,0,.9)';

    var ios=isIOS();
    wrap.innerHTML=
      '<button id="ni-hero-x" type="button" aria-label="إخفاء" '
        +'style="position:absolute;top:8px;left:10px;width:26px;height:26px;border:0;border-radius:50%;'
        +'background:rgba(255,255,255,.06);color:#9aa3b2;font-size:17px;line-height:1;cursor:pointer;font-family:inherit">&times;</button>'
      +'<div style="display:flex;align-items:center;gap:12px">'
        +'<img src="icon-192.png" alt="" style="width:52px;height:52px;border-radius:14px;box-shadow:0 8px 20px rgba(0,0,0,.55)">'
        +'<div style="min-width:0">'
          +'<b style="display:block;font-size:16.5px;color:#F7D98B;font-weight:800;line-height:1.45">ثبّت «نور العترة» على شاشتك</b>'
          +'<span style="display:block;font-size:12.5px;color:#9aa3b2;line-height:1.6">يفتح في ثانية من غير متصفح — والأذان شغال والتطبيق مقفول.</span>'
        +'</div>'
      +'</div>'
      +'<button id="ni-hero-btn" type="button" class="btn gold" '
        +'style="display:flex;align-items:center;justify-content:center;gap:8px;width:100%;margin-top:13px;padding:14px;border-radius:999px;'
        +'font-family:inherit;font-size:16px;font-weight:800;border:0;cursor:pointer">'
        +'<svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true" style="flex:0 0 auto">'
        +'<path d="M12 4v10m0 0l-3.6-3.6M12 14l3.6-3.6M5 17.5V19a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19v-1.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
        +'<span>'+(ios?'ثبّتها من سفاري':'ثبّت التطبيق')+'</span></button>'
      +'<div style="display:flex;align-items:center;justify-content:center;gap:10px;margin-top:9px;font-size:12px;color:#8b93a1">'
        +'<a href="apk/NourAlItra-2.0.apk" download style="color:#c8a24a;text-decoration:none">نسخة الأندرويد (APK)</a>'
        +'<span style="opacity:.45">·</span>'
        +'<a id="ni-hero-share" href="#" style="color:#c8a24a;text-decoration:none">لينك التثبيت</a>'
      +'</div>'
      +'<details id="ni-hero-how" style="margin-top:11px">'
        +'<summary style="cursor:pointer;list-style:none;text-align:center;font-size:12.5px;font-weight:700;color:#9aa3b2">إزاي أثبت التطبيق؟</summary>'
        +'<div style="margin-top:9px;padding:12px;border-radius:14px;background:rgba(233,185,73,.05);border:1px solid rgba(233,185,73,.16);font-size:13px;line-height:1.9;color:#e9e3d6">'
          +'<b style="color:#F7D98B">أندرويد (كروم):</b> القائمة <b>⋮</b> ← <b>«تثبيت التطبيق»</b> أو <b>«إضافة إلى الشاشة الرئيسية»</b>.<br>'
          +'<b style="color:#F7D98B">آيفون (سفاري):</b> زر المشاركة <b>⤴</b> ← <b>«إضافة إلى الشاشة الرئيسية»</b> ← <b>«إضافة»</b>.'
        +'</div>'
      +'</details>';

    var btn=wrap.querySelector('#ni-hero-btn');
    btn.onclick=function(){
      if(!triggerInstall()){ var d=wrap.querySelector('#ni-hero-how'); if(d) d.open=true; }
    };
    var x=wrap.querySelector('#ni-hero-x');
    x.onclick=function(){ try{ localStorage.setItem(OFF_KEY,'1'); }catch(e){} wrap.remove(); };
    var sh=wrap.querySelector('#ni-hero-share');
    if(sh) sh.onclick=function(ev){
      ev.preventDefault();
      var link=location.origin+location.pathname+'?install=1';
      if(navigator.share){ navigator.share({title:'نور العترة',url:link}).catch(function(){}); return; }
      if(navigator.clipboard && navigator.clipboard.writeText){
        navigator.clipboard.writeText(link).then(function(){
          sh.textContent='اتنسخ ✓'; setTimeout(function(){ sh.textContent='لينك التثبيت'; },1800);
        }).catch(function(){});
      }
    };
    return wrap;
  }

  function place(){
    var host=document.getElementById('app');
    if(!host) return;
    var existing=document.getElementById(HERO_ID);
    if(!onHome() || isStandalone() || dismissed()){
      if(existing) existing.remove();
      return;
    }
    if(existing){ if(host.firstElementChild!==existing) host.insertBefore(existing,host.firstElementChild); return; }
    host.insertBefore(build(),host.firstElementChild);
  }

  /* كل رسم جديد لـ #app بيمسح البطاقة، فبنرجع نحطها */
  function watch(){
    var host=document.getElementById('app');
    if(!host) return;
    if(window.MutationObserver){
      var t=null;
      new MutationObserver(function(){
        if(t) return;
        t=setTimeout(function(){ t=null; place(); },60);
      }).observe(host,{childList:true});
    }
    window.addEventListener('hashchange',function(){ setTimeout(place,80); });
  }

  function boot(){
    place(); watch();
    /* لينك التثبيت المباشر ?install=1 */
    if(/[?&]install=1(&|$)/.test(location.search)){
      setTimeout(function(){
        if(!triggerInstall()){ var d=document.getElementById('ni-hero-how'); if(d) d.open=true; }
      },700);
      try{ history.replaceState(null,'',location.pathname+location.hash); }catch(e){}
    }
  }

  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot);
  else boot();
})();
