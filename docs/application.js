/* Calendrier de Noël 2026 – Les Vitrines de Vence.
 * La date publique est obtenue à partir de l'en-tête Date du serveur GitHub Pages.
 * Aperçu réservé aux offres fictives du 27 novembre ; les offres de décembre
 * proviennent uniquement du fichier offres-2026.json.
 */
(()=>{
  'use strict';
  const root=document.getElementById('application');
  const base=new URL('./',document.currentScript.src);
  const asset=name=>new URL('assets/'+name+'.webp',base).href;
  const params=new URLSearchParams(location.search);
  const preview=params.get('apercu')==='1'&&params.get('date')==='2026-11-27'&&['1','2'].includes(params.get('essai'));
  const nPreview=preview?Number(params.get('essai')):0;
  // Prévisualisation de contrôle : affichage à une date choisie uniquement
  // dans le cadre embarqué de controle.html, sans changer le calendrier courant.
  const backDate=params.get('date')||'';
  const backPreview=params.get('mode')==='controle'
    && window.parent!==window
    && /^2026-12-(0[1-9]|1[0-9]|2[0-5])$/.test(backDate);
  const dateFormatter=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Paris',year:'numeric',month:'2-digit',day:'2-digit'});
  const longFormatter=new Intl.DateTimeFormat('fr-FR',{dateStyle:'full',timeZone:'Europe/Paris'});
  const parisDate=timestamp=>{
    const p=Object.fromEntries(dateFormatter.formatToParts(new Date(timestamp)).map(t=>[t.type,t.value]));
    return `${p.year}-${p.month}-${p.day}`;
  };
  const labelDate=date=>longFormatter.format(new Date(date+'T12:00:00Z'));
  const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;','\'':'&#39;'}[c]));
  const demo=i=>({commerce:['La Boutique des Étoiles','L’Atelier du Sapin'][i],adresse:'Commerce fictif – Vence',offre:['Une surprise de Noël fictive','Un cadeau à découvrir (simulation)'][i],conditions:'Démonstration uniquement : aucune réduction réelle.',code:'ESSAI27'+(i+1),fictif:true});
  let view=location.hash==='#offres'?'offres':location.hash==='#qr'?'qr':'accueil';
  let entries=[],clock=null,loading=!preview,error='',copied='',lastRenderedDate='';
  const currentDate=()=>backPreview?backDate:preview?'2026-11-27':clock?parisDate(clock.utc+performance.now()-clock.measuredAt):null;
  const loadTime=async()=>{
    if(preview||backPreview)return;
    const url=new URL('index.html',base);
    url.searchParams.set('heure',String(Date.now()));
    const response=await fetch(url,{method:'HEAD',cache:'no-store'});
    const serverDate=response.headers.get('Date');
    if(!response.ok||!serverDate||!Number.isFinite(Date.parse(serverDate)))throw Error('Horloge du serveur indisponible');
    clock={utc:Date.parse(serverDate),measuredAt:performance.now()};
  };
  const validateData=payload=>{
    if(!payload||!Array.isArray(payload.offres))throw Error('Liste des offres invalide');
    const valid=[];
    for(const o of payload.offres){
      if(!o||typeof o.date!=='string'||!/^2026-12-(0[1-9]|1[0-9]|2[0-4])$/.test(o.date))throw Error('Date d’offre invalide');
      if(!['commerce','offre','conditions'].every(k=>typeof o[k]==='string'&&o[k].trim()))throw Error('Offre incomplète');
      valid.push(o);
    }
    return valid;
  };
  async function refresh(){
    if(preview){render();return;}
    try{
      const [_,response]=await Promise.all([
        backPreview?Promise.resolve():loadTime(),
        fetch(new URL('offres-2026.json?maj='+Date.now(),base),{cache:'no-store'})
      ]);
      if(!response.ok)throw Error('Offres indisponibles');
      const fresh=validateData(await response.json());
      entries=fresh;loading=false;error='';
    }catch(e){
      loading=false;error='Impossible de vérifier la date et les offres pour le moment.';
    }
    render();
  }
  const offersOn=date=>preview?Array.from({length:nPreview},(_,i)=>demo(i)):
    date>='2026-12-01'&&date<='2026-12-24'?entries.filter(o=>o.date===date):[];
  function navigate(next){
    view=next;
    history.replaceState(null,'',location.pathname+location.search+'#'+next);
    render();window.scrollTo(0,0);
  }
  const siteLink=raw=>{
    if(typeof raw!=='string'||!raw.trim())return '';
    const text=raw.replace(/^Instagram\s*:\s*/i,'').trim();
    if(text.startsWith('@'))return 'https://www.instagram.com/'+encodeURIComponent(text.slice(1));
    try{
      const url=new URL(/^https?:\/\//i.test(text)?text:'https://'+text);
      return ['http:','https:'].includes(url.protocol)?url.href:'';
    }catch{return '';}
  };
  // Présentation éditoriale : les données originales restent inchangées.
  // Une offre peut contenir plusieurs propositions séparées par des retours à la ligne.
  const offerMarkup=(raw,isSerenity=false)=>{
    const lines=String(raw||'').split(/\r?\n/).filter(line=>line.trim());
    return lines.map((line,i)=>{
      if(isSerenity){
        if(/^Tarifs affichés\s*:/i.test(line)){
          return `<span class="offer-line serenity-tariff-intro">${esc(line)}</span>`;
        }
        const price=line.match(/^(.*?)\s+(\d+(?:[,.]\d+)?\s*€)\s*\(au lieu de\s+(\d+(?:[,.]\d+)?\s*€)\)([,.]?)$/i);
        if(price){
          return `<span class="offer-line serenity-tariff-row"><span class="serenity-service">${esc(price[1])}</span><span class="serenity-price"><strong class="serenity-current-price">${esc(price[2])}</strong><span class="serenity-old-price">au lieu de <s>${esc(price[3])}</s></span></span></span>`;
        }
      }
      const escaped=esc(line);
      const emphasized=escaped.replace(/^([–−-]?\s*\d+(?:[,.]\d+)?\s*(?:%|€))(?=\s|$)/,
        '<span class="offer-value">$1</span>');
      return `<span class="offer-line${i===0?' offer-line--lead':''}">${emphasized}</span>`;
    }).join('');
  };
  function pmsMarkup(raw){
    const lines=String(raw).split(/\r?\n/).filter(s=>s.trim());
    if(lines.length!==7 || !/^40 % EN AVANTAGE FIDÉLITÉ$/.test(lines[0]) || lines[3]!=='=' || !/^20 € CRÉDITÉS SUR VOTRE CARTE$/.test(lines[4]))return offerMarkup(raw);
    return `<span class="pms-kicker">OFFRE SPÉCIALE NOËL</span><span class="pms-hero"><strong>40 %</strong><span>EN AVANTAGE FIDÉLITÉ</span></span><span class="pms-loyalty">${esc(lines[1])}</span><span class="pms-example"><span class="pms-example-label">PAR EXEMPLE</span><span>${esc(lines[2])}</span><span class="pms-equals">=</span><strong>20 €</strong><span>CRÉDITÉS SUR VOTRE CARTE</span></span><span class="pms-slogan">${esc(lines[5])}<br>${esc(lines[6])}</span>`;
  }
  function card(o,i){
    const fictif=!!o.fictif;
    const tel=typeof o.telephone==='string'?o.telephone.split(/[;,]/)[0].trim():'';
    const telHref=tel?'tel:'+tel.replace(/[^+0-9]/g,''):'';
    const href=siteLink(o.site);
    const isSerenity=o.date==='2026-12-04'&&/^Serenity by Laloux\s*[—–-]\s*Hair Spa$/i.test(o.commerce);
    const isPms=o.date==='2026-12-12'&&o.commerce==='Papeterie Multi-Services';
    const name=isSerenity
      ?'<span class="serenity-name">Serenity by Laloux</span><span class="serenity-subtitle">Hair Spa</span>'
      :esc(o.commerce).replace(/\r?\n/g,'<br>');
    const address=String(o.adresse||'').trim();
    const titleLength=String(o.commerce||'').trim().length;
    const titleSize=titleLength>48?'merchant--very-long':titleLength>28?'merchant--long':'';
    return `<article class="offer${isSerenity?' serenity-card':''}${isPms?' pms-card':''}"><header class="offer-heading"><div class="merchant ${titleSize}">${name}</div>${address?`<div class="location">${esc(address)}</div>`:''}</header><div class="offer-body"><div class="deco" style="background-image:url('${asset('deco'+(i%3+1))}')"></div><div class="content">
      ${fictif?'<span class="pill">TEST — OFFRE FICTIVE</span>':''}
      <h2 class="offer-message"> ${isPms?pmsMarkup(o.offre):offerMarkup(o.offre,isSerenity)}</h2>
      <p class="detail">${esc(o.conditions)}</p>
      ${o.code?`<p class="fine">Code : <strong>${esc(o.code)}</strong></p>`:''}
      <div class="actions">${o.code?`<button type="button" class="btn alt copy" data-code="${esc(o.code)}">Copier le code</button>`:''}
      ${href?`<a class="btn" href="${esc(href)}" target="_blank" rel="noopener noreferrer">Site du commerce</a>`:''}
      ${telHref?`<a class="btn alt" href="${esc(telHref)}">${esc(tel)}</a>`:''}</div>
      ${fictif?'<div class="fine">Aucune remise réelle. Essai du 27 novembre 2026.</div>':''}
    </div></div></article>`;
  }
  function panel(title,content,canRetry=false){
    return `<div class="panel"><h2>${esc(title)}</h2><p>${esc(content)}</p>${canRetry?'<button class="btn alt" id="retry">Réessayer</button>':''}</div>`;
  }
  function render(){
    const date=currentDate();
    lastRenderedDate=date||'';
    if(!preview&&!date){
      root.innerHTML=`<div class="app screen">${panel(error?'Vérification temporairement indisponible':'Vérification du calendrier',error||'Chargement de la date et des offres…',!!error)}</div>`;
      bind();return;
    }
    if(!preview&&date==='2026-12-25'){
      root.innerHTML=`<div class="app"><div class="full-image"><img src="${asset('noel')}" alt="Joyeux Noël à vous ! Les commerçants de Vence vous souhaitent un merveilleux Noël."></div></div>`;
      return;
    }
    if(view==='accueil'){
      root.innerHTML=`<div class="app"><div class="full-image"><img src="${asset('accueil')}" alt="Les Vitrines de Vence : Noël vous réserve des surprises"><button class="overlay-button" id="go" aria-label="Voir les offres du jour"></button></div><div class="mode-caption">${preview?'APERÇU DU 27 NOVEMBRE 2026 — OFFRES FICTIVES':'CALENDRIER DE NOËL · DU 1er AU 25 DÉCEMBRE 2026'}</div></div>`;
      bind();return;
    }
    if(view==='qr'){
      root.innerHTML=`<div class="app"><div class="qr-image"><img src="${asset('qr')}" alt="Comment utiliser le QR code du calendrier"></div><div class="qr-nav"><button class="btn" id="back">Retour aux offres</button><button class="btn" id="home">Accueil</button></div></div>`;
      bind();return;
    }
    const offers=offersOn(date);
    const heading=`<header class="poster-head" aria-label="Vos offres du jour"><div class="poster-date">${esc(labelDate(date))}</div></header>`;
    let content;
    if(error)content=panel('Connexion momentanément indisponible',error,true);
    else if(backPreview&&loading)content=panel('Chargement du contrôle','Préparation des offres de cette journée…');
    else if(preview)content=`<section class="offers offers-count-${offers.length}">${offers.map(card).join('')}</section><p class="notice">Essai fictif : aucune offre utilisable en magasin.</p>`;
    else if(date>='2026-11-28'&&date<='2026-11-30'){
      const annonce={
        commerce:'Les Vitrines de Vence',
        offre:'Les offres arrivent bientôt !',
        conditions:'Dès le 1er décembre 2026, retrouvez chaque jour les surprises des commerçants de Vence. Revenez avec ce même QR code.',
        annonce:true
      };
      content=`<section class="offers offers-count-1 teaser-offers">${card(annonce,0)}</section>`;
    }
    else if(date<'2026-12-01')content=panel('Rendez-vous le 1er décembre','Les surprises des commerçants de Vence seront dévoilées chaque jour du 1er au 24 décembre. Conservez le même QR code.');
    else if(date>'2026-12-25')content=panel('Merci pour votre participation','Le calendrier de Noël 2026 est terminé.');
    else if(offers.length)content=`<section class="offers offers-count-${offers.length}">${offers.map(card).join('')}</section><p class="notice">Les conditions et modalités de chaque offre sont fixées par l’établissement concerné.</p>`;
    else content=panel('Aucune offre publiée aujourd’hui','Revenez demain avec le même QR code.');
    root.innerHTML=`<div class="app screen christmas-offers">${heading}<div class="poster-body">${content}</div><footer class="poster-foot" aria-label="Une réalisation Papeterie Multi-Services – Vence"></footer><div class="navigation"><button class="btn alt" id="home">Accueil</button><button class="btn" id="info">Comment ça marche ?</button></div></div>`;
    bind();
  }
  function bind(){
    const b=(id,fn)=>{const el=root.querySelector('#'+id);if(el)el.addEventListener('click',fn);};
    b('go',()=>navigate('offres'));b('home',()=>navigate('accueil'));
    b('info',()=>navigate('qr'));b('back',()=>navigate('offres'));
    b('retry',()=>{loading=true;error='';void refresh();});
    for(const button of root.querySelectorAll('.copy'))button.addEventListener('click',async()=>{
      const value=button.dataset.code;
      try{await navigator.clipboard.writeText(value);button.textContent='Code copié';}
      catch{window.prompt('Copier ce code :',value);}
    });
  }
  render();
  void refresh();
  // Passage de jour automatique, y compris lors du retour sur un onglet resté ouvert.
  setInterval(()=>{if(!preview&&!backPreview&&clock){const today=currentDate();if(today!==lastRenderedDate)render();}},1000);
  setInterval(()=>{if(!preview&&!backPreview)void refresh();},180000);
  function resume(){if(!preview&&!backPreview&&document.visibilityState==='visible')void refresh();}
  document.addEventListener('visibilitychange',resume);
  window.addEventListener('pageshow',resume);
  window.addEventListener('focus',resume);
})();