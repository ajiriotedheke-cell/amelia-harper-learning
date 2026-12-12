const DEFAULTS={facebookUrl:'https://web.facebook.com/AmeliaHarperKids/',youtubeUrl:'https://www.youtube.com/@kidsAmeliaHarper',tiktokUrl:'https://www.tiktok.com/@ameliaharperkids',gumroadStoreUrl:'https://ajiriotd.gumroad.com/',bedtimeCollectionUrl:'',bedtimeTitle:'Sweet Bedtime Moments',bedtimeButtonText:'Explore sweet bedtime songs',bedtimeDescription:'Gentle bedtime songs and soothing melodies to help make winding down a little easier.',bedtimePublished:false};
async function loadPublicSettings(){try{const r=await fetch('/api/config',{cache:'no-store'});if(r.ok){const data=await r.json();return {...DEFAULTS,...data,facebookUrl:data.facebookUrl||DEFAULTS.facebookUrl,youtubeUrl:data.youtubeUrl||DEFAULTS.youtubeUrl,tiktokUrl:data.tiktokUrl||DEFAULTS.tiktokUrl,gumroadStoreUrl:data.gumroadStoreUrl||DEFAULTS.gumroadStoreUrl}}}catch(e){}return DEFAULTS}
function setLink(id,url){const el=document.getElementById(id);if(!el)return;if(url){el.href=url;el.target='_blank';el.rel='noopener'}else{el.href='#parents';el.addEventListener('click',e=>{e.preventDefault();alert('This link will be added by the Amelia Harper administrator soon.')})}}
(async()=>{const s=await loadPublicSettings();setLink('facebook-link',s.facebookUrl);setLink('youtube-link',s.youtubeUrl);setLink('tiktok-link',s.tiktokUrl);setLink('gumroad-link',s.gumroadStoreUrl);const bedtimeTitle=document.getElementById('bedtime-title');if(bedtimeTitle&&s.bedtimeTitle)bedtimeTitle.textContent=s.bedtimeTitle;const bedtimeDescription=document.getElementById('bedtime-description');if(bedtimeDescription&&s.bedtimeDescription)bedtimeDescription.textContent=s.bedtimeDescription;if(s.bedtimePublished&&s.bedtimeCollectionUrl){const b=document.getElementById('bedtime-gumroad');b.href=s.bedtimeCollectionUrl;b.target='_blank';b.rel='noopener';b.textContent=(s.bedtimeButtonText||DEFAULTS.bedtimeButtonText)+' →'}document.getElementById('year').textContent=new Date().getFullYear();const menu=document.querySelector('.menu-toggle');const nav=document.getElementById('nav');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close menu':'Open menu')});nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open menu')}));document.addEventListener('keydown',e=>{if(e.key==='Escape'){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open menu')}})})();

// Add a consistent donation call-to-action to every page footer.
document.querySelectorAll('footer .footer-brand').forEach(brand=>{if(brand.querySelector('.footer-donate-link'))return;const link=document.createElement('a');link.className='footer-donate-link';link.href='https://flutterwave.com/donate/8kyhxgfqbofi';link.target='_blank';link.rel='noopener noreferrer';link.textContent='Support Us';link.setAttribute('aria-label','Support Amelia Harper Kids');brand.appendChild(link)});


// Add responsive AdSense placements across public pages.
// The publisher loader is already included in each page's <head>; do not load it again.
(function addAdSensePlacements(){
  if (location.pathname.startsWith('/admin')) return;
  const main = document.querySelector('main');
  const header = document.querySelector('.site-header, header');
  const footer = document.querySelector('footer');
  if (!main || !footer || document.querySelector('.ahk-ad-slot')) return;

  const createAdSlot = (position) => {
    const wrap = document.createElement('div');
    wrap.className = 'ahk-ad-slot ahk-ad-slot-' + position;
    wrap.setAttribute('aria-label', 'Advertisement');
    wrap.style.cssText = 'width:100%;max-width:1100px;margin:24px auto;padding:12px 16px;box-sizing:border-box;text-align:center;clear:both;';
    const label = document.createElement('div');
    label.textContent = 'Advertisement';
    label.style.cssText = 'font:11px/1.4 Arial,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#777;margin-bottom:8px;';
    const ins = document.createElement('ins');
    ins.className = 'adsbygoogle';
    ins.style.cssText = 'display:block;min-height:90px;width:100%;';
    ins.setAttribute('data-ad-client', 'ca-pub-3866139033268742');
    ins.setAttribute('data-ad-slot', '1642742274');
    ins.setAttribute('data-ad-format', 'auto');
    ins.setAttribute('data-full-width-responsive', 'true');
    wrap.append(label, ins);
    return {wrap, ins};
  };

  const placements = [];
  // Placement 1: after the main site navigation/header.
  if (header && header.parentNode) {
    const top = createAdSlot('top');
    header.insertAdjacentElement('afterend', top.wrap);
    placements.push(top.ins);
  }

  // Placement 2: within the content flow, after an early content section.
  const contentBlocks = Array.from(main.children).filter(el => /^(SECTION|ARTICLE|DIV)$/i.test(el.tagName));
  if (contentBlocks.length >= 2) {
    const middleIndex = Math.min(contentBlocks.length - 1, Math.max(1, Math.floor(contentBlocks.length / 2)));
    const middle = createAdSlot('middle');
    contentBlocks[middleIndex].insertAdjacentElement('beforebegin', middle.wrap);
    placements.push(middle.ins);
  }

  // Placement 3: immediately before the footer.
  const bottom = createAdSlot('bottom');
  footer.insertAdjacentElement('beforebegin', bottom.wrap);
  placements.push(bottom.ins);

  // Use the existing AdSense loader and request an ad for each inserted unit.
  placements.forEach(ins => {
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (error) {
      // Ad serving may be unavailable until the site is approved or ads are enabled.
    }
  });
})();


// Accessible site-wide language selector (Google Translate).
(function addLanguageSelector(){
  const header=document.querySelector('.site-header');
  if(!header || document.getElementById('ahk-language-wrap')) return;
  const wrap=document.createElement('div');
  wrap.id='ahk-language-wrap';
  wrap.className='ahk-language-wrap';
  wrap.setAttribute('aria-label','Choose website language');
  wrap.innerHTML='<span class="ahk-language-label" aria-hidden="true">🌐</span><label class="ahk-language-sr" for="ahk-language-select">Select language</label><select id="ahk-language-select" aria-label="Choose website language"><option value="">Language</option><option value="en">English</option><option value="fr">Français</option><option value="es">Español</option><option value="pt">Português</option><option value="ar">العربية</option><option value="zh-CN">中文</option><option value="yo">Yorùbá</option><option value="no">Norsk</option></select><div id="google_translate_element" aria-hidden="true"></div>';
  const menu=header.querySelector('.menu-toggle');
  if(menu) header.insertBefore(wrap,menu); else header.appendChild(wrap);
  const picker=wrap.querySelector('#ahk-language-select');
  picker.addEventListener('change',function(){
    const translated=document.querySelector('.goog-te-combo');
    if(translated){translated.value=this.value;translated.dispatchEvent(new Event('change'));}
    else if(this.value && this.value!=='en'){picker.value='';alert('The translation service is still loading. Please try again in a moment.');}
    else if(this.value==='en'){document.cookie='googtrans=/en/en;path=/;max-age=0';document.cookie='googtrans=/en/en;domain='+location.hostname+';path=/;max-age=0';location.reload();}
  });
  window.googleTranslateElementInit=function(){
    if(!window.google || !google.translate || !google.translate.TranslateElement) return;
    new google.translate.TranslateElement({pageLanguage:'en',includedLanguages:'en,fr,es,pt,ar,zh-CN,yo,no',autoDisplay:false,layout:google.translate.TranslateElement.InlineLayout.SIMPLE},'google_translate_element');
    const combo=document.querySelector('.goog-te-combo');
    if(combo) combo.setAttribute('aria-label','Google website translation language');
  };
  if(!document.querySelector('script[data-ahk-google-translate]')){
    const script=document.createElement('script');
    script.src='https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    script.async=true;
    script.dataset.ahkGoogleTranslate='true';
    document.head.appendChild(script);
  }
})();
