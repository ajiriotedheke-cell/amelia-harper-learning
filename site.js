const DEFAULTS={facebookUrl:'https://web.facebook.com/AmeliaHarperKids/',youtubeUrl:'https://www.youtube.com/@kidsAmeliaHarper',tiktokUrl:'https://www.tiktok.com/@ameliaharperkids',gumroadStoreUrl:'https://ameliaharperkidsshop.gumroad.com/',bedtimeCollectionUrl:'',bedtimeTitle:'Sweet Bedtime Moments',bedtimeButtonText:'Explore sweet bedtime songs',bedtimeDescription:'Gentle bedtime songs and soothing melodies to help make winding down a little easier.',bedtimePublished:false};
async function loadPublicSettings(){try{const r=await fetch('/api/config',{cache:'default'});if(r.ok){const data=await r.json();return {...DEFAULTS,...data,facebookUrl:data.facebookUrl||DEFAULTS.facebookUrl,youtubeUrl:data.youtubeUrl||DEFAULTS.youtubeUrl,tiktokUrl:data.tiktokUrl||DEFAULTS.tiktokUrl,gumroadStoreUrl:data.gumroadStoreUrl||DEFAULTS.gumroadStoreUrl}}}catch(e){}return DEFAULTS}
function setLink(id,url){const el=document.getElementById(id);if(!el)return;if(url){el.href=url;el.target='_blank';el.rel='noopener'}else{el.href='#parents';el.addEventListener('click',e=>{e.preventDefault();alert('This link will be added by the Amelia Harper administrator soon.')})}}
(async()=>{const s=await loadPublicSettings();setLink('facebook-link',s.facebookUrl);setLink('youtube-link',s.youtubeUrl);setLink('tiktok-link',s.tiktokUrl);setLink('gumroad-link',s.gumroadStoreUrl);const bedtimeTitle=document.getElementById('bedtime-title');if(bedtimeTitle&&s.bedtimeTitle)bedtimeTitle.textContent=s.bedtimeTitle;const bedtimeDescription=document.getElementById('bedtime-description');if(bedtimeDescription&&s.bedtimeDescription)bedtimeDescription.textContent=s.bedtimeDescription;if(s.bedtimePublished&&s.bedtimeCollectionUrl){const b=document.getElementById('bedtime-gumroad');b.href=s.bedtimeCollectionUrl;b.target='_blank';b.rel='noopener';b.textContent=(s.bedtimeButtonText||DEFAULTS.bedtimeButtonText)+' →'}document.getElementById('year').textContent=new Date().getFullYear();const menu=document.querySelector('.menu-toggle');const nav=document.getElementById('nav');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close menu':'Open menu')});nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open menu')}));document.addEventListener('keydown',e=>{if(e.key==='Escape'){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open menu')}})})();

// Apply the approved high-contrast gold Support Us style to every footer in dark mode.
(function styleFooterSupportButton(){
  if(document.getElementById('ahk-support-button-theme')) return;
  const style=document.createElement('style');
  style.id='ahk-support-button-theme';
  style.textContent=`
    html[data-theme="dark"] footer .footer-brand > a.footer-donate-link,
    html[data-theme="dark"] footer .footer-brand > a.footer-donate-link:link,
    html[data-theme="dark"] footer .footer-brand > a.footer-donate-link:visited {
      display:inline-flex!important;align-items:center!important;justify-content:center!important;
      min-height:56px!important;padding:13px 29px!important;margin:20px 0 12px!important;
      box-sizing:border-box!important;border:2px solid #fff4c6!important;border-radius:999px!important;
      background:#ffd64f!important;background-image:linear-gradient(180deg,#ffe27a 0%,#ffd34b 58%,#ffc72f 100%)!important;
      color:#171126!important;-webkit-text-fill-color:#171126!important;opacity:1!important;filter:none!important;
      font-family:inherit!important;font-size:18px!important;font-weight:900!important;line-height:1.15!important;
      letter-spacing:.015em!important;text-decoration:none!important;text-shadow:none!important;
      box-shadow:0 4px 0 #9b6711,0 7px 0 #68430c,0 10px 20px rgba(0,0,0,.38),inset 0 2px 0 rgba(255,255,255,.65)!important;
      transform:none!important;transition:transform .18s ease,box-shadow .18s ease,background .18s ease!important;
      -webkit-font-smoothing:antialiased!important;text-rendering:geometricPrecision!important;
    }
    html[data-theme="dark"] footer .footer-brand > a.footer-donate-link:hover,
    html[data-theme="dark"] footer .footer-brand > a.footer-donate-link:focus-visible {
      background:#ffe18a!important;color:#100b1c!important;-webkit-text-fill-color:#100b1c!important;
      transform:translateY(-2px)!important;
      box-shadow:0 4px 0 #9b6711,0 7px 0 #68430c,0 13px 23px rgba(0,0,0,.42),inset 0 2px 0 rgba(255,255,255,.7)!important;
      outline:3px solid #fff2bd!important;outline-offset:4px!important;
    }
    @media(max-width:600px){
      html[data-theme="dark"] footer .footer-brand > a.footer-donate-link {min-height:54px!important;padding:12px 26px!important;font-size:17px!important}
    }
  `;
  document.head.appendChild(style);
})();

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


// Initialize GTranslate website language selector.
(function(){
  function initLanguagePicker(){
    let wrap=document.getElementById('ahk-language-wrap');
    if(!wrap){
      wrap=document.createElement('div');
      wrap.id='ahk-language-wrap';
      wrap.className='ahk-language-wrap';
      wrap.innerHTML='<span class="ahk-language-label" aria-hidden="true">🌐</span><div class="gtranslate_wrapper" aria-label="Choose website language"></div>';
    }
    // Keep the selector in the document flow, directly below the sticky header.
    // This prevents it floating over headings, cards, links or story text.
    const siteHeader=document.querySelector('.site-header, header');
    if(siteHeader && (wrap.parentNode!==siteHeader.parentNode || siteHeader.nextElementSibling!==wrap)) siteHeader.insertAdjacentElement('afterend',wrap);
    else if(!wrap.isConnected) document.body.appendChild(wrap);
    if(!window.gtranslateSettings){
      window.gtranslateSettings={
        "default_language":"en",
        "languages":["en","fr","es","pt","ar","zh-CN","yo","no"],
        "wrapper_selector":".gtranslate_wrapper"
      };
    }
    if(!document.querySelector('script[data-ahk-gtranslate]')){
      const script=document.createElement('script');
      script.src='https://cdn.gtranslate.net/widgets/latest/dropdown.js';
      script.defer=true;
      script.dataset.ahkGtranslate='true';
      document.body.appendChild(script);
    }
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',initLanguagePicker,{once:true});
  else initLanguagePicker();
})();

// Accessible site-wide theme switch. The visitor's choice is saved locally;
// otherwise the operating-system colour preference is used.
(function(){
  const root=document.documentElement;
  const storageKey='ahk-theme';
  let saved=null;
  try{saved=localStorage.getItem(storageKey)}catch(error){}
  const systemDark=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches;
  function applyTheme(theme){
    const dark=theme==='dark';
    root.dataset.theme=dark?'dark':'light';
    const button=document.getElementById('ahk-theme-toggle');
    if(button){
      button.setAttribute('aria-pressed',String(dark));
      button.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');
      button.title=dark?'Switch to light mode':'Switch to dark mode';
      button.innerHTML=dark?'<span aria-hidden="true">☀️</span><span class="theme-toggle-label">Light</span>':'<span aria-hidden="true">🌙</span><span class="theme-toggle-label">Dark</span>';
    }
    const themeColor=document.querySelector('meta[name="theme-color"]');
    if(themeColor)themeColor.setAttribute('content',dark?'#171526':'#4f39a8');
  }
  applyTheme(saved==='dark'||saved==='light'?saved:(systemDark?'dark':'light'));
  function addToggle(){
    const header=document.querySelector('.site-header');
    if(!header)return;
    let button=document.getElementById('ahk-theme-toggle');
    if(!button){
      button=document.createElement('button');
      button.type='button';
      button.id='ahk-theme-toggle';
      button.className='theme-toggle';
      const nav=header.querySelector('nav');
      if(nav)header.insertBefore(button,nav);
      else header.appendChild(button);
    }
    if(button.dataset.themeReady==='true'){applyTheme(root.dataset.theme);return;}
    button.dataset.themeReady='true';
    button.addEventListener('click',function(){
      const next=root.dataset.theme==='dark'?'light':'dark';
      try{localStorage.setItem(storageKey,next)}catch(error){}
      applyTheme(next);
    });
    applyTheme(root.dataset.theme);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',addToggle,{once:true});
  else addToggle();
})();


// Ensure every public page footer contains a working Terms of Use link.
// Repair legacy malformed Privacy Policy hrefs when that link is present.
(function addLegalFooterLinks(){
  document.querySelectorAll('footer').forEach(footer=>{
    const links=Array.from(footer.querySelectorAll('a'));
    const termsLink=links.find(a=>/terms\s+of\s+use/i.test(a.textContent||''));
    if(termsLink){
      termsLink.href='/terms';
      termsLink.textContent='Terms of Use';
      termsLink.setAttribute('data-ahk-terms-link','true');
      return;
    }
    const privacyLink=links.find(a=>/privacy\s*policy/i.test(a.textContent||''));
    if(privacyLink){
      privacyLink.href='/privacy';
      privacyLink.textContent='Privacy Policy';
      const terms=document.createElement('a');
      terms.href='/terms';
      terms.textContent='Terms of Use';
      terms.setAttribute('data-ahk-terms-link','true');
      privacyLink.insertAdjacentElement('afterend',terms);
      return;
    }
    // Fallback for older footers that do not yet contain a Privacy Policy link.
    const parentColumn=footer.querySelector('.footer-parent, .footer-links, .footer-column:last-of-type') || footer.querySelector('div:nth-of-type(3)') || footer;
    const terms=document.createElement('a');
    terms.href='/terms';
    terms.textContent='Terms of Use';
    terms.setAttribute('data-ahk-terms-link','true');
    parentColumn.appendChild(terms);
  });
})();
