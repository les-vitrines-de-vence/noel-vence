# Référence publicitaire — Papeterie Multi-Services, 12 décembre 2026

Modèle de référence pour les autres offres. Adapter la hiérarchie à chaque promotion sans modifier les données commerciales. Utiliser exclusivement les cinq visuels fournis et autorisés par le responsable. Aucun décor supplémentaire, aucune retouche. Préserver le responsive et la lisibilité des conditions. Le prototype distingue avantage fidélité et remise immédiate. Ne pas reproduire automatiquement les couleurs de la Papeterie pour les autres enseignes.

## HTML généré par JavaScript

```js
  function pmsMarkup(raw){
    const lines=String(raw).split(/\r?\n/).filter(s=>s.trim());
    if(lines.length!==7 || !/^40 % EN AVANTAGE FIDÉLITÉ$/.test(lines[0]) || lines[3]!=='=' || !/^20 € CRÉDITÉS SUR VOTRE CARTE$/.test(lines[4]))return offerMarkup(raw);
    return `<span class="pms-kicker">OFFRE SPÉCIALE NOËL</span><span class="pms-hero"><strong>40 %</strong><span>EN AVANTAGE FIDÉLITÉ</span></span><span class="pms-loyalty">${esc(lines[1])}</span><span class="pms-example"><span class="pms-example-label">PAR EXEMPLE</span><span>${esc(lines[2])}</span><span class="pms-equals">=</span><strong>20 €</strong><span>CRÉDITÉS SUR VOTRE CARTE</span></span><span class="pms-slogan">${esc(lines[5])}<br>${esc(lines[6])}</span>`;
  }

```

Activation uniquement pour la date 2026-12-12 et le commerce Papeterie Multi-Services : classe `pms-card`, appel `pmsMarkup(o.offre)`.

## CSS original sauvegardé

```css
/* Prototype publicitaire Papeterie Multi-Services — 12 décembre, sans image ajoutée. */
.christmas-offers .poster-body .pms-card{background:#fffaf0;border:2px solid #d4ae68;box-shadow:none}
.christmas-offers .poster-body .pms-card .offer-heading{border-bottom:0;padding-bottom:12px}
.christmas-offers .poster-body .pms-card .offer-heading::after{display:none}
.christmas-offers .poster-body .pms-card .offer-body{padding:8px clamp(12px,4vw,28px) 22px}
.christmas-offers .poster-body .pms-card .offer-body .content .offer-message{gap:10px;color:#164b35;line-height:1.2}
.pms-card .pms-kicker{font-size:clamp(11px,2.5vw,15px);letter-spacing:.13em;color:#79501e}
.pms-card .pms-hero{display:flex;flex-direction:column;align-items:center;gap:2px;width:100%}
.pms-card .pms-hero strong{font-size:clamp(64px,16vw,112px);font-weight:900;letter-spacing:-.055em;line-height:.98;color:#b84d00}
.pms-card .pms-hero span{font-size:clamp(17px,4.5vw,30px);font-weight:850}
.pms-card .pms-loyalty{font-size:clamp(13px,3.3vw,19px)}
.pms-card .pms-example{display:flex;flex-direction:column;align-items:center;width:100%;gap:5px;background:#164b35;color:#fffaf0;border-radius:12px;padding:clamp(14px,4vw,25px) 10px;font-size:clamp(13px,3.7vw,20px)}
.pms-card .pms-example-label{font-size:12px;letter-spacing:.13em;color:#f4cc7b}
.pms-card .pms-equals{font-size:20px;line-height:1}
.pms-card .pms-example strong{font-size:clamp(44px,12vw,76px);line-height:1;color:#f4cc7b;font-weight:900}
.pms-card .pms-slogan{font:700 clamp(16px,4vw,24px)/1.35 Georgia,serif}
.christmas-offers .poster-body .pms-card .offer-body .content p.detail{font-size:clamp(12px,2.8vw,14px);line-height:1.45;color:#514436}
.christmas-offers .poster-body .pms-card .actions .btn{background:#164b35}

```

Les conditions restent dans le champ JSON conditions. Le rendu visuel réel reste à valider sur mobile et ordinateur.
