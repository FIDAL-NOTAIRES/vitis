<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>VITIS — audit du patrimoine viticole</title>
<!-- envoi 39 (03/12/2026, JFD) : icône d’onglet — grappe claire sur fond bordeaux -->
<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%235E1224'/%3E%3Cpath d='M32 15V8c0-2 1.5-3 3.5-3' fill='none' stroke='%23F2D3DC' stroke-width='3' stroke-linecap='round'/%3E%3Cpath d='M33 11c4-5 12-5 17-1-4 5-11 6-17 1z' fill='%23A9BC6A'/%3E%3Cg fill='%23F2D3DC' stroke='%235E1224' stroke-width='2'%3E%3Ccircle cx='20' cy='22' r='7'/%3E%3Ccircle cx='32' cy='22' r='7'/%3E%3Ccircle cx='44' cy='22' r='7'/%3E%3Ccircle cx='26' cy='33.5' r='7'/%3E%3Ccircle cx='38' cy='33.5' r='7'/%3E%3Ccircle cx='32' cy='45' r='7'/%3E%3Ccircle cx='32' cy='55' r='5' opacity='.75'/%3E%3C/g%3E%3C/svg%3E">
<!-- VITIS — page réorganisée le 30/11/2026 à la demande de JFD (« on s'y perd ») : fil d'étapes ① Société ② Parcelles
     ③ Analyse, une seule étape affichée à la fois, résultats en quatre onglets (Synthèse, Parcelles, Écarts, Pièces à
     réclamer), barre fixe en haut avec la société choisie et le bouton d'analyse. Fond inchangé : premier envoi du 30/11
     (REDPAR, appellations INAO par la Géoplateforme, registre parcellaire graphique). Couleur d'accent : bordeaux n° 1.
     Envoi 3 (30/11/2026, premier rang des priorités classées par JFD) : onglet « Supposées louées » (croisement propriété /
     registre parcellaire, api/fermages.js) et onglet « Plan » (fond cadastral et photographies aériennes de l'IGN, parcelles
     détenues, vignes déclarées, parcelles supposées louées ; impression du plan). -->
<style>
  :root{--bordeaux:#6E1F30;--bordeaux-clair:#ECEFF2;--nuit:#0F2238;--carmin:#A01040;--orange:#B8650F;--vert:#2E7D4F;
    --fond:#F4F5F7;--papier:#fff;--trait:#DADFE4;--gris:#5C6670;--texte:#1B1F24;--accent-texte:#6E1F30;
    box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px);color-scheme:light}
  @media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bordeaux:#8A2A3D;--fond:#111418;--papier:#1A1F25;--trait:#2F363F;--gris:#A0AAB4;--texte:#ECEEF0;--bordeaux-clair:#242B33;--accent-texte:#F4F1EA;--vert:#6CC293;color-scheme:dark}}
  :root[data-theme="dark"]{--bordeaux:#8A2A3D;--fond:#111418;--papier:#1A1F25;--trait:#2F363F;--gris:#A0AAB4;--texte:#ECEEF0;--bordeaux-clair:#242B33;--accent-texte:#F4F1EA;--vert:#6CC293;color-scheme:dark}
  *{box-sizing:inherit}
  body{margin:0;background:var(--fond);color:var(--texte);font:15px/1.5 "Segoe UI",system-ui,-apple-system,Roboto,sans-serif}
  /* 01/12/2026 (demande de JFD) : bandeau d'ouverture aligné sur REDPAR — carte arrondie, marque FIDAL / NOTAIRES,
     filet vertical, titre VITIS, sous-titre espacé en capitales, pictogramme (grappe) à droite ; bordeaux au lieu du bleu nuit */
  header{width:min(1068px,calc(100% - 32px));margin:20px auto 18px;background:var(--papier);
    color:var(--texte);border:1px solid var(--trait);border-bottom:3px solid var(--bordeaux);border-radius:14px;padding:24px 34px;display:flex;align-items:center;gap:28px}
  header .marque{display:flex;align-items:baseline;gap:8px;white-space:nowrap}
  header .marque .fidal{font:400 27px/1 Georgia,"Times New Roman",serif;letter-spacing:1px}
  header .marque .oblique{font:300 34px/1 Georgia,serif;color:#D4AF6A;transform:translateY(2px)}
  header .marque .notaires{font:500 11.5px/1 "Segoe UI",system-ui,sans-serif;letter-spacing:2.6px}
  header .titre{flex:1;min-width:0;padding-left:28px;border-left:1px solid var(--trait)}
  header h1{margin:0;font:400 38px/1.05 Georgia,"Times New Roman",serif;letter-spacing:1px}
  header p{margin:8px 0 0;color:var(--gris);font:500 12.5px/1.3 "Segoe UI",system-ui,sans-serif;letter-spacing:3.2px;text-transform:uppercase}
  header .picto{width:48px;height:56px;flex:none;color:var(--gris)}
  @media (max-width:640px){header{padding:20px 20px;gap:14px;flex-wrap:wrap}header .marque{width:100%}header .titre{border-left:0;padding-left:0}
    header h1{font-size:30px}header p{letter-spacing:2px;font-size:11.5px}header .picto{display:none}}
  main{max-width:1100px;margin:0 auto;padding:0 16px 60px}
  /* barre fixe : fil d'étapes + société + bouton */
  .tete{position:sticky;top:0;z-index:5;background:var(--fond);border-bottom:1px solid var(--trait);margin:0 -16px 18px;padding:10px 16px}
  /* envoi 101 : le fil du dossier remplace les trois ronds numérotés */
  .etapes{display:flex;gap:4px 8px;flex-wrap:wrap;align-items:center;font-size:14px}
  .etape{all:unset;padding:5px 10px;border-radius:8px;color:var(--gris);cursor:default;border-bottom:2px solid transparent}
  .etape.faite{color:var(--texte);cursor:pointer;text-decoration:underline;text-decoration-color:var(--trait);text-underline-offset:4px}
  .etape.faite:hover{background:var(--bordeaux-clair)}
  .etape:focus-visible{outline:2px solid var(--bordeaux);outline-offset:2px}
  .etape.active{color:var(--accent-texte);font-weight:700;border-radius:8px 8px 0 0;border-bottom-color:var(--bordeaux)}
  .fleche{color:var(--gris)}
  .fil-nom{font-weight:700;color:var(--texte);max-width:38ch;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .fil-vues{display:inline-flex;align-items:center;gap:2px}
  .fil-vues .barre{flex:none;width:1px;height:16px;background:var(--gris);opacity:.6;font-size:0;margin:0 2px}
  .qui{display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-top:8px}
  .qui .nom{font:600 15px Georgia,serif;margin-right:auto}
  .qui .nom small{display:block;font:400 12.5px "Segoe UI",system-ui,sans-serif;color:var(--gris)}
  section{background:var(--papier);border:1px solid var(--trait);border-radius:12px;padding:16px 18px;margin-bottom:16px}
  h2{margin:0 0 10px;font:600 18px Georgia,serif;color:var(--accent-texte)}
  h3{font:600 15px Georgia,serif;margin:16px 0 6px}
  .ligne{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
  input[type=text]{flex:1 1 280px;padding:11px 12px;border:1px solid var(--trait);border-radius:10px;background:transparent;color:inherit;font:inherit;font-size:16px}
  input:focus,button:focus-visible{outline:2px solid var(--bordeaux);outline-offset:1px}
  button.b{padding:10px 15px;border-radius:10px;border:1px solid var(--bordeaux);background:var(--bordeaux);color:#fff;font:inherit;font-weight:600;cursor:pointer}
  button.b.second{background:transparent;color:var(--accent-texte);border-color:var(--accent-texte)}
  button.b:disabled{opacity:.55;cursor:default}
  label.coche{display:flex;gap:6px;align-items:center;font-size:13.5px}
  /* envoi 49 : versions du dossier ; ancienne version barrée en son milieu */
  .versions{border-top:1px solid var(--trait);margin-top:16px;padding-top:6px}
  .voir-version{position:fixed;inset:0;z-index:50;background:rgba(20,8,12,.55);display:grid;place-items:center;padding:16px}
  .vv-boite{background:var(--fond, #fff);color:inherit;width:min(1100px,100%);max-height:92vh;overflow:auto;border-radius:12px;padding:16px 20px;box-shadow:0 20px 60px rgba(0,0,0,.35)}
  @media (prefers-color-scheme:dark){.vv-boite{background:#151A1F}}
  .vv-tete{position:sticky;top:-16px;background:inherit;display:flex;gap:12px;align-items:center;flex-wrap:wrap;padding:8px 0;border-bottom:1px solid var(--trait);margin-bottom:10px;z-index:1}
  .vv-tete b{flex:1;font:600 16px Georgia,serif}
  .v-section h2{font:600 18px Georgia,serif;color:var(--accent-texte);margin:18px 0 8px}
  .vv-bandeau{position:fixed;left:0;right:0;top:50%;transform:translateY(-50%) rotate(-8deg);background:rgba(160,16,64,.88);color:#fff;text-align:center;font:700 clamp(15px,2.4vw,26px)/1.3 "Segoe UI",sans-serif;letter-spacing:.02em;padding:14px 10px;pointer-events:none;z-index:51;box-shadow:0 6px 24px rgba(0,0,0,.35)}
  body.sans-defile{overflow:hidden}
  /* envoi 47 : écran d'accueil — historique à gauche, barre de saisie et ouverture au centre */
  .accueil{display:grid;grid-template-columns:minmax(220px,300px) minmax(0,1fr);gap:18px;align-items:start}
  @media (max-width:820px){.accueil{grid-template-columns:minmax(0,1fr)}.accueil .hist{order:2}}
  .hist{border-right:1px solid var(--trait);padding-right:14px;max-height:72vh;overflow:auto}
  .hist-t{font:600 14.5px Georgia,serif;color:var(--accent-texte);margin:4px 0 6px}
  .hist-moi{display:flex;gap:6px;align-items:center;font-size:12.5px;color:var(--gris);margin-bottom:8px}
  .hist-moi input.a-remplir{border-color:#B3261E;box-shadow:0 0 0 2px rgba(179,38,30,.18)}
  .hist-moi select{flex:1;min-width:0;padding:5px 6px;border:1px solid var(--trait);border-radius:7px;background:var(--fond,transparent);color:inherit;font:inherit;font-size:13px}
  .hist-moi select.a-remplir{border-color:#B3261E;box-shadow:0 0 0 2px rgba(179,38,30,.18)}
  .nv-choix{grid-column:1 / -1;padding:7px 9px;border:1px solid var(--trait);border-radius:8px;background:var(--fond,transparent);color:inherit;font:inherit;font-size:14px}
  .centre-t{font:600 14.5px Georgia,serif;color:var(--accent-texte);margin:4px 0 6px}
  .hist-moi input{flex:1;min-width:0;padding:5px 8px;border:1px solid var(--trait);border-radius:7px;background:transparent;color:inherit;font:inherit;font-size:13px}
  .hist-l{list-style:none;margin:0 0 8px;padding:0;display:grid;gap:4px}
  .hist-d{all:unset;box-sizing:border-box;width:100%;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:0 6px;padding:7px 8px;border-radius:8px;cursor:pointer;border:1px solid transparent}
  .hist-d:hover,.hist-d:focus-visible{background:var(--bordeaux-clair);border-color:var(--trait)}
  .hist-nom{font:600 13.5px Georgia,serif;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .hist-info{grid-column:1;font-size:11.5px;color:var(--gris)}
  .hist-pastilles{grid-column:2;grid-row:1 / span 2;display:flex;gap:3px;align-items:center}
  .hist-pastilles i{font-style:normal;font-size:11px;font-weight:700;border-radius:999px;padding:1px 7px;color:#fff}
  .hist-pastilles .p-orange{background:#B25F00}.hist-pastilles .p-jaune{background:#C9A000;color:#2b2000}
  .hist-equipe summary{cursor:pointer;font-size:13px;color:var(--gris);margin:6px 0}
  .societe.existant{background:var(--bordeaux-clair);border-left:4px solid var(--bordeaux)}
  .accueil .societe{grid-template-columns:minmax(0,1.3fr) 88px minmax(0,1fr) minmax(0,1.1fr) auto;gap:6px 10px}
  @media (max-width:640px){.accueil .societe{grid-template-columns:minmax(0,1fr) auto}}
  .nouveau{border:1px solid var(--bordeaux);border-radius:10px;padding:12px;margin-top:12px;display:grid;gap:10px}
  .nouveau fieldset{border:1px solid var(--trait);border-radius:10px;padding:8px 10px;margin:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:6px}
  .nouveau fieldset input{padding:7px 9px;border:1px solid var(--trait);border-radius:8px;background:transparent;color:inherit;font:inherit;font-size:14px}
  .nv-modes{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px}
  .nv-mode{display:flex;gap:8px;align-items:flex-start;border:1px solid var(--trait);border-radius:10px;padding:10px;cursor:pointer}
  .nv-mode:has(input:checked){border-color:var(--bordeaux);background:var(--bordeaux-clair)}
  .nv-mode small{display:block;font-size:12.5px;color:var(--gris);margin-top:2px}
  /* envoi 46 : demande de pièces (jaune = demandée en attente, pas de vert) ; couleurs des pièces non demandées : envoi 82 */
  .dem-titre{font:600 15px Georgia,serif;color:var(--accent-texte);margin:14px 0 6px}
  .dem-contacts{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px}
  /* envoi 78 (07/12/2026, capture de JFD : « les champs se chevauchent ») : un cadre ne déborde plus de sa colonne (la liste
     déroulante l'élargissait) ; coordonnées du notaire et du collaborateur repliées par défaut */
  .dem-contacts fieldset{border:1px solid var(--trait);border-radius:10px;padding:8px 10px;margin:0;display:grid;gap:6px;min-width:0;align-content:start}
  .dem-contacts select{width:100%;min-width:0}
  .dem-contacts details{min-width:0}
  .dem-contacts details > summary{cursor:pointer;font-size:13px;color:var(--gris);padding:2px 2px;overflow-wrap:anywhere}
  .dem-contacts details > div{display:grid;gap:6px;margin-top:6px}
  .dem-contacts legend{font-weight:600;font-size:13.5px;padding:0 4px}
  .dem-contacts input{width:100%;padding:7px 9px;border:1px solid var(--trait);border-radius:8px;background:transparent;color:inherit;font:inherit;font-size:14px}
  .dem-grille{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);gap:18px;align-items:start}
  @media (max-width:820px){.dem-grille{grid-template-columns:minmax(0,1fr)}}
  .dem-liste{list-style:none;margin:0;padding:0;display:grid;gap:6px}
  /* envoi 82 (07/12/2026, JFD « 2 ») : mêmes quatre états que la Synthèse — sans couleur avant 15 jours, orange à 15 jours,
     rouge à 3 semaines, jaune une fois demandée */
  .piece-d{position:relative;border:1px solid var(--trait);border-left:6px solid var(--trait);border-radius:8px;padding:7px 64px 7px 10px;cursor:pointer;font-size:13.5px;background:transparent}
  .piece-d.orange{border-left-color:#B25F00;background:rgba(229,138,60,.16)}
  .piece-d.rouge{border-left-color:#B3261E;background:rgba(214,69,80,.16)}
  .piece-d.rouge .piece-n{color:#B3261E}
  @media (prefers-color-scheme:dark){.piece-d.rouge .piece-n{color:#FF9A9A}}
  .piece-d.jaune{border-left-color:#C9A000;background:rgba(255,201,0,.09)}
  .piece-d.choisie{outline:2px solid var(--bordeaux);background:var(--bordeaux-clair)}
  /* envoi 84 (07/12/2026, JFD : « tout se mélange à l'écran ») : un clic sur une pièce fait apparaître les quatre paniers ; la pièce
     attribuée se grise et descend en bas de liste ; barre toujours visible pour générer les courriels de tous les paniers */
  .piece-d.au-panier{border-left-color:var(--trait);background:transparent}
  .piece-d.au-panier:not(.choisie) .piece-t{opacity:.45}
  .piece-choix{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
  .piece-choix button{all:unset;box-sizing:border-box;cursor:pointer;min-height:34px;display:inline-flex;align-items:center;padding:0 12px;border:1px solid var(--accent-texte);border-radius:8px;font-size:13px;font-weight:600;color:var(--accent-texte);background:var(--papier)}
  .piece-choix button:hover{background:var(--bordeaux);border-color:var(--bordeaux);color:#fff}
  .piece-choix button:focus-visible{outline:2px solid var(--bordeaux);outline-offset:2px}
  .piece-choix button.actuel{background:var(--bordeaux);border-color:var(--bordeaux);color:#fff}
  .piece-choix button:disabled{opacity:.4;cursor:default;background:transparent;color:var(--gris);border-color:var(--trait)}
  .piece-choix button.retirer{border-style:dashed;font-weight:400}
  /* envoi 86 : voile d'accès CARNET (repris de FUSION) — VITIS sait qui est connecté, c'est cette personne qui signe les courriels */
  #acces-voile{position:fixed;inset:0;z-index:100000;background:var(--fond,#F4F5F7);display:flex;align-items:center;justify-content:center;padding:20px}
  #acces-voile[hidden]{display:none}
  .acces-carte{width:100%;max-width:400px;background:var(--papier,#fff);border:1px solid var(--trait,#DADFE4);border-top:4px solid var(--bordeaux);border-radius:8px;padding:22px 24px;color:var(--texte,#0F2238)}
  .acces-carte h2{margin:0 0 4px;font-family:Georgia,serif;font-size:22px;letter-spacing:.5px}
  .acces-carte .acces-msg{margin:0 0 12px;font-size:13.5px;line-height:1.45}
  .acces-carte .acces-err{margin:0 0 10px;font-size:13px;color:var(--carmin);font-weight:600}
  .acces-carte label{display:block;margin:10px 0 3px;font-size:11px;letter-spacing:.6px;text-transform:uppercase;color:var(--gris)}
  .acces-carte input{width:100%;box-sizing:border-box;padding:8px 10px;border:1px solid var(--trait,#C5CCD6);border-radius:4px;font:inherit;font-size:14px;background:var(--papier,#fff);color:var(--texte,#0F2238)}
  .acces-carte .acces-actions{margin-top:14px;display:flex;gap:10px;align-items:center;flex-wrap:wrap}
  .acces-carte button{padding:8px 16px;border:0;border-radius:4px;background:var(--bordeaux);color:#fff;font:inherit;font-weight:600;cursor:pointer}
  .acces-carte button[disabled]{opacity:.5;cursor:wait}
  .acces-carte a{color:var(--texte,#0F2238);font-size:13px}
  #acces-bandeau{position:fixed;left:12px;bottom:12px;z-index:9000;padding:6px 10px;border-left:4px solid #B8650F;background:#FFF4E8;font-size:12.5px;color:#0F2238;border-radius:3px}
  .dem-barre .qui{flex:1 1 100%;font-size:12.5px;color:var(--gris)}
  .dem-barre .qui b{color:var(--texte)}
  /* envoi 88 : pièces déposées — zone de dépôt et tableau de ce qu'on a et de ce qui a été lu */
  .depot{border:1px dashed var(--trait);border-radius:12px;padding:12px 14px;margin:0 0 14px;background:var(--papier)}
  .depot.survol{border-color:var(--bordeaux);background:var(--bordeaux-clair)}
  .depot-t{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px}
  .depot-t b{font:400 18px/1.2 Georgia,"Times New Roman",serif;color:var(--accent-texte)}
  .depot-t label{cursor:pointer}
  .depot table{width:100%;margin-top:10px;font-size:13px}
  .depot td,.depot th{vertical-align:top}
  .depot .lu{color:var(--vert);font-weight:600}.depot .partiel{color:var(--orange);font-weight:600}.depot .inconnu{color:var(--carmin);font-weight:600}
  .depot select{max-width:260px}
  .dem-barre{position:sticky;bottom:0;z-index:4;display:flex;flex-wrap:wrap;align-items:center;gap:8px 16px;margin:14px -18px -16px;padding:12px 18px;background:var(--papier);border-top:2px solid var(--bordeaux);border-radius:0 0 12px 12px;box-shadow:0 -6px 16px rgba(0,0,0,.18)}
  .dem-barre .detail{font-size:13px;color:var(--gris);flex:1 1 260px;min-width:0}
  .dem-barre .detail b{color:var(--texte)}
  .brouillon details > summary{cursor:pointer;font-size:12.5px;color:var(--accent-texte)}
  .piece-d .piece-n{font-size:12px;color:var(--gris);margin-top:3px}
  .piece-d.orange .piece-n{color:#B25F00}.piece-d.jaune .piece-n{color:#7A5A00}
  @media (prefers-color-scheme:dark){.piece-d.orange .piece-n{color:#FFB36B}.piece-d.jaune .piece-n{color:#FFD84D}}
  .piece-d [data-recue]{position:absolute;top:6px;right:8px}
  button.lien{all:unset;cursor:pointer;color:var(--accent-texte);text-decoration:underline;font-size:12.5px}
  .dem-paniers{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
  /* envoi 119 (07/12/2026, JFD : « c'est mieux de mettre les paniers sous les pièces, ça sera plus lisible ») : Pièces puis Paniers,
     l'un sous l'autre sur toute la largeur ; les quatre paniers côte à côte (deux sur écran moyen, un sur petit écran) */
  .dem-grille{grid-template-columns:minmax(0,1fr) !important;gap:22px}
  .dem-droite{border-top:1px solid var(--trait);padding-top:14px}
  .dem-paniers{grid-template-columns:repeat(4,minmax(0,1fr))}
  @media (max-width:1100px){.dem-paniers{grid-template-columns:repeat(2,minmax(0,1fr))}}
  @media (max-width:560px){.dem-paniers{grid-template-columns:minmax(0,1fr)}}
  @media (max-width:560px){.dem-paniers{grid-template-columns:minmax(0,1fr)}}
  .panier{border:1px solid var(--trait);border-radius:10px;padding:10px;display:grid;gap:7px;align-content:start}
  .panier .compteur{font-size:12.5px;color:var(--gris)}
  .panier-l{list-style:none;margin:0;padding:0;display:grid;gap:4px;font-size:12.5px}
  .panier-l li{border:1px dashed var(--trait);border-radius:6px;padding:4px 6px;cursor:pointer}
  .panier-l li:hover{background:var(--bordeaux-clair)}.panier-l li.vide{cursor:default;color:var(--gris);border-style:dotted}
  .petit-b{padding:7px 11px;font-size:13px;text-decoration:none;display:inline-block}
  .panier .relance{background:#B25F00;border-color:#B25F00}
  /* envoi 54 : voyants par famille (canard, jaune, orange, carmin, comme MARTEAU) */
  .voyants{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:10px;margin:8px 0}
  .voyant{border:1px solid var(--trait);border-left:6px solid var(--vc);border-radius:8px;padding:10px 12px;background:var(--papier);color:var(--texte)}
  .voyant .v-t{font-weight:700;display:flex;align-items:center;gap:8px}
  .voyant .v-rond{width:14px;height:14px;border-radius:50%;background:var(--vc);flex:none}
  .voyant p{margin:6px 0;font-size:13px;line-height:1.4}
  .voyant .v-l{margin:4px 0 0;padding-left:0;list-style:none;font-size:12.5px}
  .voyant .v-l li{margin:2px 0}
  .v-canard{--vc:#0E6E6B}.v-jaune{--vc:#C99A00}.v-orange{--vc:#C8651B}.v-carmin{--vc:#9B1B30}
  .niv{display:inline-block;min-width:44px;text-align:center;border-radius:9px;padding:0 6px;font-size:11px;font-weight:700;color:#fff}
  .fil{display:inline-block;padding:1px 8px;border-radius:999px;font-size:12px;font-weight:600;white-space:nowrap}
  .fil-vert{background:#E2F0E5;color:#1F6B35}.fil-jaune{background:#FFF1C2;color:#6E5200}
  .niv-faible{background:#C99A00}.niv-moyen{background:#C8651B}.niv-eleve{background:#9B1B30}
  .brouillon{border-top:1px solid var(--trait);padding-top:8px;display:grid;gap:7px}
  .brouillon .corps{width:100%;font:13px/1.45 "Segoe UI",system-ui,sans-serif;background:transparent;color:inherit;border:1px solid var(--trait);border-radius:8px;padding:8px}
  .confirmer{display:flex;gap:8px;align-items:center;flex-wrap:wrap;font-weight:600;font-size:13.5px}
  .dem-alerte{border:1px solid #B25F00;border-left:6px solid #B25F00;border-radius:8px;padding:8px 12px;margin:8px 0;font-size:13.5px;background:rgba(255,152,45,.1)}
  .pastille.alerte{background:#B25F00!important;color:#fff!important}
  .societes{margin-top:12px;border-top:1px solid var(--trait)}
  .societe{display:grid;grid-template-columns:minmax(180px,1.3fr) 110px minmax(160px,1.2fr) minmax(160px,1.5fr) auto;gap:6px 14px;align-items:start;padding:9px 4px;border-bottom:1px solid var(--trait)}
  .societe:hover{background:var(--bordeaux-clair)}
  .societe .nom{font:600 14.5px Georgia,serif}
  .societe .siren{font-family:ui-monospace,Consolas,monospace;font-size:12.5px}
  .societe button{padding:6px 12px;font-size:13px}
  .societes .entete{font-size:12px;color:var(--gris);font-weight:600}
  .societes .replie,.societes.replie{display:none}
  .autres-soc{all:unset;cursor:pointer;display:inline-block;margin:8px 4px 0;font-size:13px;color:var(--accent-texte);text-decoration:underline}
  .societes .entete:hover{background:none}
  .petit{font-size:12.5px;color:var(--gris)}
  @media (max-width:760px){.societe{grid-template-columns:1fr auto}.societe .col-siege,.societe .col-dir,.societes .entete{display:none}}
  .chiffres{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:10px}
  .chiffre{background:var(--bordeaux-clair);border-radius:10px;padding:10px 12px}
  .chiffre b{display:block;font:600 22px Georgia,serif;color:var(--accent-texte)}
  .chiffre span{font-size:12.5px;color:var(--gris)}
  /* 30/11/2026 (demande de JFD) : un clic sur une catégorie d'écart ne garde que ses parcelles ; second clic, tout revient */
  button.chiffre{all:unset;box-sizing:border-box;display:block;background:var(--bordeaux-clair);border-radius:10px;padding:10px 12px;cursor:pointer;border:2px solid transparent}
  button.chiffre:hover{border-color:var(--trait)}
  button.chiffre[aria-pressed="true"]{border-color:var(--bordeaux);box-shadow:0 0 0 1px var(--bordeaux)}
  /* envoi 14 (01/12/2026) : actes et comptes du RNE */
  details.rne{border-bottom:1px solid var(--trait);padding:6px 2px}
  details.rne summary{cursor:pointer;font-weight:600}
  details.rne summary span{font-weight:400;color:var(--gris);font-size:13px}
  a.pdf{display:inline-block;padding:2px 9px;border:1px solid var(--accent-texte);border-radius:8px;color:var(--accent-texte);text-decoration:none;font-size:12.5px;font-weight:600;white-space:nowrap}
  a.pdf:hover{background:var(--bordeaux-clair)}
  /* 01/12/2026 (demande de JFD) : onglets sur deux lignes de six plutôt qu'une ligne qui défile ; chaque onglet porte son trait */
  .onglets{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:2px 4px;margin:4px 0 14px}
  .onglet{all:unset;box-sizing:border-box;display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:2px 0;text-align:center;padding:9px 3px 8px;cursor:pointer;font-weight:600;font-size:14px;color:var(--gris);border-bottom:2px solid var(--trait)}
  .onglets .onglet .pastille{margin-left:5px;padding:0 5px;min-width:18px}
  .onglet:hover{color:var(--texte);background:var(--bordeaux-clair);border-radius:8px 8px 0 0}
  .onglet[aria-selected="true"]{color:var(--accent-texte);border-bottom:3px solid var(--bordeaux);padding-bottom:7px}
  .onglet:focus-visible{outline:2px solid var(--bordeaux);outline-offset:-2px}
  @media (max-width:760px){.onglets{grid-template-columns:repeat(3,minmax(0,1fr))}}
  @media (max-width:480px){.onglets{grid-template-columns:repeat(2,minmax(0,1fr))}}
  /* 01/12/2026 (demande de JFD) : voir que l'analyse tourne encore — bandeau dans la barre fixe, pastilles en attente */
  /* 01/12 (JFD : « pas assez visible », puis « un bandeau qui rappelle le vin ») : verre qui se remplit, grains qui mûrissent */
  .encours{display:grid;grid-template-columns:auto 1fr;gap:6px 16px;align-items:center;margin-top:10px;padding:10px 18px;border-radius:12px;background:linear-gradient(100deg,#4A0E1C,var(--bordeaux) 60%,#7A1830);color:#fff;font:700 16px Georgia,"Times New Roman",serif;box-shadow:0 4px 14px rgba(94,18,36,.35)}
  .encours .verre{grid-row:1 / span 2;width:38px;height:54px;flex:none}
  .encours #vin{transition:none}
  .encours .vague{animation:vague 2.4s linear infinite}
  @keyframes vague{to{transform:translateX(-20px)}}
  .encours .cases{display:flex;gap:7px;align-items:center}
  .encours .cases i{width:15px;height:15px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#E8F0C0,#A9BC6A 70%);box-shadow:inset -1px -2px 3px rgba(0,0,0,.25);transition:background .6s}
  .encours .cases i.faite{background:radial-gradient(circle at 35% 30%,#C77FA8,#5A1440 70%)}
  .encours .cases i.courante{background:radial-gradient(circle at 35% 30%,#E3B5CF,#9A3D72 70%);animation:clignote 1s ease-in-out infinite}
  .encours .durees{grid-column:1 / -1;font-size:12.5px;color:inherit;opacity:.9;margin-top:2px}
  .encours .durees summary{cursor:pointer;width:max-content}
  .encours .durees ol{margin:4px 0 0 18px;padding:0;columns:2;column-gap:28px}
  .encours .cases i.erreur{background:radial-gradient(circle at 35% 30%,#F6C99A,#C06A14 70%)}
  .encours.fini{background:var(--papier);color:var(--texte);border:2px solid var(--bordeaux);box-shadow:none;font-size:15px}
  .encours.fini .vague{animation:none}
  .encours{--robe-haut:#F8BDCD;--robe-bas:#DB6485}.encours.fini{--robe-haut:#C2375A;--robe-bas:#6E1F30}
  .encours .verre .contour{stroke:#fff}.encours .verre .reflet{stroke:rgba(255,255,255,.6)}.encours .verre .buvant{fill:rgba(255,255,255,.1)}
  .encours.fini .verre .contour{stroke:var(--gris)}.encours.fini .verre .reflet{stroke:var(--gris);opacity:.55}.encours.fini .verre .buvant{fill:none}
  /* envoi 38 (03/12/2026, JFD : bandeau plus visible, jauge par onglet) */
  .encours{grid-template-columns:auto 1fr auto;padding:16px 24px;gap:8px 20px;font-size:19px;margin-top:12px}
  .encours .verre{grid-row:1 / span 3;width:60px;height:84px}
  .encours #encours-texte{grid-column:2}
  .encours .cases{grid-column:2}
  .encours .cases i{width:18px;height:18px}
  /* envoi 97 : accord Google manquant = étape préalable bien visible ; donné = bandeau réduit */
  .accord.manque{background:color-mix(in srgb,var(--carmin) 10%,var(--papier));border-color:var(--carmin);border-left-width:6px;padding:14px 18px;font-size:15px}
  .accord.manque .inter{animation:appel 1.5s ease-in-out infinite}
  @keyframes appel{50%{box-shadow:0 0 0 7px color-mix(in srgb,var(--carmin) 28%,transparent)}}
  .accord.manque #b-accord-go{margin-left:auto}
  .accord.fait{padding:6px 14px;font-size:13px;color:var(--gris)}
  .reglages #accord-google.fait{flex:0 1 auto}
  .reglages #accord-google.fait #accord-texte{flex:0 1 auto}
  .accord[hidden]{display:none}
  @media (prefers-reduced-motion:reduce){.accord.manque .inter{animation:none}}
  /* envoi 97 : filtres de l'historique */
  .hist-filtres{display:flex;flex-direction:column;gap:6px;margin:0 0 8px}
  .hist-filtres input,.hist-filtres select{font:inherit;font-size:13.5px;padding:7px 9px;border:1px solid var(--trait);border-radius:8px;background:var(--papier);color:var(--texte);width:100%}
  /* envoi 96 (07/12/2026, JFD) : la bouteille verse dans le verre ; à la fin, sans erreur, elle se retire et deux verres trinquent */
  .encours .verre{width:124px;height:82px}
  @media (max-width:560px){.encours .verre{width:92px;height:61px}}
  .encours .bt-corps{fill:#12301F;stroke:rgba(255,255,255,.75);stroke-width:1}
  .encours .bt-etiquette{fill:#F4EBD3}.encours .bt-capsule{fill:#B08D3C}
  .encours.fini .bt-corps{stroke:var(--gris)}
  .encours .bouteille{transition:transform 1s ease-in,opacity 1s ease-in}
  .encours.fini .bouteille{transform:translate(-26px,-4px) rotate(-18deg);opacity:0}
  .encours .filet{stroke-dasharray:5 2.2;animation:filet .5s linear infinite;transition:opacity .35s}
  @keyframes filet{to{stroke-dashoffset:-7.2}}
  .encours.fini .filet{opacity:0;animation:none}
  .encours .v1,.encours .v2{transform-box:fill-box;transform-origin:50% 100%}
  .encours .v2,.encours .eclat{opacity:0}
  .encours .eclat{stroke:#C99A00}
  .encours.sante .v1{animation:trinque-1 2.6s ease-in-out 1s 1 both}
  .encours.sante .v2{animation:trinque-2 2.6s ease-in-out 1s 1 both}
  .encours.sante .eclat{animation:eclat 2.6s ease-out 1s 1 both}
  @keyframes trinque-1{0%,22%{transform:none}40%{transform:translateX(2px) rotate(13deg)}47%{transform:translateX(2px) rotate(16deg)}56%{transform:translateX(2px) rotate(11deg)}78%,100%{transform:none}}
  @keyframes trinque-2{0%{opacity:0;transform:translateX(34px)}22%{opacity:1;transform:none}40%{opacity:1;transform:translateX(-2px) rotate(-13deg)}47%{opacity:1;transform:translateX(-2px) rotate(-16deg)}56%{opacity:1;transform:translateX(-2px) rotate(-11deg)}78%,100%{opacity:1;transform:none}}
  @keyframes eclat{0%,42%{opacity:0}47%{opacity:1}62%,100%{opacity:0}}
  @media (prefers-reduced-motion:reduce){.encours .filet,.encours.sante .v1,.encours.sante .eclat{animation:none}.encours.sante .v2{animation:none;opacity:1}}
  /* envoi 92 : analyse terminée = bandeau replié sur une ligne (un clic le déplie) */
  .encours.replie{display:flex;align-items:center;gap:10px;padding:6px 14px;border-width:1px;font:600 13.5px/1.4 inherit;font-family:inherit;cursor:pointer}
  .encours.replie .verre,.encours.replie .cases,.encours.replie .jauge{display:none}
  .encours.fini #encours-texte{cursor:pointer}
  .encours .jauge{grid-column:2;height:10px;border-radius:5px;background:rgba(255,255,255,.22);overflow:hidden}
  .encours .jauge i{display:block;height:100%;width:0;border-radius:5px;background:linear-gradient(90deg,#E3B5CF,#fff);transition:width .5s ease}
  .encours .pct{grid-column:3;grid-row:1 / span 3;font:700 40px Georgia,serif;min-width:3.2em;text-align:right;font-variant-numeric:tabular-nums}
  .encours .pct{grid-row:1 / span 2;align-self:end;line-height:1}
  .encours .reste{grid-column:3;grid-row:3;text-align:right;font:600 13px "Segoe UI",system-ui,sans-serif;opacity:.85;white-space:nowrap}
  .encours.fini .jauge,.encours.fini .pct,.encours.fini .reste{display:none}
  /* envoi 100 (07/12/2026, JFD) : scène plus grande et plus réaliste ; le pourcentage et le temps restant se lisent tout contre le verre */
  .encours .verre{width:134px;height:96px}
  @media (max-width:560px){.encours .verre{width:100px;height:72px}}
  .encours .bt-corps{stroke:rgba(255,255,255,.55);stroke-width:.45}
  .encours .bt-reflet{opacity:.3}.encours .bt-capsule{fill:#7E1730;stroke:#C9A24A;stroke-width:.5}
  .encours .bt-etiquette{fill:#F6EFDC;stroke:#C9A24A;stroke-width:.4}
  .encours .filet{transition:opacity .4s;animation:none;stroke-dasharray:none}
  .encours .filet-vin{fill:url(#robe-vin)}
  .encours .filet-reflet{opacity:.55;stroke-dasharray:5 7;animation:coule .45s linear infinite}
  @keyframes coule{to{stroke-dashoffset:-12}}
  .encours .remous{transform-box:fill-box;transform-origin:center;opacity:.8;animation:remous .9s ease-out infinite}
  @keyframes remous{from{transform:scale(.5);opacity:.9}to{transform:scale(1.9);opacity:0}}
  .encours .goutte{animation:goutte .7s ease-out infinite}
  @keyframes goutte{0%{transform:translate(0,0);opacity:.9}100%{transform:translate(2.6px,-3.4px);opacity:0}}
  .encours.fini .remous,.encours.fini .goutte{display:none}
  .encours.fini .bouteille{transform:translate(-26px,-4px) rotate(-16deg)}
  .encours{grid-template-columns:auto auto 1fr}
  .encours .pct{grid-column:2;grid-row:1 / span 2;text-align:left;min-width:2.5em;align-self:end}
  .encours .reste{grid-column:2;grid-row:3;text-align:left;align-self:start}
  .encours #encours-texte,.encours .cases,.encours .jauge{grid-column:3}
  .encours.fini{grid-template-columns:auto 1fr}.encours.fini #encours-texte,.encours.fini .cases{grid-column:2}
  @media (max-width:560px){.encours{grid-template-columns:auto 1fr}.encours .pct{font-size:28px}.encours #encours-texte,.encours .cases,.encours .jauge{grid-column:1 / -1}}
  @media (prefers-reduced-motion:reduce){.encours .filet-reflet,.encours .remous,.encours .goutte{animation:none}}
  /* envoi 102 (07/12/2026, JFD : « à 50 % on remplit un deuxième verre à côté tout en gardant le premier rempli, et à 100 % ce sont ces deux verres qui trinquent ») */
  .encours .verseur{transition:transform .8s ease-in-out}
  .encours.second .verseur{transform:translateX(34px)}
  .encours.passe .filet{opacity:0}
  .encours .v2{transition:opacity .6s}
  .encours.second .v2,.encours.fini .v2{opacity:1}
  .encours.second #vin .remous,.encours.second #vin .goutte,.encours:not(.second) #vin2 .remous,.encours:not(.second) #vin2 .goutte,.encours.passe .remous,.encours.passe .goutte{display:none}
  @keyframes trinque-2{0%,22%{opacity:1;transform:none}40%{opacity:1;transform:translateX(-2px) rotate(-13deg)}47%{opacity:1;transform:translateX(-2px) rotate(-16deg)}56%{opacity:1;transform:translateX(-2px) rotate(-11deg)}78%,100%{opacity:1;transform:none}}
  .encours.fini{font-size:16px;padding:12px 20px}
  /* envoi 103 (07/12/2026, JFD : « c'est très rose pour du vin, je ne sais pas si c'est une bonne idée d'avoir un bandeau entièrement bordeaux », puis « ok ») : bandeau gris ardoise, bordeaux réduit à un filet ; vin rouge rubis pendant l'analyse, grenat à la fin */
  .encours{background:linear-gradient(100deg,#222932,#2E3742 60%,#262E38);border:1px solid #3A444F;border-bottom:3px solid var(--bordeaux);color:#F4F1EA;box-shadow:0 4px 14px rgba(15,20,26,.28);--robe-haut:#C4203F;--robe-bas:#7C0F27}
  .encours.fini{background:var(--papier);color:var(--texte);border:1px solid var(--trait);border-bottom:3px solid var(--bordeaux);box-shadow:none;--robe-haut:#8E1B34;--robe-bas:#4A0C1B}
  .encours.replie{border-bottom-width:1px}
  .encours .jauge i{background:linear-gradient(90deg,#8E1B34,#D8455F)}
  .encours .cases i.faite{background:radial-gradient(circle at 35% 30%,#DC7089,#8E1B34 70%)}
  .encours .cases i.courante{background:radial-gradient(circle at 35% 30%,#F3B9C5,#C4203F 70%)}
  .encours .filet-reflet{opacity:.4}
  .encours .bt-corps{stroke:rgba(255,255,255,.7)}
  /* envoi 104 (07/12/2026, JFD : « sous le bandeau pendant que ça charge, un autre bandeau avec des fonctionnalités à gérer pendant ce temps, notamment : demande de pièces, et tes suggestions ») : raccourcis visibles tant que l'analyse tourne */
  .pendant{display:flex;flex-wrap:wrap;align-items:center;gap:8px 10px;margin-top:8px;padding:10px 16px;border:1px solid var(--trait);border-radius:12px;background:var(--papier)}
  .pendant .pendant-t{font:600 12px/1.3 "Segoe UI",system-ui,sans-serif;letter-spacing:1.6px;text-transform:uppercase;color:var(--gris);margin-right:6px}
  .pendant button{all:unset;box-sizing:border-box;cursor:pointer;min-height:36px;display:inline-flex;align-items:center;padding:0 13px;border:1px solid var(--gris);border-radius:8px;font-size:13.5px;font-weight:600;color:var(--accent-texte);background:var(--papier)}
  .pendant button:hover{background:var(--bordeaux-clair)}
  .pendant button:focus-visible{outline:2px solid var(--bordeaux);outline-offset:2px}
  .pendant button.premier{background:var(--bordeaux);border-color:var(--bordeaux);color:#fff}
  .pendant button.premier:hover{filter:brightness(1.12);background:var(--bordeaux)}
  .encours[hidden] + .pendant{display:none}
  /* envoi 115 (07/12/2026, JFD : « ok go ») : la barre reste après l'analyse, à la même place, sous le titre « Actions du dossier » */
  .encours.fini + .pendant .pt-pendant,.encours:not(.fini) + .pendant .pt-fini{display:none}
  /* envoi 116 (07/12/2026, JFD : « je veux que le texte soit plus lisible, on peut utiliser de la couleur ou une animation ») :
     pendant l'analyse, le titre devient une pastille rubis (même vin que le bandeau) avec un point qui bat et un reflet qui passe ;
     après l'analyse, « Actions du dossier » s'écrit en clair, sans animation. Animation coupée si le poste demande moins de mouvement. */
  .pendant .pendant-t{font-size:14px;letter-spacing:1.4px}
  .pendant .pt-pendant{position:relative;overflow:hidden;display:inline-flex;align-items:center;gap:9px;padding:6px 14px 6px 12px;border-radius:999px;color:#fff;background:linear-gradient(90deg,#C4203F,#7C0F27);box-shadow:0 2px 8px rgba(124,15,39,.35)}
  .pendant .pt-pendant::before{content:"";width:9px;height:9px;border-radius:50%;background:#fff;flex:none;animation:pt-bat 1.4s ease-in-out infinite}
  .pendant .pt-pendant::after{content:"";position:absolute;top:0;bottom:0;left:-40%;width:35%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.35),transparent);transform:skewX(-20deg);animation:pt-reflet 2.6s ease-in-out infinite}
  .pendant .pt-fini{font:400 19px/1.25 Georgia,"Times New Roman",serif;letter-spacing:0;text-transform:none;color:var(--texte)}
  .pendant-s{font-size:14.5px}
  @keyframes pt-bat{0%,100%{transform:scale(.7);opacity:.55}50%{transform:scale(1.15);opacity:1}}
  @keyframes pt-reflet{0%{left:-40%}60%,100%{left:120%}}
  @media (prefers-reduced-motion:reduce){.pendant .pt-pendant::before,.pendant .pt-pendant::after{animation:none}}
  /* envoi 107 (07/12/2026, JFD : « le nom du château il faut le rendre plus lisible, et le pendant ce temps il faut le rendre mieux organisé ») */
  .qui .nom{font:400 27px/1.15 Georgia,"Times New Roman",serif;letter-spacing:.3px;color:var(--texte)}
  .qui .nom small{font-size:13.5px;margin-top:3px;letter-spacing:0}
  @media (max-width:640px){.qui .nom{font-size:22px}}
  /* envoi 127 (JFD, 07/12/2026) : nom et SIREN sur toute la largeur, tous les boutons sur une seule ligne en dessous */
  .qui .nom{flex:1 1 100%;margin-right:0}
  .qui .nom small{display:inline;margin-left:16px;white-space:nowrap}   /* envoi 134 : tout sur une ligne */
  .qui .nom small.ech{margin-left:10px}
  .qui .nom small b{color:var(--texte)}
  .qui > .b{padding-top:9px;padding-bottom:9px;white-space:nowrap}
  .pendant{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,3fr);gap:10px 22px;align-items:start;padding:12px 16px 14px}
  .pendant .pendant-t{grid-column:1 / -1;margin:0}
  .pendant-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:6px 8px;min-width:0}
  .pendant-g + .pendant-g{border-left:1px solid var(--trait);padding-left:22px}
  .pendant-s{grid-column:1 / -1;font:600 13px/1.3 Georgia,"Times New Roman",serif;color:var(--texte)}
  .pendant button{justify-content:center;text-align:center;white-space:normal;line-height:1.25;min-height:42px;padding:5px 10px}
  @media (max-width:760px){.pendant{grid-template-columns:minmax(0,1fr)}.pendant-g + .pendant-g{border-left:0;padding-left:0;border-top:1px solid var(--trait);padding-top:10px}}
  /* envoi 108 (07/12/2026, JFD : « un bouton qui permet de se faire confirmer que toutes les pièces au dossier ont été analysées et que le dossier a été mis à jour ») */
  .encours.fini #encours-controle{color:var(--accent-texte);border-color:var(--gris)}
  .encours.fini #encours-controle.pret{color:var(--vert);border-color:var(--vert)}
  .encours.fini #encours-controle.alerte{color:var(--orange);border-color:var(--orange)}
  .encours.replie #encours-controle{margin-left:0}
  .controle{border:1px solid var(--trait);border-left:6px solid var(--gris);border-radius:10px;background:var(--papier);padding:12px 16px;margin:0 0 14px;font-size:14px}
  .controle.bon{border-left-color:var(--vert)}.controle.a-voir{border-left-color:var(--orange)}
  .controle h3{margin:0 0 8px;font:400 19px/1.25 Georgia,"Times New Roman",serif;color:var(--texte)}
  .controle ul{list-style:none;margin:0;padding:0;display:grid;gap:5px}
  .controle li{display:grid;grid-template-columns:22px minmax(0,1fr);gap:4px;align-items:baseline}
  .controle li i{font-style:normal;font-weight:700}
  .controle li.ok i{color:var(--vert)}.controle li.non i{color:var(--orange)}.controle li.info i{color:var(--gris)}
  .controle li small{display:block;color:var(--gris);font-size:12.5px;overflow-wrap:anywhere}
  .controle .ligne{margin-top:10px;gap:10px}
  /* envoi 110 : référence de parcelle abrégée et cliquable ; extraits de plan par commune et par section */
  a.ref-l{color:inherit;text-decoration:underline dotted;text-underline-offset:3px;cursor:pointer;white-space:nowrap}
  a.ref-l:hover{color:var(--accent-texte);text-decoration-style:solid}
  .ref-c{display:block;font:400 11.5px/1.3 "Segoe UI",system-ui,sans-serif;color:var(--gris);white-space:normal}
  .plans-arbre{border:1px solid var(--trait);border-radius:12px;background:var(--papier);padding:12px 16px;margin:0 0 14px}
  .plans-arbre h3{margin:0 0 4px;font:400 19px/1.25 Georgia,"Times New Roman",serif;color:var(--texte)}
  .plans-arbre details{border-top:1px solid var(--trait);padding:6px 0}
  .plans-arbre details details{border-top:0;padding:2px 0 2px 18px}
  .plans-arbre summary{cursor:pointer;font-weight:600}
  .plans-arbre summary span{font-weight:400;color:var(--gris);font-size:13px}
  .plans-arbre .plans-l{display:flex;flex-wrap:wrap;gap:5px 6px;padding:6px 0 4px 18px}
  .plans-arbre .plans-l a{color:var(--texte);display:inline-block;padding:2px 9px;border:1px solid var(--trait);border-radius:8px;text-decoration:none;font-size:13px;font-family:ui-monospace,Consolas,monospace}
  .plans-arbre .plans-l a.vigne{border-color:var(--bordeaux)}
  .plans-arbre .plans-gc{padding:4px 0 2px 18px;font-size:13px;display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px}
  .plans-arbre .plans-gc b{font-weight:600;color:var(--gris)}
  .plans-arbre .plans-g{display:inline-flex;flex-wrap:wrap;align-items:center;gap:5px 6px}
  .plans-arbre .plans-b{font:inherit;font-size:13px;cursor:pointer;padding:3px 11px;border:1px solid var(--bordeaux);border-radius:8px;background:var(--papier);color:var(--bordeaux)}
  .plans-arbre .plans-b:hover{background:var(--bordeaux);color:#fff}
  /* envoi 129 : production d'office des plans colorisés A3 — PAINT travaille dans un cadre réduit, visible (un cadre caché serait gelé par le navigateur) */
  .plans-prod{opacity:.02 !important;pointer-events:none !important;z-index:-1 !important}   /* envoi 130 : PAINT travaille sans se montrer ; la pastille du bandeau dit où il en est */
  .plans-prod{position:fixed;right:16px;bottom:16px;z-index:60;width:308px;background:var(--papier);color:var(--texte);border:1px solid var(--trait);border-left:4px solid var(--bordeaux);border-radius:12px;box-shadow:0 6px 24px rgba(0,0,0,.35);padding:10px 12px;font-size:13px}
  .plans-prod .pp-t{display:flex;align-items:center;gap:8px}
  .plans-prod .pp-t span{color:var(--gris);flex:1}
  .plans-prod .pp-t button{font:inherit;font-size:12px;cursor:pointer;border:1px solid var(--trait);background:none;color:var(--texte);border-radius:8px;padding:2px 8px}
  .plans-prod .pp-s{margin:4px 0 6px;color:var(--gris);font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .plans-prod .pp-c{width:280px;height:200px;overflow:hidden;border-radius:6px;background:#fff}
  .plans-prod iframe{width:1400px;height:1000px;border:0;transform:scale(.2);transform-origin:0 0;pointer-events:none}
  .plans-arbre .pp-l{list-style:none;margin:6px 0 0;padding:0;display:grid;gap:4px}
  .plans-arbre .pp-l li{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;font-size:13.5px}
  .plans-arbre .pp-l a.pp-o{font-weight:600;color:var(--accent-texte)}
  .plans-arbre .pp-l .pp-e{font-size:12px;padding:1px 8px;border-radius:999px;border:1px solid var(--trait);color:var(--gris)}
  .plans-arbre .pp-l .plans-b.discret{border-color:var(--trait);color:var(--gris);font-size:12px;padding:1px 9px}
  .plans-arbre .pp-l .pp-e.valide{border-color:#0E6E6B;color:#fff;background:#0E6E6B}
  .plans-arbre .pp-l .pp-e.ok{border-color:#0E6E6B;color:#0E6E6B}.plans-arbre .pp-l .pp-e.reserve{border-color:#C8651B;color:#C8651B}.plans-arbre .pp-l .pp-e.echec{border-color:#9B1B30;color:#9B1B30}
  .plans-arbre .mute{color:var(--gris)}
  .plans-arbre .plans-l a:hover{background:var(--bordeaux-clair)}
  @media print{body.impression-plan .plans-arbre{display:none !important}}
  /* envoi 106 : état des risques commandé d'office ; son avancement se lit dans le bandeau de fin */
  .encours .risques-b{all:unset;box-sizing:border-box;display:none;cursor:pointer;font:600 13px/1.3 "Segoe UI",system-ui,sans-serif;padding:4px 11px;border:1px solid var(--trait);border-radius:999px;color:var(--gris);white-space:nowrap}
  .encours.fini .risques-b{display:inline-block}
  /* envoi 136 (JFD, 07/12/2026) : la pastille des plans sous celle de l'état des risques ; couleur ambre tant que c'est à faire */
  .encours .pastilles{display:none}
  .encours.fini .pastilles{display:flex;flex-direction:column;align-items:flex-start;gap:5px;grid-column:2;justify-self:start}
  .encours.replie .pastilles{margin-left:auto}
  .encours .risques-b.afaire{color:#F0B429;border-color:#F0B429;background:rgba(240,180,41,.14)}
  .encours .risques-b.afaire:hover{background:rgba(240,180,41,.26)}
  .encours .risques-b.pret{color:var(--vert);border-color:var(--vert)}
  .encours .risques-b.alerte{color:var(--orange);border-color:var(--orange)}
  .encours .risques-b.encours-r{animation:clignote 1.6s ease-in-out infinite}
  /* envoi 130 (JFD, 07/12/2026 : « je veux pas voir les plans et les ERP se constituer, mets juste un onglet clignotant de couleur pour
     montrer le statut en temps réel ») : pastilles de couleur, qui battent tant que le travail court */
  .encours .risques-b.encours-r{background:#C99A00;border-color:#C99A00;color:#1E1418}
  .encours .risques-b[hidden]{display:none !important}
  .encours .risques-b.plans-c{background:#0E6E6B;border-color:#0E6E6B;color:#fff;animation:clignote 1.6s ease-in-out infinite}
  .encours .risques-b.plans-c:hover,.encours .risques-b.encours-r:hover{filter:brightness(1.12)}
  .encours .risques-b:hover{background:var(--bordeaux-clair)}
  .encours .risques-b:focus-visible{outline:2px solid var(--bordeaux);outline-offset:2px}
  @media (prefers-reduced-motion:reduce){.encours .risques-b.encours-r,.encours .risques-b.plans-c{animation:none}}
  .onglet{position:relative}
  .onglet .jauge-onglet{position:absolute;left:8px;right:8px;bottom:-3px;height:5px;border-radius:3px;background:var(--trait);overflow:hidden;transition:opacity .8s ease 1.2s}
  .onglet .jauge-onglet i{display:block;height:100%;width:0;background:var(--bordeaux);transition:width .5s ease}
  .onglet .jauge-onglet.pleine{opacity:0}
  .onglet .jauge-onglet.pleine i{background:var(--vert)}
  @keyframes tourne{to{transform:rotate(360deg)}}
  .onglet .pastille.attente{animation:clignote 1.2s ease-in-out infinite}
  @keyframes clignote{50%{opacity:.35}}
  @media (prefers-reduced-motion:reduce){.encours .vague,.encours .cases i.courante,.onglet .pastille.attente{animation:none}}
  .onglet .pastille{display:inline-block;min-width:20px;padding:0 6px;margin-left:6px;border-radius:999px;background:var(--bordeaux-clair);font-size:12px;text-align:center}
  .defile{overflow-x:auto}
  table{border-collapse:collapse;width:100%;font-size:13.5px;min-width:760px}
  th,td{text-align:left;padding:7px 8px;border-bottom:1px solid var(--trait);vertical-align:top}
  th{font-weight:600;color:var(--gris);font-size:12.5px}
  td.n,th.n{text-align:right;white-space:nowrap}
  .ref{font-family:ui-monospace,Consolas,monospace;font-size:12.5px;white-space:nowrap}
  /* envoi 34 (03/12/2026) : listes de parcelles à la ligne ; sous-parties repliables, repliées par défaut */
  .ref.liste{white-space:normal;min-width:200px}
  details.sous-partie{border-top:1px solid var(--trait);margin-top:10px}
  details.sous-partie > summary{list-style:none;cursor:pointer;display:flex;align-items:baseline;gap:8px;padding:8px 2px}
  details.sous-partie > summary::-webkit-details-marker{display:none}
  details.sous-partie > summary::before{content:"▸";flex:none;color:var(--accent-texte);transition:transform .15s}
  details.sous-partie[open] > summary::before{transform:rotate(90deg)}
  details.sous-partie > summary > h3,details.sous-partie > summary > h4{margin:0 !important}
  details.sous-partie > summary:hover > h3,details.sous-partie > summary:hover > h4{text-decoration:underline}
  details.sous-partie > .sous-corps{padding:0 0 6px 18px}
  .tout-deplier{all:unset;cursor:pointer;font-size:12.5px;font-weight:600;color:var(--accent-texte);margin:6px 0 0;display:inline-block}
  .tout-deplier:hover{text-decoration:underline}
  details.sous-partie > summary .pastille{display:inline-block;padding:1px 8px;border-radius:999px;background:var(--bordeaux-clair);color:var(--accent-texte);font-size:12px;font-weight:600;white-space:nowrap}
  details.sous-partie > summary .pastille.alerte{background:var(--orange);color:#fff}
  details.sous-partie > summary .pastille.erreur{background:var(--carmin);color:#fff}
  .anneau{display:flex;flex-wrap:wrap;gap:18px 28px;align-items:center;margin:16px 0 4px;padding:16px;border:1px solid var(--trait);border-radius:12px;background:var(--papier)}
  .anneau svg{flex:none;width:190px;height:190px}.anneau ul{list-style:none;margin:0;padding:0;display:grid;gap:5px;min-width:220px;max-width:460px;flex:1}
  .anneau li{display:flex;align-items:center;gap:8px;font-size:14px}.anneau li i{flex:none;width:12px;height:12px;border-radius:3px}
  .anneau li b{margin-left:auto;font-variant-numeric:tabular-nums}.anneau li span.petit{min-width:72px;text-align:right}
  .anneau .titre-anneau{flex-basis:100%;margin:0;font-weight:600}
  .aoc{display:inline-block;margin:1px 4px 2px 0;padding:1px 8px;border-radius:999px;background:var(--bordeaux-clair);font-size:12px;white-space:nowrap}
  .ecart{color:var(--orange);font-weight:600}
  .grave{color:var(--carmin);font-weight:600}
  .aide{color:var(--gris);font-size:13px;margin:6px 0 0}
  .source-r{margin:8px 0 0}
  .source-r>summary{cursor:pointer;color:var(--gris);font-size:13px;width:max-content}
  .source-r>summary:hover{color:var(--texte)}
  .etat{margin-top:8px;font-size:13.5px}
  .etat.erreur{color:var(--carmin)}
  .explication{background:var(--bordeaux-clair);border-left:3px solid var(--bordeaux);padding:8px 12px;border-radius:6px;font-size:13.5px;margin-bottom:10px}
  ul.pieces{margin:6px 0 0;padding-left:20px}
  ul.pieces li{margin-bottom:6px}
  .barre{height:6px;background:var(--trait);border-radius:3px;overflow:hidden;margin-top:8px}
  .barre i{display:block;height:100%;background:var(--bordeaux);width:0}
  /* envoi 3 : plan */
  .carte{height:560px;border:1px solid var(--trait);border-radius:10px;overflow:hidden;background:var(--bordeaux-clair)}
  /* envoi 118 (07/12/2026, JFD : « change la couleur des parcelles à vérifier, avec les délimitations en orange ça se confond » : contour bleu cyan) ; la carte passait PAR-DESSUS l'en-tête collé en haut (fil, nom, « Actions du dossier ») quand on fait défiler ; elle reste désormais dessous */
  .carte{position:relative;z-index:0;isolation:isolate}
  .legende{display:flex;flex-wrap:wrap;gap:6px 16px;margin:10px 0 4px;font-size:13px}
  .legende span{display:inline-flex;align-items:center;gap:6px}
  .legende i{display:inline-block;width:18px;height:12px;border-radius:2px;border:2px solid}
  select{padding:9px 10px;border:1px solid var(--trait);border-radius:10px;background:var(--papier);color:inherit;font:inherit}
  .titre-impression{display:none}
  @media (max-width:760px){.carte{height:420px}}
  @media print{
    body.impression-plan header,body.impression-plan .tete,body.impression-plan #v1,body.impression-plan #v2,
    body.impression-plan .onglets,body.impression-plan #etat-analyse,body.impression-plan [data-panneau]:not([data-panneau="plan"]),
    body.impression-plan .pas-imprime{display:none !important}
    body.impression-plan{background:#fff;color:#000}
    body.impression-plan main{max-width:none;padding:0}
    body.impression-plan section{border:0;padding:0}
    body.impression-plan .titre-impression{display:block;font:600 16px Georgia,serif;margin:0 0 6px}
    body.impression-plan .carte{height:170mm;border:1px solid #999}
    @page{size:A4 landscape;margin:10mm}
  }
  [hidden]{display:none !important}
  /* envoi 4 : boîte de choix des fonds du plan lisible en thème sombre */
  .leaflet-control-layers{background:#fff !important;color:#1E1418 !important;border-radius:8px !important}
  .leaflet-control-layers label,.leaflet-control-layers span{color:#1E1418 !important;font-size:13px}
  /* envoi 128 (JFD, 07/12/2026 : « on ne voit aucun texte ») : la règle générale des blocs « section » de la page peignait en sombre
     la liste du sélecteur de fonds de la carte ; elle est neutralisée ici. La légende passe sur la carte, en haut à droite. */
  .leaflet-control-layers section{background:transparent !important;border:0 !important;border-radius:0 !important;padding:0 !important;margin:0 !important}
  .leaflet-control-layers{padding:8px 12px !important;box-shadow:0 2px 8px rgba(0,0,0,.35) !important;border:0 !important}
  .leaflet-control.legende-carte{background:rgba(255,255,255,.94);color:#1E1418;border-radius:8px;padding:8px 12px;box-shadow:0 2px 8px rgba(0,0,0,.35);
    display:flex;flex-direction:column;gap:4px;margin:0 10px 0 0;font-size:12.5px;max-width:250px;clear:right}
  .leaflet-control.legende-carte span{display:flex;align-items:center;gap:7px;color:#1E1418;line-height:1.3}
  .leaflet-control.legende-carte i{flex:none}
  .leaflet-popup-content{color:#1E1418}
  /* ---------- envoi 74 (07/12/2026) : onglet Synthèse — barre du dossier, pièces qu'on n'a pas encore, sept familles ---------- */
  .syn-barre{display:flex;flex-wrap:wrap;align-items:center;gap:16px 24px;background:var(--papier);border:1px solid var(--trait);border-bottom:3px solid var(--bordeaux);border-radius:12px;padding:16px 22px;margin:4px 0 16px}
  .syn-anneau{display:flex;align-items:center;gap:12px;flex:none}
  .syn-anneau svg{width:76px;height:76px;flex:none}
  .syn-anneau small{font-size:12.5px;line-height:1.35;color:var(--gris)}
  .syn-soc{flex:1 1 260px;min-width:0}
  .syn-soc b{display:block;font:400 24px/1.15 Georgia,"Times New Roman",serif;color:var(--texte)}
  .syn-soc span{font-size:13px;color:var(--gris)}
  .syn-barre .chiffres{flex:1 1 100%;display:flex;flex-wrap:wrap;gap:12px 0;border-top:1px solid var(--trait);padding-top:14px}
  .syn-barre .chiffres:empty{display:none}
  .syn-barre .chiffre{background:none;border-radius:0;padding:0 20px;border-left:1px solid var(--trait);flex:1 1 150px;min-width:0}
  .syn-barre .chiffre:first-child{border-left:0;padding-left:0}
  .syn-barre .chiffre b{font:400 22px/1.15 Georgia,"Times New Roman",serif;color:var(--texte)}
  .syn-grille{display:grid;grid-template-columns:minmax(0,1fr);gap:16px;align-items:start}   /* envoi 127 : une seule colonne, les pièces d'abord */
  #voyants .fam-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:0 22px}
  #voyants .fam{border-bottom:1px solid var(--trait)}
  #voyants .fam.vise{outline:2px solid var(--vc);outline-offset:4px;border-radius:6px}
  .syn-fams{display:flex;flex-wrap:wrap;gap:6px;flex:1 1 100%;max-width:100%}
  .syn-fams button{display:inline-flex;align-items:center;gap:6px;font:inherit;font-size:12.5px;color:var(--texte);background:none;border:1px solid var(--trait);border-radius:999px;padding:4px 10px 4px 7px;cursor:pointer}
  .syn-fams button:hover{border-color:var(--vc)}
  .syn-fams .v-rond{width:11px;height:11px;border-radius:50%;background:var(--vc);flex:none}
  /* envoi 142 (07/12/2026, JFD « ok ») : nombre d'alertes dans la pastille ; famille sans alerte en gris */
  .syn-fams .nb{font-size:11px;font-weight:700;min-width:17px;height:17px;line-height:17px;text-align:center;border-radius:999px;background:var(--vc);color:#fff;padding:0 5px;margin-left:2px}
  .syn-fams button.sans{--vc:#A3A9AF;color:var(--gris,#7A8088);border-style:dashed}
  @media (max-width:860px){.syn-grille{grid-template-columns:minmax(0,1fr)}}
  .syn-carte{background:var(--papier);border:1px solid var(--trait);border-radius:12px;padding:16px 18px}
  .syn-t{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin:0 0 10px;font:400 20px/1.2 Georgia,"Times New Roman",serif;color:var(--accent-texte)}
  .syn-t small{font:400 13px "Segoe UI",system-ui,sans-serif;color:var(--gris)}
  .syn-l{list-style:none;margin:0;padding:0;display:grid;gap:5px}
  .syn-l li{display:flex;align-items:center;justify-content:space-between;gap:14px;min-height:44px;padding:6px 12px;border-radius:8px}
  .syn-l .sp-t{font-weight:600;font-size:14px;line-height:1.35;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-width:0}
  .syn-l .sp-f{display:flex;align-items:center;gap:10px;flex:none;max-width:52%}
  .syn-l .sp-n{font-size:12.5px;text-align:right}
  .syn-l li.jaune{background:rgba(224,185,58,.2)}.syn-l li.orange{background:rgba(229,138,60,.24)}.syn-l li.rouge{background:rgba(214,69,80,.24)}
  .sp-b{all:unset;box-sizing:border-box;cursor:pointer;display:inline-flex;align-items:center;gap:6px;min-height:36px;padding:0 12px;border:1px solid var(--gris);border-radius:8px;color:var(--accent-texte);font-size:13px;font-weight:600;white-space:nowrap}
  .sp-b:hover{background:var(--bordeaux-clair)}.sp-b:focus-visible{outline:2px solid var(--bordeaux);outline-offset:2px}
  .syn-leg{display:flex;flex-wrap:wrap;gap:6px 16px;margin-top:10px;font-size:12.5px;color:var(--gris)}
  .syn-leg i{display:inline-block;width:13px;height:13px;border-radius:4px;margin-right:6px;vertical-align:-2px}
  .fam{display:flex;gap:12px;align-items:flex-start;padding:10px 0;border-bottom:1px solid var(--trait)}
  .fam:last-of-type{border-bottom:0}
  .fam .v-rond{width:14px;height:14px;border-radius:50%;background:var(--vc);flex:none;margin-top:4px}
  .fam-c{flex:1;min-width:0}
  .fam-c b{font-size:14.5px}
  .fam-c p{margin:2px 0 0;font-size:13px;line-height:1.4;color:var(--gris)}
  .fam-c details{margin-top:4px;font-size:12.5px}
  .fam-c summary{cursor:pointer;color:var(--accent-texte)}
  .fam-c .v-l{margin:4px 0 0;padding-left:0;list-style:none}
  .fam-niv{font-size:12px;font-weight:600;letter-spacing:1px;text-transform:uppercase;color:var(--texte);flex:none;margin-top:3px}
  .accord{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px 18px;background:var(--papier);border:1px solid var(--trait);border-left:4px solid #C99A00;border-radius:10px;padding:10px 16px;margin:0 0 12px;font-size:14px}
  .accord.fait{border-left-color:var(--vert)}
  /* envoi 89 : l'accord Google est un interrupteur toujours visible (rouge éteint, vert allumé) */
  .accord{justify-content:flex-start}
  .accord.manque{border-left-color:var(--carmin)}
  .inter{flex:none;position:relative;width:54px;height:28px;border-radius:14px;border:0;padding:0;cursor:pointer;background:var(--carmin);transition:background .2s}
  .inter::after{content:"";position:absolute;top:3px;left:3px;width:22px;height:22px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.35);transition:left .2s}
  .inter[aria-checked="true"]{background:var(--vert);cursor:default}
  .inter[aria-checked="true"]::after{left:29px}
  .inter.attente{background:var(--gris);cursor:wait}
  .accord .inter-etat{font-weight:700;min-width:44px}
  .accord.manque .inter-etat{color:var(--carmin)}.accord.fait .inter-etat{color:var(--vert)}
  /* envoi 93 : le périmètre de l'analyse (vignes seules / tout le patrimoine foncier) est un interrupteur en tête, à côté de l'accord Google */
  .reglages{display:flex;flex-wrap:wrap;align-items:stretch;gap:10px 12px;margin:0 0 12px}
  .reglages .accord{margin:0}
  .reglages #accord-google{flex:1 1 420px}
  .reglages #accord-texte{flex:1 1 240px}
  .accord.perimetre{flex:none;flex-wrap:nowrap;gap:10px;border-left-color:var(--gris)}
  .accord.perimetre.tout{border-left-color:var(--vert)}
  .inter.choix{background:var(--gris);cursor:pointer}
  .inter.choix[aria-checked="true"]{background:var(--vert);cursor:pointer}
  .perimetre .cote{color:var(--gris);cursor:pointer;user-select:none}
  .perimetre .cote.actif{color:var(--texte);font-weight:700}
  .perimetre .per-note{flex-basis:100%;font-size:12.5px;color:var(--orange)}
  @media (max-width:560px){.accord.perimetre{flex:1 1 100%;flex-wrap:wrap}}
  .fil-manque{font-weight:700}
  /* envoi 94 : fiche d'ouverture, alertes, compteur de justificatifs, journal, clauses */
  .e94-fiche{flex-basis:100%;display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center;font-size:13px;color:var(--gris)}
  .e94-fiche b{color:var(--texte)}
  .fiche-sous{margin:0 0 14px;padding:12px 16px;border:1px solid var(--bordeaux);border-radius:12px;background:var(--papier)}
  .fiche-sous::before{content:"Fiche du dossier";display:block;font:400 17px/1.3 Georgia,"Times New Roman",serif;color:var(--texte);margin:0 0 8px}
  .e94-fiche input,.e94-fiche select,.e94-ouv input,.e94-ouv select{font:inherit;font-size:13.5px;padding:6px 8px;border:1px solid var(--trait);border-radius:8px;background:var(--papier);color:var(--texte)}
  .e94-ouv{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:8px}
  .e94-ouv label{display:flex;flex-direction:column;gap:3px;font-size:12.5px;color:var(--gris)}
  .e94-lien{background:none;border:0;padding:0;font:inherit;color:var(--accent-texte);text-decoration:underline;cursor:pointer}
  .e94-alerte{border:1px solid var(--trait);border-left:4px solid var(--orange);border-radius:10px;background:var(--papier);padding:9px 14px;margin:0 0 10px;font-size:14px}
  .e94-alerte.grave{border-left-color:var(--carmin)}.e94-alerte.grave b{color:var(--carmin)}
  .e94-cpt{display:flex;gap:14px;align-items:center;flex-wrap:wrap}
  .e94-cpt svg{flex:none}
  .e94-leg{font-size:13px;line-height:1.6}
  .e94-leg i{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:5px}
  .e94-liste{list-style:none;margin:8px 0 0;padding:0;font-size:13.5px}
  .e94-liste li{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:baseline;padding:5px 0;border-top:1px dotted var(--trait)}
  .e94-liste li .lib{flex:1 1 260px;min-width:0}
  .e94-liste small{display:block;color:var(--gris)}
  .e94-motif{flex-basis:100%;display:flex;gap:6px}
  .e94-motif input{flex:1;min-width:0;font:inherit;font-size:13px;padding:5px 8px;border:1px solid var(--trait);border-radius:8px;background:var(--papier);color:var(--texte)}
  .e94-bloc{margin-top:14px}
  .e94-bloc pre{white-space:pre-wrap;font:12.5px/1.5 ui-monospace,Consolas,monospace;background:var(--fond);border:1px solid var(--trait);border-radius:8px;padding:8px 10px;margin:6px 0 0;max-height:260px;overflow:auto}
  .e94-j{width:100%;border-collapse:collapse;font-size:13px}.e94-j td{border-top:1px dotted var(--trait);padding:4px 6px;vertical-align:top}
  .hist-pastilles .p-delai{background:var(--carmin)}.hist-pastilles .p-delai.j15{background:#B25F00}
  @media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .v-canard{--vc:#45B8B0}:root:not([data-theme="light"]) .v-jaune{--vc:#E0B93A}:root:not([data-theme="light"]) .v-orange{--vc:#E58A3C}:root:not([data-theme="light"]) .v-carmin{--vc:#E4607A}}
  :root[data-theme="dark"] .v-canard{--vc:#45B8B0}:root[data-theme="dark"] .v-jaune{--vc:#E0B93A}:root[data-theme="dark"] .v-orange{--vc:#E58A3C}:root[data-theme="dark"] .v-carmin{--vc:#E4607A}
</style>
<!-- envoi 74 (07/12/2026, arbitrages JFD du 06/12 et choix « B avec l’anneau » du 07/12) : onglet Synthèse refondu (barre du
     dossier avec anneau des pièces reçues, pièces qu’on n’a pas encore à gauche, sept familles à droite ; le reste dans les
     onglets Parcelles et Groupe), couleurs ardoise (bordeaux réduit à un filet, plus de rose pâle), filiation : mention
     « Information manquante », onglet gardé dans les versions, tableau dans le rapport de l’étude. -->
<!-- envoi 77 (07/12/2026, JFD : « mets l'accord pour Google en accueil, en haut, qu'on le lance dès qu'on arrive ») : à l'arrivée,
     VITIS vérifie en silence l'accord Google auprès du relais ; s'il manque, un bandeau en tête de page propose de le donner.
     L'accord donné dans la petite fenêtre est gardé par le relais tant que la page reste ouverte. -->
<!-- envoi 75 (07/12/2026) : HISTO est interrogé PAR LE RELAIS (histo-sand /relais.html), arbitrage du 21/10/2026 : le client
     Google de l'étude est plein, VITIS ne s'y déclare pas. Le client GSI et acces.js de l'envoi 73 ne sont plus chargés. -->
</head>
<body>
<!-- envoi 86 : voile d'accès. VITIS ne s'affiche qu'une fois la personne reconnue par CARNET et son droit sur VITIS vérifié. -->
<div id="acces-voile"><div class="acces-carte" id="acces-carte"><h2>VITIS</h2><p class="acces-msg">Vérification de votre accès…</p></div></div>
<header>
  <div class="marque" aria-label="FIDAL Notaires"><span class="fidal">FIDAL</span><span class="oblique">/</span><span class="notaires">NOTAIRES</span></div>
  <div class="titre"><h1>VITIS</h1><p>Audit du patrimoine viticole</p></div>
  <svg class="picto" viewBox="0 0 44 52" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
    <path d="M22 13V5c0-2 1.5-3 3.5-3"/><path d="M23 7c3-4 10-4 14-1-3 4-9 5-14 1z"/>
    <circle cx="13" cy="18" r="5"/><circle cx="23" cy="18" r="5"/><circle cx="33" cy="18" r="5"/>
    <circle cx="18" cy="27" r="5"/><circle cx="28" cy="27" r="5"/>
    <circle cx="23" cy="36" r="5"/><circle cx="23" cy="45" r="4.5" opacity=".7"/>
  </svg>
</header>
<main>
  <div class="reglages">
  <div class="accord" id="accord-google" role="status"><button type="button" class="inter attente" id="b-accord-google" role="switch" aria-checked="false" aria-label="Accord Google" title="Accord Google pour la lecture de la filiation cadastrale"></button><span class="inter-etat" id="accord-etat">…</span><span id="accord-texte">Accord Google (lecture de la filiation cadastrale) : vérification en cours…</span><button type="button" class="b" id="b-accord-go" hidden>Activer l’accord Google</button></div>
  <div class="accord perimetre tout" id="perimetre" hidden title="Périmètre de l’analyse : par principe tout le patrimoine foncier de la société ; à défaut, les seules parcelles en nature de vigne"><span class="cote" id="per-vignes">Vignes seules</span><button type="button" class="inter choix" id="b-perimetre" role="switch" aria-checked="true" aria-label="Analyser tout le patrimoine foncier"></button><span class="cote actif" id="per-tout">Tout le patrimoine foncier</span><input type="checkbox" id="vignes-seules" hidden><span class="per-note" id="per-note" hidden>Relancez l’analyse pour appliquer ce périmètre.</span></div>
  </div>
  <div class="tete">
    <nav class="etapes" aria-label="Fil du dossier">
      <button class="etape active" data-etape="1" title="Revenir à la liste des dossiers et à la recherche d’une société">Dossiers</button>
      <span class="fleche fil-suite" hidden>›</span><span class="fil-nom fil-suite" id="fil-nom" hidden></span>
      <span class="fleche fil-suite" hidden>›</span>
      <span class="fil-vues fil-suite" hidden><button class="etape" data-etape="2">Parcelles</button><span class="barre" aria-hidden="true">|</span><button class="etape" data-etape="3">Analyse</button></span>
    </nav>
    <div class="qui" id="qui" hidden>
      <div class="nom" id="qui-societe"></div>
      <div class="e94-fiche" id="e94-fiche" hidden></div>
      <button type="button" class="b" id="b-analyser" disabled>Analyser les appellations et les surfaces</button>
      <button type="button" class="b second" id="b-excel" hidden title="Classeur Excel : parcelles, supposées louées, locaux, pièces, justificatifs, journal">Excel</button>
      <button type="button" class="b second" id="b-zip" hidden title="Archive du dossier : classeur Excel, rapport Word s’il peut sortir, lectures des pièces, journal">Dossier (ZIP)</button>
      <button type="button" class="b second" id="b-rapport" hidden title="Rapport d’audit Word (charte FIDAL, bleu nuit)">Rapport Word</button>
      <button type="button" class="b second" id="b-rapport-en" hidden title="Même rapport d’audit, en anglais, avec l’executive summary en tête">Rapport en anglais</button>
      <button type="button" class="b second" id="b-note" hidden title="Note express — note interne (Word) : synthèse, fourchette de valeur, toutes les alertes, pièces demandées et à demander ; conservée dans le dossier">Note interne</button>
      <button type="button" class="b second" id="b-client" hidden title="Note express — note client (PDF) : en-tête de l’étude, références du notaire sans signature, risques élevés seulement en points à vérifier, sans fourchette de valeur ; conservée dans le dossier, chaque tirage inscrit">Note client</button>
    </div>
    <div class="barre" hidden id="barre"><i></i></div>
    <div class="plans-prod pas-imprime" id="plans-prod" hidden aria-live="polite"><div class="pp-t"><b>Plans colorisés A3</b><span id="plans-prod-n"></span><button type="button" id="plans-prod-stop" title="Arrêter la production ; les plans déjà faits sont gardés">Arrêter</button></div><div class="pp-s" id="plans-prod-s"></div><div class="pp-c" id="plans-prod-c"></div></div>
    <div class="encours" id="encours" hidden aria-live="polite"><svg class="verre" viewBox="0 -12 134 96" aria-hidden="true"><!-- envoi 100 (07/12/2026, JFD : « ça ne fait pas réaliste, je veux du vin qui coule depuis la bouteille », puis « revois la taille de la bouteille pour qu'elle corresponde à la taille du verre, on n'est pas obligé de voir toute la bouteille ») : bouteille bordelaise penchée, à l'échelle du verre et coupée par le cadre, filet de vin plein qui tombe en arc dans le verre, remous au point de chute ; à la fin, sans erreur, la bouteille se retire et deux verres trinquent. Envoi 102 : à 50 % la bouteille passe au second verre, qui se remplit à son tour ; les deux verres pleins trinquent. --><defs><clipPath id="coupe-vin"><path d="M10 3C7.2 9.5 5.4 14.8 7.4 20.2 9.4 25.6 14.4 28.6 20 28.6S30.6 25.6 32.6 20.2C34.6 14.8 32.8 9.5 30 3Z"/></clipPath><linearGradient id="robe-vin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--robe-haut)"/><stop offset="1" style="stop-color:var(--robe-bas)"/></linearGradient><linearGradient id="verre-bouteille" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2E5C45"/><stop offset=".45" stop-color="#143325"/><stop offset="1" stop-color="#081A12"/></linearGradient></defs><g class="verseur"><g class="filet"><path class="filet-vin" d="M67.3 14.8C74.5 15.4 79.5 20 79.7 31V51H76.5V31C76.3 25.2 72.2 21.6 64.7 19.7Z"/><path class="filet-reflet" d="M67 16.6C73.6 17.6 78 21.6 78.2 31V50" fill="none" stroke="#fff" stroke-width=".7" stroke-linecap="round"/></g><g transform="translate(66 17) rotate(28) scale(1.7)"><g class="bouteille"><path class="bt-corps" d="M.6-2.3H-1.4V-1.9H-12.5C-15.5-1.9-16.4-6.2-20.4-6.2H-44Q-46.6-6.2-46.6-3.6V3.6Q-46.6 6.2-44 6.2H-20.4C-16.4 6.2-15.5 1.9-12.5 1.9H-1.4V2.3H.6Z" fill="url(#verre-bouteille)"/><path class="bt-reflet" d="M-43.6-4.3H-21C-17.8-4.3-16.4-.9-13-.9H-2.2" fill="none" stroke="#fff" stroke-width=".9" stroke-linecap="round"/><rect class="bt-capsule" x="-9.5" y="-1.95" width="8.2" height="3.9"/><rect class="bt-etiquette" x="-41" y="-6.2" width="16" height="12.4"/><path d="M-37.5-3.2v6.4M-34.6-2.4v4.8M-31.6-3.2v6.4M-28.6-2v4" stroke="#6E1F30" stroke-width=".7" fill="none"/></g></g></g><g transform="translate(60 24) scale(.95)"><g class="v1"><path class="buvant" d="M10 3C7.2 9.5 5.4 14.8 7.4 20.2 9.4 25.6 14.4 28.6 20 28.6S30.6 25.6 32.6 20.2C34.6 14.8 32.8 9.5 30 3Z"/><g clip-path="url(#coupe-vin)"><g id="vin" transform="translate(0 24)"><path class="vague" d="M0 6q5-2.4 10 0t10 0 10 0 10 0 10 0 10 0V40H0z" fill="url(#robe-vin)"/><ellipse class="remous" cx="19" cy="6" rx="3.6" ry="1" fill="none" stroke="#fff" stroke-width=".6"/><circle class="goutte" cx="22.4" cy="4.6" r=".8" fill="#fff"/></g></g><path class="contour" d="M10 3C7.2 9.5 5.4 14.8 7.4 20.2 9.4 25.6 14.4 28.6 20 28.6S30.6 25.6 32.6 20.2C34.6 14.8 32.8 9.5 30 3Z" fill="none" stroke-width="1.6" stroke-linejoin="round"/><path class="reflet" d="M11.6 7.5C9.9 12.4 9.3 16.2 10.6 19.6" fill="none" stroke-width="1.3" stroke-linecap="round"/><path class="contour" d="M20 28.6V46.4" fill="none" stroke-width="1.6" stroke-linecap="round"/><ellipse class="contour" cx="20" cy="48.6" rx="9.6" ry="2.3" fill="none" stroke-width="1.6"/></g></g><g transform="translate(94 24) scale(.95)"><g class="v2"><path class="buvant" d="M10 3C7.2 9.5 5.4 14.8 7.4 20.2 9.4 25.6 14.4 28.6 20 28.6S30.6 25.6 32.6 20.2C34.6 14.8 32.8 9.5 30 3Z"/><g clip-path="url(#coupe-vin)"><g id="vin2" transform="translate(0 24)"><path class="vague" d="M0 6q5-2.4 10 0t10 0 10 0 10 0 10 0 10 0V40H0z" fill="url(#robe-vin)"/><ellipse class="remous" cx="19" cy="6" rx="3.6" ry="1" fill="none" stroke="#fff" stroke-width=".6"/><circle class="goutte" cx="22.4" cy="4.6" r=".8" fill="#fff"/></g></g><path class="contour" d="M10 3C7.2 9.5 5.4 14.8 7.4 20.2 9.4 25.6 14.4 28.6 20 28.6S30.6 25.6 32.6 20.2C34.6 14.8 32.8 9.5 30 3Z" fill="none" stroke-width="1.6" stroke-linejoin="round"/><path class="reflet" d="M11.6 7.5C9.9 12.4 9.3 16.2 10.6 19.6" fill="none" stroke-width="1.3" stroke-linecap="round"/><path class="contour" d="M20 28.6V46.4" fill="none" stroke-width="1.6" stroke-linecap="round"/><ellipse class="contour" cx="20" cy="48.6" rx="9.6" ry="2.3" fill="none" stroke-width="1.6"/></g></g><g class="eclat" fill="none" stroke-width="1.4" stroke-linecap="round"><path d="M96.2 20v-6.5M90.6 22.4l-4.2-4.2M101.8 22.4l4.2-4.2"/></g></svg><span id="encours-texte"></span><span class="pastilles"><button type="button" class="risques-b" id="encours-risques" title="Ouvrir l’onglet Protections, où se trouvent le rapport et les états des risques"></button><button type="button" class="risques-b" id="encours-plans" hidden title="Plans colorisés A3 : ouvrir l’onglet Plans"></button></span><button type="button" class="risques-b" id="encours-controle" title="Contrôle : toutes les pièces déposées ont-elles été lues, enregistrées, et reprises dans la dernière version du dossier ?">Vérifier les pièces du dossier</button><span class="cases" id="encours-cases" aria-hidden="true"></span><span class="jauge" aria-hidden="true"><i id="encours-jauge"></i></span><span class="pct" id="encours-pct"></span><span class="reste" id="encours-reste"></span><details class="durees" id="encours-durees" hidden><summary>Durée de chaque étape</summary><div id="encours-durees-l"></div></details></div>
    <div class="pendant" id="pendant" aria-label="Actions du dossier"><span class="pendant-t"><span class="pt-pendant">Pendant ce temps</span><span class="pt-fini">Actions du dossier</span></span><div class="pendant-g"><span class="pendant-s">Pièces</span><button type="button" class="premier" data-pendant="demandes" title="Ouvre l’onglet Demande de pièces : attribuer chaque pièce à un destinataire et générer les courriels">Faire les demandes de pièces</button><button type="button" data-pendant="depot" title="Choisir les PDF reçus : VITIS les lit et marque les pièces reçues">Déposer des pièces reçues</button></div><div class="pendant-g"><span class="pendant-s">Dossier</span><button type="button" data-pendant="contacts" title="Coordonnées du client, de l’avocat, du notaire et du collaborateur, dans l’onglet Demande de pièces">Compléter les informations relatives aux membres du dossier</button><button type="button" data-pendant="fiche" title="N° Kivia, opération envisagée, délai de l’audit, signature prévue">Vérifier la fiche du dossier</button><button type="button" data-pendant="journal" title="Ce qui a été fait sur ce dossier, et par qui">Consulter le journal du dossier</button></div></div>
  </div>
  <!-- envoi 114 (07/12/2026, JFD) : quand on ouvre la fiche du dossier depuis « Pendant ce temps », sa saisie vient ici, juste sous le bandeau -->
  <div class="fiche-sous" id="fiche-sous" hidden></div>

  <!-- ① Société -->
  <section id="v1">
    <div class="accueil">
    <aside class="hist">
      <div class="hist-t">Historique des dossiers</div>
      <p class="aide" id="listes-aide" hidden></p>
      <div class="ligne" style="justify-content:flex-end;margin:0 0 6px"><button type="button" class="b second" id="b-reunion" title="Note du point d’équipe : une liste par dossier, pièces en attente depuis moins ou plus de quinze jours, alertes de délai">Note de réunion</button></div>
      <div class="hist-filtres"><input type="search" id="hist-q" placeholder="Filtrer : société, SIREN, n° Kivia" aria-label="Filtrer les dossiers"><select id="hist-notaire" aria-label="Filtrer par notaire"><option value="">Tous les notaires</option></select></div>
      <div id="historique"></div>
    </aside>
    <div class="centre">
    <div class="centre-t">Nouveau dossier</div>
    <form id="f-recherche" class="ligne">
      <input type="text" id="q" placeholder="Nom de la société ou SIREN (dossiers existants proposés d’abord)" aria-label="Nom de la société ou SIREN" autocomplete="off">
      <button type="submit" class="b">Chercher</button>
    </form>
    <div class="societes" id="cartes-dossiers"></div>
    <div class="etat" id="etat-recherche" aria-live="polite"></div>
    <div class="societes" id="cartes"></div>
    <div class="nouveau" id="nouveau" hidden>
      <div class="dem-titre" id="nouveau-titre"></div>
      <fieldset class="contact"><legend>Notaire responsable du dossier</legend>
        <select id="nv-notaire" class="nv-choix" hidden aria-label="Notaire responsable du dossier"></select>
        <input type="text" id="nv-prenom" placeholder="Prénom"><input type="text" id="nv-nom" placeholder="Nom"><input type="email" id="nv-courriel" placeholder="Adresse électronique">
      </fieldset>
      <fieldset class="contact"><legend>Collaborateur du dossier</legend>
        <select id="nv-collab" class="nv-choix" hidden aria-label="Collaborateur du dossier"></select>
        <input type="text" id="nv-c-prenom" placeholder="Prénom"><input type="text" id="nv-c-nom" placeholder="Nom"><input type="email" id="nv-c-courriel" placeholder="Adresse électronique">
        <label class="petit" id="nv-c-sans-l"><input type="checkbox" id="nv-c-sans"> Sans collaborateur (les courriels prévus pour le collaborateur iront au notaire)</label>
      </fieldset>
      <fieldset class="contact"><legend>Références et calendrier</legend>
        <div class="e94-ouv">
          <label>Numéro du dossier dans Kivia<input type="text" id="nv-kivia" maxlength="40" autocomplete="off"></label>
          <label>Opération envisagée<select id="nv-operation"></select></label>
          <label>Délai de l’audit<select id="nv-delai"></select></label>
          <label>Signature prévue (facultatif)<input type="date" id="nv-signature"></label>
        </div>
      </fieldset>
      <div class="nv-modes">
        <label class="nv-mode"><input type="radio" name="nv-mode" value="express"><span><b>Note express</b><small>Toutes les sources de l’audit, restitution courte : note interne (Word) et note client (PDF).</small></span></label>
        <label class="nv-mode"><input type="radio" name="nv-mode" value="audit" checked><span><b>Audit complet</b><small>Le parcours complet, rapport d’audit et demande de pièces.</small></span></label>
      </div>
      <div class="ligne"><button type="button" class="b" id="nv-ouvrir">Ouvrir le dossier</button><button type="button" class="b second" id="nv-annuler">Annuler</button></div>
      <p class="etat" id="etat-nouveau"></p>
    </div>
    </div>
    </div>
  </section>

  <!-- ② Parcelles -->
  <section id="v2" hidden>
    <h2 id="titre-parcelles">Parcelles détenues</h2>
    <div class="chiffres" id="chiffres-parcelles"></div>
    <div class="etat" id="etat-parcelles" aria-live="polite"></div>
    <!-- envoi 112 (07/12/2026, JFD) : la source est repliée sous le seul mot « Source » -->
    <details class="source-r" id="source-parcelles" hidden><summary>Source</summary><p class="aide" id="aide-parcelles"></p></details>
    <!-- envoi 98 (07/12/2026, JFD : « j'ai deux fois le même bouton ») : le second bouton d'analyse est retiré de l'écran ; celui de la barre du dossier suffit et reste visible en défilant -->
    <div class="ligne" hidden><button type="button" class="b" id="b-analyser-2" disabled>Analyser les appellations et les surfaces</button></div>
    <div class="versions" id="versions" hidden></div>
  </section>

  <!-- ③ Analyse -->
  <section id="v3" hidden>
    <h2>Analyse</h2>
    <div class="etat" id="etat-analyse" aria-live="polite"></div>
    <div class="controle" id="controle-pieces" hidden aria-live="polite"></div>
    <div class="onglets" role="tablist">
      <button class="onglet" role="tab" data-onglet="synthese" aria-selected="true">Synthèse</button>
      <button class="onglet" role="tab" data-onglet="parcelles" aria-selected="false">Parcelles<span class="pastille" id="n-parcelles">0</span></button>
      <button class="onglet" role="tab" data-onglet="valeur" aria-selected="false">Valorisation<span class="pastille" id="n-valeur">0</span></button>
      <button class="onglet" role="tab" data-onglet="ecarts" aria-selected="false">Écarts<span class="pastille" id="n-ecarts">0</span></button>
      <button class="onglet" role="tab" data-onglet="protections" aria-selected="false">Protections<span class="pastille" id="n-protections">0</span></button>
      <button class="onglet" role="tab" data-onglet="louees" aria-selected="false">Supposées louées<span class="pastille" id="n-louees">0</span></button>
      <button class="onglet" role="tab" data-onglet="plan" aria-selected="false">Plans</button>
      <button class="onglet" role="tab" data-onglet="urbanisme" aria-selected="false">Urbanisme<span class="pastille" id="n-urbanisme">0</span></button>
      <button class="onglet" role="tab" data-onglet="batiments" aria-selected="false">Bâtiments<span class="pastille" id="n-batiments">0</span></button>
      <button class="onglet" role="tab" data-onglet="filiation" aria-selected="false">Filiation<span class="pastille" id="n-filiation">0</span></button>
      <button class="onglet" role="tab" data-onglet="groupe" aria-selected="false">Groupe<span class="pastille" id="n-groupe">0</span></button>
      <button class="onglet" role="tab" data-onglet="cepages" aria-selected="false">Encépagement<span class="pastille" id="n-cepages">CVI</span></button>
      <button class="onglet" role="tab" data-onglet="pieces" aria-selected="false">Pièces à réclamer<span class="pastille" id="n-pieces">0</span></button>
      <button class="onglet" role="tab" data-onglet="demandes" aria-selected="false">Demande de pièces<span class="pastille" id="n-demandes">0</span></button>
    </div>

    <div data-panneau="synthese">
      <div id="e94-alertes"></div>
      <!-- envoi 74 : barre du dossier ; à gauche les pièces qu'on n'a pas encore ; à droite les sept familles -->
      <div class="syn-barre">
        <div class="syn-anneau" id="syn-anneau"></div>
        <div class="syn-soc" id="syn-soc"></div>
        <div class="syn-fams" id="syn-fams" hidden></div>
        <div class="chiffres" id="chiffres-synthese"></div>
      </div>
      <div class="depot" data-depot><div class="depot-t"><b>Pièces déposées</b><label class="b second" style="padding:8px 14px;border-radius:10px;border:1px solid var(--accent-texte);font-weight:600;color:var(--accent-texte)">Déposer des pièces<input type="file" class="f-depot" accept="application/pdf,.pdf,image/jpeg,image/png,.jpg,.jpeg,.png" multiple hidden></label><span class="aide">ou glissez les fichiers ici. <b>Formats acceptés : PDF</b> (y compris scannés) <b>et photos JPG ou PNG</b>, lus par lecture optique. Un document Word ou un tableur est à enregistrer d’abord en PDF. Les fichiers sont lus dans votre navigateur ; VITIS garde ce qu’il en tire, pas le fichier.</span><!-- envoi 123 (07/12/2026, JFD : « enlève la référence à CARNET » : plus de « liste CARNET » dans les membres du dossier) ; envoi 122 (07/12/2026, JFD : « je peux déposer que des pièces en PDF ? sinon il faudrait préciser les formats acceptés ») --></div><p class="etat depot-etat" aria-live="polite"></p><div class="depot-liste" data-detail="court"></div></div>
      <div class="syn-grille">
        <div class="syn-carte" id="syn-pieces"></div>
        <div class="syn-carte" id="e94-compteur" hidden></div>
        <div class="syn-carte" id="voyants" hidden></div>
      </div>
      <div class="e94-bloc" id="e94-clauses" hidden></div>
      <details class="e94-bloc" id="e94-journal"><summary>Journal du dossier</summary><div id="e94-journal-corps" class="aide">Ouvrez pour lire le journal.</div></details>
    </div>

    <div data-panneau="parcelles" hidden>
      <div class="explication">Pourquoi cette comparaison : la surface du cadastre, celle de la parcelle dessinée et celle déclarée en vigne au registre parcellaire graphique doivent concorder. Un écart peut signaler une vigne arrachée ou non plantée, une déclaration erronée, ou une parcelle exploitée en partie seulement. Le relevé du casier viticole, réclamé au client, permettra de trancher.</div>
      <!-- envoi 78 (JFD, 07/12/2026) : la répartition par appellation passe en tête de l'onglet, au-dessus de la liste des parcelles -->
      <div id="bloc-appellations">
      <h3>Répartition par appellation</h3>
      <div class="anneau" id="anneau-aoc" hidden></div>
      <p class="aide" style="margin-top:0">Surface des parcelles comprise dans l’aire de chaque appellation. Une parcelle relève souvent de plusieurs appellations emboîtées (régionale, sous-régionale, communale) : les surfaces ne s’additionnent pas d’une appellation à l’autre.</p>
      <div class="defile"><table id="t-aoc" style="min-width:480px"><thead><tr><th>Appellation</th><th class="n">Parcelles</th><th class="n">Surface comprise (ha)</th></tr></thead><tbody></tbody></table></div>
      <p class="aide">Source des appellations : délimitation parcellaire des AOC viticoles de l’INAO (Licence ouverte), donnée à titre informatif. Les délimitations opposables sont celles des plans de l’INAO ; toutes les appellations ne sont pas encore numérisées.</p>
      </div>
      <div class="ligne" style="justify-content:flex-end;margin-bottom:6px"><button type="button" class="b second" id="b-export">Exporter le tableau</button></div>
      <div class="defile"><table id="t-parcelles"><thead><tr><th>Parcelle</th><th>Commune</th><th class="n">Cadastre (m²)</th><th class="n">Dessinée (m²)</th><th class="n">Vigne au registre (m²)</th><th>Appellations (part de la parcelle)</th><th class="n">Hors appellation (m²)</th></tr></thead><tbody></tbody></table></div>
      <p class="aide" id="aide-rpg"></p>
    </div>

    <div data-panneau="valeur" hidden>
      <div class="explication">Fourchette indicative, parcelle par parcelle, tirée du barème indicatif de la valeur vénale des vignes en 2025 (décision du 10 août 2026, Journal officiel du 19 août 2026, tableau 4 ; sources Groupe Safer et Agreste). Pour chaque parcelle : l’appellation du barème la mieux valorisée parmi celles qui la couvrent, appliquée à la surface en vigne (relevé du casier viticole s’il est déposé, sinon contenance des parcelles en nature de vigne au cadastre ; le registre parcellaire, limité aux exploitants qui demandent les aides de la PAC, n’est pas retenu), dans la limite de la surface comprise dans cette appellation. Minimum et maximum du barème seulement, sans valeur moyenne. Élément d’appréciation, non une estimation : l’âge des vignes, l’encépagement et l’état du vignoble (casier viticole) pèsent sur la valeur réelle.</div>
      <div class="etat" id="etat-valeur" aria-live="polite"></div>
      <div class="chiffres" id="chiffres-valeur" style="margin:10px 0"></div>
      <h3>Par appellation retenue</h3>
      <div class="defile"><table id="t-valeur-aoc" style="min-width:560px"><thead><tr><th>Appellation retenue (ligne du barème)</th><th class="n">Parcelles</th><th class="n">Vigne évaluée (ha)</th><th class="n">Bas (€)</th><th class="n">Haut (€)</th></tr></thead><tbody></tbody></table></div>
      <h3>Parcelle par parcelle</h3>
      <div class="defile"><table id="t-valeur"><thead><tr><th>Parcelle</th><th>Commune</th><th>Appellation retenue</th><th class="n">Vigne évaluée (m²)</th><th class="n">Barème (k€/ha)</th><th class="n">Bas (€)</th><th class="n">Haut (€)</th></tr></thead><tbody></tbody></table></div>
      <p class="aide" id="aide-valeur"></p>
      <h3>Barème des terres : parcelles non évaluées en vigne et supposées louées</h3>
      <div class="explication">Barème indicatif 2025 des terres labourables et prairies naturelles (même décision du 10 août 2026, tableaux 1 et 2), appliqué à la contenance cadastrale : aux parcelles détenues que le barème des vignes n’évalue pas (terres, prés, vignes non évaluées au barème des vignes, notamment absentes du relevé du casier, comptées comme terre nue), au tableau 1 des terres libres ; aux parcelles supposées louées, au tableau 2 des terres louées quand le département y figure, sinon au tableau 1, signalé. Les parcelles supposées louées ne sont pas détenues : leur valeur est donnée à titre d’information et n’entre pas dans le total de la société. Le barème est découpé par région agricole : choisissez ci-dessous la région agricole de chaque commune. Tant qu’aucune n’est choisie, la fourchette est celle du département entier (plus bas minimum et plus haut maximum de ses régions agricoles).</div>
      <div id="choix-regions" style="margin:10px 0;display:grid;gap:6px"></div>
      <div class="chiffres" id="chiffres-terres" style="margin:10px 0"></div>
      <div class="defile"><table id="t-terres"><thead><tr><th>Parcelle</th><th>Commune</th><th>Catégorie</th><th class="n">Contenance (m²)</th><th class="n">Barème (€/ha)</th><th class="n">Bas (€)</th><th class="n">Haut (€)</th></tr></thead><tbody></tbody></table></div>
      <p class="aide" id="aide-terres"></p>
      <h3>Ventes enregistrées (DVF) : historique des parcelles et ventes de vignes des communes</h3>
      <div class="explication">Demandes de valeurs foncières de la DGFiP (jeu « DVF géolocalisées », data.gouv.fr, Licence ouverte), fenêtre glissante de cinq ans (juillet 2021 à juin 2026). Deux lectures : les mutations qui ont porté sur une parcelle de la société ; les ventes de vignes nues (toutes les parcelles de la vente en nature de vigne, sans bâtiment) des communes du portefeuille, avec leur prix à l’hectare, à rapprocher du barème. Le fichier ne recense que les mutations publiées au service de la publicité foncière : une cession de parts ou d’actions de société n’y figure pas. Le prix d’une vente peut comprendre des éléments non fonciers (bâtiments, matériel, stocks) ; une vente portant aussi sur des parcelles d’autres communes paraît plus chère qu’elle n’est.</div>
      <div class="etat" id="etat-dvf" aria-live="polite"></div>
      <div class="chiffres" id="chiffres-dvf" style="margin:10px 0"></div>
      <h4 style="margin:12px 0 6px">Ventes de vignes nues, par commune</h4>
      <div class="defile"><table id="t-dvf-communes" style="min-width:600px"><thead><tr><th>Commune</th><th class="n">Ventes</th><th class="n">Surface vendue (ha)</th><th class="n">Prix à l’hectare : bas</th><th class="n">médian</th><th class="n">haut</th></tr></thead><tbody></tbody></table></div>
      <details style="margin-top:8px"><summary>Détail des ventes de vignes nues</summary>
        <div class="defile"><table id="t-dvf-ventes" style="min-width:640px"><thead><tr><th>Date</th><th>Commune</th><th class="n">Parcelles</th><th class="n">Surface (ha)</th><th class="n">Prix (€)</th><th class="n">€/ha</th><th>Observation</th></tr></thead><tbody></tbody></table></div>
      </details>
      <h4 style="margin:12px 0 6px">Mutations portant sur des parcelles de la société</h4>
      <div class="defile"><table id="t-dvf-historique" style="min-width:640px"><thead><tr><th>Date</th><th>Nature</th><th class="n">Valeur (€)</th><th class="n">Parcelles de la mutation</th><th>Parcelles de la société</th><th>Contenu</th></tr></thead><tbody></tbody></table></div>
      <p class="aide" id="aide-dvf"></p>
    </div>

    <div data-panneau="ecarts" hidden>
      <p class="aide" style="margin-top:0">Seules les parcelles à regarder : écart de plus de 5 % et de 100 m² entre le cadastre et la parcelle dessinée ; pour les parcelles en nature de vigne, vigne déclarée au registre (100 m² au moins) d’une surface différente de plus de 10 % et de 500 m², ou vigne hors appellation (l’absence au registre n’est pas retenue : il ne recense que les exploitants qui demandent les aides de la PAC) ; pour les autres, vigne déclarée au registre ; et les parcelles sans réponse.</p>
      <div class="chiffres" id="motifs-ecarts" style="margin:10px 0"></div>
      <p class="aide" id="filtre-ecarts" hidden></p>
      <div class="defile"><table id="t-ecarts"><thead><tr><th>Parcelle</th><th>Commune</th><th>Ce qui est à regarder</th><th class="n">Cadastre (m²)</th><th class="n">Dessinée (m²)</th><th class="n">Vigne au registre (m²)</th></tr></thead><tbody></tbody></table></div>
      <h3>Contrôle des surfaces : cadastre, dessin, casier viticole</h3>
      <div class="explication">Trois sources pour chaque parcelle détenue : la contenance du cadastre (fichier des propriétaires), la surface de la parcelle dessinée au plan cadastral et la surface plantée au relevé du casier viticole (CVI). Une surface plantée inférieure à la contenance est normale (tournières, chemins, bâtiments) ; une surface plantée supérieure ne l’est pas. Quand deux sources concordent, celle qui s’écarte est désignée ; sans relevé du casier, l’écart entre cadastre et dessin reste à départager. Quatrième source : la vigne déclarée au registre parcellaire, qui départage quand le casier n’est pas déposé ou ne porte pas la parcelle. Seuils : 5 % et 100 m² entre cadastre et dessin, 2 % et 100 m² au-delà de la contenance pour le casier ou le registre.</div>
      <div class="etat" id="etat-surfaces" aria-live="polite"></div>
      <div class="chiffres" id="chiffres-surfaces" style="margin:10px 0"></div>
      <div class="defile"><table id="t-surfaces" style="min-width:720px"><thead><tr><th>Parcelle</th><th>Commune</th><th class="n">Cadastre (m²)</th><th class="n">Dessinée (m²)</th><th class="n">Plantée au CVI (m²)</th><th class="n">Vigne au registre (m²)</th><th>Source qui s’écarte</th><th>Constat</th></tr></thead><tbody></tbody></table></div>
    </div>

    <div data-panneau="protections" hidden>
      <p class="aide" style="margin-top:0">Protections patrimoniales et environnementales qui touchent les parcelles analysées : Natura 2000, ZNIEFF, parcs, réserves naturelles, monuments historiques et leurs abords, sites inscrits ou classés. Faits relevés, sans conclusion. Les servitudes de monuments historiques et de sites ne ressortent que là où elles sont numérisées au Géoportail de l’urbanisme.</p>
      <div class="etat" id="etat-protections" aria-live="polite"></div>
      <div class="defile"><table id="t-protections" style="min-width:620px"><thead><tr><th>Protection</th><th>Nom</th><th class="n">Parcelles</th><th class="n">Surface touchée (ha)</th></tr></thead><tbody></tbody></table></div>
      <p class="aide" id="aide-protections"></p>
      <h3>État des risques (RISQUES)</h3>
      <div class="explication">Commande à RISQUES, l’outil d’état des risques de l’étude : un bien par commune, toutes les parcelles analysées de la commune, avec les quinze rubriques du rapport de synthèse (plans de prévention, sismicité, radon, sols pollués, installations classées, argiles, remontée de nappe, catastrophes naturelles…) et un état des risques par bien. Une parcelle dont les rubriques divergent du reste de sa commune est sortie en bien distinct. Le travail prend plusieurs minutes ; le rapport et les états des risques restent disponibles trente jours.</div>
      <div class="ligne" style="margin:8px 0;gap:10px;align-items:center"><button type="button" class="b second" id="b-risques">Commander l’état des risques</button><span class="etat" id="etat-risques" aria-live="polite"></span></div>
      <div id="resultat-risques"></div>
    </div>

    <div data-panneau="louees" hidden>
      <div class="explication">Pourquoi ce relevé : le registre parcellaire graphique est anonyme, mais une vigne déclarée d’un seul tenant l’est par un seul exploitant. Quand elle couvre à la fois des parcelles de la société et des parcelles qui ne sont pas à son nom, ces dernières sont exploitées par le même exploitant. Si la société exploite elle-même ses vignes, elles sont probablement prises à bail ou mises à disposition. Fait relevé, sans conclusion : les baux sont réclamés pour ces parcelles précises.</div>
      <div class="etat" id="etat-louees" aria-live="polite"></div>
      <div class="chiffres" id="chiffres-louees" style="margin:10px 0"></div>
      <div class="defile"><table id="t-louees"><thead><tr><th>Parcelle non détenue</th><th>Commune</th><th class="n">Contenance (m²)</th><th class="n">Vigne déclarée dessus (m²)</th><th>Déclarée d’un seul tenant avec</th><th>Titulaire au fichier (personnes morales)</th><th>Plan</th></tr></thead><tbody></tbody></table></div>
      <p class="aide" id="e94-titulaires"></p>
      <p class="aide" id="aide-louees">Ne ressortent que les vignes déclarées situées en partie sur les parcelles analysées. Une vigne louée séparée des parcelles de la société n’apparaît pas ici : le relevé du casier viticole la fera apparaître.</p>
    </div>

    <div data-panneau="urbanisme" hidden>
      <div class="explication">Urbanisme des parcelles analysées, relevé par URBA sur le Géoportail de l’urbanisme : document opposable (plan local d’urbanisme, carte communale ou règlement national), zone, zones d’aménagement concerté, servitudes d’utilité publique et prescriptions (espaces boisés classés, éléments de paysage protégés…). Pour un vignoble, la zone attendue est agricole (A) ; une zone constructible ou naturelle, une servitude ou une prescription sur une parcelle en vigne est à regarder, sauf la prescription qui protège le vignoble ou l’appellation (terrains en vigne, AOC), situation normale d’un vignoble, donnée pour mémoire. Faits relevés, sans conclusion : le certificat d’urbanisme fait foi.</div>
      <div class="etat" id="etat-urbanisme" aria-live="polite"></div>
      <div class="chiffres" id="chiffres-urbanisme" style="margin:10px 0"></div>
      <h3>Zones rencontrées</h3>
      <div class="defile"><table id="t-zones" style="min-width:520px"><thead><tr><th>Zone</th><th>Libellé</th><th class="n">Parcelles</th><th class="n">Dont en vigne</th></tr></thead><tbody></tbody></table></div>
      <h3>Parcelles à regarder</h3>
      <div class="defile"><table id="t-urbanisme"><thead><tr><th>Parcelle</th><th>Commune</th><th>Document</th><th>Zone</th><th>Servitudes et prescriptions</th><th>Ce qui est à regarder</th></tr></thead><tbody></tbody></table></div>
      <p class="aide">Source : URBA (Géoportail de l’urbanisme, interface cartographique de l’IGN). Seuls les documents numérisés au Géoportail y figurent.</p>
      <h3>Accès et enclavement</h3>
      <div class="explication">Indice tiré du plan cadastral, sans conclusion. Les voies publiques et la plupart des chemins ruraux ne sont pas des parcelles : ils apparaissent comme un espace non cadastré. VITIS regroupe les parcelles contiguës de la société en îlots et signale ceux qui ne bordent cet espace nulle part (moins de 6 m) : leur accès passe vraisemblablement par le fonds d’un voisin. Un ruisseau, un fossé ou un défaut de dessin peut faire croire à un accès ; un chemin d’exploitation cadastré peut faire croire à un enclavement. Les titres et la situation sur place font foi.</div>
      <div class="etat" id="etat-acces" aria-live="polite"></div>
      <div class="chiffres" id="chiffres-acces" style="margin:10px 0"></div>
      <div class="defile"><table id="t-acces" style="min-width:600px"><thead><tr><th>Îlot (parcelles de la société)</th><th>Commune</th><th class="n">Contenance (ha)</th><th class="n">Bordure non cadastrée</th><th>Voisins (parcelles de tiers)</th><th>Constat</th></tr></thead><tbody></tbody></table></div>
      <p class="aide" id="aide-acces"></p>
    </div>

    <div data-panneau="batiments" hidden>
      <div class="explication">Bâtiments et autorisations d’urbanisme, relevés par TRAVAUX sur les parcelles détenues en nature de sol (bâti) : autorisations de la base Sitadel depuis 2013 (permis de construire, d’aménager, de démolir, déclarations), emprise bâtie selon le plan cadastral et selon la BD TOPO de l’IGN. Mêmes règles que MARTEAU : un permis relevé appelle la déclaration d’achèvement et l’attestation de conformité ; un bâti sans autorisation relevée appelle les autorisations antérieures ; un bâti relevé par l’IGN dépassant de plus de 5 % l’emprise du plan cadastral est à regarder (construction ou extension que le cadastre ne porte pas) ; une emprise IGN inférieure au cadastre n’est pas signalée. La date d’apparition dans la base de l’IGN n’est pas une date de construction.</div>
      <div class="etat" id="etat-batiments" aria-live="polite"></div>
      <div class="ligne" style="margin:8px 0"><button type="button" class="b second" id="b-batiments-tout" hidden>Relever aussi les autres parcelles</button></div>
      <div class="defile"><table id="t-batiments"><thead><tr><th>Parcelle</th><th>Commune</th><th class="n">Bâti au cadastre (m²)</th><th class="n">Bâti IGN (m²)</th><th>Autorisations depuis 2013</th><th>Ce qui est à regarder</th></tr></thead><tbody></tbody></table></div>
      <h3 style="margin-top:18px">Locaux bâtis au nom de la société (fichier de la DGFiP)</h3>
      <div class="etat" id="e94-etat-locaux" aria-live="polite"></div>
      <div class="chiffres" id="e94-chiffres-locaux" style="margin:10px 0"></div>
      <div class="defile"><table id="e94-t-locaux"><thead><tr><th>Parcelle</th><th>Commune</th><th>Adresse</th><th class="n">Locaux</th><th>Bâtiment · entrée · niveau · porte</th><th>À regarder</th></tr></thead><tbody></tbody></table></div>
      <p class="aide">Source : REDPAR, fichier des locaux des personnes morales de la DGFiP. Ce fichier ne donne ni la surface ni la nature du local : il dit seulement qu’un local bâti existe, sur quelle parcelle et à quel titre.</p>
      <p class="aide">Source : TRAVAUX (base Sitadel par le portail Koumoul ; plan cadastral et BD TOPO de l’IGN). Sitadel ne remonte pas avant 2013.</p>
    </div>

    <div data-panneau="filiation" hidden>
      <div class="explication">Filiation cadastrale de chaque parcelle détenue, lue par HISTO dans les documents de filiation informatisés (DFI) de la DGFiP : de quel mouvement (division, réunion, remaniement, lotissement) la parcelle est issue, et jusqu’à quelle année la filiation remonte. Voyant vert : filiation trentenaire atteinte au cadastre. Voyant jaune : filiation arrêtée avant trente ans, commune non chargée ou parcelle introuvable. Une parcelle issue d’un mouvement cadastral dans les trente ans est signalée en jaune, et jamais plus : HISTO n’est qu’un appui, l’état hypothécaire fait foi. Le DFI ne porte ni contenance ancienne ni référence de publicité foncière.</div>
      <div class="etat" id="etat-filiation" aria-live="polite"></div>
      <div class="ligne" style="margin:8px 0"><button type="button" class="b second" id="b-filiation-connexion" hidden>Autoriser la lecture de la filiation (compte Google de l’étude)</button></div>
      <div class="chiffres" id="chiffres-filiation" style="margin:10px 0"></div>
      <div class="defile"><table id="t-filiation" style="min-width:760px"><thead><tr><th>Parcelle</th><th>Commune</th><th>Filiation</th><th class="n">Remonte jusqu’à</th><th>Mouvement dans les trente ans</th><th>Ce qui est à regarder</th></tr></thead><tbody></tbody></table></div>
      <p class="aide">Source : HISTO (documents de filiation informatisés de la DGFiP), appelé par son relais avec votre compte Google de l’étude. Une parcelle dont HISTO ne retrouve pas la filiation reste en jaune, avec la mention « Information manquante » : la recherche est à mener.</p>
    </div>

    <div data-panneau="groupe" hidden>
      <div class="explication">Organigramme reconstitué à partir de l’annuaire officiel des entreprises : on remonte de dirigeant personne morale en dirigeant personne morale (président de SAS, gérant…), puis on relève les sociétés que dirigent les sociétés de cette chaîne. Un dirigeant personne morale est un indice de contrôle, non une preuve de détention du capital. Le registre des bénéficiaires effectifs est d’accès restreint : il se réclame, avec les statuts et le registre des mouvements de titres.</div>
      <div class="etat" id="etat-groupe" aria-live="polite"></div>
      <h3>Remontée vers la société mère</h3>
      <div class="defile"><table id="t-chaine" style="min-width:620px"><thead><tr><th>Niveau</th><th>Société</th><th>SIREN</th><th>Lien avec le niveau inférieur</th><th>Siège</th></tr></thead><tbody></tbody></table></div>
      <h3>Sociétés dirigées par les sociétés de la chaîne</h3>
      <div class="defile"><table id="t-filiales" style="min-width:620px"><thead><tr><th>Société</th><th>SIREN</th><th>Dirigée par</th><th>Siège</th><th>Activité</th></tr></thead><tbody></tbody></table></div>
      <h3>Actes et comptes annuels déposés au RNE</h3>
      <div class="etat" id="etat-rne" aria-live="polite"></div>
      <div class="defile"><table id="t-rne" style="min-width:620px"><thead><tr><th>Société</th><th>SIREN</th><th>Derniers statuts déposés</th><th class="n">Actes</th><th>Derniers comptes (clôture)</th></tr></thead><tbody></tbody></table></div>
      <div id="detail-rne"></div>
      <p class="aide">Source : Registre national des entreprises (INPI). Les actes et comptes confidentiels n’y figurent pas ; un document de plus de 4,4 Mo se télécharge directement sur data.inpi.fr.</p>
      <h3>Marques déposées (INPI)</h3>
      <div class="etat" id="etat-marques" aria-live="polite"></div>
      <div class="chiffres" id="chiffres-marques" style="margin:10px 0"></div>
      <div class="defile"><table id="t-marques" style="min-width:680px"><thead><tr><th>Marque</th><th>Office</th><th>Numéro</th><th>Statut</th><th>Classes</th><th>Déposant ou titulaire</th><th>Société recherchée</th></tr></thead><tbody></tbody></table></div>
      <h3>Dessins et modèles déposés (INPI)</h3>
      <div class="defile"><table id="t-modeles" style="min-width:760px"><thead><tr><th>Reproduction</th><th>Objet</th><th>Office</th><th>Dépôt</th><th>Modèle</th><th>Classe</th><th>Statut</th><th>Déposant</th><th>Société recherchée</th></tr></thead><tbody></tbody></table></div>
      <p class="aide">Source : base marques et base dessins et modèles de l’INPI (marques françaises, de l’Union européenne et internationales ; dessins et modèles français et internationaux). Pour un domaine viticole, les dessins et modèles portent surtout sur les bouteilles, capsules et étiquettes. Recherche par SIREN (titres français seulement) et par dénomination : une marque d’une société homonyme peut apparaître, une marque déposée sous une ancienne dénomination peut manquer. Les titres éteints (expirés, retirés, renoncés) sont grisés en bas de liste.</p>
      <h3>Sociétés liées au BODACC et alerte de périmètre</h3>
      <div class="explication">Repris de MARTEAU. Le BODACC (annonces civiles et commerciales) nomme, sur un avis de fusion, la société absorbante et l’absorbée avec leurs numéros ; toute société citée dans une annonce de la société auditée est un lien. Pour chacune, le fichier des propriétaires dit combien de parcelles restent inscrites à son nom : c’est l’alerte de périmètre (typiquement, la fusion dont la publicité foncière a été oubliée sur une parcelle). La machine détecte et propose : aucune parcelle n’entre dans l’audit sans décision. Les rôles d’absorbante et d’absorbée sont lus dans le texte de l’avis et sont à confirmer sur l’acte.</div>
      <div class="etat" id="etat-liens" aria-live="polite"></div>
      <div class="chiffres" id="chiffres-liens" style="margin:10px 0"></div>
      <div class="defile"><table id="t-liens" style="min-width:680px"><thead><tr><th>Société liée</th><th>SIREN</th><th>Rôle</th><th class="n">Parcelles à son nom</th><th>Alerte de périmètre</th><th>Annonces</th></tr></thead><tbody></tbody></table></div>
      <p class="aide" id="aide-liens"></p>
      <p class="aide" id="aide-groupe">Activité 01.21Z : culture de la vigne ; 11.02A : fabrication de vins effervescents ; 11.02B : vinification. Les sociétés viticoles du groupe sont à auditer à leur tour (marques, parcelles).</p>
      <div id="bloc-appreciation" hidden>
        <h3>Éléments d’appréciation : droit de préemption de la SAFER et contrôle des structures</h3>
        <div class="explication">VITIS ne conclut pas : l’acquéreur et la forme de l’opération (vente des biens ou cession des titres) ne sont pas forcément connus au moment de l’audit. Il reporte les faits utiles et rappelle les règles relevées, au 1er décembre 2026, dans les textes et arrêtés cités.</div>
        <div class="chiffres" id="chiffres-appreciation" style="margin:8px 0"></div>
        <div class="defile"><table id="t-appreciation-dep" style="min-width:560px"><thead><tr><th>Département</th><th class="n">Parcelles</th><th class="n">Surface détenue (ha)</th><th class="n">Dont terres, prés et vignes (ha)</th><th class="n">Dont vigne au cadastre (ha)</th></tr></thead><tbody></tbody></table></div>
        <h4 style="margin:14px 0 6px">Surface pondérée au sens du schéma directeur régional (Nouvelle-Aquitaine, 6 septembre 2023)</h4>
        <div class="defile"><table id="t-sdrea" style="min-width:520px"><thead><tr><th>Catégorie (annexe 2)</th><th class="n">Coefficient</th><th class="n">Surface réelle (ha)</th><th class="n">Surface pondérée (ha)</th></tr></thead><tbody></tbody></table></div>
        <p class="aide" id="note-sdrea"></p>
        <ul class="petit" id="regles-appreciation" style="margin:10px 0 0 18px"></ul>
      </div>
    </div>

    <div data-panneau="plan" hidden>
      <div class="plans-arbre pas-imprime" id="plans-produits" hidden></div>
      <div class="plans-arbre pas-imprime" id="plans-arbre"></div>
      <p class="titre-impression" id="titre-impression"></p>
      <div class="ligne pas-imprime" style="margin-bottom:10px">
        <label for="plan-commune" class="petit">Commune</label><select id="plan-commune"></select>
        <span style="flex:1"></span>
        <button type="button" class="b second" id="b-imprimer">Imprimer le plan</button>
      </div>
      <div class="carte" id="carte"></div>
      <div class="legende" id="legende-carte">
        <span><i style="background:rgba(94,18,36,.38);border-color:#5E1224"></i>Parcelle détenue, en vigne</span>
        <span><i style="background:rgba(107,98,102,.18);border-color:#6B6266"></i>Parcelle détenue, autre nature</span>
        <span><i style="background:transparent;border-color:#00C2EE;border-width:2px"></i>Parcelle à regarder (onglet Écarts)</span>
        <span><i style="background:rgba(60,208,112,.08);border-color:#3CD070;border-style:dashed;border-width:2px"></i>Vigne déclarée au registre</span>
        <span><i style="background:rgba(31,95,158,.3);border-color:#1F5F9E"></i>Supposée louée</span>
      </div>
      <p class="aide">Fonds : plan cadastral (PCI vecteur) et photographies aériennes de l’IGN, par la Géoplateforme. Seules les parcelles analysées sont dessinées. Ce plan est un document de travail : l’extrait officiel du plan cadastral se commande sur <a href="https://www.cadastre.gouv.fr" target="_blank" rel="noopener">cadastre.gouv.fr</a>.</p>
    </div>

    <div data-panneau="pieces" hidden>
      <ul class="pieces" id="pieces"></ul>
      <div id="bloc-aides">
        <h3>Aides et engagements attachés aux vignes</h3>
        <div class="explication">Les aides publiques à la viticulture s’accompagnent d’engagements qui peuvent survivre au paiement et suivre la parcelle ou l’exploitation : interdiction de replanter après un arrachage aidé, maintien en zone naturelle ou en bois, conservation des investissements, engagements agro-environnementaux. Ces aides ne figurent pas dans les données publiques exploitées par VITIS : il relève les faits qui appellent une question au client et rappelle les règles relevées au 2 décembre 2026 dans les décisions citées.</div>
        <div class="chiffres" id="chiffres-aides" style="margin:10px 0"></div>
        <ul class="petit" id="regles-aides" style="margin:10px 0 0 18px"></ul>
      </div>
    </div>

    <div data-panneau="demandes" hidden>
      <div class="explication">Chaque pièce à réclamer de l’analyse apparaît ici, avec les couleurs de la Synthèse : sans couleur tant que le dossier a moins de 15 jours, en orange si elle n’est pas demandée à 15 jours, en rouge à 3 semaines, en jaune une fois demandée. Cliquez sur une pièce : les quatre paniers apparaissent, cliquez sur celui du destinataire ; la pièce se grise et descend en bas de liste (un nouveau clic permet de la changer de panier ou de la retirer). La barre du bas, toujours visible, génère d’un clic les brouillons de courriel de tous les paniers garnis, signature comprise ; une fois un courriel envoyé depuis votre messagerie, répondez « Oui » sous son panier : les pièces reviennent dans la liste avec la date et le destinataire. Une pièce reçue se retire avec « reçue ». Rappels : pièces jamais demandées trois jours après l’ouverture du dossier ; pièces demandées sans réponse au bout de six jours (brouillon de relance ; dès la deuxième relance, le collaborateur et le notaire en copie). Aucun courriel n’est envoyé par VITIS ; l’alerte par courriel viendra avec la boîte de service de l’étude.</div>
      <p class="etat" id="dem-etat"></p>
      <div class="dem-alerte" id="dem-alerte" hidden></div>
      <div class="depot" data-depot><div class="depot-t"><b>Pièces déposées</b><label class="b second" style="padding:8px 14px;border-radius:10px;border:1px solid var(--accent-texte);font-weight:600;color:var(--accent-texte)">Déposer des pièces<input type="file" class="f-depot" accept="application/pdf,.pdf,image/jpeg,image/png,.jpg,.jpeg,.png" multiple hidden></label><span class="aide">ou glissez les fichiers ici. <b>Formats acceptés : PDF</b> (y compris scannés) <b>et photos JPG ou PNG</b>, lus par lecture optique. Un document Word ou un tableur est à enregistrer d’abord en PDF. Les fichiers sont lus dans votre navigateur ; VITIS garde ce qu’il en tire, pas le fichier.</span><!-- envoi 122 (07/12/2026, JFD : « je peux déposer que des pièces en PDF ? sinon il faudrait préciser les formats acceptés ») --></div><p class="etat depot-etat" aria-live="polite"></p><div class="depot-liste" data-detail="complet"></div></div>
      <div class="dem-titre">Membres du dossier</div><!-- envoi 121 (07/12/2026, JFD) : « Destinataires du dossier » devient « Membres du dossier » -->
      <div class="dem-contacts" id="dem-contacts"></div>
      <div class="dem-grille">
        <div class="dem-gauche">
          <div class="dem-titre">Pièces</div>
          <p class="aide" id="dem-sel"></p>
          <ul class="dem-liste" id="dem-liste"></ul>
          <div id="dem-recues" class="petit"></div>
        </div>
        <div class="dem-droite">
          <div class="dem-titre">Paniers</div>
          <p class="etat" id="dem-message"></p>
          <div class="dem-paniers" id="dem-paniers"></div>
        </div>
      </div>
      <div class="dem-barre" id="dem-barre"></div>
    </div>

    <div data-panneau="cepages" hidden>
      <div class="explication">Déposez ici les pièces officielles de l’exploitation : le <b>relevé du casier viticole informatisé</b> (fiche de compte de l’exploitation, douanes), et si vous les avez la <b>déclaration de récolte</b>, l’<b>attestation de délimitation parcellaire de l’INAO</b> et les <b>baux ruraux</b> (même scannés). Elles sont lues dans votre navigateur ; rien n’est envoyé à un serveur. VITIS en tire l’encépagement, l’âge et la densité des vignes, le faire-valoir déclaré parcelle par parcelle, et les rapproche des parcelles détenues.</div>
      <div class="ligne" style="margin:10px 0"><label class="b second" style="padding:10px 15px;border-radius:10px;border:1px solid var(--accent-texte);cursor:pointer;font-weight:600;color:var(--accent-texte)">Déposer des pièces<input type="file" id="f-pieces" accept="application/pdf,.pdf,image/jpeg,image/png,.jpg,.jpeg,.png" multiple hidden></label><span class="aide" style="margin-right:8px">PDF (même scannés) ou photo JPG, PNG.</span><span class="petit" id="pieces-deposees"></span></div>
      <div class="etat" id="etat-cepages" aria-live="polite"></div>
      <div class="chiffres" id="chiffres-cepages" style="margin:10px 0"></div>
      <div id="bloc-cvi" hidden>
        <h3>Encépagement</h3>
        <div class="defile"><table id="t-cepages" style="min-width:560px"><thead><tr><th>Cépage</th><th class="n">Surface (ha)</th><th class="n">Part</th><th class="n">Âge moyen</th><th class="n">Densité moyenne (pieds/ha)</th></tr></thead><tbody></tbody></table></div>
        <div id="bloc-conformite" hidden>
          <h3>Conformité au cahier des charges (cépages, densités)</h3>
          <div class="chiffres" id="chiffres-conformite" style="margin:6px 0 10px"></div>
          <div class="defile"><table id="t-proportions" style="min-width:620px"><thead><tr><th>Appellation contrôlée</th><th class="n">Surface (ha)</th><th>Règles de proportion à l’exploitation</th><th>Constat</th></tr></thead><tbody></tbody></table></div>
          <div class="defile" style="margin-top:10px"><table id="t-conformite" style="min-width:900px"><thead><tr><th>Parcelle</th><th>Cépage</th><th>Plantation</th><th class="n">Densité</th><th>Écartements</th><th>Appellation contrôlée</th><th>Constat</th></tr></thead><tbody></tbody></table></div>
          <details class="rne" style="margin-top:10px"><summary>Textes appliqués</summary><ul class="petit" id="textes-cdc" style="margin:6px 0 0 18px"></ul></details>
          <p class="aide">Chaque sous-parcelle du relevé est contrôlée au regard de l’appellation du produit qu’elle porte au relevé, ou à défaut de l’appellation la plus précise qui couvre la parcelle (attestation de l’INAO, sinon délimitation numérisée). Densité tirée des écartements du relevé ; date de plantation = campagne du relevé (une campagne court du 1er août au 31 juillet). Les écartements ne sont contrôlés que pour les vignes plantées après les dates de bascule des cahiers des charges (2008 ou 2009). Hors champ : taille, palissage, hauteur de feuillage, charge, pieds morts, rendements. Les cahiers des charges évoluent : la version appliquée est indiquée ci-dessus ; seuls l’ODG et l’INAO se prononcent sur le droit à l’appellation.</p>
        </div>
        <h3>Rapprochement avec les parcelles détenues</h3>
        <div class="chiffres" id="motifs-cvi" style="margin:6px 0 10px"></div>
        <div class="defile"><table id="t-cvi-ecarts" style="min-width:680px"><thead><tr><th>Parcelle</th><th>Lieu-dit</th><th class="n">Plantée (m²)</th><th>Faire-valoir (CVI)</th><th>Fichier des propriétaires</th><th>À regarder</th></tr></thead><tbody></tbody></table></div>
        <details class="rne" style="margin-top:10px"><summary>Toutes les sous-parcelles du relevé <span id="n-sous-parcelles"></span></summary>
          <div class="defile"><table id="t-cvi" style="min-width:760px"><thead><tr><th>Parcelle</th><th>Lieu-dit</th><th>Produit</th><th>Cépage</th><th class="n">Surface (m²)</th><th>Plantation</th><th class="n">Densité</th><th>Faire-valoir</th></tr></thead><tbody></tbody></table></div>
        </details>
      </div>
      <div id="bloc-dr" hidden>
        <h3>Déclaration de récolte</h3>
        <div class="defile"><table id="t-dr" style="min-width:520px"><thead><tr><th>Produit</th><th class="n">Surface (ha)</th><th class="n">Volume commercialisable (hl)</th><th class="n">Rendement (hl/ha)</th></tr></thead><tbody></tbody></table></div>
      </div>
      <div id="bloc-baux" hidden>
        <h3>Baux ruraux déposés</h3>
        <div class="chiffres" id="chiffres-baux" style="margin:6px 0 10px"></div>
        <div class="explication" id="note-fusion" hidden></div>
        <div class="defile"><table id="t-baux" style="min-width:860px"><thead><tr><th>Bail</th><th>Preneur</th><th class="n">Parcelles</th><th>Durée et terme</th><th>Fermage</th><th>À regarder</th></tr></thead><tbody></tbody></table></div>
        <h3>Parcelles des baux et relevé du casier</h3>
        <div class="defile"><table id="t-baux-parcelles" style="min-width:720px"><thead><tr><th>Parcelle</th><th>Lieu-dit</th><th class="n">Au bail (m²)</th><th>Bail</th><th>Relevé CVI</th><th>À regarder</th></tr></thead><tbody></tbody></table></div>
        <p class="aide">Baux lus dans votre navigateur (lecture optique jusqu’à la fin de l’acte quand ils sont scannés ; les annexes ne sont pas lues). Une ligne de parcelle illisible sur le scan est signalée par l’écart entre le total imprimé et le total lu. Le terme en cours d’un bail renouvelé est calculé sous réserve de congé : seule la pièce fait foi. Fermage théorique (vignes en Gironde) : surface du bail × hectolitres par hectare prévus au bail × prix de l’hectolitre de l’appellation fixé par l’arrêté préfectoral du prix des vins déposé (arrêté-cadre du 8 décembre 2021, art. 7 A) ; à comparer aux dernières quittances.</p>
      </div>
      <div id="bloc-prix-vins" hidden>
        <h3>Prix des vins servant au calcul des fermages <span class="petit" id="prix-vins-titre"></span></h3>
        <details class="rne"><summary>Prix lus sur l’arrêté préfectoral <span id="n-prix-vins"></span></summary>
          <div class="defile"><table id="t-prix-vins" style="min-width:560px"><thead><tr><th>Vins</th><th>Appellation</th><th class="n">Tonneau (900 l)</th><th class="n">Hectolitre</th><th>Lecture</th></tr></thead><tbody></tbody></table></div>
        </details>
        <p class="aide">Arrêté scanné lu par lecture optique, case par case ; le prix de l’hectolitre fait foi, le prix du tonneau (9 hl) sert de contrôle. Une ligne marquée « à vérifier » se relit sur la pièce.</p>
      </div>
      <div id="bloc-inao" hidden>
        <h3>Attestation de délimitation de l’INAO <span class="petit" id="inao-titre"></span></h3>
        <div class="chiffres" id="chiffres-inao" style="margin:6px 0 10px"></div>
        <div class="defile"><table id="t-inao-ecarts" style="min-width:720px"><thead><tr><th>Parcelle</th><th>Lieu-dit</th><th>Attestation</th><th>Appellation la plus précise</th><th>À regarder</th></tr></thead><tbody></tbody></table></div>
        <details class="rne" style="margin-top:10px"><summary>Toutes les parcelles de l’attestation <span id="n-inao"></span></summary>
          <div class="defile"><table id="t-inao" style="min-width:820px"><thead><tr><th class="n">Page</th><th>Commune</th><th>Section</th><th class="n">N°</th><th>Lieu-dit</th><th>Statut</th><th>AOC</th><th>Parcelle détenue</th></tr></thead><tbody></tbody></table></div>
        </details>
        <p class="aide">L’attestation scannée est lue par lecture optique, dans votre navigateur (une minute environ pour une quarantaine de pages). Les sections mal lues sont rapprochées des parcelles détenues ; toute ligne surprenante se vérifie sur la pièce, qui seule fait foi, avec le plan joint pour les parcelles partiellement en AOC.</p>
      </div>
      <p class="aide" id="aide-cepages">Lecture calée sur les modèles en vigueur en 2022 (fiche de compte CVI, déclaration de récolte, attestation de délimitation de l’INAO) et sur des baux ruraux notariés de 1998 et 2008. Densité = 10 000 m² ÷ (écart entre pieds × écart entre rangs). Âge = années écoulées depuis la campagne de plantation.</p>
    </div>
  </section>
</main>
<script>
const $ = (id) => document.getElementById(id);
const echap = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
/* envoi 110 (07/12/2026, JFD : « la référence de la parcelle je préférerais qu'on mette une abréviation à l'écran, avec juste le préfixe
   (quand il y en a un), la section et le numéro », « quand on clique sur la référence d'une parcelle ça génère le plan ») :
   332680000A0146 s'affiche « A 146 » ; la référence complète reste dans l'infobulle, les exports et les documents. Un clic ouvre
   l'extrait de plan cadastral de la parcelle (PAINT, 1/1000, A4). */
const PAINT_PLANS = "https://paint-blue.vercel.app";
function refCourte(ref){
  const r = String(ref == null ? "" : ref); if(!/^[0-9AB]{5}[0-9]{3}[0-9A-Z]{2}[0-9]{4}$/.test(r)) return r;
  const pre = r.slice(5, 8), sec = r.slice(8, 10).replace(/^0/, ""), num = String(parseInt(r.slice(10, 14), 10));
  return (pre !== "000" ? pre + " " : "") + sec + " " + num;
}
/* envoi 117 (07/12/2026, JFD : « j'ai des parcelles qui sont coupées parce que ça n'adapte probablement pas l'échelle ») : l'extrait
   n'est plus figé au 1/1000 en A4. Avec le contour de la parcelle (lu à l'analyse), l'échelle, le format (A4/A3, portrait/paysage)
   et la rotation sont choisis comme dans REDPAR (lienExtraitCadastral de la fabrique). Sans contour, l'échelle est estimée sur la
   contenance (un carré de même surface, avec une marge pour les parcelles allongées). */
function lienPlanParcelle(ref){
  const r = String(ref || ""); if(r.length !== 14) return "";
  const x = ETAT.resultats && ETAT.resultats.get ? ETAT.resultats.get(r) : null;
  if(x && x.geometrie){ try{ const l = FABRIQUE.lienExtraitCadastral(r, x.geometrie); if(l) return l; }catch(e){} }
  const qs = new URLSearchParams({commune: r.slice(0, 5), prefixe: r.slice(5, 8), section: r.slice(8, 10), parcelle: r.slice(10, 14), echelle: "1000", taille: "A4"});
  const p = (ETAT.parcelles || []).find((q) => q && q.ref === r), m2 = p ? Number(p.contenance_m2) || 0 : 0;
  if(m2 > 0){ try{ const c = Math.sqrt(m2) * 1.8, ef = FABRIQUE.choisirEchelle(c, c);
    if(!ef.deborde){ const [taille, sens] = ef.format.split("|"); qs.set("echelle", ef.echelle); qs.set("taille", taille); if(sens === "paysage") qs.set("orientation", "paysage"); }
    else { qs.set("echelle", "5000"); qs.set("taille", "A3"); qs.set("orientation", "paysage"); } }catch(e){} }
  return PAINT_PLANS + "/api/extrait?" + qs.toString();
}
/* ---------- envoi 113 (07/12/2026, JFD : « oui ») : PLANS COLORISÉS DE GROUPE, à la manière de REDPAR ----------
   La fabrique ci-dessous est REPRISE TELLE QUELLE de REDPAR (redpar-frontend, src/App.jsx : projection conique conforme, choix de
   l'échelle et du format, réduction des contours, lien PAINT d'une parcelle et d'un groupe de parcelles). Elle est enfermée dans sa
   propre portée pour ne heurter aucun nom de VITIS. Toute correction se fait D'ABORD dans REDPAR, puis se recopie ici. */
const FABRIQUE = (() => {
const PAINT_URL = PAINT_PLANS;
const LAMBERT_A = 6378137.0;
const LAMBERT_APLAT = 1 / 298.257222101;
const LAMBERT_E2 = 2 * LAMBERT_APLAT - LAMBERT_APLAT * LAMBERT_APLAT;
const LAMBERT_E = Math.sqrt(LAMBERT_E2);
const enRad = (d) => d * Math.PI / 180;
const tIsometrique = (phi) => {
  const s = Math.sin(phi);
  return Math.tan(Math.PI / 4 - phi / 2)
    / Math.pow((1 - LAMBERT_E * s) / (1 + LAMBERT_E * s), LAMBERT_E / 2);
};
const mParallele = (phi) =>
  Math.cos(phi) / Math.sqrt(1 - LAMBERT_E2 * Math.sin(phi) ** 2);

const ZONE_CC_PAR_DEPARTEMENT = {
  '01':46, '02':49, '03':46, '04':44, '05':45, '06':44, '07':45, '08':50, '09':43, '10':48,
  '11':43, '12':44, '13':44, '14':49, '15':45, '16':46, '17':46, '18':47, '19':45, '21':47,
  '22':48, '23':46, '24':45, '25':47, '26':45, '27':49, '28':48, '29':48, '2A':42, '2B':42,
  '30':44, '31':43, '32':44, '33':45, '34':43, '35':48, '36':47, '37':47, '38':45, '39':47,
  '40':44, '41':48, '42':46, '43':45, '44':47, '45':48, '46':45, '47':44, '48':44, '49':47,
  '50':49, '51':49, '52':48, '53':48, '54':49, '55':49, '56':48, '57':49, '58':47, '59':50,
  '60':49, '61':49, '62':50, '63':46, '64':43, '65':43, '66':43, '67':49, '68':48, '69':46,
  '70':48, '71':47, '72':48, '73':45, '74':46, '75':49, '76':50, '77':49, '78':49, '79':47,
  '80':50, '81':44, '82':44, '83':43, '84':44, '85':47, '86':47, '87':46, '88':48, '89':48,
  '90':48, '91':49, '92':49, '93':49, '94':49, '95':49
};
const departementDe = (ref) => {
  const c = String(ref || '');
  return c.startsWith('97') ? c.slice(0, 3) : c.slice(0, 2);
};
const zoneCadastrale = (dep, lat) => {
  const t = ZONE_CC_PAR_DEPARTEMENT[dep];
  return t || Math.min(50, Math.max(42, Math.round(lat)));
};

const versConiqueConforme = (lat, lon, dep) => {
  if (!(lat > 41 && lat < 52)) return null;          // hors métropole et Corse
  const z = zoneCadastrale(dep, lat);
  const phi0 = enRad(z), phi1 = enRad(z - 0.75), phi2 = enRad(z + 0.75), lam0 = enRad(3);
  const X0 = 1700000, Y0 = (z - 41) * 1000000 + 200000;
  const phi = enRad(lat), lam = enRad(lon);
  const m1 = mParallele(phi1), m2 = mParallele(phi2);
  const t1 = tIsometrique(phi1), t2 = tIsometrique(phi2);
  const t0 = tIsometrique(phi0), t = tIsometrique(phi);
  const n = (Math.log(m1) - Math.log(m2)) / (Math.log(t1) - Math.log(t2));
  const Fc = m1 / (n * Math.pow(t1, n));
  const r0 = LAMBERT_A * Fc * Math.pow(t0, n);
  const r = LAMBERT_A * Fc * Math.pow(t, n);
  const theta = n * (lam - lam0);
  return { zone: z, X: X0 + r * Math.sin(theta), Y: Y0 + r0 - r * Math.cos(theta) };
};

const simplifier = (pts, tol) => {
  if (pts.length <= 2) return pts;
  const dist2 = (p, a, b) => {
    const dx = b[0] - a[0], dy = b[1] - a[1];
    if (dx === 0 && dy === 0) return (p[0] - a[0]) ** 2 + (p[1] - a[1]) ** 2;
    let t = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy);
    t = Math.max(0, Math.min(1, t));
    return (p[0] - (a[0] + t * dx)) ** 2 + (p[1] - (a[1] + t * dy)) ** 2;
  };
  const garder = new Array(pts.length).fill(false);
  garder[0] = garder[pts.length - 1] = true;
  const pile = [[0, pts.length - 1]];
  while (pile.length) {
    const [i, j] = pile.pop();
    let pire = -1, dPire = 0;
    for (let k = i + 1; k < j; k++) {
      const d = dist2(pts[k], pts[i], pts[j]);
      if (d > dPire) { dPire = d; pire = k; }
    }
    if (pire > 0 && dPire > tol * tol) {
      garder[pire] = true;
      pile.push([i, pire], [pire, j]);
    }
  }
  return pts.filter((_, i) => garder[i]);
};

const fermerAnneau = (pts) => {
  if (!pts || pts.length < 3) return pts;
  const a = pts[0], z = pts[pts.length - 1];
  return (a[0] === z[0] && a[1] === z[1]) ? pts : [...pts, [a[0], a[1]]];
};

const CANAL_EXCEL = { sommets: 55, cars: 1900, sansPoly: false };
const CANAL_URL = { sommets: 450, cars: 12000, sansPoly: true };
const CANAL_MESSAGE = { sommets: 4000, cars: 0, sansPoly: true };

const PLANCHER_SOMMETS = 5;
const repartirBudget = (tailles, total) => {
  if (!tailles.length) return [];
  const somme = tailles.reduce((t, v) => t + v, 0);
  if (somme <= total) return tailles.slice();
  return tailles.map((v) => Math.max(PLANCHER_SOMMETS, Math.floor(total * v / somme)));
};

const reduireAnneau = (pts, max, tol0) => {
  if (!pts || pts.length < 4) return null;
  if (pts.length <= max) return fermerAnneau(pts);

  let r = simplifier(pts, tol0);
  let bas = 0, haut = tol0;
  if (r.length > max) {
    bas = tol0;
    let i = 0;
    while (r.length > max && i < 20) { bas = haut; haut *= 2; r = simplifier(pts, haut); i += 1; }
  } else {
    let t = tol0;
    for (let i = 0; i < 20; i += 1) {
      t /= 2;
      const essai = simplifier(pts, t);
      if (essai.length > max) { bas = t; break; }
      haut = t; r = essai;
    }
  }
  if (r.length <= max) {
    let meilleur = r;
    for (let k = 0; k < 12; k += 1) {
      const mid = (bas + haut) / 2;
      if (!(mid > bas) || !(mid < haut)) break;
      const essai = simplifier(pts, mid);
      if (essai.length <= max) { meilleur = essai; haut = mid; } else { bas = mid; }
    }
    r = meilleur;
  }

  if (r.length > max || r.length < 4) {
    const uniques = pts.length - 1;
    const n = Math.max(4, Math.min(max - 1, uniques));
    r = Array.from({ length: n }, (_, k) => pts[Math.floor(k * uniques / n)]);
  }
  return fermerAnneau(r);
};

const anneauxExterieursDe = (geom) => {
  if (!geom) return [];
  if (geom.type === 'Polygon') return geom.coordinates.slice(0, 1);
  if (geom.type === 'MultiPolygon') return geom.coordinates.map((q) => q[0]).filter(Boolean);
  return [];
};

const blocPoly = (anneaux) => (anneaux || [])
  .filter(Boolean)
  .map((pts) => pts.map(([X, Y]) => `${X.toFixed(1)},${Y.toFixed(1)}`).join(';'))
  .join('~');

const dansPolygone = (x, y, anneau) => {
  let dedans = false;
  for (let i = 0, j = anneau.length - 2; i < anneau.length - 1; j = i++) {
    const [xi, yi] = anneau[i], [xj, yj] = anneau[j];
    if (((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi)) dedans = !dedans;
  }
  return dedans;
};

const LIGNES_BALAYAGE = 64;

const pointInterieur = (anneau) => {
  let a = 0, cx = 0, cy = 0;
  for (let i = 0; i < anneau.length - 1; i++) {
    const [x0, y0] = anneau[i], [x1, y1] = anneau[i + 1];
    const f = x0 * y1 - x1 * y0;
    a += f; cx += (x0 + x1) * f; cy += (y0 + y1) * f;
  }
  if (a !== 0) {
    const c = [cx / (3 * a), cy / (3 * a)];
    if (dansPolygone(c[0], c[1], anneau)) return c;
  }
  const ys = anneau.map((q) => q[1]);
  const y0 = Math.min(...ys), y1 = Math.max(...ys);
  if (!(y1 > y0)) return null;
  let meilleur = null;
  for (let i = 1; i < LIGNES_BALAYAGE; i++) {
    const y = y0 + (y1 - y0) * i / LIGNES_BALAYAGE;
    const xs = [];
    for (let k = 0, j = anneau.length - 2; k < anneau.length - 1; j = k++) {
      const [xk, yk] = anneau[k], [xj, yj] = anneau[j];
      if ((yk > y) !== (yj > y)) xs.push(xk + (xj - xk) * (y - yk) / (yj - yk));
    }
    xs.sort((p, q) => p - q);
    for (let k = 0; k + 1 < xs.length; k += 2) {
      const largeur = xs[k + 1] - xs[k];
      if (largeur > 0 && (!meilleur || largeur > meilleur.largeur)) {
        meilleur = { x: (xs[k] + xs[k + 1]) / 2, y, largeur };
      }
    }
  }
  return meilleur ? [meilleur.x, meilleur.y] : null;
};

const descripteursForme = (geom, dep, max = CANAL_EXCEL.sommets) => {
  if (!geom) return null;
  const anneaux = geom.type === 'Polygon' ? [geom.coordinates[0]]
    : geom.type === 'MultiPolygon' ? geom.coordinates.map((p) => p[0]) : [];
  if (!anneaux.length) return null;
  const aireBrute = (a) => {
    let s2 = 0;
    for (let i = 0; i < a.length - 1; i++) s2 += a[i][0] * a[i + 1][1] - a[i + 1][0] * a[i][1];
    return Math.abs(s2 / 2);
  };
  const anneau = anneaux.reduce((m, a) => (aireBrute(a) > aireBrute(m) ? a : m));
  if (anneau.length < 4) return null;
  const lat0 = anneau.reduce((t, pt) => t + pt[1], 0) / anneau.length;
  const mx = 111320 * Math.cos(lat0 * Math.PI / 180), my = 110540;
  const xy = anneau.map(([lo, la]) => [lo * mx, la * my]);
  let a2 = 0;
  for (let i = 0; i < xy.length - 1; i++) a2 += xy[i][0] * xy[i + 1][1] - xy[i + 1][0] * xy[i][1];
  const aire = Math.abs(a2 / 2);
  const xs = xy.map((q) => q[0]), ys = xy.map((q) => q[1]);
  const largeur = Math.max(...xs) - Math.min(...xs);
  const hauteur = Math.max(...ys) - Math.min(...ys);
  if (!(largeur > 0) || !(hauteur > 0)) return null;
  const pi = pointInterieur(anneau);
  const cc = pi ? versConiqueConforme(pi[1], pi[0], dep) : null;

  let poly = null, polys = null;
  if (cc) {
    const projetesParAnneau = [];
    for (const a of anneaux) {
      const projetes = [];
      let ok = true;
      for (const [lo, la] of a) {
        const q = versConiqueConforme(la, lo, dep);
        if (!q || q.zone !== cc.zone) { ok = false; break; }
        projetes.push([q.X, q.Y]);
      }
      if (ok && projetes.length >= 4) projetesParAnneau.push({ src: a, pts: projetes });
    }
    const parts = repartirBudget(projetesParAnneau.map((pa) => pa.pts.length), max);
    const rendus = [];
    projetesParAnneau.forEach((pa, i) => {
      const r = reduireAnneau(pa.pts, parts[i], 0.5);
      if (r) rendus.push({ src: pa.src, pts: r });
    });
    if (rendus.length) {
      polys = rendus.map((r) => r.pts);
      const principal = rendus.find((r) => r.src === anneau) || rendus[0];
      poly = principal.pts;
    }
  }
  return {
    largeur: Math.round(largeur * 10) / 10,
    hauteur: Math.round(hauteur * 10) / 10,
    aire: Math.round(aire),
    remplissage: Math.round(100 * aire / (largeur * hauteur)) / 100,
    cc,
    poly,
    polys,
  };
};

const orientationDe = (f) => (f && f.poly ? choisirOrientation(f.poly) : null);

const CARTES = {
  'A4|portrait': { l: 195.5, h: 211.0, a3: false },
  'A4|paysage': { l: 210.7, h: 197.0, a3: false },
  'A3|portrait': { l: 281.5, h: 301.0, a3: true },
  'A3|paysage': { l: 316.0, h: 283.0, a3: true },
};
const ECHELLES = [1000, 1250, 1500, 2000, 2500, 4000, 5000];

const choisirEchelle = (largeurM, hauteurM) => {
  const L = Number(largeurM) || 0, H = Number(hauteurM) || 0;
  if (!L || !H) return { echelle: '1000', format: 'A4|portrait', occupation: 0.6, deborde: false, rang: 99999 };
  const passes = [
    { occ: 0.60, a3: false },   // confortable, A4
    { occ: 0.95, a3: false },   // la parcelle remplit le cadre, A4
    { occ: 0.95, a3: true },    // dernier recours : A3
  ];
  for (let ip = 0; ip < passes.length; ip++) {
    const passe = passes[ip];
    for (let ie = 0; ie < ECHELLES.length; ie++) {
      const ech = ECHELLES[ie];
      for (const [nom, c] of Object.entries(CARTES)) {
        if (c.a3 && !passe.a3) continue;
        if (L <= c.l * ech / 1000 * passe.occ && H <= c.h * ech / 1000 * passe.occ) {
          return { echelle: String(ech), format: nom, occupation: passe.occ, deborde: false,
            rang: ie * 100 + (c.a3 ? 10 : 0) + ip };
        }
      }
    }
  }
  return { echelle: '25000', format: 'A3|paysage', occupation: 1, deborde: true, rang: 99999 };
};

const enveloppeConvexe = (pts) => {
  if (pts.length < 4) return pts.slice();
  const p = pts.slice().sort((a, b) => (a[0] - b[0]) || (a[1] - b[1]));
  const croix = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const bas = [];
  for (const q of p) {
    while (bas.length >= 2 && croix(bas[bas.length - 2], bas[bas.length - 1], q) <= 0) bas.pop();
    bas.push(q);
  }
  const haut = [];
  for (let i = p.length - 1; i >= 0; i--) {
    const q = p[i];
    while (haut.length >= 2 && croix(haut[haut.length - 2], haut[haut.length - 1], q) <= 0) haut.pop();
    haut.push(q);
  }
  return bas.slice(0, -1).concat(haut.slice(0, -1));
};

const empriseSurPage = (pts, angleDeg) => {
  const a = angleDeg * Math.PI / 180;
  const c = Math.cos(a), s = Math.sin(a);
  let minU = Infinity, maxU = -Infinity, minV = Infinity, maxV = -Infinity;
  for (const [x, y] of pts) {
    const u = x * c + y * s;
    const v = -x * s + y * c;
    if (u < minU) minU = u;
    if (u > maxU) maxU = u;
    if (v < minV) minV = v;
    if (v > maxV) maxV = v;
  }
  return { L: maxU - minU, H: maxV - minV };
};

const normaliserAngle = (a) => {
  let r = ((a % 180) + 180) % 180;
  if (r > 90) r -= 180;
  return Math.round(r * 100) / 100;
};

const choisirOrientation = (polyProjete) => {
  const nul = { rotation: 0, rang: null, ef: null, L: 0, H: 0 };
  if (!polyProjete || polyProjete.length < 4) return nul;
  const enveloppe = enveloppeConvexe(polyProjete);
  if (enveloppe.length < 3) return nul;

  const base = empriseSurPage(enveloppe, 0);
  let meilleur = { rotation: 0, ef: choisirEchelle(base.L, base.H), L: base.L, H: base.H };

  const angles = new Set();
  for (let i = 0; i < enveloppe.length; i++) {
    const [x0, y0] = enveloppe[i];
    const [x1, y1] = enveloppe[(i + 1) % enveloppe.length];
    const dx = x1 - x0, dy = y1 - y0;
    if (Math.abs(dx) < 1e-9 && Math.abs(dy) < 1e-9) continue;
    angles.add(normaliserAngle(Math.atan2(dy, dx) * 180 / Math.PI));
    angles.add(normaliserAngle(Math.atan2(dy, dx) * 180 / Math.PI + 90));
  }

  for (const angle of angles) {
    if (!angle) continue;                       // le zéro est déjà la référence
    const e = empriseSurPage(enveloppe, angle);
    if (!(e.L > 0) || !(e.H > 0)) continue;     // contour dégénéré : sans objet
    const ef = choisirEchelle(e.L, e.H);
    if (ef.rang < meilleur.ef.rang
      || (ef.rang === meilleur.ef.rang && Math.abs(angle) < Math.abs(meilleur.rotation))) {
      meilleur = { rotation: angle, ef, L: e.L, H: e.H };
    }
  }
  return {
    rotation: meilleur.rotation,
    rang: meilleur.ef.rang,
    ef: meilleur.ef,
    L: Math.round(meilleur.L * 10) / 10,
    H: Math.round(meilleur.H * 10) / 10,
  };
};

/* ==================================================================
   ADRESSE CADASTRALE, FORME DU M1                  (31/07/2026)
   ------------------------------------------------------------------
   ⚠ ON RESTE EN CAPITALES, ABRÉVIATIONS CONSERVÉES. Décision JFD du 31/07,
   prise sur pièce : un extrait cadastral modèle 1 réel (Bergues, AC 0170 et
   0185) imprime « 6 PL DU MARCHE AUX BESTIAUX » et « 16 RUE DU COLLEGE ».
   Donc numéro SANS remplissage à zéro, nature de voie ABRÉGÉE, capitales, pas
   d'accent. La seule chose retirée est le bourrage « 0010 » du fichier MAJIC,
   qui est un artefact de format et ne figure sur AUCUN document imprimé.

   ⚠ DIVERGENCE ASSUMÉE AVEC TRENTE, À NE PAS « HARMONISER ». L'addendum TRENTE
   v3 prescrit l'inverse — libellés rétablis en langage d'acte, « 11 ALL DU
   TENNIS » devenant « 11 allée du Tennis ». Les deux ont raison, parce qu'ils ne
   font pas la même chose : TRENTE RÉDIGE UNE CLAUSE D'ACTE, où le langage
   d'acte s'impose ; REDPAR produit une ANNEXE ILLUSTRATIVE que l'on doit pouvoir
   recouper avec un M1, donc qui doit lui ressembler. Ne pas aligner l'un sur
   l'autre au nom de la cohérence : ce serait casser l'un des deux usages.

   ⚠ CONSÉQUENCE HEUREUSE : plus de problème d'accents. Le fichier MAJIC étant en
   capitales non accentuées, rester en capitales supprime la question — et avec
   elle la relecture qu'imposait toute tentative de restitution. Le dictionnaire
   d'accents et la table des natures de voie, écrits puis éprouvés le 31/07, ont
   été RETIRÉS : ne pas les réintroduire ici, ils appartiennent à TRENTE.
   ================================================================== */
function adresseM1(brut){
  let t = String(brut || '').trim().toUpperCase();
  if (!t) return '';
  t = t.replace(/[;,]/g, ' ').replace(/\s+/g, ' ').trim();
  const mots = t.split(' ');
  if (/^\d+$/.test(mots[0])) {
    const n = parseInt(mots[0], 10);
    if (n === 0) mots.shift(); else mots[0] = String(n);
  }
  return mots.join(' ').trim();
}

const contenanceNotariale = (m2) => {
  const a = Math.max(0, Math.round(Number(m2) || 0));
  const ha = Math.floor(a / 10000);
  const ares = Math.floor((a % 10000) / 100);
  const ca = a % 100;
  const deuxChiffres = (n) => String(n).padStart(2, '0');
  return `${ha} ha ${deuxChiffres(ares)} a ${deuxChiffres(ca)} ca`;
};

const sectionEtNumero = (codeParcelle) => {
  const r = String(codeParcelle || '');
  if (r.length !== 14) return null;
  const prefixe = r.slice(5, 8);
  const section = r.slice(8, 10).replace(/^0+/, '') || r.slice(8, 10);
  const numero = r.slice(10, 14).replace(/^0+/, '') || '0';
  return { section: prefixe !== '000' ? `${prefixe} ${section}` : section, numero };
};

const refCourte = (codeParcelle) => {
  const r = String(codeParcelle || '');
  if (r.length !== 14) return r;
  return `${r.slice(5, 8)} ${r.slice(8, 10)} ${r.slice(10, 14)}`;
};

const designationCadastrale = (codeParcelle) => {
  const r = String(codeParcelle || '');
  if (r.length !== 14) return '';
  const prefixe = r.slice(5, 8), section = r.slice(8, 10).replace(/^0+/, '') || r.slice(8, 10);
  const numero = r.slice(10, 14).replace(/^0+/, '') || '0';
  return (prefixe !== '000' ? `Préfixe ${prefixe} — ` : '')
    + `Section ${section} — Parcelle n° ${numero}`;
};

const lienPaintUnite = (membres, parParcelle, contours, nomCommune, adressePar, canal = CANAL_URL) => {
  if (!membres || membres.length < 2 || !contours) return null;
  if (membres.filter((r) => contours.get(r)).length < 2) return null;

  let zone = null, minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  const dep = departementDe(membres[0]);
  const projetes = [];
  for (const ref of membres) {
    const g = contours.get(ref);
    const exts = g ? anneauxExterieursDe(g) : [];
    if (!exts.length) { projetes.push(null); continue; }
    const anneaux = [];
    for (const ext of exts) {
      const pts = [];
      let ok = true;
      for (const [lo, la] of ext) {
        const q = versConiqueConforme(la, lo, dep);
        if (!q) { ok = false; break; }
        if (zone === null) zone = q.zone;
        if (q.zone !== zone) return null;      // unité à cheval sur deux zones
        pts.push([q.X, q.Y]);
        if (q.X < minX) minX = q.X;
        if (q.X > maxX) maxX = q.X;
        if (q.Y < minY) minY = q.Y;
        if (q.Y > maxY) maxY = q.Y;
      }
      if (ok && pts.length >= 4) anneaux.push(pts);
    }
    projetes.push(anneaux.length ? anneaux : null);
  }
  if (projetes.filter(Boolean).length < 2) return null;
  const largeur = Math.round((maxX - minX) * 10) / 10;
  const hauteur = Math.round((maxY - minY) * 10) / 10;
  const ef = choisirEchelle(largeur, hauteur);

  const mParPixel = (/paysage/.test(ef.format) ? 0.297 : 0.210) * Number(ef.echelle) / 1700;
  const tolDepart = Math.max(0.2, mParPixel / 2);
  const tailles = [];
  projetes.forEach((anneaux) => { if (anneaux) anneaux.forEach((pts) => tailles.push(pts.length)); });

  const membre = membres.find((r) => contours.get(r)) || membres[0];
  const r = String(membre);
  const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;

  const composer = (total, avecPoly) => {
    const qs = new URLSearchParams({
      commune: r.slice(0, 5),
      nomCommune: nomCommune || '',
      prefixe: r.slice(5, 8),
      section: r.slice(8, 10),
      parcelle: r.slice(10, 14),
      echelle: ef.deborde ? '5000' : ef.echelle,
      format: ef.deborde ? 'A3|paysage' : ef.format,
      couleur: '#A01040',
      x: cx.toFixed(1),
      y: cy.toFixed(1),
      pt: `${cx.toFixed(1)},${cy.toFixed(1)}`,
      crs: `CC${zone}`,
      dim: `${largeur}x${hauteur}`,
    });
    if (avecPoly) {
      const parts = repartirBudget(tailles, total);
      let k = 0;
      const reduits = projetes.map((anneaux) => (anneaux
        ? anneaux.map((pts) => reduireAnneau(pts, parts[k++], tolDepart)).filter(Boolean)
        : null));
      qs.set('poly', reduits.map((anneaux) => (anneaux ? blocPoly(anneaux) : '')).join('|'));
    }
    if (!ef.deborde) qs.set('auto', '1');

    const rangs = [];
    let somme = 0;
    membres.forEach((ref) => {
      const sn = sectionEtNumero(ref);
      if (!sn) return;
      const m2 = Number(parParcelle.get(ref)) || 0;
      somme += m2;
      rangs.push(`${sn.section},${sn.numero},${m2 > 0 ? contenanceNotariale(m2) : ''},${adresseM1(adressePar && adressePar.get ? adressePar.get(ref) : '')}`);
    });
    if (rangs.length) {
      qs.set('tab', rangs.join(';'));
      if (somme > 0) qs.set('total', contenanceNotariale(somme));
    }
    return `${PAINT_URL}/?${qs.toString()}`;
  };

  let total = Math.max(PLANCHER_SOMMETS, canal.sommets);
  let url = composer(total, true);
  if (canal.cars > 0) {
    const minimum = PLANCHER_SOMMETS * Math.max(1, tailles.length);
    let garde = 0;
    while (url.length > canal.cars && total > minimum && garde < 40) {
      total = Math.max(minimum, Math.floor(total * 0.85) - 1);
      url = composer(total, true);
      garde += 1;
    }
    if (url.length > canal.cars) url = canal.sansPoly ? composer(0, false) : null;
  }
  return url;
};

const mesurerSelection = (refs, contours) => {
  if (!contours || !refs || !refs.length) return null;
  let zone = null, horsZone = false, sansContour = 0;
  const dep = departementDe(refs[0]);
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  const cotes = [];
  for (const r of refs) {
    const g = contours.get(r);
    const anneaux = g ? anneauxDe(g) : [];
    if (!anneaux.length) { sansContour++; continue; }
    const ext = anneaux.reduce((m, a) => (a.length > m.length ? a : m));
    let ax = Infinity, bx = -Infinity, ay = Infinity, by = -Infinity;
    for (const [lo, la] of ext) {
      const q = versConiqueConforme(la, lo, dep);
      if (!q) { horsZone = true; continue; }
      if (zone === null) zone = q.zone;
      else if (q.zone !== zone) horsZone = true;
      if (q.X < minX) minX = q.X;
      if (q.X > maxX) maxX = q.X;
      if (q.Y < minY) minY = q.Y;
      if (q.Y > maxY) maxY = q.Y;
      if (q.X < ax) ax = q.X;
      if (q.X > bx) bx = q.X;
      if (q.Y < ay) ay = q.Y;
      if (q.Y > by) by = q.Y;
    }
    if (isFinite(ax)) cotes.push({ ref: r, cote: Math.min(bx - ax, by - ay) });
  }
  if (!isFinite(minX)) return { mesurable: false, sansContour, horsZone, zone };
  const largeur = Math.round((maxX - minX) * 10) / 10;
  const hauteur = Math.round((maxY - minY) * 10) / 10;
  const ef = choisirEchelle(largeur, hauteur);
  const SEUIL_MM = 2;
  const minuscules = ef.deborde ? [] : cotes
    .filter((c) => c.cote / Number(ef.echelle) * 1000 < SEUIL_MM)
    .map((c) => ({ ...c, mm: c.cote / Number(ef.echelle) * 1000 }));
  return { mesurable: true, largeur, hauteur, sansContour, horsZone, zone, minuscules, seuilMm: SEUIL_MM, ...ef };
};

const grouperPourCarte = (liste) => {
  const communes = new Map();
  for (const o of liste || []) {
    const r = String(o.codeParcelle || '');
    if (r.length !== 14) continue;
    const insee = r.slice(0, 5);
    let c = communes.get(insee);
    if (!c) {
      c = { insee, nom: o.commune || insee, departement: o.departement || '', vues: new Set(), sections: new Map(), nb: 0, surface: 0 };
      communes.set(insee, c);
    }
    if (c.vues.has(r)) continue;
    c.vues.add(r);
    const m2 = Number(o.contenance) || 0;
    c.nb += 1;
    c.surface += o._assiette ? 0 : m2;
    const sn = sectionEtNumero(r);
    const cle = sn ? sn.section : '—';
    let s = c.sections.get(cle);
    if (!s) { s = { cle, lignes: [], surface: 0 }; c.sections.set(cle, s); }
    s.lignes.push({ ref: r, numero: sn ? sn.numero : '', m2, adresse: o.adresse || '', assiette: !!o._assiette });
    s.surface += o._assiette ? 0 : m2;
  }
  for (const c of communes.values()) {
    c.sectionsTriees = [...c.sections.values()]
      .map((s) => ({ ...s, lignes: s.lignes.sort((a, b) => (Number(a.numero) || 0) - (Number(b.numero) || 0) || a.ref.localeCompare(b.ref)) }))
      .sort((a, b) => b.lignes.length - a.lignes.length || a.cle.localeCompare(b.cle, 'fr'));
  }
  return [...communes.values()].sort((a, b) => b.nb - a.nb || a.nom.localeCompare(b.nom, 'fr'));
};

const lienPaintColorise = (codeParcelle, nomCommune, geom, annotations) => {
  const r = String(codeParcelle || '');
  if (r.length !== 14) return null;
  const qs = new URLSearchParams({
    commune: r.slice(0, 5),
    nomCommune: nomCommune || '',
    prefixe: r.slice(5, 8),
    section: r.slice(8, 10),
    parcelle: r.slice(10, 14),
    echelle: '1000',
    format: 'A4|portrait',
    couleur: '#A01040',
    auto: '1',
  });
  const f = descripteursForme(geom, departementDe(r));
  if (f) {
    const ef = choisirEchelle(f.largeur, f.hauteur);
    qs.set('echelle', ef.echelle);
    qs.set('format', ef.format);
    if (ef.deborde) qs.delete('auto');
    qs.set('dim', `${f.largeur}x${f.hauteur}`);
    qs.set('surface', String(f.aire));
    qs.set('remplissage', String(f.remplissage));
    if (f.cc) {
      qs.set('pt', `${f.cc.X.toFixed(1)},${f.cc.Y.toFixed(1)}`);
      qs.set('crs', `CC${f.cc.zone}`);
      if (f.poly) {
        qs.set('poly', blocPoly(f.polys || [f.poly]));
      }
    }
  }
  if (annotations && annotations.length) {
    qs.set('annot', annotations.filter(Boolean).join('|'));
  }
  return `${PAINT_URL}/?${qs.toString()}`;
};

const lienPaintAnnote = (codeParcelle, nomCommune, geom, contenance, autres, adresse) => {
  const liste = (autres && autres.length ? autres
    : [{ codeParcelle, contenance }]).filter((o) => o && o.codeParcelle);
  const rangs = [];
  let somme = 0;
  liste.forEach((o) => {
    const sn = sectionEtNumero(o.codeParcelle);
    if (!sn) return;
    const m2 = Number(o.contenance) || 0;
    somme += m2;
    rangs.push(`${sn.section},${sn.numero},${m2 > 0 ? contenanceNotariale(m2) : ''},${adresseM1(o.adresse || adresse || '')}`);
  });
  if (!rangs.length) return lienPaintColorise(codeParcelle, nomCommune, geom);
  const sup = new URLSearchParams();
  sup.set('tab', rangs.join(';'));
  if (rangs.length > 1 && somme > 0) sup.set('total', contenanceNotariale(somme));
  const base = lienPaintColorise(codeParcelle, nomCommune, geom);
  return base + '&' + sup.toString();
};
const lienExtraitCadastral = (codeParcelle, geom) => {
  const r = String(codeParcelle || '');
  if (r.length !== 14) return null;
  const qs = new URLSearchParams({
    commune: r.slice(0, 5),
    prefixe: r.slice(5, 8),
    section: r.slice(8, 10),
    parcelle: r.slice(10, 14),
    echelle: '1000',
    taille: 'A4',
  });
  const o = orientationDe(descripteursForme(geom, departementDe(r)));
  if (o && o.ef && !o.ef.deborde) {
    const [taille, sens] = o.ef.format.split('|');
    qs.set('echelle', o.ef.echelle);
    qs.set('taille', taille);
    if (sens === 'paysage') qs.set('orientation', 'paysage');
    if (o.rotation) qs.set('rotation', String(o.rotation));
  }
  return `${PAINT_URL}/api/extrait?${qs.toString()}`;
};
return {lienPaintUnite, lienPaintAnnote, lienExtraitCadastral, choisirEchelle, CANAL_MESSAGE};
})();
const PLANS_VOLUME = 50;   /* comme REDPAR : au-delà de 50 parcelles, le plan se livre en plusieurs volumes */
/* Lien PAINT d'un groupe de parcelles : contours teintés et tableau des contenances. Les contours viennent de l'analyse. */
function lienPlanGroupe(refs, nom){
  const contours = new Map(), surfaces = new Map(), adresses = new Map(), parRef = new Map((ETAT.parcelles || []).map((p) => [p.ref, p]));
  refs.forEach((ref) => { const x = ETAT.resultats && ETAT.resultats.get(ref), p = parRef.get(ref) || {};
    if(x && x.geometrie) contours.set(ref, x.geometrie);
    surfaces.set(ref, p.contenance_m2 || 0); adresses.set(ref, p.lieu_dit || p.adresse || ""); });
  const avec = refs.filter((ref) => contours.get(ref));
  if(!avec.length) return "";
  let lien = avec.length >= 2 ? FABRIQUE.lienPaintUnite(refs, surfaces, contours, nom, adresses, FABRIQUE.CANAL_MESSAGE) : null;
  if(!lien){ const pivot = avec[0];   /* une seule parcelle à teinter, ou groupe refusé : le plan se centre sur elle, le tableau porte tout le groupe */
    lien = FABRIQUE.lienPaintAnnote(pivot, nom, contours.get(pivot), surfaces.get(pivot), refs.map((ref) => ({codeParcelle: ref, contenance: surfaces.get(ref), adresse: adresses.get(ref)})), adresses.get(pivot)); }
  return lien || "";
}
/* Au-delà de 7 000 caractères, l'adresse est refusée par l'hébergeur : PAINT s'ouvre alors sur une adresse courte et reçoit ses
   paramètres par message (même mécanique que REDPAR). */
function ouvrirPaint(lien, garderOuvreur){
  if(!lien) return;
  if(lien.length <= 7000){ if(garderOuvreur) window.open(lien, "_blank"); else window.open(lien, "_blank", "noopener"); return; }   /* envoi 132 : PAINT doit pouvoir répondre à VITIS quand on valide un plan */
  const u = new URL(lien), w = window.open(u.origin + u.pathname + "?charge=message&cb=" + Date.now(), "_blank");
  if(!w) return;
  const qs = u.search.slice(1), h = (e) => { if(e.source !== w || !e.data || e.data.type !== "paint-pret") return;
    w.postMessage({type: "paint-params", qs}, u.origin); window.removeEventListener("message", h); };
  window.addEventListener("message", h); setTimeout(() => window.removeEventListener("message", h), 30000);
}
/* envoi 124 (07/12/2026, JFD : « ok ») : un volume ne dépasse plus le plus grand cadre de PAINT (A3 au 1/5000). Les parcelles,
   rangées par section puis d'ouest en est, sont prises tant que leur emprise commune tient dans le cadre (choisirEchelle de la
   fabrique) et qu'elles sont 50 au plus ; sinon un nouveau volume commence. Une parcelle sans contour suit le volume en cours. */
function volumesPlan(refs){
  const boite = (ref) => { const x = ETAT.resultats && ETAT.resultats.get(ref), g = x && x.geometrie; if(!g) return null;
    const pts = (g.type === "Polygon" ? [g.coordinates[0]] : g.type === "MultiPolygon" ? g.coordinates.map((q) => q[0]) : []).flat();
    if(!pts.length) return null; let a = Infinity, b = Infinity, c = -Infinity, d = -Infinity;
    pts.forEach(([lo, la]) => { a = Math.min(a, lo); c = Math.max(c, lo); b = Math.min(b, la); d = Math.max(d, la); }); return [a, b, c, d]; };
  const tient = (B) => { const kx = 111320 * Math.cos((B[1] + B[3]) / 2 * Math.PI / 180); try{ return !FABRIQUE.choisirEchelle((B[2] - B[0]) * kx, (B[3] - B[1]) * 110540).deborde; }catch(e){ return true; } };
  const cle = (ref) => { const B = boite(ref); return B ? (B[0] + B[2]) / 2 : 0; };
  const tries = refs.slice().sort((x, y) => x.slice(5, 10).localeCompare(y.slice(5, 10)) || cle(x) - cle(y));
  const vols = []; let cur = [], B = null;
  tries.forEach((ref) => { const b = boite(ref);
    const nb = b ? (B ? [Math.min(B[0], b[0]), Math.min(B[1], b[1]), Math.max(B[2], b[2]), Math.max(B[3], b[3])] : b) : B;
    if(cur.length && (cur.length >= PLANS_VOLUME || (b && B && !tient(nb)))){ vols.push(cur); cur = [ref]; B = b; }
    else { cur.push(ref); B = nb; } });
  if(cur.length) vols.push(cur);
  return vols;
}
/* Boutons d'un groupe (commune ou section) : un par volume (50 parcelles au plus, emprise tenant dans le cadre). */
function boutonsPlanGroupe(liste, nom){
  const refs = liste.map((p) => p.ref).sort((a, b) => a.slice(5, 10).localeCompare(b.slice(5, 10)) || a.slice(10).localeCompare(b.slice(10)));
  const n = refs.filter((ref) => { const x = ETAT.resultats && ETAT.resultats.get(ref); return x && x.geometrie; }).length;
  if(!n) return '<span class="plans-g mute">Plan colorisé : après l’analyse</span>';
  const vols = volumesPlan(refs);
  return '<span class="plans-g">' + vols.map((v, i) => '<button type="button" class="plans-b" data-plan-refs="' + v.join(",") + '" data-plan-nom="' + echap(nom) + '" title="' + v.length + " parcelle" + (v.length > 1 ? "s" : "") + ' teintée' + (v.length > 1 ? "s" : "") + ' sur un même plan, avec le tableau des contenances (PAINT)">Plan colorisé' + (vols.length > 1 ? " " + (i + 1) + "/" + vols.length : "") + "</button>").join("")
    + (n < refs.length ? ' <span class="mute">' + (refs.length - n) + " sans contour</span>" : "") + "</span>";
}
/* ---------- envoi 129 (07/12/2026, JFD : « précharger à la bonne échelle et en colorisé l'ensemble des plans par commune et par
   section, avec plusieurs plans quand la section est trop grande, par défaut en A3 et impression par défaut en couleur » ; option
   « produits d'office » retenue) ----------
   À la fin de l'analyse, VITIS fait produire par PAINT un plan colorisé par section (découpé en plusieurs plans quand la section
   dépasse 50 parcelles ou le cadre), chacun sur une page A3 en couleur, en PDF. PAINT travaille dans un cadre réduit en bas à droite
   de l'écran (série « plans seuls », lot=1&plans=1, un plan par chargement, rendu par message). Les plans se rangent dans l'onglet
   Plans et dans l'archive ZIP ; ils restent dans la page (non enregistrés au dossier). L'échelle est la plus grande qui tient en A3. */
const ECH_A3 = [1000, 1250, 1500, 2000, 2500, 4000, 5000], CADRES_A3 = {"A3|portrait": [281.5, 301], "A3|paysage": [316, 283]};
function versA3(lien){
  try{ const u = new URL(lien), m = (u.searchParams.get("dim") || "").match(/^([0-9.]+)x([0-9.]+)$/);
    if(!m){ const f = u.searchParams.get("format") || ""; if(/^A4/.test(f)) u.searchParams.set("format", f.replace("A4", "A3")); return u.toString(); }
    const L = +m[1], H = +m[2];
    for(const occ of [0.8, 0.95]) for(const e of ECH_A3) for(const [f, [l, h]] of Object.entries(CADRES_A3))
      if(L <= l * e / 1000 * occ && H <= h * e / 1000 * occ){ u.searchParams.set("echelle", String(e)); u.searchParams.set("format", f); return u.toString(); }
    return u.toString(); }catch(e){ return lien; }
}
const libSectionPlan = (ks) => (ks.slice(0, 3) !== "000" ? ks.slice(0, 3) + " " : "") + ks.slice(3).replace(/^0/, "");
function listePlansAProduire(){
  const avecContour = (ref) => { const x = ETAT.resultats && ETAT.resultats.get(ref); return !!(x && x.geometrie); };
  const communes = new Map();
  (ETAT.parcelles || []).filter((p) => p && String(p.ref || "").length === 14 && avecContour(p.ref)).forEach((p) => {
    const k = p.ref.slice(0, 5), c = communes.get(k) || {k, nom: p.commune || k, sections: new Map()}, ks = p.ref.slice(5, 10);
    (c.sections.get(ks) || c.sections.set(ks, []).get(ks)).push(p.ref); communes.set(k, c); });
  const liste = [];
  [...communes.values()].sort((a, b) => a.nom.localeCompare(b.nom, "fr")).forEach((c) => [...c.sections.keys()].sort().forEach((ks) => {
    const vols = volumesPlan(c.sections.get(ks));
    vols.forEach((refs, i) => liste.push({id: c.k + "-" + ks + "-" + (i + 1), k: c.k, nom: c.nom, ks, lib: libSectionPlan(ks), vol: i + 1, nv: vols.length, refs})); }));
  return liste;
}
const nomPlanProduit = (x) => (x.nom + " - section " + x.lib + (x.nv > 1 ? " - plan " + x.vol + " sur " + x.nv : "") + " A3.pdf").replace(/[\\/:*?"<>|]/g, "-");
const PLANS_LOT = {actif: false};
function majPlansProd(){
  const L = PLANS_LOT, T = ETAT.plansProduits || [], faits = T.filter((x) => x.etat !== "attente" && x.etat !== "cours").length, x = T[L.i];
  /* envoi 130 : pastille de couleur dans le bandeau d'analyse, en temps réel */
  const pb = $("encours-plans");
  if(pb){ const prets = T.filter((y) => y.url).length, ko = T.filter((y) => y.etat === "echec" || y.etat === "reserve").length;
    const aContours = !!(ETAT.resultats && ETAT.resultats.size) && !PROG.actif;
    pb.hidden = !T.length && !aContours;
    if(!T.length){ pb.className = "risques-b afaire"; pb.textContent = "Plans A3 : sur demande — les produire"; pb.title = "Produire les plans colorisés A3 par section (PAINT travaille sans se montrer ; garder cet onglet au premier plan)"; }
    else { pb.title = "Plans colorisés A3 : ouvrir l’onglet Plans"; }
    if(!T.length){} else if(L.actif){ pb.className = "risques-b plans-c"; pb.textContent = "Plans A3 : " + Math.min(99, Math.round(100 * faits / Math.max(1, T.length))) + " % (" + faits + " / " + T.length + ")…"; }   /* envoi 131 : pourcentage */
    else { pb.className = "risques-b " + (ko ? "alerte" : "pret"); pb.textContent = (ko ? "Plans A3 : " + prets + " / " + T.length + " prêts, " + ko + " à reprendre" : "✓ Plans A3 prêts (" + prets + ")") + " — les voir"; } }
  $("plans-prod-n").textContent = faits + " / " + T.length;
  $("plans-prod-s").textContent = L.actif && x ? "En cours : " + x.nom + ", section " + x.lib + (x.nv > 1 ? " (" + x.vol + "/" + x.nv + ")" : "") : "";
}
function produirePlans(){
  if(PLANS_LOT.actif) return;
  (ETAT.plansProduits || []).forEach((x) => { if(x.url) URL.revokeObjectURL(x.url); });
  const T = listePlansAProduire().map((x) => { const brut = lienPlanGroupe(x.refs, x.nom); return Object.assign(x, {lien: brut ? versA3(brut) : "", etat: "attente"}); });
  T.forEach((x) => { if(!x.lien){ x.etat = "echec"; x.motif = "aucun contour"; } else if(!/[?&]auto=1(&|$)/.test(x.lien)){ x.etat = "echec"; x.motif = "emprise trop étendue pour un plan"; } });
  ETAT.plansProduits = T; majPlansProduits(); majPlansProd();
  const aFaire = T.filter((x) => x.etat === "attente"); if(!aFaire.length) return;
  const u0 = new URL(aFaire[0].lien), origine = u0.origin, adresse = u0.origin + u0.pathname;
  const ifr = document.createElement("iframe"); ifr.title = "PAINT — production des plans colorisés";
  const L = Object.assign(PLANS_LOT, {actif: true, i: -1, enCours: false, ifr, minuteur: null});
  const recharger = () => { try{ ifr.src = adresse + "?charge=message&lot=1&cb=" + Date.now(); }catch(e){} };
  const noter = (etat, d) => { const x = T[L.i]; clearTimeout(L.minuteur); L.enCours = false; x.etat = etat; x.motif = (d && d.message) || ""; x.reserve = (d && d.reserve) || null;
    if(d && d.pdf){ x.blob = new Blob([d.pdf], {type: "application/pdf"}); x.url = URL.createObjectURL(x.blob); x.octets = d.pdf.byteLength; }
    majPlansProd(); majPlansProduits(); };
  const suivant = () => { do { L.i++; } while(L.i < T.length && T[L.i].etat !== "attente");
    if(L.i >= T.length){ finir(); return; }
    const x = T[L.i]; x.etat = "cours"; L.enCours = true; majPlansProd(); majPlansProduits();
    try{ ifr.contentWindow.postMessage({type: "paint-params", qs: new URL(x.lien + "&lot=1&plans=1").search.slice(1)}, origine); }catch(e){}
    clearTimeout(L.minuteur);
    L.minuteur = setTimeout(() => { if(!L.enCours || !L.actif) return; noter("echec", {message: "délai dépassé, PAINT ne s’est pas manifesté"}); recharger(); }, (100 + x.refs.length * 2) * 1000); };
  const ecoute = (e) => { if(!L.actif || e.source !== ifr.contentWindow || !e.data) return; const d = e.data;
    if(d.type === "paint-pret"){ if(!L.enCours) suivant(); }
    else if(d.type === "paint-plan" && L.enCours) noter(d.reserve ? "reserve" : "ok", d);
    else if(d.type === "paint-echec" && L.enCours) noter("echec", d); };
  const finir = (motif) => { if(!L.actif) return; L.actif = false; clearTimeout(L.minuteur); window.removeEventListener("message", ecoute);
    T.forEach((x) => { if(x.etat === "attente" || x.etat === "cours"){ x.etat = "echec"; x.motif = motif || "non traité"; } });
    try{ ifr.remove(); }catch(e){} $("plans-prod").hidden = true; majPlansProd(); majPlansProduits(); };
  L.finir = finir;
  window.addEventListener("message", ecoute);
  $("plans-prod-c").replaceChildren(ifr); $("plans-prod").hidden = false; majPlansProd(); recharger();
}
$("plans-prod-stop").addEventListener("click", () => { if(PLANS_LOT.actif) PLANS_LOT.finir("arrêté à la main"); });
$("encours-plans").addEventListener("click", (ev) => { ev.stopPropagation();
  if(!PLANS_LOT.actif && !(ETAT.plansProduits || []).length){ produirePlans(); return; }   /* envoi 135 : production à la demande */
  onglet("plan");
  setTimeout(() => { const z = $("plans-produits"); if(z) z.scrollIntoView({behavior: "smooth", block: "start"}); }, 80); });
function majPlansProduits(){
  const z = $("plans-produits"); if(!z) return;
  const T = ETAT.plansProduits || [], aContours = !!(ETAT.resultats && ETAT.resultats.size);
  z.hidden = !aContours && !T.length; if(z.hidden) return;
  const ok = T.filter((x) => x.url).length, lib = {attente: "en attente", cours: "en cours…", ok: "prêt", reserve: "colorisation à reprendre", echec: "non produit", valide: "validé dans PAINT"};
  const parCommune = new Map(); T.forEach((x) => { (parCommune.get(x.nom) || parCommune.set(x.nom, []).get(x.nom)).push(x); });
  z.innerHTML = "<h3>Plans colorisés A3</h3><p class=\"aide\" style=\"margin:0 0 6px\">Un plan par section (plusieurs quand la section est trop grande), à la plus grande échelle qui tient en A3, en couleur. Produits à la demande (pastille du bandeau ou bouton ci-dessous) ; à imprimer en A3 couleur, taille réelle."
    + (T.length ? " " + ok + " sur " + T.length + " prêt" + (ok > 1 ? "s" : "") + "." : "") + "</p>"
    + '<p style="margin:0 0 6px"><button type="button" class="b second" id="b-plans-produire"' + ">" + (PLANS_LOT.actif ? "Arrêter la production" : T.length ? "Refaire tous les plans" : "Produire les plans") + "</button></p>"
    + [...parCommune].map(([nom, l]) => "<details open><summary>" + echap(nom) + " <span>" + l.length + " plan" + (l.length > 1 ? "s" : "") + '</span></summary><ul class="pp-l">'
      + l.map((x) => "<li>" + (x.url ? '<a class="pp-o" href="' + x.url + '" target="_blank" rel="noopener" title="' + echap(nomPlanProduit(x)) + '">' : "<b>") + "Section " + echap(x.lib) + (x.nv > 1 ? " — plan " + x.vol + " sur " + x.nv : "") + (x.url ? "</a>" : "</b>")
        + ' <span class="mute">' + x.refs.length + " parcelle" + (x.refs.length > 1 ? "s" : "") + '</span> <span class="pp-e ' + x.etat + '">' + lib[x.etat] + "</span>"
        + (x.motif && x.etat === "echec" ? ' <span class="mute">' + echap(x.motif) + "</span>" : "")
        + (x.etat === "attente" || x.etat === "cours" ? "" : ' <button type="button" class="plans-b' + (x.etat === "reserve" || x.etat === "echec" ? "" : " discret") + '" data-plan-id="' + echap(x.id) + '" data-plan-refs="' + x.refs.join(",") + '" data-plan-nom="' + echap(x.nom) + '" title="Ouvrir ce plan dans PAINT, le retoucher, puis « Valider le plan pour VITIS » : il remplacera celui-ci">' + (x.etat === "reserve" || x.etat === "echec" ? "Reprendre dans PAINT" : "Retoucher") + "</button>") + "</li>").join("") + "</ul></details>").join("");
  const b = $("b-plans-produire"); if(b) b.onclick = () => { if(PLANS_LOT.actif) PLANS_LOT.finir("arrêté à la main"); else produirePlans(); };
}
/* envoi 111 (07/12/2026, JFD : « à côté de la section, préfixe et numéro on devrait mettre la commune, non ? ») : la commune est
   toujours dans l'infobulle ; dans les tableaux qui n'ont pas de colonne Commune, elle s'écrit à la suite de la référence. */
function communeDeRef(ref){
  const k = String(ref || "").slice(0, 5); if(k.length < 5) return "";
  const p = (ETAT.parcelles || []).find((x) => x && String(x.ref || "").slice(0, 5) === k && x.commune) || (ETAT.louees || []).find((x) => x && String(x.ref || "").slice(0, 5) === k && x.commune);
  return p ? p.commune : "";
}
function refHtml(ref, avecCommune){
  const r = String(ref == null ? "" : ref), court = refCourte(r), lien = court !== r ? lienPlanParcelle(r) : "";
  if(!lien) return echap(r);
  const com = communeDeRef(r);
  return '<a class="ref-l" data-ref="' + echap(r) + '" href="' + echap(lien) + '" target="_blank" rel="noopener" title="' + echap((com ? com + " — " : "") + r) + ' — ouvrir l’extrait de plan cadastral">' + echap(court) + "</a>"
    + (avecCommune ? ' <span class="ref-c">' + echap(com || "commune " + r.slice(0, 5)) + "</span>" : "");
}
const nf = new Intl.NumberFormat("fr-FR"), ha = (m2) => (m2 / 10000).toLocaleString("fr-FR", {minimumFractionDigits: 2, maximumFractionDigits: 2});
const ETAT = { societe: null, parcelles: [], resultats: new Map(), faites: new Set() };
const ECART_SEUIL = 0.05;     /* cadastre / parcelle dessinée : écart signalé au-delà de 5 % */
const MIN_DESSINEE = 100, MIN_REGISTRE = 500;  /* et un minimum en surface (m²), arbitrage du 30/11/2026 : les petites parcelles ne ressortent plus pour quelques dizaines de m² */
const ECART_REGISTRE = 0.10;  /* cadastre / vigne au registre : 10 % (arbitrage du 30/11/2026 — le registre dessine la vigne plantée, sans tournières ni chemins) */

function chiffre(valeur, libelle){ return '<div class="chiffre"><b>' + valeur + "</b><span>" + libelle + "</span></div>"; }
function etat(id, t, erreur){ $(id).textContent = t || ""; $(id).className = "etat" + (erreur ? " erreur" : "");
  /* envoi 38 : « fait / total » d'une étape en cours nourrit les jauges */
  if(PROG && PROG.actif && t){ const m = String(t).match(/(\d[\d\s\u202f\u00a0]*)\s*\/\s*(\d[\d\s\u202f\u00a0]*)/);
    if(m){ const a = +m[1].replace(/\D/g, ""), b = +m[2].replace(/\D/g, ""); if(b > 0){ PROG.sub = Math.min(1, a / b); majJauges(); } } } }

/* ---------- le fil d'étapes : une seule étape affichée à la fois ---------- */
function allerA(n){
  [1, 2, 3].forEach((k) => { $("v" + k).hidden = k !== n; });
  /* envoi 101 (07/12/2026, JFD : « oui ») : fil « Dossiers › SOCIÉTÉ › Parcelles | Analyse » à la place des ronds 1 2 3 */
  const soc = ETAT.societe;
  document.querySelectorAll(".fil-suite").forEach((e) => { e.hidden = !soc; });
  $("fil-nom").textContent = soc ? soc.denomination : ""; $("fil-nom").title = soc ? soc.denomination + " — SIREN " + soc.siren : "";
  document.querySelectorAll(".etape").forEach((b) => {
    const k = Number(b.dataset.etape), ouverte = k === 1 || ETAT.faites.has(k);
    b.classList.toggle("active", k === n);
    b.classList.toggle("faite", k !== n && ouverte);
    if(k === n) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
    if(k !== 1) b.title = ouverte ? "" : (k === 2 ? "Les parcelles se chargent…" : "Lancez d’abord l’analyse");
  });
  window.scrollTo({top: 0});
}
document.querySelectorAll(".etape").forEach((b) => b.addEventListener("click", () => {
  const k = Number(b.dataset.etape);
  if(ETAT.faites.has(k) || k === 1) allerA(k);
}));
/* ---------- les onglets de l'analyse ---------- */
function onglet(nom){
  document.querySelectorAll(".onglet").forEach((o) => o.setAttribute("aria-selected", String(o.dataset.onglet === nom)));
  document.querySelectorAll("[data-panneau]").forEach((p) => { p.hidden = p.dataset.panneau !== nom; });
  if(nom === "plan"){ majPlansProduits(); majPlansArbre(); ouvrirPlan(); }
}
/* envoi 110 : extraits de plan cadastral rangés par commune puis par section (préfixe compris). Un clic sur une parcelle ouvre son
   extrait ; les parcelles en nature de vigne portent un liseré bordeaux. */
function majPlansArbre(){
  const z = $("plans-arbre"); if(!z) return;
  const P = (ETAT.parcelles || []).filter((p) => p && String(p.ref || "").length === 14);
  if(!P.length){ z.innerHTML = "<h3>Extraits de plan cadastral</h3><p class=\"aide\">Les parcelles ne sont pas encore chargées.</p>"; return; }
  const ouverts = new Set([...z.querySelectorAll("details[open]")].map((d) => d.dataset.cle));
  const communes = new Map();
  P.forEach((p) => { const k = p.ref.slice(0, 5), c = communes.get(k) || {nom: p.commune || k, sections: new Map(), n: 0}; c.n++;
    const ks = p.ref.slice(5, 10), sec = c.sections.get(ks) || []; sec.push(p); c.sections.set(ks, sec); communes.set(k, c); });
  const libSection = (ks) => (ks.slice(0, 3) !== "000" ? ks.slice(0, 3) + " " : "") + ks.slice(3).replace(/^0/, "");
  const estVigne = (p) => /vigne/i.test(String(p.nature || p.nature_culture || p.groupe || "")) || !!p.vigne;
  const seule = communes.size === 1;
  z.innerHTML = "<h3>Extraits de plan cadastral</h3><p class=\"aide\" style=\"margin:0 0 8px\">Par commune, puis par section. Un clic sur une parcelle ouvre son extrait (PAINT, échelle et format adaptés à la parcelle), dans un nouvel onglet. « Plan colorisé » réunit les parcelles d’une commune ou d’une section sur un même plan, teintées, avec le tableau des contenances.</p>"
    + [...communes].sort((a, b) => a[1].nom.localeCompare(b[1].nom)).map(([k, c]) => {
      const cle = "c" + k;
      return '<details data-cle="' + cle + '"' + (seule || ouverts.has(cle) ? " open" : "") + "><summary>" + echap(c.nom) + " <span>" + nf.format(c.n) + " parcelle" + (c.n > 1 ? "s" : "") + ", " + c.sections.size + " section" + (c.sections.size > 1 ? "s" : "") + "</span></summary>"
        + '<div class="plans-gc"><b>Toute la commune</b> ' + boutonsPlanGroupe([...c.sections.values()].flat(), c.nom) + "</div>"
        + [...c.sections].sort((a, b) => a[0].localeCompare(b[0])).map(([ks, l]) => { const cs = cle + "s" + ks;
          return '<details data-cle="' + cs + '"' + (ouverts.has(cs) ? " open" : "") + "><summary>Section " + echap(libSection(ks)) + " <span>" + l.length + " parcelle" + (l.length > 1 ? "s" : "") + '</span></summary>' + (c.sections.size > 1 ? '<div class="plans-gc"><b>Toute la section</b> ' + boutonsPlanGroupe(l, c.nom) + "</div>" : "") + '<div class="plans-l">'
            + l.slice().sort((a, b) => a.ref.localeCompare(b.ref)).map((p) => '<a' + (estVigne(p) ? ' class="vigne"' : "") + ' data-ref="' + echap(p.ref) + '" href="' + echap(lienPlanParcelle(p.ref)) + '" target="_blank" rel="noopener" title="' + echap(p.ref) + (p.contenance_m2 ? " — " + nf.format(p.contenance_m2) + " m²" : "") + '">' + echap(String(parseInt(p.ref.slice(10, 14), 10))) + "</a>").join("")
            + "</div></details>"; }).join("") + "</details>"; }).join("");
}
document.addEventListener("click", (e) => { const b = e.target.closest && e.target.closest("[data-plan-refs]"); if(!b) return;
  e.preventDefault(); let l = lienPlanGroupe(b.dataset.planRefs.split(","), b.dataset.planNom || ""); if(l) l = versA3(l);
  if(l && b.dataset.planId) l += "&vitis=" + encodeURIComponent(b.dataset.planId);   /* envoi 132 : bouton « Valider le plan pour VITIS » dans PAINT */
  ouvrirPaint(l, !!b.dataset.planId); });
/* envoi 132 (07/12/2026, JFD : « valider le plan dans PAINT à l'aide d'un bouton supplémentaire ») : le plan repris et validé à la
   main dans PAINT revient ici et remplace celui de la production d'office. */
window.addEventListener("message", (e) => {
  const d = e.data; if(!d || d.type !== "paint-plan-valide" || !d.pdf) return;
  try{ if(e.origin !== new URL(PAINT_PLANS).origin) return; }catch(x){ return; }
  const x = (ETAT.plansProduits || []).find((y) => y.id === d.id); if(!x) return;
  if(x.url) URL.revokeObjectURL(x.url);
  x.blob = new Blob([d.pdf], {type: "application/pdf"}); x.url = URL.createObjectURL(x.blob); x.octets = d.pdf.byteLength;
  x.etat = "valide"; x.motif = ""; x.reserve = null; majPlansProd(); majPlansProduits();
});   /* envoi 129 : A3 par défaut */
document.querySelectorAll(".onglet").forEach((o) => o.addEventListener("click", () => onglet(o.dataset.onglet)));

/* ---------- envoi 34 (03/12/2026) : sous-parties repliables, repliées par défaut ----------
   Chaque titre de sous-partie (h3, h4) d'un onglet devient l'en-tête d'un bloc repliable qui reprend tout ce qui le suit,
   jusqu'au titre suivant de même rang ou au bloc suivant qui porte ses propres titres. Ce qui précède le premier titre
   (explication et chiffres de l'onglet) reste visible. Les identifiants ne changent pas : le remplissage n'est pas touché.
   Un lien « Tout déplier / Tout replier » en tête de chaque onglet qui a des sous-parties. */
function replier(cont){
  const enfants = [...cont.children], aTitres = (x) => x.tagName === "DIV" && !!x.querySelector(":scope > h3, :scope > h4");
  let i = 0;
  while(i < enfants.length){
    const e = enfants[i];
    if(/^H[34]$/.test(e.tagName)){
      const rang = +e.tagName[1], d = document.createElement("details"), s = document.createElement("summary"), corps = document.createElement("div");
      d.className = "sous-partie"; corps.className = "sous-corps";
      cont.insertBefore(d, e); s.appendChild(e); d.append(s, corps); i++;
      while(i < enfants.length){ const f = enfants[i];
        if(/^H[1-6]$/.test(f.tagName) && +f.tagName[1] <= rang) break;
        if(rang === 3 && aTitres(f) && f.querySelector(":scope > h3")) break;
        corps.appendChild(f); i++; }
      replier(corps); suivre(d);
    } else { if(aTitres(e)) replier(e); i++; }
  }
}
/* Pastille de l'en-tête replié, tenue à jour au fil du remplissage : nombre de lignes du tableau propre à la sous-partie
   (s'il n'y en a qu'un) ; orange si une ligne porte une mention à regarder ; rouge si une source a mal répondu. */
function suivre(d){
  const s = d.querySelector(":scope > summary"), corps = d.querySelector(":scope > .sous-corps"), p = document.createElement("span");
  p.className = "pastille"; p.hidden = true; s.appendChild(p);
  const maj = () => {
    const tables = [...corps.querySelectorAll("table")].filter((t) => t.closest("details.sous-partie") === d);
    let n = null;
    if(tables.length === 1 && tables[0].tBodies[0] && tables[0].tBodies[0].rows.length)
      n = [...tables[0].tBodies[0].rows].filter((r) => !r.hidden && !(r.cells.length === 1 && r.cells[0].colSpan > 1)).length;
    const alertes = new Set([...corps.querySelectorAll(".ecart")].filter((x) => !/^[\s—-]*$/.test(x.textContent)).map((x) => x.closest("tr") || x)).size, erreur = !!corps.querySelector(".etat.erreur");
    p.className = "pastille" + (erreur ? " erreur" : alertes ? " alerte" : "");
    p.textContent = [n != null ? nf.format(n) + (alertes ? " ligne" + (n > 1 ? "s" : "") : "") : "", alertes ? nf.format(alertes) + " à regarder" : "", erreur ? "réponse incomplète" : ""].filter(Boolean).join(" · ");
    p.title = [erreur ? "une source a mal répondu" : "", alertes ? alertes + " mention(s) à regarder" : ""].filter(Boolean).join(" ; ");
    p.hidden = !p.textContent; };
  let minuterie = null;
  new MutationObserver(() => { clearTimeout(minuterie); minuterie = setTimeout(maj, 60); })
    .observe(corps, {childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["class", "hidden"]});
}
document.querySelectorAll("[data-panneau]").forEach((p) => {
  replier(p);
  if(!p.querySelector("details.sous-partie")) return;
  const b = document.createElement("button"); b.type = "button"; b.className = "tout-deplier"; b.textContent = "Tout déplier";
  b.addEventListener("click", () => { const ouvrir = b.textContent === "Tout déplier";
    p.querySelectorAll("details.sous-partie").forEach((d) => { d.open = ouvrir; }); b.textContent = ouvrir ? "Tout replier" : "Tout déplier"; });
  p.prepend(b);
});

/* ---------- ① la société (comme MARTEAU : chercher, puis choisir) ---------- */
$("f-recherche").addEventListener("submit", async (e) => {
  e.preventDefault();
  const q = $("q").value.trim(); if(q.length < 2) return;
  etat("etat-recherche", "Recherche dans l’annuaire des entreprises…"); $("cartes").innerHTML = "";
  try{
    const r = await accesAppel("/api/entreprises?q=" + encodeURIComponent(q)); const d = await r.json();
    if(!r.ok) throw new Error(d.erreur || "erreur " + r.status);
    if(!d.entreprises.length){ etat("etat-recherche", "Aucune société trouvée."); return; }
    etat("etat-recherche", d.total + " résultat" + (d.total > 1 ? "s" : "") + " : choisissez la bonne société.");
    $("cartes").innerHTML = '<div class="societe entete"><span>Société</span><span>SIREN</span><span>Siège</span><span>Dirigeants</span><span></span></div>'
      + d.entreprises.map((x, i) => '<div class="societe" data-siren="' + echap(x.siren) + '"><div><div class="nom">' + echap(x.denomination) + (x.sigle ? " (" + echap(x.sigle) + ")" : "") + "</div>"
      + (x.active ? "" : '<div class="petit grave">cessée</div>') + '</div><div class="siren">' + echap(x.siren) + "</div>"
      + '<div class="petit col-siege">' + echap(x.siege || "") + '</div><div class="petit col-dir">' + x.dirigeants.slice(0, 2).map((p) => echap(p.nom) + (p.qualite ? " (" + echap(p.qualite) + ")" : "")).join(", ") + (x.dirigeants.length > 2 ? "…" : "") + "</div>"
      + '<div><button type="button" class="b" data-i="' + i + '">Choisir</button></div></div>').join("");
    $("cartes").querySelectorAll("[data-i]").forEach((b) => b.addEventListener("click", () => choisirSociete(d.entreprises[Number(b.dataset.i)])));
    $("cartes").querySelectorAll("[data-i]").forEach((b) => { if(HIST.liste.some((x) => x.siren === d.entreprises[Number(b.dataset.i)].siren)){ b.textContent = "Rouvrir"; b.closest(".societe").classList.add("existant"); } });
  }catch(x){ etat("etat-recherche", "Annuaire indisponible : " + (x.message || x), true); }
});

/* envoi 90 (07/12/2026, JFD : « pour les dessins et modèles on peut mettre l'image de ce qui est protégé ? ») : la première
   reproduction de chaque modèle en vignette (clic : l'image en grand dans un nouvel onglet), et un lien par reproduction
   suivante. L'image vient de la base de l'INPI par /api/marques?image=… ; si l'INPI ne la rend pas, la case affiche un tiret. */
function imageModele(m){
  const id = /^(FR|WO)?[0-9A-Z]{4,14}[-_]\d{1,3}$/i.test(m.ukey || "") ? m.ukey : (m.numero && m.reference ? (/^(FR|WO)/i.test(m.numero) ? "" : m.office || "FR") + String(m.numero).replace(/\s/g, "") + "-" + String(m.reference).replace(/\D/g, "") : "");
  if(!id || !/\d$/.test(id)) return '<td class="aide">—</td>';
  const src = (n) => "/api/marques?image=" + encodeURIComponent(id) + "&vue=" + n;
  return '<td><a href="' + src(1) + '" target="_blank" rel="noopener" title="Voir la reproduction en grand"><img src="' + src(1) + '" alt="Reproduction du modèle ' + echap(id) + '" loading="lazy" style="display:block;max-width:110px;max-height:84px;background:#fff;border:1px solid var(--trait);border-radius:6px" onerror="this.parentNode.parentNode.innerHTML=&quot;<span class=aide>image non rendue par l’INPI</span>&quot;"></a>'
    + '<span class="petit" data-vues="' + echap(id) + '"></span></td>';
}
/* envoi 91 (07/12/2026, premier essai réel sur Lascombes) : le champ « ViewNumber » de l'INPI est un identifiant de vue, pas un
   nombre de vues (878415…) : les liens « 2 à 8 » de l'envoi 90 menaient à des images absentes. Les vues suivantes sont donc
   cherchées une à une à l'INPI (2, puis 3… jusqu'à 8) ; un lien n'apparaît que pour une vue qui existe vraiment. */
function sonderVues(){
  document.querySelectorAll("#t-modeles [data-vues]").forEach((z) => {
    const id = z.dataset.vues; z.removeAttribute("data-vues");
    const essayer = (n) => { if(n > 8) return; const im = new Image(), u = "/api/marques?image=" + encodeURIComponent(id) + "&vue=" + n;
      im.onload = () => { if(!z.textContent) z.textContent = "autres vues : "; const a = document.createElement("a"); a.href = u; a.target = "_blank"; a.rel = "noopener"; a.title = "Reproduction n° " + n; a.textContent = n; z.appendChild(a); z.appendChild(document.createTextNode(" ")); essayer(n + 1); };
      im.onerror = () => {}; im.src = u; };
    essayer(2); });
}

/* ---------- ② les parcelles détenues ---------- */
async function choisir(soc, init){
  ETAT.piecesTexte = null; ETAT.societe = soc; chargerDossier(soc, init);   /* envoi 46 : dossier conservé de la société */
  if(PLANS_LOT.actif) PLANS_LOT.finir("autre dossier ouvert"); (ETAT.plansProduits || []).forEach((x) => { if(x.url) URL.revokeObjectURL(x.url); }); ETAT.plansProduits = [];   /* envoi 129 */
  ETAT.societe = soc; ETAT.cvi = null; ETAT.cviParParcelle = null; ETAT.surfaces = null; ETAT.dr = null; ETAT.cviRapprochement = null; ETAT.conformite = null; ETAT.inao = null; ETAT.inaoRapprochement = null; ETAT.baux = []; ETAT.bauxRapprochement = null; ETAT.prixVins = null; ETAT.prixVinsModif = null; ETAT.depots = []; ETAT.liens = null; ETAT.piecesTexte = null; ETAT.louees = []; ETAT.locaux = null; ETAT.loueesTitulaires = null; ETAT.loueesTitulairesCle = null; /* envoi 94 : rien de la société précédente ne doit nourrir le compteur ni les alertes */ chargerLectures(soc); ETAT.resultats.clear(); ETAT.regionsChoisies = new Map(); ETAT.faites = new Set([1]);
  $("qui").hidden = false; $("perimetre").hidden = false; /* envoi 97 : le périmètre ne se montre qu'une fois un dossier ouvert */ $("b-analyser").disabled = true; $("b-analyser-2").disabled = true;
  ETAT.echeanceTexte = ""; majEnteteSociete();   /* envoi 134 */
  $("titre-parcelles").textContent = "Parcelles détenues par " + soc.denomination;
  $("chiffres-parcelles").innerHTML = ""; $("aide-parcelles").textContent = ""; $("source-parcelles").hidden = true; $("source-parcelles").open = false; etat("etat-parcelles", "Lecture des parcelles (REDPAR)…");
  allerA(2);
  try{
    const r = await fetch("/api/parcelles?siren=" + soc.siren); const d = await r.json();
    if(!r.ok) throw new Error(d.erreur || "erreur " + r.status);
    ETAT.parcelles = d.parcelles; ETAT.faites.add(2);
    $("chiffres-parcelles").innerHTML = chiffre(nf.format(d.total), "parcelles détenues") + chiffre(ha(d.contenance_m2) + " ha", "surface cadastrale")
      + chiffre(nf.format(d.vignes), "parcelles en nature de vigne") + chiffre(ha(d.contenance_vigne_m2) + " ha", "surface en vigne au cadastre");
    const nonPleine = d.parcelles.filter((p) => droitsAutres(p).length);
    if(nonPleine.length) $("chiffres-parcelles").innerHTML += chiffre(nf.format(nonPleine.length), "parcelles où la société n’est pas pleine propriétaire (usufruit, nue-propriété, emphytéose…)");
    $("source-parcelles").hidden = false;
    $("aide-parcelles").textContent = "Source : " + d.source + (d.millesime ? ", millésime " + d.millesime : "") + "." + (d.tronque ? " Liste tronquée par REDPAR." : "")
      + " Le fichier ne connaît que la propriété et les droits réels ou de gestion (usufruit, nue-propriété, emphytéose, bail à construction, gestionnaire…) : le preneur à bail rural, qui n’a qu’un droit personnel, n’y figure jamais. Les vignes exploitées sans être détenues sont repérées après l’analyse, par le croisement avec le registre parcellaire graphique (onglet « Supposées louées ») et par le relevé du casier.";
    etat("etat-parcelles", d.total ? "" : "Aucune parcelle au nom de cette société dans le fichier des propriétaires.");
    $("vignes-seules").checked = false; majPerimetre();   /* envoi 101 : par principe, on audite tout le foncier */
    $("b-analyser").disabled = $("b-analyser-2").disabled = !d.total;
    $("qui-societe").title = nf.format(d.total) + " parcelle" + (d.total > 1 ? "s" : "") + ", dont " + nf.format(d.vignes) + " en vigne"; majEnteteSociete();   /* envoi 134 : le nombre de parcelles passe en infobulle */
    allerA(2);
  }catch(x){ etat("etat-parcelles", "Parcelles indisponibles : " + (x.message || x), true); majEnteteSociete(); }
}

/* envoi 93 (07/12/2026, JFD : « fais plutôt en haut à côté de l'accord Google un on/off de même nature entre vignes seules / tout le
   patrimoine foncier ») : la case « Vignes seules » devient un interrupteur à deux positions, en tête de page. À gauche, les seules
   parcelles en nature de vigne ; à droite, toutes les parcelles. La case d'origine reste, cachée : le reste du code la lit toujours. */
function majPerimetre(note){
  const vignes = $("vignes-seules").checked;
  $("b-perimetre").setAttribute("aria-checked", vignes ? "false" : "true");
  $("per-vignes").classList.toggle("actif", vignes); $("per-tout").classList.toggle("actif", !vignes); $("perimetre").classList.toggle("tout", !vignes);
  $("per-note").hidden = !(note && ETAT.resultats && ETAT.resultats.size);
}
function choisirPerimetre(vignes){ if($("vignes-seules").checked === vignes) return; $("vignes-seules").checked = vignes; majPerimetre(true); }
$("b-perimetre").addEventListener("click", () => choisirPerimetre(!$("vignes-seules").checked));
$("per-vignes").addEventListener("click", () => choisirPerimetre(true));
$("per-tout").addEventListener("click", () => choisirPerimetre(false));

/* ---------- ③ appellations et surfaces, par lots de 30 ---------- */
async function analyser(){
  $("per-note").hidden = true;
  if(!e94OuvertureOk()){ e94Fiche(true); etat("etat-parcelles", "Complétez d’abord la fiche du dossier (numéro Kivia, opération, délai de l’audit), en haut de la page.", true); return; }
  const liste = ETAT.parcelles.filter((p) => !$("vignes-seules").checked || p.vigne);
  if(!liste.length){ etat("etat-parcelles", "Aucune parcelle à analyser."); return; }
  $("b-analyser").disabled = $("b-analyser-2").disabled = true; $("barre").hidden = true; ETAT.resultats.clear();   /* envoi 38 : la jauge du bandeau remplace la barre fine */
  ETAT.louees = []; ETAT.vignesDeclarees = []; ETAT.aRegarder = []; ETAT.valorisation = null; ETAT.terres = null; ETAT.dvf = null; ETAT.acces = null; ETAT.groupe = null; ETAT.liens = null; ETAT.batiments = null; ETAT.histo = null; ETAT.risques = null; ETAT.urba = null; ETAT.rne = null; ETAT.marques = null; if(ETAT.risquesMinuterie){ clearTimeout(ETAT.risquesMinuterie); ETAT.risquesMinuterie = null; }
  $("b-rapport").hidden = $("b-rapport-en").hidden = $("b-note").hidden = $("b-client").hidden = $("b-excel").hidden = $("b-zip").hidden = true;
  allerA(3); onglet("synthese"); progDebut();
  /* envoi 125 (07/12/2026, JFD : « sur la rapidité de l'analyse, on peut rien faire ? ») : les lots de 30 parcelles partent par
     trois à la fois (ils partaient un par un) ; l'ordre d'arrivée n'importe pas, chaque résultat est rangé sous sa référence. */
  let fait = 0, erreurs = 0;
  const lots = []; for(let i = 0; i < liste.length; i += 30) lots.push(liste.slice(i, i + 30).map((p) => p.ref));
  etat("etat-analyse", "Appellations et surfaces : 0 / " + liste.length + " parcelles…");
  const unLot = async (lot) => {
    try{
      const r = await fetch("/api/vignes", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({parcelles: lot})});
      const d = await r.json(); if(!r.ok) throw new Error(d.erreur || "erreur " + r.status);
      d.resultats.forEach((x) => { ETAT.resultats.set(x.ref, x); if(x.erreur) erreurs++; });
    }catch(x){ lot.forEach((ref) => ETAT.resultats.set(ref, {ref, erreur: x.message || String(x)})); erreurs += lot.length; }
    fait = Math.min(liste.length, fait + lot.length);
    $("barre").firstElementChild.style.width = Math.round(fait / liste.length * 100) + "%";
    etat("etat-analyse", "Appellations et surfaces : " + fait + " / " + liste.length + " parcelles…");
  };
  let prochain = 0; const ouvrier = async () => { while(prochain < lots.length){ const lot = lots[prochain++]; await unLot(lot); } };
  await Promise.all([ouvrier(), ouvrier(), ouvrier(), ouvrier(), ouvrier()]);   /* envoi 137 : cinq à la fois (trois avant), première étape dont toutes les autres dépendent */
  etat("etat-analyse", fait + " parcelle" + (fait > 1 ? "s" : "") + " analysée" + (fait > 1 ? "s" : "") + (erreurs ? ", dont " + erreurs + " sans réponse (onglet Écarts)" : "") + ".");
  $("b-analyser").disabled = $("b-analyser-2").disabled = false; $("barre").hidden = true;
  ETAT.faites.add(3); normaliserRpg(); afficher(); allerA(3);
  ETAT.plan = null; if(ETAT.carte){ const leg = $("legende-carte"), ct = $("carte"); ETAT.carte.remove(); ETAT.carte = null;
    if(leg && ct){ leg.classList.remove("leaflet-control", "legende-carte"); ct.after(leg); } }   /* envoi 128 : la légende survit à la carte */
  await suiteAnalyse();
  if(ETAT.cvi || ETAT.dr || ETAT.inao) afficherCVI();
  $("b-rapport").hidden = $("b-rapport-en").hidden = $("b-note").hidden = $("b-client").hidden = $("b-excel").hidden = $("b-zip").hidden = false;   /* envoi 4 : rapport Word, une fois protections et supposées louées connues */
}

/* ---------- 01/12/2026 (demande de JFD) : enchaînement visible des étapes après l'analyse ----------
   Bandeau « Analyse en cours — étape n sur 10 : … » dans la barre fixe ; pastilles des onglets qui attendent en « … »
   clignotant. Une étape en erreur n'arrête plus la suite : elle est signalée à la fin. */
const ETAPES_SUITE = [
  ["protections réglementaires", () => protections(), ["protections"]],
  ["supposées louées", () => fermages(), ["louees"]],
  ["valorisation des vignes", () => valoriser(), ["valeur"]],
  ["valorisation des terres", () => valoriserTerres(), []],
  ["ventes enregistrées (DVF)", () => ventesDvf(), []],
  ["groupe et société mère", () => groupe(), []],   /* pastille Groupe libérée après les marques */
  ["actes et comptes au RNE", () => rne(), []],
  ["marques, dessins et modèles", () => marques(), []],
  ["sociétés liées (BODACC)", () => liensBodacc(), []],
  ["urbanisme", () => urbanisme(), ["urbanisme"]],
  ["accès et enclavement", () => acces(), []],
  ["bâtiments et autorisations", () => batiments(), ["batiments"]],
  ["filiation cadastrale (HISTO)", () => filiation(), ["filiation"]],   /* envoi 73 */
];
/* envoi 125 : les étapes de la suite partent EN MÊME TEMPS (six au plus), sauf celles qui ont besoin d'une autre :
   la valorisation des terres attend les vignes valorisées et les supposées louées ; le RNE et les marques attendent le groupe.
   Les autres ne lisent que les parcelles et leurs contours (vérifié au code le 07/12/2026). */
const DEPEND_ETAPE = {"valorisation des terres": ["supposées louées", "valorisation des vignes"], "actes et comptes au RNE": ["groupe et société mère"], "marques, dessins et modèles": ["groupe et société mère"]};
const ETAPES_EN_MEME_TEMPS = 6;
/* envoi 38 (03/12/2026, JFD) : bandeau agrandi avec pourcentage et jauge d'ensemble, et une jauge sous chaque onglet.
   Phase 0 = appellations et surfaces, puis les étapes ci-dessus ; dans une étape, l'avancée « fait / total » de sa ligne d'état. */
/* envoi 41 (03/12/2026) : poids de chaque étape dans le pourcentage et le temps restant = durée relevée sur Lascombes (277 parcelles,
   136 s : appellations 20 s, protections 88 s, urbanisme 16 s, le reste quelques secondes). Étape inconnue : poids 2. */
const POIDS_ETAPE = {"appellations et surfaces": 20, "protections réglementaires": 88, "supposées louées": 3, "valorisation des vignes": 1, "valorisation des terres": 1,
  "ventes enregistrées (DVF)": 4, "groupe et société mère": 2, "actes et comptes au RNE": 2, "marques, dessins et modèles": 2, "sociétés liées (BODACC)": 3, "urbanisme": 16, "accès et enclavement": 4, "bâtiments et autorisations": 4, "filiation cadastrale (HISTO)": 4};
const ONGLETS_ETAPE = {"protections réglementaires": ["protections"], "supposées louées": ["louees"], "valorisation des vignes": ["valeur"],
  "valorisation des terres": ["valeur"], "ventes enregistrées (DVF)": ["valeur"], "groupe et société mère": ["groupe"], "actes et comptes au RNE": ["groupe"],
  "marques, dessins et modèles": ["groupe"], "sociétés liées (BODACC)": ["groupe"], "urbanisme": ["urbanisme"], "accès et enclavement": ["urbanisme"], "bâtiments et autorisations": ["batiments"], "filiation cadastrale (HISTO)": ["filiation"]};
/* niveau du vin en unités du dessin (attribut SVG : un « px » en style CSS est mis à l'échelle et faussait le niveau une fois le verre agrandi) */
function niveauVin(y, id){ $(id || "vin").setAttribute("transform", "translate(0 " + Number(y).toFixed(1) + ")"); }
/* envoi 102 : deux verres. Le premier se remplit de 0 à 50 %, la bouteille passe alors au-dessus du second, qui se remplit de 50 à 100 %. */
function niveauxVin(glob){
  const g = Math.max(0, Math.min(1, glob)), z = $("encours"), second = g >= 0.5;
  niveauVin(24 - 19 * Math.min(1, g * 2)); niveauVin(24 - 19 * Math.max(0, g * 2 - 1), "vin2");
  if(second !== z.classList.contains("second")){
    z.classList.toggle("second", second);
    if(second && !z.classList.contains("fini")){ z.classList.add("passe"); clearTimeout(PROG.passe); PROG.passe = setTimeout(() => z.classList.remove("passe"), 850); }
  }
}
var PROG = {actif: false, phases: [], i: -1, sub: 0, debut: 0, titre: ""};
function progDebut(){
  PROG.phases = [{nom: "appellations et surfaces", onglets: ["synthese", "parcelles", "ecarts", "plan"]}].concat(ETAPES_SUITE.map(([nom]) => ({nom, onglets: ONGLETS_ETAPE[nom] || []})));
  if(PLANS_LOT.actif) PLANS_LOT.finir("interrompu par une nouvelle analyse");   /* envoi 129 */
  PROG.actif = true; PROG.faits = null; PROG.debut = Date.now(); PROG.debuts = {0: Date.now()}; PROG.durees = {}; PROG.n = (ETAT.parcelles || []).filter((p) => !$("vignes-seules").checked || p.vigne).length; const dz = $("encours-durees"); if(dz){ dz.hidden = true; dz.open = false; } PROG.reste = null; PROG.glob = 0;
  if(PROG.minuterie) clearInterval(PROG.minuterie); PROG.minuterie = setInterval(() => { if(PROG.actif) majJauges(); else { clearInterval(PROG.minuterie); PROG.minuterie = null; } }, 1000);
  PROG.titre = document.title.replace(/^\(\d+\/\d+\) /, "");
  const bandeau = $("encours"); bandeau.hidden = false; bandeau.classList.remove("fini", "replie", "sante", "second", "passe"); clearTimeout(PROG.repli); bandeau.title = ""; PROG.finLe = 0; controleRaz();
  $("encours-cases").innerHTML = PROG.phases.map(() => "<i></i>").join("");
  document.querySelectorAll(".onglet").forEach((o) => { let j = o.querySelector(".jauge-onglet");
    if(!j){ j = document.createElement("span"); j.className = "jauge-onglet"; j.innerHTML = "<i></i>"; o.appendChild(j); }
    j.classList.remove("pleine"); j.hidden = true; });
  progEtape(0);
}
/* envoi 126 (JFD : « le système de points rouges et jaunes n'est plus cohérent ») : les étapes finissant dans le désordre, les points
   ne désignent plus une étape précise ; ils se lisent de gauche à droite : étapes finies (rubis foncé, orange si erreur), puis
   étapes en cours (qui clignotent), puis étapes à venir (grains clairs). */
function majPoints(){
  const cases = [...$("encours-cases").children], P = PROG.phases || []; if(!cases.length || !PROG.faits) return;
  const finies = [...PROG.faits].length, err = (PROG.erreurs || 0), cours = Object.keys(PROG.debuts || {}).filter((k) => !PROG.faits.has(+k)).length;
  cases.forEach((c, k) => { c.className = k < finies - err ? "faite" : k < finies ? "erreur" : k < finies + cours ? "courante" : ""; });
  const noms = P.map((p) => p.nom);
  cases.forEach((c) => { c.title = ""; });
  if(cases[0]) cases[0].parentElement.title = finies + " étape" + (finies > 1 ? "s" : "") + " finie" + (finies > 1 ? "s" : "") + " sur " + noms.length + (cours ? ", " + cours + " en cours" : "");
}
function progEtape(i){
  PROG.i = i; PROG.sub = 0; const P = PROG.phases, cases = [...$("encours-cases").children];
  if(cases[i]) cases[i].className = "courante";
  $("encours-texte").textContent = "Analyse en cours — étape " + (i + 1) + " sur " + P.length + " : " + P[i].nom + "…";
  document.title = "(" + (i + 1) + "/" + P.length + ") " + PROG.titre; majJauges();
}
/* envoi 126 (07/12/2026, JFD : « l'estimatif du temps n'est pas cohérent ») : depuis que les étapes tournent en même temps, le temps
   restant n'est plus la SOMME des étapes restantes mais la plus longue des CHAÎNES restantes. Chaque étape a une durée attendue
   (secondes par parcelle mesurées à la dernière analyse sur ce poste, à défaut les poids relevés sur Lascombes) ; pour une étape en
   cours, on retire le temps déjà passé. Le pourcentage = temps écoulé / (écoulé + restant), si bien que jauge, verres et minutes
   restantes disent la même chose. */
const DUREES_CLE = "vitis.durees";
function dureeAttendue(nom){
  const n = Math.max(1, PROG.n || 1); let parP = null;
  try{ const m = JSON.parse(localStorage.getItem(DUREES_CLE) || "{}"); if(m[nom] > 0) parP = m[nom]; }catch(e){}
  if(parP == null){ parP = (POIDS_ETAPE[nom] || 2) / 277; if(nom === "appellations et surfaces" || nom === "protections réglementaires") parP /= 2.5; }
  return Math.max(1, parP * n);
}
function resteAttendu(){
  const P = PROG.phases, now = Date.now(); if(!P || !P.length) return 0;
  const passe = (k) => PROG.debuts && PROG.debuts[k] ? (now - PROG.debuts[k]) / 1000 : 0;
  const finEst = new Map();
  const fin = (k) => { if(finEst.has(k)) return finEst.get(k);
    let v; const nom = P[k].nom, att = dureeAttendue(nom);
    if(PROG.faits && PROG.faits.has(k)) v = 0;
    else if(PROG.debuts && PROG.debuts[k]) v = Math.max(2, att - passe(k));
    else { const deps = k === 0 ? [] : [0].concat((DEPEND_ETAPE[nom] || []).map((d) => P.findIndex((p) => p.nom === d)).filter((x) => x > 0));
      v = att + Math.max(0, ...deps.map(fin)); }
    finEst.set(k, v); return v; };
  return Math.max(0, ...P.map((_, k) => fin(k)));
}
function majJauges(){
  const P = PROG.phases, n = P.length; if(!n) return;
  const frac = (k) => { if(!PROG.actif || (PROG.faits && PROG.faits.has(k))) return 1;
    if(PROG.debuts && PROG.debuts[k]) return Math.min(0.95, (Date.now() - PROG.debuts[k]) / 1000 / dureeAttendue(P[k].nom));
    return 0; };
  const ecoule = (Date.now() - (PROG.debut || Date.now())) / 1000, reste = resteAttendu();
  const glob = !PROG.actif ? 1 : Math.min(0.99, ecoule / Math.max(1, ecoule + reste)), pc = Math.min(100, Math.round(glob * 100));
  PROG.resteBrut = reste; majPoints();
  $("encours-pct").textContent = pc + " %"; PROG.glob = glob; afficherReste(); $("encours-jauge").style.width = (glob * 100).toFixed(1) + "%";
  niveauxVin(glob);   /* envoi 76 : verre vide à 24, rempli aux deux tiers à 5 ; envoi 102 : deux verres */
  document.querySelectorAll(".onglet").forEach((o) => { const j = o.querySelector(".jauge-onglet"); if(!j) return;
    const cle = o.dataset.onglet, ks = cle === "pieces" ? P.map((_, k) => k) : P.map((p, k) => p.onglets.includes(cle) ? k : -1).filter((k) => k >= 0);
    if(!ks.length){ j.hidden = true; return; }
    const v = ks.reduce((s, k) => s + frac(k), 0) / ks.length; j.hidden = false;
    j.firstElementChild.style.width = (v * 100).toFixed(1) + "%"; j.classList.toggle("pleine", v >= 1);
    o.title = v >= 1 ? "" : "Chargement : " + Math.round(v * 100) + " %"; });
}
/* envoi 40 (03/12/2026, JFD) : estimation du temps restant sous le pourcentage — temps écoulé rapporté à l'avancée, lissé,
   recalculé chaque seconde ; affichée après 10 s et 5 % (avant, « estimation en cours »). Les étapes n'ont pas toutes la même durée : ordre de grandeur. */
function afficherReste(){
  const el = $("encours-reste"); if(!el) return;
  if(!PROG.actif){ el.textContent = ""; return; }
  const ecoule = (Date.now() - PROG.debut) / 1000;
  if(ecoule < 5){ el.textContent = "estimation en cours…"; return; }
  const brut = resteAttendu(); PROG.reste = PROG.reste == null ? brut : 0.6 * PROG.reste + 0.4 * brut;   /* envoi 126 : modèle par chaînes d'étapes */
  const r = Math.max(0, PROG.reste), m = Math.floor(r / 60), sec = Math.round((r % 60) / 15) * 15;
  el.textContent = r < 60 ? "moins d’une minute restante" : "environ " + (sec === 60 ? m + 1 : m) + " min" + (sec && sec < 60 ? " " + sec + " s" : "") + " restante" + ((sec === 60 ? m + 1 : m) > 1 || sec ? "s" : "");
}
async function suiteAnalyse(){
  const texte = $("encours-texte"), enErreur = [];
  const attente = (cles, oui) => cles.forEach((k) => { const n = $("n-" + k); if(!n) return; n.classList.toggle("attente", oui); if(oui) n.textContent = "…"; });
  attente(["protections", "louees", "valeur", "groupe", "urbanisme", "batiments", "filiation"], true);
  if(!PROG.actif) progDebut();
  risquesAuto();   /* envoi 106 : la liste des parcelles est arrêtée, RISQUES part en parallèle */
  const cases = [...$("encours-cases").children];
  if(cases[0]) cases[0].className = "faite";
  /* envoi 125 : planificateur. Une étape part dès que celles dont elle dépend sont finies, six au plus en même temps. */
  PROG.faits = new Set([0]); PROG.erreurs = 0; PROG.durees[0] = (Date.now() - PROG.debuts[0]) / 1000; majJauges();
  const nb = ETAPES_SUITE.length, etatEtape = new Array(nb).fill("attente"), finies = new Set(), enCours = new Set();
  const montrer = () => { const noms = ETAPES_SUITE.filter((_, i) => etatEtape[i] === "cours").map(([n]) => n);
    texte.textContent = "Analyse en cours — " + (finies.size + 1) + " étape" + (finies.size ? "s" : "") + " sur " + (nb + 1) + " terminée" + (finies.size ? "s" : "") + (noms.length ? " ; en cours : " + noms.join(", ") + "…" : "…");
    document.title = "(" + (finies.size + 1) + "/" + (nb + 1) + ") " + PROG.titre; };
  const pret = (i) => (DEPEND_ETAPE[ETAPES_SUITE[i][0]] || []).every((d) => finies.has(d));
  const groupeFini = () => ["groupe et société mère", "actes et comptes au RNE", "marques, dessins et modèles", "sociétés liées (BODACC)"].every((n) => finies.has(n));
  await new Promise((fin) => {
    const lancer = () => {
      if(finies.size === nb){ fin(); return; }
      for(let i = 0; i < nb && enCours.size < ETAPES_EN_MEME_TEMPS; i++){
        if(etatEtape[i] !== "attente" || !pret(i)) continue;
        const [nom, f, cles] = ETAPES_SUITE[i]; etatEtape[i] = "cours"; enCours.add(i); PROG.debuts[i + 1] = Date.now();
        Promise.resolve().then(f).then(() => {},
          (e) => { PROG.erreurs = (PROG.erreurs || 0) + 1; enErreur.push(nom + " (" + ((e && e.message) || e) + ")"); console.error("VITIS, étape « " + nom + " » :", e); })
          .then(() => { etatEtape[i] = "finie"; enCours.delete(i); finies.add(nom); PROG.faits.add(i + 1); PROG.durees[i + 1] = (Date.now() - PROG.debuts[i + 1]) / 1000;
            attente(cles, false); if(groupeFini()) attente(["groupe"], false); majJauges(); montrer(); lancer(); });
      }
      montrer();
    };
    lancer();
  });
  ["protections", "louees", "valeur", "groupe", "urbanisme", "batiments", "filiation"].forEach((k) => { const n = $("n-" + k); if(n && n.textContent === "…") n.textContent = "!"; n && n.classList.remove("attente"); });
  /* envoi 124 : une pièce lue pendant l'analyse (relevé du casier, attestation de l'INAO…) est reprise avant l'enregistrement */
  if(ETAT.piecesPendant){ ETAT.piecesPendant = false; texte.textContent = "Prise en compte des pièces déposées pendant l’analyse…";
    try{ afficher(); if(ETAT.bareme){ await valoriser(); await valoriserTerres(); } }catch(e){ enErreur.push("reprise des pièces déposées (" + (e.message || e) + ")"); } }
  /* envoi 126 : durée de chaque étape, gardée sur ce poste (secondes par parcelle) pour l'estimation suivante, et montrée repliée */
  try{ const P = PROG.phases, n = Math.max(1, PROG.n || 1), m = JSON.parse(localStorage.getItem(DUREES_CLE) || "{}");
    P.forEach((p, k) => { if(PROG.durees[k] > 0) m[p.nom] = PROG.durees[k] / n; }); localStorage.setItem(DUREES_CLE, JSON.stringify(m)); }catch(e){}
  { const P = PROG.phases, dz = $("encours-durees"), l = $("encours-durees-l");
    if(dz && l){ const fs = (x) => x >= 60 ? Math.floor(x / 60) + " min " + Math.round(x % 60) + " s" : (x < 1 ? "moins d’1 s" : Math.round(x) + " s");
      l.innerHTML = "<ol>" + P.map((p, k) => ({p, k, d: PROG.durees[k]})).filter((x) => x.d != null).sort((a, b) => b.d - a.d)
        .map((x) => "<li>" + echap(x.p.nom) + " : <b>" + fs(x.d) + "</b></li>").join("") + "</ol>"; dz.hidden = false; } }
  PROG.actif = false; majJauges();
  /* envoi 135 (07/12/2026, JFD : « ok pour ta proposition sur les plans ») : les plans A3 ne partent plus d'office ; la pastille
     grise du bandeau ou le bouton de l'onglet Plans les font produire à la demande */
  try{ majPlansProd(); majPlansProduits(); }catch(e){ console.error("VITIS, plans colorisés :", e); }
  niveauxVin(1); $("encours").classList.remove("passe"); $("encours").classList.add("fini"); document.title = PROG.titre;
  voyants();   /* envoi 54 : avant l'enregistrement, pour figer les voyants dans la version */
  enregistrerVersion();   /* envoi 49 : chaque analyse terminée devient une version du dossier */
  /* envoi 100 (JFD : « le temps exact que ça a pris ») : durée à la seconde, et non plus arrondie à la minute */
  const dureeS = Math.max(1, Math.round((Date.now() - PROG.debut) / 1000)), dureeTexte = (dureeS >= 60 ? Math.floor(dureeS / 60) + " min " : "") + (dureeS % 60) + " s";
  texte.textContent = "✓ Analyse terminée en " + dureeTexte + (enErreur.length ? " — étape" + (enErreur.length > 1 ? "s" : "") + " en erreur : " + enErreur.join(" ; ") : "") + ".";
  PROG.finLe = Date.now();   /* envoi 108 : une pièce déposée après cette heure n'est pas dans la version enregistrée */
  ETAT.analyseLe = PROG.finLe; ETAT.etapesErreur = enErreur.slice();   /* envoi 142 : pour l'executive summary du rapport */
  majRisquesBandeau();
  /* envoi 92 (07/12/2026, JFD : « quand l'analyse est terminée je veux que ça se replie ») : le bandeau se réduit à une ligne ;
     un clic le déplie ou le replie. S'il y a une étape en erreur, il reste déplié pour qu'on la voie. */
  /* envoi 96 : sans erreur, les deux verres trinquent d'abord (quatre secondes), puis le bandeau se replie */
  $("encours").classList.toggle("sante", !enErreur.length); $("encours").title = "Cliquer pour déplier ou replier";
  clearTimeout(PROG.repli); if(!enErreur.length) PROG.repli = setTimeout(() => { const z = $("encours"); if(z.classList.contains("fini") && z.classList.contains("sante")) z.classList.add("replie"); }, 4200);
  e94FinAnalyse();
}
$("encours-durees").addEventListener("click", (e) => e.stopPropagation());   /* envoi 126 : déplier les durées ne replie pas le bandeau */
$("encours").addEventListener("click", () => { const z = $("encours"); if(z.classList.contains("fini")) z.classList.toggle("replie"); });
$("encours-risques").addEventListener("click", (ev) => { ev.stopPropagation(); const R = ETAT.risques;
  onglet("protections"); const c = $("b-risques"), bloc = c && c.closest("details"); if(bloc) bloc.open = true; if(c) setTimeout(() => c.scrollIntoView({behavior: "smooth", block: "center"}), 60);
  if(R && R.interrompu && R.interroger && !R.fin){ c.disabled = true; lancerSuiviRisques(); }
  else if((!R || (!R.fin && !R.travail && !R.envoi)) && c && !c.disabled && ETAT.resultats && ETAT.resultats.size) commanderRisques(false); });   /* envoi 133 : la pastille commande l'état des risques à la demande */
/* ---------- envoi 108 : contrôle des pièces du dossier, à la demande, une fois l'analyse terminée ----------
   Quatre questions : chaque pièce déposée a-t-elle été lue ; sa lecture est-elle enregistrée en base (la base est relue) ; a-t-elle été
   déposée avant la fin de la dernière analyse (sinon la version enregistrée ne la reprend pas) ; que reste-t-il à recevoir. */
function controleRaz(){ const b = $("encours-controle"), z = $("controle-pieces"); if(b){ b.textContent = "Vérifier les pièces du dossier"; b.className = "risques-b"; b.disabled = false; } if(z){ z.hidden = true; z.innerHTML = ""; } }
async function controlerPieces(){
  const b = $("encours-controle"), z = $("controle-pieces"), soc = ETAT.societe; if(!soc || !z) return;
  b.disabled = true; b.textContent = "Vérification…"; b.className = "risques-b encours-r";
  const dep = (ETAT.depots || []).slice(), enLecture = (typeof DEPOT !== "undefined" && DEPOT.file) || [];
  const hm = (d) => d.getHours() + " h " + String(d.getMinutes()).padStart(2, "0");
  const heure = (iso) => { const d = new Date(iso); return isNaN(d) ? "" : d.toLocaleDateString("fr-FR") + " à " + hm(d); };
  const noms = (l) => l.map((d) => "« " + d.fichier + " »").join(", ");
  const L = [], li = (cl, t, detail) => L.push('<li class="' + cl + '"><i>' + (cl === "ok" ? "✓" : cl === "non" ? "!" : "·") + "</i><span>" + t + (detail ? "<small>" + echap(detail) + "</small>" : "") + "</span></li>");
  let aVoir = 0;
  /* 1) lecture */
  if(enLecture.length){ aVoir++; li("non", "Lecture encore en cours pour " + enLecture.length + " fichier" + (enLecture.length > 1 ? "s" : "") + " : relancez la vérification quand elle sera finie.", enLecture.map((f) => f.fichier).join(", ")); }
  const lues = dep.filter((d) => d.etat === "lu"), partielles = dep.filter((d) => d.etat === "partiel"), inconnues = dep.filter((d) => d.etat !== "lu" && d.etat !== "partiel");
  if(!dep.length) li("info", "Aucune pièce n’a été déposée dans ce dossier.");
  else{
    if(lues.length === dep.length) li("ok", dep.length + " pièce" + (dep.length > 1 ? "s déposées, toutes lues" : " déposée, lue") + ".");
    else li("ok", lues.length + " pièce" + (lues.length > 1 ? "s lues" : " lue") + " sur " + dep.length + " déposée" + (dep.length > 1 ? "s" : "") + ".");
    if(partielles.length){ aVoir++; li("non", partielles.length + " pièce" + (partielles.length > 1 ? "s lues" : " lue") + " en partie seulement : à relire à l’œil.", noms(partielles)); }
    if(inconnues.length){ const sans = inconnues.filter((d) => !d.rattache); if(sans.length){ aVoir++; li("non", sans.length + " pièce" + (sans.length > 1 ? "s non reconnues" : " non reconnue") + " et non rattachée" + (sans.length > 1 ? "s" : "") + " à une pièce attendue : VITIS n’en a rien tiré.", noms(sans)); }
      const avec = inconnues.filter((d) => d.rattache); if(avec.length) li("info", avec.length + " pièce" + (avec.length > 1 ? "s non reconnues, rattachées" : " non reconnue, rattachée") + " à la main à une pièce attendue (comptée reçue, non lue).", noms(avec)); }
  }
  /* 2) enregistrement : on relit la base */
  if(dep.length){
    let base = null, panne = "";
    try{ const r = await accesAppel("/api/entreprises?lectures=" + encodeURIComponent(soc.siren)), x = await r.json(); if(!r.ok) throw new Error(x.erreur || "erreur " + r.status); base = (x.lectures && x.lectures.depots) || []; }
    catch(e){ panne = String((e && e.message) || e); }
    if(ETAT.societe !== soc){ controleRaz(); return; }
    if(base === null){ aVoir++; li("non", "Enregistrement non vérifié : la base n’a pas répondu.", panne); }
    else{ const cle = (d) => d.fichier + "|" + d.le, enBase = new Set(base.map(cle)), manquent = dep.filter((d) => !enBase.has(cle(d)));
      if(!manquent.length) li("ok", "Lectures enregistrées en base : les " + dep.length + " pièce" + (dep.length > 1 ? "s y figurent" : " y figure") + ", vous les retrouverez à la réouverture du dossier.");
      else{ aVoir++; li("non", manquent.length + " lecture" + (manquent.length > 1 ? "s ne sont pas" : " n’est pas") + " en base (gardée" + (manquent.length > 1 ? "s" : "") + " sur ce poste seulement). Cliquez sur « Enregistrer de nouveau ».", noms(manquent)); z.dataset.reenregistrer = "1"; } }
  }
  /* 3) dernière analyse et version */
  const fin = PROG.finLe || 0, apres = fin ? dep.filter((d) => new Date(d.le).getTime() > fin) : [];
  if(dep.length && fin){
    if(!apres.length) li("ok", "Toutes les pièces ont été déposées avant la fin de la dernière analyse (" + heure(fin) + ") : l’écran et la version enregistrée du dossier en tiennent compte.");
    else{ aVoir++; li("non", apres.length + " pièce" + (apres.length > 1 ? "s déposées" : " déposée") + " après la fin de la dernière analyse (" + heure(fin) + "). L’écran a été recalculé pour le casier viticole et l’attestation de l’INAO, mais la version enregistrée du dossier ne " + (apres.length > 1 ? "les" : "la") + " reprend pas : relancez l’analyse.", noms(apres)); z.dataset.relancer = "1"; }
  }
  /* 4) ce qui reste à recevoir */
  /* envoi 138 (07/12/2026, JFD : « comment on peut passer en vert alors qu'on n'a pas toutes les pièces ? ») : une pièce attendue
     non reçue est désormais un point à voir ; le verdict ne passe au vert que si toutes les pièces attendues sont reçues, avec la
     liste de celles qui manquent */
  try{ const toutes = ETAT.dossier && ETAT.piecesTexte ? piecesDuDossier() : [], recues = toutes.filter((x) => x.statut === "recue"), manquent = toutes.filter((x) => x.statut !== "recue"), reste = manquent.length;
    if(toutes.length){
      if(reste){ aVoir++; li("non", recues.length + " pièce" + (recues.length > 1 ? "s reçues" : " reçue") + " sur " + toutes.length + " attendues : " + reste + " manque" + (reste > 1 ? "nt" : "") + " encore (onglet Demande de pièces).",
        manquent.map((x) => (x.libelle || x.cle) + (x.statut === "demandee" ? " (demandée" + (x.demandee_le ? " le " + new Date(x.demandee_le).toLocaleDateString("fr-FR") : "") + ")" : " (jamais demandée)")).join(" ; ")); }
      else li("ok", "Les " + toutes.length + " pièces attendues sont reçues.");
    }
  }catch(e){}
  const bon = dep.length > 0 && !aVoir, maintenant = hm(new Date());
  const relancer = z.dataset.relancer === "1", reenr = z.dataset.reenregistrer === "1"; delete z.dataset.relancer; delete z.dataset.reenregistrer;
  z.className = "controle " + (bon ? "bon" : aVoir ? "a-voir" : "");
  z.innerHTML = "<h3>" + (bon ? "✓ Toutes les pièces attendues sont reçues, lues, et le dossier est à jour" : aVoir ? "Pièces du dossier : " + aVoir + " point" + (aVoir > 1 ? "s" : "") + " à voir" : "Pièces du dossier") + "</h3><ul>" + L.join("") + "</ul>"
    + '<div class="ligne"><span class="petit">Contrôle fait à ' + maintenant + " par lecture de la base.</span>"
    + (reenr ? '<button type="button" class="b second petit-b" data-ctl="enregistrer">Enregistrer de nouveau</button>' : "")
    + (relancer ? '<button type="button" class="b petit-b" data-ctl="relancer">Relancer l’analyse</button>' : "")
    + '<button type="button" class="b second petit-b" data-ctl="detail">Voir les pièces déposées</button><button type="button" class="e94-lien" data-ctl="fermer">Fermer</button></div>';
  z.hidden = false;
  b.disabled = false; b.textContent = bon ? "✓ Pièces vérifiées à " + maintenant : aVoir ? "Pièces : " + aVoir + " point" + (aVoir > 1 ? "s" : "") + " à voir" : "Pièces vérifiées à " + maintenant; b.className = "risques-b" + (bon ? " pret" : aVoir ? " alerte" : "");
  setTimeout(() => z.scrollIntoView({behavior: "smooth", block: "center"}), 60);
}
$("encours-controle").addEventListener("click", (ev) => { ev.stopPropagation(); controlerPieces(); });
$("controle-pieces").addEventListener("click", async (ev) => {
  const c = ev.target.closest("[data-ctl]"); if(!c) return; const quoi = c.dataset.ctl;
  if(quoi === "fermer"){ $("controle-pieces").hidden = true; }
  else if(quoi === "detail"){ onglet("demandes"); const d = document.querySelector('[data-panneau="demandes"] [data-depot]'); if(d) setTimeout(() => d.scrollIntoView({behavior: "smooth", block: "center"}), 60); }
  else if(quoi === "enregistrer"){ c.disabled = true; c.textContent = "Enregistrement…"; await sauverLectures(); controlerPieces(); }
  else if(quoi === "relancer"){ $("controle-pieces").hidden = true; $("b-analyser").click(); }
});
/* envoi 104 : raccourcis du bandeau « Pendant ce temps ». L'analyse continue : on ne fait que changer d'onglet ou ouvrir un bloc. */
/* envoi 114 (07/12/2026, JFD : « je veux que le journal du dossier arrive pile sous la barre de pendant ce temps, idem pour compléter
   les membres du dossier ») : l'en-tête (fil, nom, bandeau d'analyse, « Pendant ce temps ») reste collé en haut de l'écran ; on fait
   donc arriver le bloc visé juste sous son bord inférieur, au lieu de le centrer (il passait sous l'en-tête). */
/* envoi 120 (07/12/2026, JFD : « je ne tombe pas encore pile sur le bon emplacement ») : le contenu de l'onglet se complète encore
   après le premier défilement (pièces déposées, destinataires), ce qui repoussait le bloc visé plus bas. On recale donc la position
   à trois reprises (0,6 s, 1,2 s, 2 s), sans animation, tant que l'écart dépasse 6 px ; un défilement fait à la main entre-temps
   arrête les recalages. */
function sousBandeau(el){
  if(!el) return;
  const ecart = () => { const t = document.querySelector(".tete"), bas = t ? t.getBoundingClientRect().bottom : 0; return el.getBoundingClientRect().top - bas - 10; };
  let attendu = null, stop = false;
  const main = () => { stop = true; }; ["wheel", "touchstart", "keydown"].forEach((ev) => window.addEventListener(ev, main, {once: true, passive: true}));
  setTimeout(() => { attendu = Math.max(0, window.scrollY + ecart()); window.scrollTo({top: attendu, behavior: "smooth"}); }, 60);
  [600, 1200, 2000].forEach((ms, i) => setTimeout(() => { if(stop) return; const d = ecart(); if(Math.abs(d) > 6) window.scrollTo({top: Math.max(0, window.scrollY + d), behavior: "auto"});
    if(i === 2) ["wheel", "touchstart", "keydown"].forEach((ev) => window.removeEventListener(ev, main)); }, ms));
}
/* La fiche du dossier vient sous le bandeau le temps de la saisie, puis regagne sa place sous le nom de la société. */
function ficheSousBandeau(){
  const z = $("e94-fiche"), slot = $("fiche-sous"); if(!z || !slot) return;
  if(z.parentNode !== slot){ slot.appendChild(z); slot.hidden = false; }
  e94Fiche(true);
  if(z.hidden){ ficheEnPlace(); return; }
  sousBandeau(slot); const c = z.querySelector("input,select"); if(c) setTimeout(() => c.focus({preventScroll: true}), 450);
}
function ficheEnPlace(){
  const z = $("e94-fiche"), slot = $("fiche-sous"), ici = $("b-analyser");
  if(z && slot && ici && z.parentNode === slot){ ici.before(z); slot.hidden = true; }
}
$("pendant").addEventListener("click", (ev) => {
  const b = ev.target.closest("[data-pendant]"); if(!b) return;
  const quoi = b.dataset.pendant;
  if(quoi === "demandes"){ onglet("demandes"); sousBandeau(document.querySelector('[data-panneau="demandes"] .dem-grille') || document.querySelector('[data-panneau="demandes"]')); }
  else if(quoi === "contacts"){ onglet("demandes"); const c = document.querySelector('[data-panneau="demandes"] .dem-contacts');
    const titre = c && c.previousElementSibling && c.previousElementSibling.classList.contains("dem-titre") ? c.previousElementSibling : c; sousBandeau(titre); }
  else if(quoi === "depot"){ const f = document.querySelector('[data-panneau="demandes"] .f-depot') || document.querySelector(".f-depot"); onglet("demandes"); if(f) f.click(); }
  else if(quoi === "fiche"){ if(typeof e94Fiche === "function") ficheSousBandeau(); }
  else if(quoi === "journal"){ onglet("synthese"); const j = $("e94-journal"); if(j){ j.open = true; sousBandeau(j); } }
});

/* ---------- protections (30/11/2026) : par commune, 150 parcelles au plus par demande ---------- */
async function protections(){
  const avecGeom = [...ETAT.resultats.values()].filter((r) => r.geometrie);
  ETAT.protections = new Map(); ETAT.protIndispo = [];
  $("n-protections").textContent = "…";   /* 30/11/2026 : contrôle en cours, pour ne pas lire « 0 » trop tôt */
  $("t-protections").tBodies[0].innerHTML = '<tr><td colspan="4" class="aide">Contrôle en cours…</td></tr>';
  if(!avecGeom.length){ etat("etat-protections", "Aucune parcelle dessinée : contrôle des protections impossible."); afficherProtections(); return; }
  const parCommune = new Map();
  avecGeom.forEach((r) => { const k = r.ref.slice(0, 5); (parCommune.get(k) || parCommune.set(k, []).get(k)).push({ref: r.ref, geometrie: r.geometrie}); });
  const lots = [];
  /* envoi 137 (JFD : « ok pour 4 ») : lots de 40 parcelles voisines (triées par section) au lieu de 150, cinq à la fois : sur
     Lascombes, les deux gros lots de Margaux-Cantenac passaient chacun dans un seul serveur ; ils se répartissent désormais sur
     plusieurs, et la boîte de chaque lot, plus petite, ramène moins de zones à croiser */
  /* envoi 141 (07/12/2026) : l'essai de l'envoi 140 (lots de 20, huit à la fois) a RALENTI l'analyse (protections 30 s au lieu de
     23 s, total 42 s au lieu de 32 s) : le service de l'IGN freine au-delà. Retour au réglage de l'envoi 137 : 40 parcelles, cinq à la fois */
  parCommune.forEach((l) => { l.sort((a, b) => a.ref.localeCompare(b.ref)); for(let i = 0; i < l.length; i += 40) lots.push(l.slice(i, i + 40)); });
  let fait = 0;
  etat("etat-protections", "Protections : 0 / " + avecGeom.length + " parcelles…");
  /* envoi 126 : l'étape la plus longue (88 s sur Lascombes) ; ses lots (150 parcelles d'une même commune) partent par trois */
  const unLot = async (lot) => {
    try{
      const r = await fetch("/api/protections", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({parcelles: lot})});
      const d = await r.json(); if(!r.ok) throw new Error(d.erreur || "erreur " + r.status);
      d.resultats.forEach((x) => ETAT.protections.set(x.ref, x.protections));
      ETAT.protIndispo.push(...(d.indisponibles || []));
    }catch(x){ ETAT.protIndispo.push({commune: lot[0].ref.slice(0, 5), couche: "toutes", motif: x.message || String(x)}); }
    fait += lot.length; etat("etat-protections", "Protections : " + fait + " / " + avecGeom.length + " parcelles…");
  };
  let prochain = 0; const ouvrier = async () => { while(prochain < lots.length) await unLot(lots[prochain++]); };
  await Promise.all(Array.from({length: 5}, ouvrier));
  etat("etat-protections", "");
  afficherProtections();
}
function afficherProtections(){
  const parCle = new Map(), parRef = new Map(ETAT.parcelles.map((p) => [p.ref, p]));
  (ETAT.protections || new Map()).forEach((liste, ref) => liste.forEach((x) => {
    const k = x.famille + "|" + x.nom, e = parCle.get(k) || {famille: x.famille, nom: x.nom, refs: [], s: 0};
    const r = ETAT.resultats.get(ref);
    e.refs.push(ref); e.s += (r && r.surface_calculee_m2 || 0) * x.part; parCle.set(k, e);
  }));
  const lignes = [...parCle.values()].sort((a, b) => a.famille.localeCompare(b.famille) || b.s - a.s);
  $("t-protections").tBodies[0].innerHTML = lignes.map((e) => "<tr><td>" + echap(e.famille) + "</td><td>" + echap(e.nom) + '</td><td class="n" title="' + echap(e.refs.join(", ")) + '">' + e.refs.length + '</td><td class="n">' + ha(e.s) + "</td></tr>").join("")
    || '<tr><td colspan="4" class="aide">' + (ETAT.protections && ETAT.protections.size ? "Aucune protection relevée sur les parcelles analysées." : "Contrôle non fait.") + "</td></tr>";
  $("n-protections").textContent = lignes.length;
  const ind = ETAT.protIndispo || [];
  $("aide-protections").textContent = ind.length ? "Couches sans réponse (à revérifier) : " + [...new Set(ind.map((x) => x.couche))].join(", ") + "." : "Au survol du nombre de parcelles : leurs références.";
}
$("b-analyser").addEventListener("click", analyser);
$("b-analyser-2").addEventListener("click", analyser);

/* ---------- envoi 3 (30/11/2026) : croisement propriété / registre parcellaire — parcelles supposées louées ---------- */
async function fermages(){
  const vues = new Map();
  ETAT.resultats.forEach((r) => ((r.rpg || {}).vignes_declarees || []).forEach((v) => {
    const k = v.id || JSON.stringify(v.geometrie.coordinates).slice(0, 80);
    if(!vues.has(k)) vues.set(k, v);
  }));
  ETAT.vignesDeclarees = [...vues.values()]; ETAT.louees = []; ETAT.loueesErreurs = 0;
  $("n-louees").textContent = "…";
  $("t-louees").tBodies[0].innerHTML = '<tr><td colspan="5" class="aide">Croisement en cours…</td></tr>';
  if(!ETAT.vignesDeclarees.length){ etat("etat-louees", "Aucune vigne déclarée au registre sur les parcelles analysées : croisement sans objet."); afficherFermages(); return; }
  const detenues = ETAT.parcelles.map((p) => p.ref), parRef = new Map();
  for(let i = 0; i < ETAT.vignesDeclarees.length; i += 40){
    etat("etat-louees", "Croisement avec le cadastre : " + i + " / " + ETAT.vignesDeclarees.length + " vignes déclarées…");
    const lot = ETAT.vignesDeclarees.slice(i, i + 40);
    try{
      const r = await fetch("/api/fermages", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({vignes: lot, detenues})});
      const d = await r.json(); if(!r.ok) throw new Error(d.erreur || "erreur " + r.status);
      d.resultats.forEach((x) => {
        if(x.erreur){ ETAT.loueesErreurs++; return; }
        (x.hors_detention || []).forEach((h) => {
          const e = parRef.get(h.ref) || {ref: h.ref, commune: h.commune, contenance_m2: h.contenance_m2, recouvre_m2: 0, avec: new Set(), geometrie: h.geometrie};
          e.recouvre_m2 += h.recouvre_m2; x.detenues_touchees.forEach((t) => e.avec.add(t)); parRef.set(h.ref, e);
        });
      });
    }catch(x){ ETAT.loueesErreurs += lot.length; }
  }
  ETAT.louees = [...parRef.values()].map((e) => ({...e, recouvre_m2: Math.min(e.recouvre_m2, e.contenance_m2 || e.recouvre_m2), avec: [...e.avec].sort()})).sort((a, b) => a.ref.localeCompare(b.ref));
  etat("etat-louees", ETAT.loueesErreurs ? ETAT.loueesErreurs + " vigne" + (ETAT.loueesErreurs > 1 ? "s" : "") + " déclarée" + (ETAT.loueesErreurs > 1 ? "s" : "") + " sans réponse du cadastre : relancer l’analyse pour les reprendre." : "", ETAT.loueesErreurs > 0);
  afficherFermages();
}
function afficherFermages(){
  const l = ETAT.louees || [], tot = l.reduce((n, x) => n + x.recouvre_m2, 0);
  $("t-louees").tBodies[0].innerHTML = l.map((x) => '<tr><td class="ref">' + refHtml(x.ref) + "</td><td>" + echap(x.commune) + '</td><td class="n">' + nf.format(x.contenance_m2 || 0) + '</td><td class="n">' + nf.format(x.recouvre_m2) + '</td><td class="ref" style="white-space:normal">' + x.avec.map(echap).join(", ") + "</td></tr>").join("")
    || '<tr><td colspan="5" class="aide">Aucune parcelle non détenue sous une vigne déclarée d’un seul tenant avec les parcelles de la société.</td></tr>';
  $("chiffres-louees").innerHTML = chiffre(nf.format(l.length), "parcelles supposées louées") + chiffre(ha(tot) + " ha", "vigne déclarée sur ces parcelles") + chiffre(nf.format((ETAT.vignesDeclarees || []).length), "vignes déclarées examinées");
  $("n-louees").textContent = l.length;
  const vieux = $("chiffre-louees"); if(vieux) vieux.remove();
  $("chiffres-synthese").insertAdjacentHTML("beforeend", '<div class="chiffre" id="chiffre-louees"><b>' + nf.format(l.length) + "</b><span>parcelles supposées louées (" + ha(tot) + " ha)</span></div>");
  afficherAppreciation();
  piecesAReclamer();
  if(ETAT.carte) dessinerPlan();
}

/* ---------- envoi 3 (30/11/2026) : le plan — fonds IGN (Géoplateforme, sans clé), Leaflet chargé à la première ouverture ---------- */
function chargerLeaflet(){
  if(window.L) return Promise.resolve();
  if(ETAT.leaflet) return ETAT.leaflet;
  ETAT.leaflet = new Promise((ok, ko) => {
    const css = document.createElement("link"); css.rel = "stylesheet"; css.href = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css"; document.head.appendChild(css);
    const js = document.createElement("script"); js.src = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js";
    js.onload = () => ok(); js.onerror = () => { ETAT.leaflet = null; ko(new Error("bibliothèque de carte non chargée")); }; document.head.appendChild(js);
  });
  return ETAT.leaflet;
}
const tuileIGN = (couche, style, format) => "https://data.geopf.fr/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=" + couche + "&STYLE=" + encodeURIComponent(style) + "&TILEMATRIXSET=PM&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&FORMAT=" + format;
async function ouvrirPlan(){
  try{ await chargerLeaflet(); }catch(x){ $("carte").innerHTML = '<p class="etat erreur" style="padding:12px">Plan indisponible : ' + echap(x.message) + "</p>"; return; }
  if(!ETAT.carte){
    const attr = '<a href="https://geoservices.ign.fr" target="_blank" rel="noopener">IGN</a>';
    const plan = L.tileLayer(tuileIGN("GEOGRAPHICALGRIDSYSTEMS.PLANIGNV2", "normal", "image/png"), {maxZoom: 20, maxNativeZoom: 18, attribution: attr});
    const photo = L.tileLayer(tuileIGN("ORTHOIMAGERY.ORTHOPHOTOS", "normal", "image/jpeg"), {maxZoom: 20, maxNativeZoom: 19, attribution: attr});
    const cadastre = L.tileLayer(tuileIGN("CADASTRALPARCELS.PARCELLAIRE_EXPRESS", "PCI vecteur", "image/png"), {maxZoom: 20, maxNativeZoom: 19, attribution: attr + " — cadastre"});
    ETAT.carte = L.map("carte", {layers: [photo, cadastre], zoomSnap: 0.5});
    L.control.layers({"Photographies aériennes": photo, "Plan IGN": plan}, {"Plan cadastral": cadastre}, {collapsed: false}).addTo(ETAT.carte);
    L.control.scale({imperial: false}).addTo(ETAT.carte);
    /* envoi 128 : la légende entre dans la carte, en haut à droite, sous le choix des fonds */
    const leg = $("legende-carte");
    if(leg){ const Ctl = L.Control.extend({onAdd: () => { leg.classList.add("leaflet-control", "legende-carte"); L.DomEvent.disableClickPropagation(leg); L.DomEvent.disableScrollPropagation(leg); return leg; }});
      new Ctl({position: "topright"}).addTo(ETAT.carte); }
    ETAT.calque = L.featureGroup().addTo(ETAT.carte);
  }
  dessinerPlan();
  setTimeout(() => ETAT.carte && ETAT.carte.invalidateSize(), 60);
}
function dessinerPlan(){
  if(!ETAT.carte) return;
  const parRef = new Map(ETAT.parcelles.map((p) => [p.ref, p])), aRegarder = new Set((ETAT.aRegarder || []).map((x) => x.r.ref));
  const calque = ETAT.calque; calque.clearLayers();
  const ajout = (geom, style, html) => { const c = L.geoJSON({type: "Feature", properties: {}, geometry: geom}, {style}); if(html) c.bindPopup(html); c.addTo(calque); return c; };
  (ETAT.vignesDeclarees || []).forEach((v) => ajout(v.geometrie, {color: "#3CD070", weight: 3, dashArray: "7 4", fill: true, fillColor: "#3CD070", fillOpacity: .08},
    "<b>Vigne déclarée au registre</b><br>Campagne " + echap(v.campagne) + (v.code ? ", culture " + echap(v.code) : "")));
  (ETAT.louees || []).forEach((x) => ajout(x.geometrie, {color: "#1F5F9E", weight: 2, fillColor: "#1F5F9E", fillOpacity: .3},
    '<b class="ref">' + echap(x.ref) + "</b> — supposée louée<br>" + echap(x.commune) + "<br>Vigne déclarée dessus : " + nf.format(x.recouvre_m2) + " m²<br>D’un seul tenant avec : " + x.avec.map(echap).join(", ")));
  const communes = new Map();
  ETAT.resultats.forEach((r) => {
    if(!r.geometrie) return;
    const p = parRef.get(r.ref) || {}, regarder = aRegarder.has(r.ref);
    const style = p.vigne ? {color: regarder ? "#00C2EE" : "#5E1224", weight: regarder ? 3.5 : 1.5, fillColor: "#5E1224", fillOpacity: .38}
                          : {color: regarder ? "#00C2EE" : "#6B6266", weight: regarder ? 3.5 : 1, fillColor: "#6B6266", fillOpacity: .18};
    const aoc = ((r.appellations || {}).liste || []).map((a) => echap(a.appellation) + " " + Math.round(a.part * 100) + " %").join(", ");
    const m = regarder ? (ETAT.aRegarder.find((x) => x.r.ref === r.ref) || {m: []}).m : [];
    const c = ajout(r.geometrie, style, '<b class="ref">' + echap(r.ref) + "</b><br>" + echap(p.commune || "") + "<br>Cadastre : " + nf.format(p.contenance_m2 || 0) + " m²"
      + (r.rpg && r.rpg.vigne_m2 != null ? "<br>Vigne au registre : " + nf.format(r.rpg.vigne_m2) + " m²" : "") + (aoc ? "<br>" + aoc : "")
      + (m.length ? '<br><span class="ecart">' + m.map(echap).join(" ; ") + "</span>" : ""));
    const k = r.ref.slice(0, 5), e = communes.get(k) || {nom: p.commune || k, b: L.latLngBounds([])};
    e.b.extend(c.getBounds()); communes.set(k, e);
  });
  ETAT.communesPlan = communes;
  const sel = $("plan-commune"), avant = sel.value;
  sel.innerHTML = '<option value="">Toutes les communes (' + communes.size + ")</option>" + [...communes].sort((a, b) => a[1].nom.localeCompare(b[1].nom)).map(([k, e]) => '<option value="' + k + '">' + echap(e.nom) + "</option>").join("");
  if(avant && communes.has(avant)) sel.value = avant;
  cadrer();
}
function cadrer(){
  const k = $("plan-commune").value, e = k && ETAT.communesPlan && ETAT.communesPlan.get(k);
  const b = e ? e.b : ETAT.calque.getBounds();
  if(b && b.isValid()) ETAT.carte.fitBounds(b, {padding: [20, 20], maxZoom: 18});
  else ETAT.carte.setView([46.6, 2.4], 6);
}
$("plan-commune").addEventListener("change", cadrer);
$("b-imprimer").addEventListener("click", () => {
  if(!ETAT.carte) return;
  const k = $("plan-commune").value, e = k && ETAT.communesPlan.get(k);
  $("titre-impression").textContent = "VITIS — " + (ETAT.societe ? ETAT.societe.denomination + " (SIREN " + ETAT.societe.siren + ")" : "") + (e ? " — " + e.nom : "") + " — plan de travail du " + new Date().toLocaleDateString("fr-FR");
  document.body.classList.add("impression-plan");
  ETAT.carte.invalidateSize(); cadrer();
  setTimeout(() => window.print(), 700);   /* le temps que les tuiles se chargent à la taille de la page */
});
window.addEventListener("afterprint", () => { document.body.classList.remove("impression-plan"); if(ETAT.carte){ ETAT.carte.invalidateSize(); cadrer(); } });

/* motifs d'écart d'une parcelle */
/* envoi 26 bis (01/12/2026), point « toujours prêt » du 13/11 : codes de droit du fichier des propriétaires (champ ccodro de la DGFiP,
   nomenclature MAJIC reprise par le Cerema). Le preneur à bail rural, titulaire d'un droit personnel, n'y a AUCUN code : les baux ruraux
   ne se lisent pas dans ce fichier. Seuls les droits réels et de gestion y figurent. */
const DROITS = {P: "propriétaire", U: "usufruitier", N: "nu-propriétaire", B: "bailleur à construction ou bailleur d’un bail réel solidaire", R: "preneur à bail à construction",
  F: "foncier", T: "tenuyer", D: "domanier", V: "bailleur d’un bail à réhabilitation", W: "preneur d’un bail à réhabilitation", A: "locataire-attributaire",
  E: "emphytéote", K: "antichrésiste", L: "fonctionnaire logé", G: "gérant, mandataire ou gestionnaire", S: "syndic de copropriété",
  H: "associé d’une société en transparence fiscale", O: "titulaire d’une autorisation d’occupation temporaire", J: "jeune agriculteur",
  Q: "gestionnaire de la taxe sur les bureaux", X: "La Poste propriétaire et occupant", Y: "La Poste occupant non propriétaire", C: "fiduciaire",
  M: "occupant d’un bien de l’État ou du département de Mayotte", Z: "preneur d’un bail réel solidaire ou gestionnaire d’un bien de l’État"};
/* envoi 35 (03/12/2026, essai Lascombes : 277 parcelles sur 277 signalées) : REDPAR rend le droit sous la forme « P - Propriétaire »
   et non « P » seul ; le code est la lettre de tête, quel que soit le libellé qui la suit. */
const codeDroit = (d) => { const m = String(d == null ? "" : d).trim().match(/^([A-Za-z])(?=$|[\s\-–—:.(])/); return m ? m[1].toUpperCase() : /^plein[es]? propri|^propri[ée]taire/i.test(String(d).trim()) ? "P" : String(d).trim(); };
const droitsAutres = (p) => [...new Set((p.droits || []).map(codeDroit))].filter((d) => d && d !== "P" && d !== "X");
/* ---------- envoi 67 (04/12/2026, JFD « ok ») : SURFACE EN VIGNE DE RÉFÉRENCE ----------
   Essai Lascombes : 0,33 ha au registre pour une centaine d'hectares plantés. Le registre parcellaire graphique ne recense que
   les parcelles des exploitants qui demandent les aides de la PAC ; beaucoup de domaines (grands crus notamment) n'y figurent
   pas. Surface en vigne retenue pour la synthèse, les parcelles à regarder et le barème des vignes : le relevé du casier
   viticole s'il est déposé ; à défaut, la contenance des parcelles en nature de vigne au cadastre. Le registre reste une
   information complémentaire (supposées louées, contrôle des surfaces) ; son silence n'est plus une anomalie. */
function vigneRef(r, p){
  if(ETAT.cviParParcelle) return {m2: ETAT.cviParParcelle.get(r.ref) || 0, source: "casier"};
  return {m2: p && p.vigne ? (p.contenance_m2 || 0) : 0, source: "cadastre"};
}
const libVigneRef = () => ETAT.cviParParcelle ? "relevé du casier viticole" : "nature de vigne au cadastre";
const VIGNE_DECLAREE_MIN = 100;   /* m² — envoi 68 */
function motifs(r, p){
  const m = [], cad = p.contenance_m2 || 0, autres = droitsAutres(p);
  if(autres.length) m.push("droit de la société autre que la pleine propriété : " + autres.map((d) => DROITS[d] || "code « " + d + " »").join(", "));
  if(r.erreur) return m.concat(["sans réponse : " + r.erreur]);
  const ecart = (a, b, seuil, mini) => a && b && Math.abs(a - b) / Math.max(a, b) > seuil && Math.abs(a - b) >= mini;
  if(ecart(cad, r.surface_calculee_m2, ECART_SEUIL, MIN_DESSINEE)) m.push("surface dessinée différente du cadastre");
  /* 30/11/2026 (essai Lascombes, 215 écarts sur 363) : le registre ne se compare qu'aux parcelles EN NATURE DE VIGNE au cadastre ;
     pour les autres (bois, sols, bâtiments), seule une vigne déclarée sur une parcelle non classée en vigne est à regarder */
  const vg = r.rpg && r.rpg.vigne_m2;
  if(p.vigne){
    /* envoi 67 : l'absence au registre n'est plus un motif (domaines qui ne demandent pas les aides de la PAC) ;
       seule une vigne DÉCLARÉE d'une surface différente reste à regarder */
    /* envoi 68 (04/12/2026, JFD « on va retenir 100 m² pour l'instant ») : une vigne déclarée de moins de 100 m² sur la
       parcelle est un débord de dessin d'une vigne voisine, non un écart */
    if(vg >= VIGNE_DECLAREE_MIN && ecart(cad, vg, ECART_REGISTRE, MIN_REGISTRE)) m.push("vigne déclarée différente du cadastre");
  } else if(vg > Math.max(100, 0.15 * cad)) m.push("vigne déclarée sur une parcelle qui n’est pas en nature de vigne au cadastre");
  const a = r.appellations || {};
  if(a.erreur) m.push("appellations indisponibles");
  else if(p.vigne && a.liste && !a.liste.length) m.push("vigne hors de toute appellation");
  else if(p.vigne && a.hors_appellation_m2 > Math.max(10, 0.05 * (r.surface_calculee_m2 || 0))) m.push("vigne en partie hors appellation");
  return m;
}

/* ---------- envoi 54 (04/12/2026) : NIVEAUX DE RISQUE, VOYANTS PAR FAMILLE et PHRASES PRÉ-ÉCRITES ----------
   Arbitrages JFD : alertes graduées faible / moyen / élevé par une LISTE PRÉCONFIGURÉE (type d'alerte → niveau), modifiable
   par l'administrateur général seul (ici, dans le code) — liste proposée par Claude et validée par JFD (« ok ») le 04/12 ;
   pas de niveau élevé sur la SAFER et le contrôle des structures ; voyants colorés par famille avec phrases pré-écrites,
   comme MARTEAU (canard : rien relevé ; jaune : faible ; orange : moyen ; carmin : élevé) ; sur la NOTE CLIENT, seuls les
   risques élevés, en « points à vérifier ». */
const FAMILLES_RISQUE = [
  {k: "propriete", nom: "Propriété et périmètre",
    canard: "Les parcelles relevées figurent au nom de la société en pleine propriété au fichier des propriétaires ; aucune société liée au BODACC ne conserve de parcelles à son nom et aucune procédure collective n’est publiée.",
    jaune: "La propriété et le périmètre n’appellent que des vérifications de second rang — [précision].",
    orange: "Une société liée conserve des parcelles à son nom ou un point de périmètre reste à qualifier — [précision].",
    carmin: "La propriété ou le périmètre présente une discordance à lever sur titres avant toute opération — [précision]."},
  {k: "surfaces", nom: "Surfaces et registre parcellaire",
    canard: "Le cadastre, la parcelle dessinée, le casier viticole et la déclaration de vigne concordent pour les parcelles analysées.",
    jaune: "Des écarts de surface mineurs sont relevés entre cadastre, dessin et registre ; ils appellent une explication sans mettre en cause la consistance du domaine — [précision].",
    orange: "Des écarts significatifs sont relevés entre les surfaces : la consistance du vignoble est à confirmer sur le relevé du casier et les documents d’arpentage — [précision].",
    carmin: "Les surfaces relevées sont discordantes au point de mettre en cause la consistance du vignoble — [précision]."},
  {k: "appellations", nom: "Appellations et cahier des charges",
    canard: "Les parcelles en vigne sont comprises dans une aire d’appellation et, au vu des pièces déposées, conformes au cahier des charges pour les cépages et les densités contrôlés.",
    jaune: "Des situations transitoires ou à confirmer sont relevées au regard des appellations — [précision].",
    orange: "Une partie du vignoble paraît hors appellation ou sa situation reste à confirmer par l’attestation de l’INAO ou le relevé du casier — [précision].",
    carmin: "Des parcelles en vigne paraissent hors appellation ou non conformes au cahier des charges, avec une incidence directe sur la valeur — [précision]."},
  {k: "exploitation", nom: "Exploitation, baux et engagements",
    canard: "Le mode de faire-valoir relevé est cohérent : parcelles en faire-valoir direct, ou baux déposés concordants avec le casier, sans engagement relevé.",
    jaune: "Le mode de faire-valoir n’appelle que des vérifications de second rang — [précision].",
    orange: "Des parcelles sont exploitées sans titre produit, ou les baux et engagements relevés appellent des vérifications — [précision].",
    carmin: "Le mode de faire-valoir relevé est discordant avec les titres ou le casier : le droit d’exploiter les parcelles est à établir avant toute opération — [précision]."},
  {k: "urbanisme", nom: "Urbanisme, accès et bâtiments",
    canard: "Les parcelles relevées sont classées en zone agricole ou viticole, sans servitude d’utilité publique relevée, et des autorisations d’urbanisme sont recensées pour les constructions relevées.",
    jaune: "Des servitudes ou constats d’urbanisme de second rang sont relevés — [précision].",
    orange: "Des constats d’urbanisme, d’accès ou de bâti appellent des pièces ou une analyse — [précision].",
    carmin: "Une servitude d’urbanisme est susceptible d’affecter l’usage ou la consistance des parcelles — [précision]."},
  {k: "environnement", nom: "Environnement et risques",
    canard: "Aucune protection patrimoniale ou environnementale ni rubrique de l’état des risques ne concerne les parcelles analysées, au vu des bases interrogées.",
    jaune: "Des protections environnementales d’inventaire sont relevées, sans prescription propre à l’exploitation — [précision].",
    orange: "Des protections patrimoniales ou des rubriques de l’état des risques concernent les parcelles ; leurs prescriptions restent à analyser — [précision].",
    carmin: "Une protection ou un risque majeur affecte les parcelles — [précision]."},
  {k: "societe", nom: "Société, marques et marché",
    canard: "Les dépôts au registre national des entreprises sont à jour, les marques relevées sont au nom de la société et aucune mutation récente des parcelles n’apparaît dans les données de valeurs foncières.",
    jaune: "Des points de second rang sont relevés sur la société, ses marques ou les mutations publiées — [précision].",
    orange: "Des points relatifs à la société, à ses marques ou au cadre de l’opération appellent une vérification — [précision].",
    carmin: "Un point relatif à la société, à ses marques ou au cadre de l’opération est susceptible d’en affecter la réalisation — [précision]."},
];
/* type d'alerte → famille, niveau ; client = phrase prudente de la note client (niveau élevé seulement) */
const NIVEAUX_RISQUE = [
  [1, "propriete", "Droit de la société autre que la pleine propriété", "eleve", (n) => "Pour " + n + " parcelle(s), le fichier des propriétaires mentionne un droit de la société autre que la pleine propriété : la nature des droits détenus est à vérifier sur titres."],
  [2, "propriete", "Parcelle en propriété au casier viticole, absente du fichier des propriétaires", "eleve", (n) => n + " parcelle(s) déclarée(s) en propriété au casier viticole n’apparaissent pas au nom de la société au fichier des propriétaires : leur propriété est à vérifier."],
  [3, "propriete", "Société absorbée au BODACC avec des parcelles à son nom", "eleve", (n, d) => "Des parcelles semblent encore inscrites au nom d’une société absorbée (" + d + ") : la publication du transfert de propriété est à vérifier."],
  [4, "propriete", "Société absorbante ou lien à qualifier, avec des parcelles à son nom", "moyen"],
  [5, "propriete", "Procédure collective en cours", "eleve", (n, d) => "Les annonces légales font état d’une procédure collective (" + d + ") : son incidence sur l’opération est à vérifier."],
  [6, "surfaces", "Surface dessinée différente du cadastre", "faible"],
  [7, "surfaces", "Parcelle en vigne non déclarée au registre, ou sans vigne déclarée", "moyen"],
  [8, "surfaces", "Vigne déclarée différente du cadastre", "faible"],
  [9, "surfaces", "Vigne déclarée sur une parcelle qui n’est pas en vigne au cadastre", "faible"],
  [10, "surfaces", "Contrôle des surfaces : le cadastre s’écarte", "moyen"],
  [11, "surfaces", "Contrôle des surfaces : le dessin s’écarte", "faible"],
  [12, "surfaces", "Contrôle des surfaces : le casier viticole ou le registre s’écarte", "moyen"],
  [13, "surfaces", "Contrôle des surfaces : à départager", "faible"],
  [14, "surfaces", "Source sans réponse (registre, appellations)", "faible"],
  [15, "appellations", "Vigne hors de toute appellation", "eleve", (n) => n + " parcelle(s) en vigne paraissent situées hors de toute aire d’appellation selon la délimitation numérisée : leur situation est à vérifier au regard de l’attestation de délimitation de l’INAO."],
  [16, "appellations", "Vigne en partie hors appellation", "moyen"],
  [17, "appellations", "Attestation de l’INAO : parcelle hors AOC", "eleve", (n) => "L’attestation de délimitation de l’INAO place " + n + " parcelle(s) hors de l’aire d’appellation : leur classement est à vérifier."],
  [18, "appellations", "Attestation de l’INAO : parcelle partiellement en AOC ou absente", "moyen"],
  [19, "appellations", "Cahier des charges : sous-parcelle non conforme", "eleve", (n) => n + " sous-parcelle(s) paraissent ne pas respecter le cahier des charges de l’appellation (cépage ou densité de plantation) : leur conformité est à vérifier."],
  [20, "appellations", "Cahier des charges : à vérifier", "moyen"],
  [21, "appellations", "Cahier des charges : régime transitoire", "faible"],
  [22, "exploitation", "Parcelles supposées louées, sans bail produit", "moyen"],
  [23, "exploitation", "Fermage au casier viticole, bail rural à obtenir", "moyen"],
  [24, "exploitation", "Fermage au casier viticole alors que la société est propriétaire", "moyen"],
  [25, "exploitation", "Vigne au cadastre absente du casier, ou arrachée selon le casier", "moyen"],
  [26, "exploitation", "Bail déposé : terme, fermage ou preneur à vérifier", "moyen"],
  [27, "exploitation", "Fusion ou apport envisagé : agrément du bailleur requis", "moyen"],
  [28, "exploitation", "Aides et engagements attachés aux vignes", "moyen"],
  [29, "urbanisme", "Vigne en zone non agricole", "moyen"],
  [30, "urbanisme", "Vigne en partie hors zone agricole", "faible"],
  [31, "urbanisme", "Emplacement réservé ou zone d’aménagement concerté", "eleve", (n) => n + " parcelle(s) sont concernées par un emplacement réservé ou une zone d’aménagement concerté au document d’urbanisme ou à ses annexes : la portée de ces dispositions est à vérifier."],
  [32, "urbanisme", "Espace boisé classé ou plan de prévention des risques", "moyen"],
  [33, "urbanisme", "Autre servitude ou prescription", "faible"],
  [34, "urbanisme", "Îlot sans accès apparent", "moyen"],
  [35, "urbanisme", "Accès à vérifier", "faible"],
  [36, "urbanisme", "Permis sans achèvement ni conformité justifiés", "moyen"],
  [37, "urbanisme", "Bâti sans autorisation relevée depuis 2013", "moyen"],
  [38, "urbanisme", "Bâti IGN au-delà de l’emprise cadastrale", "faible"],
  [39, "environnement", "Natura 2000, ZNIEFF, parc, réserve", "faible"],
  [40, "environnement", "Monument historique et abords, site inscrit ou classé", "moyen"],
  [41, "environnement", "État des risques : rubrique concernant le bien", "moyen"],
  [42, "societe", "Statuts ou comptes non déposés au registre national des entreprises", "faible"],
  [43, "societe", "Marque dont le déposant n’est pas la société", "moyen"],
  [44, "societe", "Mutation récente d’une parcelle de la société (DVF)", "faible"],
  [45, "societe", "SAFER et contrôle des structures (éléments d’appréciation)", "moyen"],
  [46, "societe", "Marque de la société expirant dans les 12 mois", "faible"],   /* envoi 59 (04/12/2026, choix de JFD) */
  [47, "propriete", "Parcelle issue d’un mouvement cadastral dans les trente ans (HISTO)", "faible"],   /* envoi 73 : jaune et jamais plus, comme MARTEAU */
].map(([n, famille, lib, niveau, client]) => ({n, famille, lib, niveau, client}));
const LIB_NIVEAU = {faible: "faible", moyen: "moyen", eleve: "élevé"}, COULEUR_NIVEAU = {eleve: "carmin", moyen: "orange", faible: "jaune"};
const RANG_NIVEAU = {faible: 1, moyen: 2, eleve: 3};
function alertesDossier(){
  const nb = new Map(), det = new Map();
  const ajoute = (n, k, d) => { if(!k) return; nb.set(n, (nb.get(n) || 0) + k); if(d) det.set(n, d); };
  const compte = (liste, test) => (liste || []).filter(test).length;
  const AR = ETAT.aRegarder || [], m = (re) => compte(AR, (x) => x.m.some((t) => re.test(t)));
  ajoute(1, m(/^droit de la société autre/));
  ajoute(6, m(/^surface dessinée différente/));
  ajoute(7, m(/^aucune déclaration au registre|^aucune vigne déclarée/));
  ajoute(8, m(/^vigne déclarée différente/));
  ajoute(9, m(/^vigne déclarée sur une parcelle qui/));
  ajoute(14, m(/^sans réponse|^registre indisponible|^appellations indisponibles/));
  ajoute(15, m(/^vigne hors de toute appellation/));
  ajoute(16, m(/^vigne en partie hors appellation/));
  const SF = (ETAT.surfaces || {}).lignes || [];
  ajoute(10, compte(SF, (x) => x.source === "cadastre")); ajoute(11, compte(SF, (x) => x.source === "dessin"));
  ajoute(12, compte(SF, (x) => x.source === "casier viticole" || x.source === "registre parcellaire")); ajoute(13, compte(SF, (x) => x.source === "à départager"));
  const L = ETAT.liens;
  if(L){ const abs = L.societes_liees.filter((l) => l.parcelles && l.roles.includes("absorbée")), aut = L.societes_liees.filter((l) => l.parcelles && !l.roles.includes("absorbée"));
    ajoute(3, abs.length, abs.map((l) => l.denomination || l.siren).join(", ")); ajoute(4, aut.length);
    if(L.procedure_collective && L.procedure_collective.en_cours) ajoute(5, 1, L.procedure_collective.nature); }
  const R = ETAT.cviRapprochement, rm = (re) => R ? compte(R.lignes, (x) => x.m.some((t) => re.test(t))) : 0;
  ajoute(2, rm(/^déclarée en propriété au CVI, absente/));
  ajoute(23, rm(/^exploitée en fermage : bail rural à obtenir/));
  ajoute(24, rm(/^déclarée en fermage au CVI alors que/));
  ajoute(25, rm(/^arrachée selon le CVI|^en nature de vigne au cadastre, absente du relevé/));
  const Q = ETAT.inaoRapprochement, qm = (re) => Q ? compte(Q.lignes, (x) => x.m.some((t) => re.test(t))) : 0;
  ajoute(17, qm(/^hors AOC selon l’attestation/)); ajoute(18, qm(/^partiellement en AOC|^en vigne, absente de l’attestation/));
  const K = ETAT.conformite;
  if(K && K.lignes){ ajoute(19, compte(K.lignes, (x) => x.niveau === "non")); ajoute(20, compte(K.lignes, (x) => x.niveau === "verifier")); ajoute(21, compte(K.lignes, (x) => x.niveau === "transitoire")); }
  if(!R && (ETAT.louees || []).length) ajoute(22, ETAT.louees.length);
  const X = ETAT.bauxRapprochement;
  if(X){ ajoute(26, compte(X.baux, (b) => (b.m || []).length)); if(X.fusion) ajoute(27, 1); }
  const AI = ETAT.aides; if(AI && AI.regles && AI.regles.length && ((AI.arrachees || []).length || AI.nonPlantees)) ajoute(28, 1);
  const U = ETAT.urba;
  if(U){ const um = (re) => compte(U.lignes, (x) => x.m.some((t) => re.test(t))), us = (re) => compte(U.lignes, (x) => re.test(x.sp || ""));
    ajoute(29, um(/^parcelle en vigne hors zone agricole/)); ajoute(30, um(/^parcelle en vigne en partie hors zone agricole/));
    ajoute(31, compte(U.lignes, (x) => x.m.includes("zone d’aménagement concerté") || /emplacement r[ée]serv/i.test(x.sp || "")));
    ajoute(32, us(/espace bois[ée] class|\bEBC\b|PM1|pr[ée]vention des risques/i));
    ajoute(33, compte(U.lignes, (x) => x.m.some((t) => /servitude|^prescription/.test(t)) && !/espace bois[ée] class|\bEBC\b|PM1|pr[ée]vention des risques|emplacement r[ée]serv/i.test(x.sp || ""))); }
  const AC = ETAT.acces;
  if(AC){ ajoute(34, compte(AC.lignes, (x) => /^sans accès apparent/.test(x.constat))); ajoute(35, compte(AC.lignes, (x) => /^à vérifier/.test(x.constat))); }
  const B = ETAT.batiments && ETAT.batiments.lignes;
  if(B){ /* envoi 72 : lignes regroupées par autorisation ; on compte les constats (préfixés de la parcelle dans un groupe) */
    const bm = (re) => B.reduce((t, x) => t + (x.constats || []).filter((c) => re.test(c)).length, 0);
    const nbAuts = B.reduce((t, x) => t + (x.autorisations || []).length, 0);
    ajoute(36, nbAuts); ajoute(37, bm(/bâti sans autorisation/)); ajoute(38, bm(/bâti IGN supérieur/)); }
  const P = ETAT.protections;
  if(P){ const fam = new Map(); P.forEach((l) => l.forEach((x) => { const k = /monument|site|abords|AC1|AC2/i.test(x.famille + " " + x.nom) ? 40 : 39; fam.set(k + "|" + x.famille + "|" + x.nom, k); }));
    [...fam.values()].forEach((k) => ajoute(k, 1)); }
  const RQ = ETAT.risques; if(RQ && RQ.resume) ajoute(41, compte(RQ.resume, (b) => b.rubriques.length));
  const R6 = ETAT.rne; if(R6 && R6.lignes) ajoute(42, compte(R6.lignes, (x) => !x.erreur && (!x.statuts || !x.compte)));
  const M6 = ETAT.marques, soc = nomNormal((ETAT.societe || {}).denomination);
  /* envoi 59 (04/12/2026, choix de JFD) : pas d'alerte 43 pour les marques des sociétés liées du groupe (montage souvent voulu ;
     elles restent dans les pièces à demander) ; alerte jaune 46 pour une marque de la société expirant dans les 12 mois. */
  const propres = M6 && M6.vigueur ? M6.vigueur.filter((x) => x.role === "société auditée") : [];
  ajoute(43, compte(propres, (x) => soc && !nomNormal(x.deposant).includes(soc)));
  const dans12 = (x) => { const t = String(x.expire_le || "").split("/"); if(t.length !== 3) return false;
    const fin = new Date(+t[2], +t[1] - 1, +t[0]), lim = new Date(); lim.setFullYear(lim.getFullYear() + 1); return !isNaN(fin) && fin >= new Date() && fin <= lim; };
  ajoute(46, compte(propres, dans12));
  const DV = ETAT.dvf; if(DV && DV.historique) ajoute(44, DV.historique.length);
  if(ETAT.appreciation && (ETAT.appreciation.regles || []).length) ajoute(45, 1);
  const H = ETAT.histo; if(H && H.lignes) ajoute(47, compte(H.lignes, (x) => x.mouvements.length));
  return NIVEAUX_RISQUE.filter((t) => nb.get(t.n)).map((t) => Object.assign({}, t, {nb: nb.get(t.n), detail: det.get(t.n) || null}));
}
function voyants(){
  if(!ETAT.resultats || !ETAT.resultats.size){ ETAT.voyants = null; const r = $("syn-fams"); if(r) r.hidden = true; return; }
  const alertes = alertesDossier();
  const familles = FAMILLES_RISQUE.map((f) => {
    const a = alertes.filter((x) => x.famille === f.k), haut = a.reduce((r, x) => Math.max(r, RANG_NIVEAU[x.niveau]), 0);
    const couleur = ["canard", "jaune", "orange", "carmin"][haut];
    const precision = a.filter((x) => RANG_NIVEAU[x.niveau] === haut).map((x) => (/^[A-ZÉ][a-zéèêàç’]/.test(x.lib) && !/^(Natura|ZNIEFF|SAFER|BODACC|DVF)/.test(x.lib) ? x.lib.charAt(0).toLowerCase() + x.lib.slice(1) : x.lib) + " (" + x.nb + ")").join(" ; ");
    return {k: f.k, nom: f.nom, couleur, phrase: f[couleur].replace("[précision]", precision), alertes: a};
  });
  ETAT.voyants = {alertes, familles, eleves: alertes.filter((x) => x.niveau === "eleve")};
  const z = $("voyants"); if(!z) return;
  z.hidden = false;
  /* envoi 74 : sept familles en lignes (rond, nom, phrase, niveau) ; le détail des alertes se déplie */
  const NIV_FAM = {canard: "rien", jaune: "faible", orange: "moyen", carmin: "élevé"};
  z.innerHTML = '<div class="syn-t">Les sept familles<small>voyants</small></div><div class="fam-g">' + ETAT.voyants.familles.map((f, i) => '<div class="fam v-' + f.couleur + '" data-fam="' + i + '"><span class="v-rond"></span><div class="fam-c"><b>' + echap(f.nom) + "</b><p>" + echap(f.phrase) + "</p>"
    + (f.alertes.length ? "<details><summary>" + f.alertes.length + " alerte" + (f.alertes.length > 1 ? "s" : "") + '</summary><ul class="v-l">' + f.alertes.map((x) => '<li><span class="niv niv-' + x.niveau + '">' + LIB_NIVEAU[x.niveau] + "</span> " + echap(x.lib) + " (" + x.nb + ")</li>").join("") + "</ul></details>" : "")
    + '</div><span class="fam-niv">' + NIV_FAM[f.couleur] + "</span></div>").join("") + "</div>"
    + '<p class="aide" style="margin:10px 0 0">Seuls les risques élevés passent sur la note client' + (ETAT.voyants.eleves.length ? " : " + ETAT.voyants.eleves.length + " ici." : " : aucun ici.") + "</p>";
  /* envoi 127 (JFD : « mettre les 7 familles à un autre endroit, avec leur raccourci ») : les familles passent sous les pièces qu'on
     n'a pas encore ; dans la barre du dossier, une pastille par famille mène à sa carte et en déplie les alertes */
  const raccourci = $("syn-fams");
  if(raccourci){ raccourci.hidden = false;
    raccourci.innerHTML = ETAT.voyants.familles.map((f, i) => '<button type="button" class="v-' + f.couleur + '" data-fam="' + i + '" title="' + echap(f.nom + " — risque " + NIV_FAM[f.couleur] + (f.alertes.length ? ", " + f.alertes.length + " alerte" + (f.alertes.length > 1 ? "s" : "") : "")) + '"' + (f.alertes.length ? "" : ' data-sans="1"') + '><span class="v-rond"></span>' + echap(f.nom) + (f.alertes.length ? '<span class="nb">' + f.alertes.length + "</span>" : "") + "</button>").join("");
    raccourci.querySelectorAll("button[data-sans]").forEach((b) => b.classList.add("sans"));
    raccourci.onclick = (e) => { const b = e.target.closest("button[data-fam]"); if(!b) return;
      const c = z.querySelector('.fam[data-fam="' + b.dataset.fam + '"]'); if(!c) return;
      const d = c.querySelector("details"); if(d) d.open = true;
      const haut = (document.querySelector("header") || {getBoundingClientRect: () => ({bottom: 0})}).getBoundingClientRect().bottom;
      window.scrollTo({top: window.scrollY + c.getBoundingClientRect().top - Math.max(0, haut) - 14, behavior: "smooth"});
      c.classList.add("vise"); setTimeout(() => c.classList.remove("vise"), 2200); }; }
}

/* ---------- envoi 51 (04/12/2026, arbitrage JFD du 03/12) : CONTRÔLE DES SURFACES par parcelle ----------
   Cadastre (contenance), dessin (surface calculée sur la géométrie cadastrale) et casier viticole (surface plantée) ;
   DVF retiré du recoupement par JFD. Quand deux sources concordent, celle qui s'écarte est désignée (cas A 146 :
   cadastre 93 m², dessin 821 m²). La surface plantée peut être inférieure à la contenance sans anomalie ; seule une
   plantation au-delà compte. Choix de Claude, à arbitrer : seuils (5 % et 100 m² cadastre / dessin, comme l'onglet
   Écarts ; 2 % et 100 m² pour la plantation au-delà de la contenance, comme le rapprochement du casier). */
const SURF_CVI = 0.02;
function controleSurfaces(){
  const parRef = new Map((ETAT.parcelles || []).map((p) => [p.ref, p])), C = ETAT.cviParParcelle || null;
  const diff = (a, b, seuil) => a && b && Math.abs(a - b) / Math.max(a, b) > seuil && Math.abs(a - b) >= MIN_DESSINEE;
  const au_dela = (plantee, s) => plantee && s && plantee > s * (1 + SURF_CVI) && plantee - s >= MIN_DESSINEE;
  const lignes = [];
  (ETAT.resultats ? [...ETAT.resultats.values()] : []).forEach((r) => {
    if(r.erreur) return;
    const p = parRef.get(r.ref) || {}, cad = p.contenance_m2 || 0, des = Math.round(r.surface_calculee_m2 || 0), cviLu = C ? (C.get(r.ref) || 0) : null;
    if(!cad || !des) return;
    /* envoi 57 (JFD « on ajoute ») : le registre parcellaire (vigne déclarée) est la quatrième source ; il départage quand le
       relevé du casier n'est pas déposé ou ne porte pas la parcelle. Le casier, quand il la porte, reste la source de plantation. */
    const rpg = r.rpg && !r.rpg.non_declaree && !r.rpg.indisponible_ref && r.rpg.vigne_m2 ? Math.round(r.rpg.vigne_m2) : null;
    const parCasier = cviLu != null && cviLu > 0, cvi = parCasier ? cviLu : (rpg != null ? rpg : cviLu), plant = parCasier ? "casier viticole" : rpg != null ? "registre parcellaire" : "casier viticole";
    let source = null, constat = null;
    if(!diff(cad, des, ECART_SEUIL)){
      if(cvi && au_dela(cvi, Math.max(cad, des))){ source = plant; constat = (parCasier ? "plantée" : "vigne déclarée") + " au-delà de la contenance et du dessin, qui concordent : " + (parCasier ? "relevé du casier" : "déclaration au registre") + " à corriger, ou plantation débordant sur une parcelle voisine"; }
    } else if(cvi == null){ source = "à départager"; constat = "cadastre et dessin divergent ; ni relevé du casier ni vigne déclarée au registre : extrait cadastral et documents d’arpentage à réclamer"; }
    else if(!cvi){ source = "à départager"; constat = "cadastre et dessin divergent ; parcelle absente du relevé du casier et sans vigne déclarée au registre : extrait cadastral et documents d’arpentage à réclamer"; }
    else if(des > cad){
      if(au_dela(cvi, cad) && !au_dela(cvi, des)){ source = "cadastre"; constat = "contenance inférieure au dessin et à la surface " + (parCasier ? "plantée" : "déclarée au registre") + " : contenance à vérifier (division non reportée, erreur de la matrice)"; }
      else if(!au_dela(cvi, cad)){ source = "dessin"; constat = (parCasier ? "la plantation" : "la vigne déclarée au registre") + " tient dans la contenance : dessin du plan à suspecter"; }
      else { source = plant; constat = (parCasier ? "plantée" : "vigne déclarée") + " au-delà du dessin comme de la contenance"; }
    } else {
      if(au_dela(cvi, des) && !au_dela(cvi, cad)){ source = "dessin"; constat = (parCasier ? "plantée" : "vigne déclarée") + " au-delà du dessin, dans la contenance : dessin du plan à suspecter"; }
      else if(au_dela(cvi, cad)){ source = plant; constat = (parCasier ? "plantée" : "vigne déclarée") + " au-delà de la contenance comme du dessin"; }
      else { source = "à départager"; constat = "contenance supérieure au dessin ; " + (parCasier ? "la plantation" : "la vigne déclarée au registre") + " tient dans les deux : extrait cadastral et documents d’arpentage à réclamer"; }
    }
    if(source) lignes.push({ref: r.ref, commune: p.commune || "", cad, des, cvi: cviLu, rpg, source, constat});
  });
  ETAT.surfaces = {lignes, cvi: !!C};
  if(!$("t-surfaces")) return;
  const parSource = new Map(); lignes.forEach((x) => parSource.set(x.source, (parSource.get(x.source) || 0) + 1));
  $("chiffres-surfaces").innerHTML = ["cadastre", "dessin", "casier viticole", "registre parcellaire", "à départager"].filter((k) => parSource.has(k)).map((k) => chiffre(nf.format(parSource.get(k)), k === "à départager" ? "à départager" : "le " + k + " s’écarte")).join("");
  $("etat-surfaces").className = "etat"; $("etat-surfaces").textContent = C ? "" : "Relevé du casier viticole non déposé (onglet Encépagement) : la vigne déclarée au registre parcellaire sert à départager.";
  $("t-surfaces").tBodies[0].innerHTML = lignes.map((x) => '<tr><td class="ref">' + refHtml(x.ref) + "</td><td>" + echap(x.commune) + '</td><td class="n' + (x.source === "cadastre" ? " ecart" : "") + '">' + nf.format(x.cad)
    + '</td><td class="n' + (x.source === "dessin" ? " ecart" : "") + '">' + nf.format(x.des) + '</td><td class="n' + (x.source === "casier viticole" ? " ecart" : "") + '">' + (x.cvi == null ? "—" : nf.format(x.cvi))
    + '</td><td class="n' + (x.source === "registre parcellaire" ? " ecart" : "") + '">' + (x.rpg == null ? "—" : nf.format(x.rpg))
    + "</td><td>" + echap(x.source) + "</td><td>" + echap(x.constat) + "</td></tr>").join("") || '<tr><td colspan="8" class="aide">Les surfaces concordent.</td></tr>';
}

/* ---------- envoi 45 (03/12/2026, arbitrage JFD) : UNE seule campagne du registre pour tout le dossier ----------
   La campagne de référence est la plus récente rencontrée sur les parcelles analysées (la plus récente publiée).
   Parcelle sans déclaration cette année-là : « non déclarée en N », vigne comptée 0 ; sa dernière déclaration plus ancienne
   est gardée POUR INFORMATION (historique, demandé par JFD), sans être comptée ni servir au croisement des supposées louées.
   Parcelle dont la campagne de référence a répondu en erreur : registre indisponible (non compté, non comparé). */
function normaliserRpg(){
  let ref = null; ETAT.resultats.forEach((r) => { const k = r.rpg && r.rpg.campagne; if(k && (!ref || k > ref)) ref = k; });
  ETAT.campagneRpg = ref; if(!ref) return;
  ETAT.resultats.forEach((r) => { const g = r.rpg; if(!g || g.erreur || g.campagne === ref || g.non_declaree || g.indisponible_ref) return;
    const hist = g.campagne ? {campagne: g.campagne, vigne_m2: g.vigne_m2, cultures: g.cultures || []} : null;
    r.rpg = (g.echecs || []).includes(ref)
      ? {campagne: ref, vigne_m2: null, cultures: [], autres_cultures: [], vignes_declarees: [], indisponible_ref: true, historique: hist}
      : {campagne: ref, vigne_m2: 0, cultures: [], autres_cultures: [], vignes_declarees: [], non_declaree: true, historique: hist}; });
}
const histRpg = (g) => g && g.historique ? "dernière déclaration : campagne " + g.historique.campagne + ", " + (g.historique.vigne_m2 ? nf.format(g.historique.vigne_m2) + " m² de vigne" : "sans vigne") : "";
function celluleRpg(r){
  const g = r.rpg || {};
  if(g.indisponible_ref) return '<span class="grave">registre indisponible</span>' + (g.historique ? '<br><span class="aide">' + echap(histRpg(g)) + "</span>" : "");
  if(g.non_declaree) return "non déclarée" + (g.historique ? '<br><span class="aide">' + echap(histRpg(g)) + "</span>" : "");
  return g.vigne_m2 == null ? "—" : nf.format(g.vigne_m2);
}

function afficher(){
  const lignes = [...ETAT.resultats.values()], parRef = new Map(ETAT.parcelles.map((p) => [p.ref, p]));
  let campagne = null, nonDecl = 0, avecHist = 0, indisp = 0;
  const ecart = (a, b, seuil, mini) => a && b && Math.abs(a - b) / Math.max(a, b) > (seuil || ECART_SEUIL) && Math.abs(a - b) >= (mini || MIN_DESSINEE);
  const aocHtml = (r) => r.appellations && r.appellations.liste
    ? (r.appellations.liste.map((a) => '<span class="aoc">' + echap(a.appellation) + " " + Math.round(a.part * 100) + " %</span>").join("") || '<span class="aide">aucune</span>')
    : '<span class="grave">' + echap((r.appellations || {}).erreur || "indisponible") + "</span>";
  /* onglet Parcelles */
  $("t-parcelles").tBodies[0].innerHTML = lignes.map((r) => {
    const p = parRef.get(r.ref) || {}, cad = p.contenance_m2 || 0;
    if(r.erreur) return '<tr><td class="ref">' + refHtml(r.ref) + "</td><td>" + echap(p.commune) + '</td><td class="n">' + nf.format(cad) + '</td><td colspan="4" class="grave">' + echap(r.erreur) + "</td></tr>";
    const des = r.surface_calculee_m2 || 0, vg = r.rpg && r.rpg.vigne_m2;
    if(r.rpg && r.rpg.campagne) campagne = r.rpg.campagne;
    if(r.rpg && r.rpg.non_declaree) nonDecl++; if(r.rpg && r.rpg.non_declaree && r.rpg.historique) avecHist++; if(r.rpg && r.rpg.indisponible_ref) indisp++;
    return '<tr><td class="ref">' + refHtml(r.ref) + "</td><td>" + echap(p.commune) + '</td><td class="n">' + nf.format(cad) + "</td>"
      + '<td class="n' + (ecart(cad, des) ? " ecart" : "") + '">' + nf.format(des) + "</td>"
      + '<td class="n' + (vg != null && ecart(cad, vg, ECART_REGISTRE, MIN_REGISTRE) ? " ecart" : "") + '"' + (r.rpg && r.rpg.autres_cultures && r.rpg.autres_cultures.length ? ' title="Autres cultures déclarées : ' + echap(r.rpg.autres_cultures.join(", ")) + '"' : "") + ">" + celluleRpg(r) + "</td>"
      + "<td>" + aocHtml(r) + '</td><td class="n">' + (r.appellations && r.appellations.hors_appellation_m2 != null ? nf.format(Math.round(r.appellations.hors_appellation_m2)) : "—") + "</td></tr>";
  }).join("");
  $("aide-rpg").textContent = "Registre parcellaire graphique" + (campagne ? " : campagne " + campagne + ", la plus récente publiée, retenue pour toutes les parcelles (publié une fois par an avec environ un an de retard)." + (nonDecl ? " " + nonDecl + " parcelle" + (nonDecl > 1 ? "s" : "") + " sans déclaration cette année-là" + (avecHist ? ", dont " + avecHist + " déclarée" + (avecHist > 1 ? "s" : "") + " auparavant : dernière déclaration indiquée pour information, non comptée" : "") + "." : "") + (indisp ? " " + indisp + " parcelle" + (indisp > 1 ? "s" : "") + " sans réponse du registre pour cette campagne." : "") : " : non obtenu.") + " En orange : écart avec la surface du cadastre de plus de 5 % et 100 m² pour la parcelle dessinée, de plus de 10 % et 500 m² pour la vigne déclarée. Au survol de la colonne du registre : les autres cultures déclarées.";
  $("n-parcelles").textContent = lignes.length;
  /* onglet Écarts */
  const aRegarder = lignes.map((r) => ({r, p: parRef.get(r.ref) || {}, m: motifs(r, parRef.get(r.ref) || {})})).filter((x) => x.m.length);
  ETAT.aRegarder = aRegarder;
  $("t-ecarts").tBodies[0].innerHTML = aRegarder.map(({r, p, m}) => '<tr><td class="ref">' + refHtml(r.ref) + "</td><td>" + echap(p.commune) + "</td><td>" + m.map(echap).join(" ; ") + '</td><td class="n">' + nf.format(p.contenance_m2 || 0) + '</td><td class="n">' + (r.surface_calculee_m2 ? nf.format(r.surface_calculee_m2) : "—") + '</td><td class="n">' + (r.rpg && r.rpg.vigne_m2 != null ? nf.format(r.rpg.vigne_m2) : "—") + "</td></tr>").join("")
    || '<tr><td colspan="6" class="aide">Aucun écart relevé.</td></tr>';
  $("n-ecarts").textContent = aRegarder.length;
  const parMotif = new Map();
  aRegarder.forEach((x) => x.m.forEach((t) => { const k = t.startsWith("sans réponse") ? "sans réponse" : t; parMotif.set(k, (parMotif.get(k) || 0) + 1); }));
  ETAT.filtreEcart = null;
  $("motifs-ecarts").innerHTML = [...parMotif].sort((a, b) => b[1] - a[1]).map(([t, n]) => '<button type="button" class="chiffre" aria-pressed="false" data-motif="' + echap(t) + '"><b>' + nf.format(n) + "</b><span>" + echap(t) + "</span></button>").join("");
  $("motifs-ecarts").querySelectorAll("[data-motif]").forEach((b) => b.addEventListener("click", () => filtrerEcarts(b.dataset.motif)));
  $("filtre-ecarts").hidden = true;
  controleSurfaces();
  /* onglet Synthèse */
  const aoc = new Map(); let totCad = 0, totVigne = 0, totRpg = 0;
  lignes.forEach((r) => {
    const p = parRef.get(r.ref) || {}; totCad += p.contenance_m2 || 0;
    totVigne += vigneRef(r, p).m2; if(r.rpg && r.rpg.vigne_m2) totRpg += r.rpg.vigne_m2;
    ((r.appellations || {}).liste || []).forEach((a) => { const e = aoc.get(a.appellation) || {n: 0, s: 0}; e.n++; e.s += a.surface_m2; aoc.set(a.appellation, e); });
  });
  const garde = ["chiffre-louees", "chiffre-valeur", "chiffre-terres"].map((k) => $(k)).filter(Boolean);   /* envoi 67 : réaffichage après dépôt du casier */
  $("chiffres-synthese").innerHTML = chiffre(nf.format(lignes.length), "parcelles analysées") + chiffre(ha(totCad) + " ha", "surface cadastrale analysée")
    + chiffre(ha(totVigne) + " ha", "surface en vigne (" + libVigneRef() + ") ; registre PAC" + (campagne ? " " + campagne : "") + " : " + ha(totRpg) + " ha") + chiffre(nf.format(aoc.size), "appellations rencontrées")
    + chiffre(nf.format(aRegarder.length), "parcelles à regarder");
  garde.forEach((e) => $("chiffres-synthese").appendChild(e));
  /* 01/12/2026 (demande de JFD) : anneau de répartition, chaque m² compté une seule fois, dans l'appellation la plus
     précise qui le couvre. La plus précise = celle qui couvre le moins de parcelles du portefeuille (Margaux avant
     Haut-Médoc, avant Médoc, avant Bordeaux) ; à égalité, la plus petite surface. */
  { /* à égalité parfaite dans le portefeuille (Haut-Médoc et Médoc sur les mêmes parcelles), l'appellation générale passe après */
    const generale = (nom) => /^(bordeaux|cr[ée]mant|bourgogne|coteaux bourguignons|c[ôo]tes du rh[ôo]ne|c[ôo]tes de bordeaux|m[ée]doc$|alsace$|champagne$|languedoc$)/i.test(nom) ? 1 : 0;
    const rang = (nom) => { const e = aoc.get(nom) || {n: 1e9, s: 1e18}; return [e.n, e.s, generale(nom)]; };
    const parts = new Map(); let hors = 0;
    lignes.forEach((r) => { const A = r.appellations; if(!A || !A.liste) return;
      const l = A.liste.slice().sort((x, y) => { const a = rang(x.appellation), b = rang(y.appellation); return a[0] - b[0] || a[1] - b[1] || a[2] - b[2]; });
      let deja = 0; l.forEach((a) => { const s = Math.max(0, (a.surface_m2 || 0) - deja); if(s > 0) parts.set(a.appellation, (parts.get(a.appellation) || 0) + s); deja = Math.max(deja, a.surface_m2 || 0); });
      hors += A.hors_appellation_m2 || 0; });
    const total = [...parts.values()].reduce((s, v) => s + v, 0) + hors, bloc = $("anneau-aoc");
    if(!total){ bloc.hidden = true; }
    else {
      const COUL = ["#5E1224", "#A01040", "#C9667F", "#E7B9C3", "#8A5A44", "#B8650F", "#D9A066", "#6B6266"];
      let seg = [...parts].sort((a, b) => b[1] - a[1]).map(([nom, s]) => ({nom, s}));
      const petits = seg.filter((x) => x.s / total < 0.01); if(petits.length > 1){ seg = seg.filter((x) => x.s / total >= 0.01); seg.push({nom: "Autres appellations (" + petits.length + ")", s: petits.reduce((t, x) => t + x.s, 0)}); }
      seg = seg.map((x, i) => ({...x, c: COUL[i % COUL.length]})); if(hors > 0) seg.push({nom: "Hors appellation", s: hors, c: "#CFC7CA"});
      const R = 70, C = 2 * Math.PI * R; let pos = 0;
      const arcs = seg.map((x) => { const l = x.s / total * C, a = '<circle r="' + R + '" cx="95" cy="95" fill="none" stroke="' + x.c + '" stroke-width="30" stroke-dasharray="' + l.toFixed(2) + " " + (C - l).toFixed(2) + '" stroke-dashoffset="' + (-pos).toFixed(2) + '" transform="rotate(-90 95 95)"><title>' + echap(x.nom) + " : " + Math.round(x.s / total * 1000) / 10 + ' %</title></circle>'; pos += l; return a; }).join("");
      const prem = seg[0], pct = (s) => (s / total * 100).toLocaleString("fr-FR", {maximumFractionDigits: 1}) + " %";
      bloc.innerHTML = '<p class="titre-anneau">Répartition par appellation la plus précise</p><svg viewBox="0 0 190 190" role="img" aria-label="Répartition des surfaces par appellation">' + arcs
        + '<text x="95" y="92" text-anchor="middle" font-size="22" font-weight="700" fill="currentColor">' + pct(prem.s) + '</text><text x="95" y="112" text-anchor="middle" font-size="11" fill="currentColor" opacity=".75">' + echap(prem.nom.length > 22 ? prem.nom.slice(0, 21) + "…" : prem.nom) + "</text></svg>"
        + "<ul>" + seg.map((x) => '<li><i style="background:' + x.c + '"></i>' + echap(x.nom) + '<b>' + pct(x.s) + '</b><span class="petit">' + ha(x.s) + " ha</span></li>").join("") + "</ul>"
        + '<p class="aide" style="flex-basis:100%;margin:0">Chaque mètre carré est compté une seule fois, dans l’appellation la plus précise qui le couvre (communale avant sous-régionale, avant régionale) : les parts font 100 %. Total : ' + ha(total) + " ha de parcelles analysées.</p>";
      bloc.hidden = false;
    }
    ETAT.anneauAoc = total ? {total, parts: [...parts], hors} : null;
  }
  $("t-aoc").tBodies[0].innerHTML = [...aoc].sort((a, b) => b[1].s - a[1].s).map(([nom, e]) => "<tr><td>" + echap(nom) + '</td><td class="n">' + e.n + '</td><td class="n">' + ha(e.s) + "</td></tr>").join("")
    || '<tr><td colspan="3" class="aide">Aucune parcelle comprise dans une aire d’appellation viticole.</td></tr>';
  /* onglet Pièces à réclamer : le casier d'office (13/11), plus ce que les écarts appellent */
  const nbEcartsSurface = aRegarder.filter((x) => x.m.some((t) => /différente|aucune vigne/.test(t))).length;
  const multi = lignes.filter((r) => ((r.appellations || {}).liste || []).length > 1).length;
  ETAT.piecesBase = {multi, nbEcartsSurface};
  piecesAReclamer();
  afficherAppreciation();
}
/* ---------- envoi 31 (02/12/2026) : aides et engagements (second rang ; choix de JFD du 02/12) ----------
   Règles relevées le 02/12/2026 sur les textes :
   - décision FranceAgriMer INTV-GPASV-2026-47 du 10/06/2026 (arrachage définitif, 4 000 €/ha) : pas d'autorisation de replantation
     pour les surfaces arrachées ; engagement de ne pas demander d'autorisation de plantation nouvelle pendant dix campagnes ;
     renonciation à celles détenues ; pièces et contrôles pendant dix ans ;
   - notice de la préfecture de la Gironde du 15/12/2023 (arrachage sanitaire, 6 000 €/ha, État, CIVB, Région) : volet renaturation
     ou boisement, maintien pendant au moins vingt ans, renonciation aux autorisations de replantation ; tout acquéreur ultérieur d'une
     superficie aidée qui ne respecte pas les engagements est sanctionné à hauteur de l'aide majorée de 10 % ;
   - décision INTV-GPASV-2026-02 (restructuration 2025-2026) : aucune durée de maintien des plantations ; pièces jusqu'à la fin de la
     cinquième année civile suivant le paiement final ; contrôles possibles après paiement ;
   - décision INTV-GPASV-2026-06 (investissements, appel à projets 2026), art. 7 et 12 : conservation 3 ans (PME) ou 5 ans après le
     paiement final, changement de propriété signalé, reversement au prorata ; fusion-absorption vers une entité éligible sans
     reversement à elle seule ; pièces dix ans ;
   - notice Telepac MAEC et bio 2025 : engagements de cinq ans ; cession-reprise déclarée sous Telepac, sinon résiliation, qui peut
     entraîner remboursements et pénalités. */
const REGLES_AIDES = [
  {t: "Arrachage définitif aidé (FranceAgriMer, 4 000 € par hectare) : les surfaces arrachées ne donnent pas d’autorisation de replantation ; pour le dispositif 2026-2027, le bénéficiaire s’engage à ne pas demander d’autorisation de plantation nouvelle pendant les dix campagnes qui suivent l’arrachage et renonce à celles qu’il détient ; pièces et contrôles pendant dix ans.", u: "https://www.franceagrimer.fr/sites/default/files/2026-06/INTV-GPASV-2026-47%20Arra%20Publi.pdf", l: "décision INTV-GPASV-2026-47 du 10 juin 2026"},
  {t: "Arrachage sanitaire en Gironde (2023-2025, 6 000 € par hectare, État, interprofession et Région) : pour le volet renaturation ou boisement, maintien en zone naturelle ou en bois pendant au moins vingt ans et renonciation aux autorisations de replantation ; tout acquéreur ultérieur d’une superficie aidée qui ne respecte pas ces engagements est sanctionné à hauteur de l’aide, majorée de 10 %.", u: "https://www.gironde.gouv.fr/contenu/telechargement/71013/529669/file/Notice_dispositif_arrachage_15122023-3.pdf", l: "notice de la préfecture de la Gironde du 15 décembre 2023", gironde: true},
  {t: "Restructuration et reconversion du vignoble (campagne 2025-2026) : la décision ne fixe pas de durée de maintien des plantations aidées ; pièces à conserver jusqu’à la fin de la cinquième année civile suivant le paiement final ; contrôles possibles après paiement.", u: "https://www.franceagrimer.fr/sites/default/files/2026-01/INTV-GPASV-2026-02_restructuration_25-26%20PUBLI.pdf", l: "décision INTV-GPASV-2026-02"},
  {t: "Investissements vitivinicoles (appel à projets 2026) : l’aide n’est acquise que si l’investissement est conservé par le bénéficiaire, dans ses locaux, trois ans après le paiement final pour une PME, cinq ans sinon ; changement de propriété ou transfert d’activité à signaler, reversement au prorata de la durée non respectée ; la fusion-absorption au profit d’une entité éligible n’entraîne pas à elle seule de reversement ; pièces dix ans. Les appels à projets antérieurs fixent leurs propres règles.", u: "https://www.franceagrimer.fr/sites/default/files/2026-02/INTV-GPASV-2026-06_AAP26%20aide%20aux%20investissements%20vitivinicole%20et%20annexes.pdf", l: "décision INTV-GPASV-2026-06, art. 7 et 12"},
  {t: "Engagements agro-environnementaux et aides à l’agriculture biologique (PAC 2023-2027) : engagements de cinq ans ; quand l’exploitant perd la maîtrise d’une terre engagée, il déclare la cession sous Telepac, avec reprise de l’engagement par le repreneur, sinon résiliation, qui peut entraîner des remboursements et des pénalités.", u: "https://www.telepac.agriculture.gouv.fr/telepac/pdf/tas/2025/Dossier-PAC-2025_telepac_presentation-MAEC-BIO.pdf", l: "notice Telepac 2025"},
  {t: "Les bénéficiaires personnes morales des aides de la PAC sont publiés par l’Agence de services et de paiement, avec le montant par mesure : recherche par nom de la société.", u: "https://www.telepac.agriculture.gouv.fr/telepac/tbp/accueil/accueil.action", l: "publication des bénéficiaires sur Telepac"},
];
function aidesEngagements(){
  const R = ETAT.cviRapprochement, C = ETAT.cvi;
  const arrachees = R ? R.lignes.filter((x) => x.m.some((t) => /arrachée selon le CVI/.test(t))).map((x) => x.ref) : [];
  const nonPlantees = C ? (C.non_plantees || []).length : 0, jeunes = R ? R.jeunes : 0;
  const gironde = (ETAT.parcelles || []).some((p) => p.ref.startsWith("33"));
  const A = {arrachees, nonPlantees, jeunes, gironde, regles: REGLES_AIDES.filter((r) => !r.gironde || gironde)};
  ETAT.aides = A;
  const ch = $("chiffres-aides"), ul = $("regles-aides");
  if(ch) ch.innerHTML = (C ? chiffre(nf.format(arrachees.length), "parcelles détenues arrachées selon le CVI, encore en vigne au cadastre") + chiffre(nf.format(nonPlantees), "sous-parcelles non plantées au relevé du casier") + chiffre(ha(jeunes) + " ha", "jeunes vignes (moins de quatre ans) : plantation récente, aide à la restructuration possible")
    : chiffre("—", "relevé du casier non déposé : arrachages et plantations récentes non repérés"));
  if(ul) ul.innerHTML = A.regles.map((r) => "<li>" + echap(r.t) + ' <a href="' + r.u + '" target="_blank" rel="noopener">(' + echap(r.l) + ")</a></li>").join("");
  return A;
}
function piecesAReclamer(){
  const {multi, nbEcartsSurface} = ETAT.piecesBase || {multi: 0, nbEcartsSurface: 0};
  const pieces = [ETAT.cvi ? "Relevé du casier viticole : extrait du " + (ETAT.cvi.edite_le || "?") + " déposé et lu (onglet Encépagement)" + (/\d{4}$/.test(ETAT.cvi.edite_le || "") && new Date().getFullYear() - +ETAT.cvi.edite_le.slice(-4) >= 1 ? " ; en obtenir un extrait à jour, celui-ci date de plus d’un an" : "") + "."
    : "Relevé du casier viticole informatisé de l’exploitation (douanes) : ventilation par appellation, cépages, âge des vignes, densités" + (multi ? " — indispensable pour les " + multi + " parcelles relevant de plusieurs appellations" : "") + "."];
  if(ETAT.cviRapprochement){ const R = ETAT.cviRapprochement, fp = R.lignes.filter((x) => x.m.some((t) => /fermage : bail/.test(t)));
    if(fp.length) pieces.push("Baux ruraux des " + fp.length + " parcelle" + (fp.length > 1 ? "s" : "") + " exploitée" + (fp.length > 1 ? "s" : "") + " en fermage selon le CVI" + ((ETAT.baux || []).length ? " et non couvertes par les baux déposés" : " (" + ha(R.fermier) + " ha)") + ", avec l’identité des bailleurs.");
    const pr = R.lignes.filter((x) => x.m.some((t) => /déclarée en propriété/.test(t))).length;
    if(pr) pieces.push("Titres de propriété ou explication pour les " + pr + " parcelle" + (pr > 1 ? "s" : "") + " déclarée" + (pr > 1 ? "s" : "") + " en propriété au CVI mais absente" + (pr > 1 ? "s" : "") + " du fichier des propriétaires de la société."); }
  if(ETAT.conformite){ const K = ETAT.conformite;
    if(K.nbNon) pieces.push("Explications et justificatifs pour " + (K.nbNon > 1 ? "les " + K.nbNon + " sous-parcelles relevées non conformes" : "la sous-parcelle relevée non conforme") + " au cahier des charges de leur appellation (cépage, densité ou écartements ; onglet Encépagement) : produit effectivement revendiqué, échanges avec l’ODG, programme d’arrachage ou de restructuration.");
    if(K.adaptation) pieces.push("Convention passée avec l’INAO et l’ODG pour les variétés d’intérêt à fin d’adaptation plantées (" + ha(K.adaptation) + " ha)."); }
  { const np = (ETAT.parcelles || []).filter((p) => droitsAutres(p).length);
    if(np.length){ const lib = [...new Set(np.flatMap(droitsAutres))].map((d) => DROITS[d] || d);
      pieces.push("Titres constitutifs des droits autres que la pleine propriété relevés au fichier des propriétaires pour " + np.length + " parcelle" + (np.length > 1 ? "s" : "") + " (" + lib.join(", ") + ") : acte d’acquisition démembrée, bail emphytéotique ou à construction, mandat de gestion."); } }
  if(nbEcartsSurface) pieces.push("Explication des écarts de surface relevés sur " + nbEcartsSurface + " parcelle" + (nbEcartsSurface > 1 ? "s" : "") + " (vigne arrachée, non plantée, déclaration à rectifier).");
  const louees = ETAT.louees || [];
  const bauxCVI = ETAT.cviRapprochement && ETAT.cviRapprochement.lignes.some((x) => x.m.some((t) => /fermage : bail/.test(t)));
  if(bauxCVI){} else if(louees.length) pieces.push("Baux ruraux et conventions de mise à disposition, notamment pour " + (louees.length > 1 ? "les " + louees.length + " parcelles supposées louées" : "la parcelle supposée louée") + " (vigne déclarée d’un seul tenant avec des parcelles de la société) : " + louees.map((x) => x.ref + (x.commune ? " (" + x.commune + ")" : "")).join(", ") + ".");
  else if(!bauxCVI) pieces.push("Baux ruraux et conventions de mise à disposition portant sur des parcelles exploitées par la société.");
  { const rel = ETAT.batiments ? [...ETAT.batiments.releve.values()] : [];
    /* envoi 42 (03/12/2026) : un permis portant sur plusieurs parcelles n'est compté qu'une fois (Lascombes : 4 comptés pour 2 permis) */
    const auts = [...new Map(rel.flatMap((x) => x.autorisations || []).map((a) => [a.numero || JSON.stringify(a), a])).values()];
    const nbAut = auts.length, listeAut = auts.slice(0, 6).map((a) => [a.type, a.numero].filter(Boolean).join(" ")).join(", ") + (auts.length > 6 ? "…" : ""), nbSans = rel.filter((x) => x.statut === "ok" && x.emprises && x.emprises.bati && !(x.autorisations || []).length).length;
    if(nbAut) pieces.push("Déclarations d’achèvement et attestations de non-contestation de la conformité pour les " + nbAut + " autorisation" + (nbAut > 1 ? "s" : "") + " d’urbanisme relevée" + (nbAut > 1 ? "s" : "") + " (" + listeAut + " ; onglet Bâtiments), à demander au client et à la mairie.");
    if(nbSans) pieces.push("Autorisations d’urbanisme antérieures à 2013 pour les " + nbSans + " parcelle" + (nbSans > 1 ? "s" : "") + " bâtie" + (nbSans > 1 ? "s" : "") + " sans autorisation relevée (chais, cuvier, logements).");
  }
  if(ETAT.acces && ETAT.acces.lignes.length){ const L = ETAT.acces.lignes, sans = L.filter((x) => x.sur);
    pieces.push("Accès : titres ou conventions de servitude de passage, ou description de l’accès effectivement utilisé, pour " + (sans.length ? sans.length + " îlot" + (sans.length > 1 ? "s" : "") + " sans accès apparent à une voie (" + sans.slice(0, 6).map((x) => x.refs[0] + (x.refs.length > 1 ? " et contiguës" : "")).join(" ; ") + (sans.length > 6 ? "…" : "") + ")" : "") + (sans.length && L.length > sans.length ? " et " : "") + (L.length > sans.length ? (L.length - sans.length) + " îlot" + (L.length - sans.length > 1 ? "s" : "") + " à vérifier" : "") + " (onglet Urbanisme) ; servitudes de passage consenties par la société sur ses propres parcelles."); }
  if(ETAT.urba && ETAT.urba.lignes.length) pieces.push("Certificats d’urbanisme d’information pour les " + ETAT.urba.lignes.length + " parcelle" + (ETAT.urba.lignes.length > 1 ? "s" : "") + " relevée" + (ETAT.urba.lignes.length > 1 ? "s" : "") + " à regarder dans l’onglet Urbanisme (zone, servitudes, prescriptions).");
  { const chaine = ETAT.groupe && ETAT.groupe.chaine.length > 1 ? ETAT.groupe.chaine.slice(1).map((m) => m.denomination) : [];
    const R = ETAT.rne ? ETAT.rne.lignes.filter((x) => x.role === "société auditée" || x.role.startsWith("chaîne")) : [];
    const avec = R.filter((x) => x.statuts), sans = R.filter((x) => !x.erreur && !x.statuts).map((x) => x.denomination || x.siren);
    if(avec.length) pieces.push("Statuts : déposés au RNE et téléchargeables dans l’onglet Groupe pour " + avec.map((x) => (x.denomination || x.siren) + " (dépôt du " + dateFrRne(x.statuts.depose_le) + ")").join(", ") + " ; à faire confirmer à jour par le client." + (sans.length ? " Aucuns statuts déposés pour " + sans.join(", ") + " : à réclamer." : ""));
    pieces.push((avec.length ? "Registre" : "Statuts à jour, registre") + " des mouvements de titres et extrait du registre des bénéficiaires effectifs" + (chaine.length ? " de la société et des sociétés de la chaîne de contrôle apparente (" + chaine.join(", ") + ")" : "") + " ; organigramme juridique du groupe.");
  }
  if(ETAT.marques && (ETAT.marques.vigueur.length || ETAT.marques.modelesVigueur.length)){ const nm = ETAT.marques.vigueur.length, nd = ETAT.marques.modelesVigueur.length;
    pieces.push("Propriété industrielle : justificatifs de titularité et de renouvellement, contrats de licence, de coexistence ou de cession portant sur " + [nm ? "les " + nm + " marque" + (nm > 1 ? "s" : "") + " en vigueur" : "", nd ? "les " + nd + " dessin" + (nd > 1 ? "s" : "") + " ou modèle" + (nd > 1 ? "s" : "") + " en vigueur" : ""].filter(Boolean).join(" et ") + " relevés (onglet Groupe), et titularité des noms de domaine associés."); }
  if(!ETAT.inao) pieces.push("Attestation de délimitation parcellaire de l’INAO pour les parcelles en vigne (situation de chaque parcelle au regard des aires d’appellation, avec plan) : seule délimitation opposable.");
  else { const R = ETAT.inaoRapprochement || {};
    if(R.manquantes) pieces.push("Attestation de délimitation complémentaire de l’INAO pour " + (R.manquantes > 1 ? "les " + R.manquantes + " parcelles détenues en vigne absentes" : "la parcelle détenue en vigne absente") + " de l’attestation n° " + (ETAT.inao.attestation || "?") + " (onglet Encépagement).");
    if(R.partiel) pieces.push("Plan joint à l’attestation de l’INAO pour " + (R.partiel > 1 ? "les " + R.partiel + " parcelles" : "la parcelle") + " partiellement en AOC (tracé de la limite)."); }
  if(ETAT.bauxRapprochement && ETAT.bauxRapprochement.autrePreneur.length) ETAT.bauxRapprochement.autrePreneur.forEach((b) => pieces.push("Justificatif de la transmission à la société du bail consenti à " + (b.preneur || "un autre preneur") + (b.preneur_siren ? " (SIREN " + b.preneur_siren + ")" : "") + (b.date_acte ? " le " + dateFr(b.date_acte) : "") + " : cession, apport ou fusion, avec l’accord ou l’agrément du bailleur."));
  if(ETAT.bauxRapprochement && ETAT.bauxRapprochement.fusion) pieces.push("Si une fusion, un apport ou toute opération substituant une autre société au preneur est envisagé : agrément préalable et écrit de chaque bailleur (" + ETAT.bauxRapprochement.fusion.n + " bail" + (ETAT.bauxRapprochement.fusion.n > 1 ? "x" : "") + " consenti" + (ETAT.bauxRapprochement.fusion.n > 1 ? "s" : "") + " à une société), la cession du bail rural étant interdite sans cet agrément (art. L. 411-35 du code rural).");
  if((ETAT.baux || []).length) pieces.push("Avenants, congés et renouvellements des baux déposés, et justificatif du paiement des derniers fermages (bouteilles comprises).");
  /* envoi 31 : aides et engagements */
  { const A = aidesEngagements();
    pieces.push("État des aides publiques perçues par la société depuis dix ans (FranceAgriMer : restructuration du vignoble, investissements, arrachage ; PAC : engagements agro-environnementaux et aides à l’agriculture biologique ; Région ; interprofession), avec les décisions d’octroi et la liste des engagements encore en cours.");
    if(A.arrachees.length || A.nonPlantees) pieces.push("Parcelles arrachées" + (A.arrachees.length ? " (" + A.arrachees.length + " parcelle" + (A.arrachees.length > 1 ? "s" : "") + " détenue" + (A.arrachees.length > 1 ? "s" : "") + " encore en nature de vigne au cadastre : " + A.arrachees.slice(0, 12).join(", ") + (A.arrachees.length > 12 ? "…" : "") + ")" : "") + (A.nonPlantees ? " ; " + A.nonPlantees + " sous-parcelle" + (A.nonPlantees > 1 ? "s" : "") + " non plantée" + (A.nonPlantees > 1 ? "s" : "") + " au relevé du casier" : "") + " : préciser si l’arrachage a été aidé et produire la décision d’octroi et les engagements souscrits (arrachage définitif sans autorisation de replantation" + (A.gironde ? " ; en Gironde, arrachage sanitaire avec maintien en zone naturelle ou en bois pendant vingt ans, opposable à l’acquéreur" : "") + ").");
    pieces.push("Investissements aidés par FranceAgriMer (chai, cuverie, matériel) : liste, date du paiement final et décision d’octroi ; l’aide n’est acquise que si l’investissement est conservé (trois ans pour une PME, cinq ans sinon, selon l’appel à projets 2026) et tout changement de propriétaire doit être signalé.");
    pieces.push("Engagements agro-environnementaux ou d’aide à l’agriculture biologique en cours (déclaration PAC) : mesures, parcelles, année de souscription ; leur transfert au repreneur se déclare sous Telepac, à défaut la résiliation peut entraîner des remboursements."); }
  { const L = ETAT.liens, al = L ? L.societes_liees.filter((l) => l.parcelles) : [];   /* envoi 53 */
    if(al.length) pieces.push("Périmètre : actes de fusion, d’apport ou de cession et justificatifs de publication au fichier immobilier pour les parcelles encore inscrites au nom de " + al.map((l) => (l.denomination || l.siren) + " (" + l.parcelles + " parcelle" + (l.parcelles > 1 ? "s" : "") + ")").join(", ") + " ; à défaut, confirmation qu’elles sont hors de l’opération.");
    if(L && L.procedure_collective && L.procedure_collective.en_cours) pieces.push("Procédure collective (" + L.procedure_collective.nature + ") : jugement d’ouverture, plan arrêté et accord du mandataire ou de l’administrateur pour l’opération."); }
  /* envoi 73 : besoins remontés par HISTO (contrat 1.2), versés aux pièces existantes */
  if(ETAT.histo && ETAT.histo.lignes){ const H = ETAT.histo.lignes;
    const hyp = H.filter((x) => x.besoins.some((b) => b.type === "etat-hypothecaire"));
    if(hyp.length) pieces.push("État hypothécaire couvrant au moins trente ans pour " + (hyp.length > 1 ? "les " + hyp.length + " parcelles" : "la parcelle") + " dont la filiation cadastrale n’atteint pas trente ans selon HISTO (onglet Filiation) : " + hyp.slice(0, 12).map((x) => (x.ref.slice(8, 10).replace(/^0/, "") + " " + x.ref.slice(10).replace(/^0+/, "")) + (x.commune ? " (" + x.commune + ")" : "")).join(", ") + (hyp.length > 12 ? "…" : "") + ".");
    const dmpc = [...new Map(H.flatMap((x) => x.besoins.filter((b) => b.type === "document-arpentage" && b.document).map((b) => [b.document.id_dfi + "|" + (b.document.lot || ""), Object.assign({commune: x.commune}, b)]))).values()];
    if(dmpc.length) pieces.push("Copies des documents d’arpentage, à demander par écrit au service du cadastre avec les extraits de matrice, pour reconstituer la filiation au-delà de l’arrêt relevé par HISTO : " + dmpc.slice(0, 12).map((b) => "document n° " + b.document.id_dfi + (b.document.lot ? " lot " + b.document.lot : "") + (b.document.date_effet ? " du " + dateFr(b.document.date_effet) : "") + (b.commune ? " (" + b.commune + ")" : "")).join(" ; ") + (dmpc.length > 12 ? "…" : "") + "."); }
  ETAT.piecesTexte = pieces.slice();
  $("pieces").innerHTML = pieces.map((t) => "<li>" + echap(t) + "</li>").join("");
  $("n-pieces").textContent = pieces.length;
  majDemandes();   /* envoi 46 : la demande de pièces suit la liste */
}

/* ---------- envoi 46 (03/12/2026, arbitrages de JFD du 03/12) : DEMANDE DE PIÈCES ----------
   Écran propre : la liste des pièces (générée par l'analyse, mise à jour à chaque pièce versée) à gauche ; autour, quatre
   paniers — collaborateur, client, avocat, gestion automatique (seules les pièces relevant de MATRICE ou d'URBA y entrent).
   Sélectionner des pièces puis « Ajouter » (flèche d'entrée) ; un clic sur une pièce d'un panier la ressort (flèche de sortie).
   Sous chaque panier : « Générer le brouillon de courriel » (aucun envoi automatique), puis « Courriel bien envoyé ? » —
   OUI : les pièces quittent le panier et reviennent dans la liste annotées (date, destinataire) ; NON : rien ne change.
   Couleurs : ORANGE = non demandée, JAUNE = demandée en attente, pas de vert ; une pièce reçue disparaît de la liste.
   Rappels : pièces jamais demandées 3 jours après l'ouverture du dossier ; pièces demandées non reçues : signal et brouillon
   de relance au bout de 6 jours ; 1re relance au destinataire seul, dès la 2e le collaborateur et le notaire en copie ;
   courriels groupés par destinataire ; compteur par panier. Signal dans VITIS ; l'alerte par courriel attend la boîte de
   service de l'étude (demande à l'informatique). Dossier conservé dans la base Neon (vitis_dossiers), à défaut dans ce
   navigateur, signalé. */
const DESTS = [
  {k: "collaborateur", nom: "Collaborateur", aide: "liste à venir"},
  {k: "client", nom: "Client", aide: ""},
  {k: "avocat", nom: "Avocat", aide: ""},
  {k: "auto", nom: "Gestion automatique", aide: "MATRICE, URBA"}];
const CONTACTS = [{k: "notaire", nom: "Notaire", aide: "liste à venir"}, {k: "collaborateur", nom: "Collaborateur", aide: "liste à venir"},
  {k: "client", nom: "Client", aide: ""}, {k: "avocat", nom: "Avocat", aide: ""}];
const AUTO_ADMIS = /certificats? d.urbanisme|extraits? (cadastra|de (la )?matrice|du plan)|matrice cadastrale|documents? d.arpentage|modificatif du parcellaire/i;
const JOUR = 86400000, RAPPEL_JAMAIS = 3, RAPPEL_RELANCE = 6;
const cleP = (t) => String(t || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/\([^)]*\)/g, " ").replace(/[0-9]+/g, " ")
  .replace(/[^a-z]+/g, " ").trim().split(" ").slice(0, 12).join(" ");
const dateCourte = (d) => d ? new Date(d).toLocaleDateString("fr-FR") : "";
const jours = (d) => d ? Math.floor((Date.now() - new Date(d).getTime()) / JOUR) : null;
const SEL = new Set();   /* envoi 84 : au plus une pièce, celle dont les paniers sont affichés */
const BR = new Map();   /* envoi 84 : brouillons ouverts (destinataire → relance ?), rouverts après chaque rafraîchissement */
let minuterie = null;

function dossierVide(){ return {ouvert_le: null, contacts: {}, pieces: {}, paniers: {collaborateur: [], client: [], avocat: [], auto: []}}; }
async function chargerDossier(soc, init){
  ETAT.dossier = dossierVide(); ETAT.dossierSource = null; SEL.clear(); BR.clear(); majDemandes();
  try{
    const r = await accesAppel("/api/entreprises?dossier=" + encodeURIComponent(soc.siren)); const d = await r.json();
    if(!r.ok) throw new Error(d.erreur || "erreur " + r.status);
    if(ETAT.societe !== soc) return;
    if(d.dossier){ ETAT.dossier = Object.assign(dossierVide(), d.dossier.donnees || {}); ETAT.dossier.ouvert_le = d.dossier.ouvert_le; }
    else if(init){ ETAT.dossier.contacts = Object.assign({}, init.contacts || {}); ETAT.dossier.mode = init.mode || "audit"; if(init.ouverture) ETAT.dossier.ouverture = init.ouverture; }
    ETAT.dossierSource = "base";
  }catch(x){
    if(ETAT.societe !== soc) return;
    try{ const l = localStorage.getItem("vitis-dossier-" + soc.siren); if(l) ETAT.dossier = Object.assign(dossierVide(), JSON.parse(l)); }catch(e){}
    ETAT.dossierSource = "navigateur"; ETAT.dossierMotif = x.message || String(x);
  }
  ["collaborateur", "client", "avocat", "auto"].forEach((k) => { ETAT.dossier.paniers[k] = ETAT.dossier.paniers[k] || []; });
  /* envoi 47 : chaque ouverture est datée (tri de l'historique) et le dossier est enregistré dès l'ouverture */
  ETAT.dossier.dernier_acces = new Date().toISOString(); ETAT.dossier.denomination = soc.denomination; if(soc.siege) ETAT.dossier.siege = soc.siege;
  if(!ETAT.dossier.mode) ETAT.dossier.mode = "audit";
  remplirContacts(); majDemandes(); sauverDossier();
  VERS.courante = null; chargerVersions(soc);   /* envoi 49 */
}
function sauverDossier(){
  clearTimeout(minuterie);
  minuterie = setTimeout(async () => {
    const soc = ETAT.societe; if(!soc) return;
    if(!ETAT.dossier.ouvert_le) ETAT.dossier.ouvert_le = new Date().toISOString();
    { const t = piecesDuDossier().filter((x) => x.statut !== "recue"), j = t.filter((x) => x.statut === "demandee").length;
      ETAT.dossier.compte = {orange: ETAT.piecesTexte ? t.length - j : ((ETAT.dossier.compte || {}).orange || 0), jaune: j}; }
    try{ localStorage.setItem("vitis-dossier-" + soc.siren, JSON.stringify(ETAT.dossier)); }catch(e){}
    if(ETAT.dossierSource === "navigateur") { majEtatDossier(); return; }
    try{
      const r = await accesAppel("/api/entreprises", {method: "POST", headers: {"Content-Type": "application/json"},
        body: JSON.stringify({action: "dossier", siren: soc.siren, denomination: soc.denomination, donnees: ETAT.dossier})});
      const d = await r.json(); if(!r.ok) throw new Error(d.erreur || "erreur " + r.status);
      if(d.dossier && d.dossier.ouvert_le && !ETAT.dossier.ouvertEnBase){ ETAT.dossier.ouvert_le = d.dossier.ouvert_le; ETAT.dossier.ouvertEnBase = true; }
      ETAT.dossierSource = "base"; ETAT.dossierMaj = new Date();
      { const D = ETAT.dossier, e = {siren: soc.siren, denomination: soc.denomination, ouvert_le: D.ouvert_le, maj_le: new Date().toISOString(), contacts: D.contacts, compte: D.compte, dernier_acces: D.dernier_acces, siege: D.siege, ouverture: D.ouverture};
        HIST.liste = [e].concat(HIST.liste.filter((x) => x.siren !== soc.siren)); afficherHistorique(); }
    }catch(x){ ETAT.dossierSource = "navigateur"; ETAT.dossierMotif = x.message || String(x); }
    majEtatDossier();
  }, 500);
}
function majEtatDossier(){
  const e = $("dem-etat"); if(!e) return;
  e.className = "etat" + (ETAT.dossierSource === "navigateur" ? " erreur" : "");
  e.textContent = ETAT.dossierSource === "navigateur"
    ? "Dossier rangé dans ce navigateur seulement (" + (ETAT.dossierMotif || "base indisponible") + ") : les demandes ne seront pas visibles depuis un autre poste."
    : ETAT.dossierSource === "base" ? "Dossier conservé dans la base de l’étude" + (ETAT.dossier.ouvert_le ? ", ouvert le " + dateCourte(ETAT.dossier.ouvert_le) : "") + (ETAT.dossier.mode === "express" ? " — note express." : " — audit complet" + (ETAT.dossier.passe_audit_le ? " (note express transformée le " + dateCourte(ETAT.dossier.passe_audit_le) + (ETAT.dossier.passe_audit_par ? " par " + ETAT.dossier.passe_audit_par : "") + ")" : "") + ".") : "";
  /* envoi 55 (04/12/2026, arbitrage JFD du 03/12) : note express TRANSFORMABLE en audit complet SANS RELANCER l'analyse —
     même dossier, mêmes sources déjà interrogées, versions conservées ; le passage est daté et nommé dans le dossier */
  if(ETAT.dossier.mode === "express"){
    const b = document.createElement("button"); b.type = "button"; b.className = "lien"; b.textContent = "Transformer en audit complet";
    b.title = "Le dossier devient un audit complet sans relancer l’analyse : les sources déjà interrogées, les pièces et les versions sont conservées.";
    b.addEventListener("click", transformerEnAudit); e.appendChild(document.createTextNode(" ")); e.appendChild(b);
  }
}
function transformerEnAudit(){
  const D = ETAT.dossier; if(!D || D.mode !== "express") return;
  if(!confirm("Transformer la note express en audit complet ? L’analyse n’est pas relancée : tout ce qui a été interrogé est conservé.")) return;
  D.mode = "audit"; D.passe_audit_le = new Date().toISOString(); D.passe_audit_par = moi() || "";
  sauverDossier(); majEtatDossier();
}
function remplirContacts(){
  const C = ETAT.dossier.contacts || {};
  $("dem-contacts").innerHTML = CONTACTS.map((c) => { const v = C[c.k] || {};
    const liste = c.k === "notaire" && NOTAIRES.liste, listeC = c.k === "collaborateur" && NOTAIRES.collabs;
    if(c.k === "collaborateur" && v.sans) return '<fieldset class="contact"><legend>Collaborateur</legend>'
      + (listeC ? '<select class="nv-choix" data-choix-collab="1" aria-label="Collaborateur du dossier">' + optionsC("sans") + "</select>" : '<label class="petit"><input type="checkbox" data-sans-collab checked> Sans collaborateur</label>')
      + '<p class="aide">Sans collaborateur : les courriels prévus pour le collaborateur partent au notaire du dossier.</p></fieldset>';
    return '<fieldset class="contact"><legend>' + c.nom + (liste || listeC ? (c.k === "collaborateur" ? ' <span class="aide">(obligatoire)</span>' : "") : c.k === "collaborateur" ? ' <span class="aide">(obligatoire)</span>' : c.aide && c.k !== "notaire" ? ' <span class="aide">(' + c.aide + ")</span>" : "") + "</legend>"
      + (liste ? '<select class="nv-choix" data-choix-notaire="1" aria-label="Notaire du dossier">' + optionsN(nomContact(v), "Choisir le notaire…") + "</select>" : "")
      + (listeC ? '<select class="nv-choix" data-choix-collab="1" aria-label="Collaborateur du dossier">' + optionsC(nomContact(v)) + "</select>" : "")
      + (c.k === "collaborateur" && !listeC ? '<label class="petit"><input type="checkbox" data-sans-collab> Sans collaborateur</label>' : "")
      + (() => { const champs = ["prenom", "nom", "courriel"].concat(c.k === "notaire" || c.k === "collaborateur" ? ["fonction", "telephone"] : []).map((f) => '<input type="' + (f === "courriel" ? "email" : f === "telephone" ? "tel" : "text") + '" data-contact="' + c.k + '" data-champ="' + f + '" placeholder="'
        + {prenom: "Prénom", nom: "Nom", courriel: "Adresse électronique", fonction: "Fonction (signature)", telephone: "Téléphone (signature)"}[f] + '" value="' + echap(v[f] || "") + '">').join("");
        /* envoi 78 : notaire et collaborateur choisis dans la liste CARNET → coordonnées repliées (ouvertes s'il manque le nom ou l'adresse) */
        if(!(liste || listeC)) return champs;
        return "<details" + (v.nom && v.courriel ? "" : " open") + "><summary>Coordonnées" + (v.courriel ? " — " + echap(v.courriel) : " à compléter") + "</summary><div>" + champs + "</div></details>"; })()
      + "</fieldset>"; }).join("");
  $("dem-contacts").querySelectorAll("input").forEach((i) => i.addEventListener("input", () => {
    const C2 = ETAT.dossier.contacts = ETAT.dossier.contacts || {}; C2[i.dataset.contact] = C2[i.dataset.contact] || {};
    C2[i.dataset.contact][i.dataset.champ] = i.value.trim(); sauverDossier(); majPaniers(); }));
  const sn = $("dem-contacts").querySelector("[data-choix-notaire]");
  if(sn) sn.addEventListener("change", () => { const n = NOTAIRES.liste[+sn.value]; if(!n) return;
    const C2 = ETAT.dossier.contacts = ETAT.dossier.contacts || {};
    C2.notaire = Object.assign({}, C2.notaire || {}, {prenom: n.prenom, nom: n.nom, courriel: n.courriel, fonction: n.fonction, telephone: n.telephone});
    sauverDossier(); remplirContacts(); majPaniers(); });
  const sc = $("dem-contacts").querySelector("[data-choix-collab]");
  if(sc) sc.addEventListener("change", () => { const C2 = ETAT.dossier.contacts = ETAT.dossier.contacts || {};
    if(sc.value === "sans") C2.collaborateur = {sans: true};
    else { const n = NOTAIRES.collabs[+sc.value]; if(!n) return; C2.collaborateur = {prenom: n.prenom, nom: n.nom, courriel: n.courriel, fonction: n.fonction, telephone: n.telephone}; }
    sauverDossier(); remplirContacts(); majPaniers(); });
  const cs = $("dem-contacts").querySelector("[data-sans-collab]");
  if(cs) cs.addEventListener("change", () => { const C2 = ETAT.dossier.contacts = ETAT.dossier.contacts || {};
    C2.collaborateur = cs.checked ? {sans: true} : {}; sauverDossier(); remplirContacts(); majPaniers(); });
}
/* liste affichée : les pièces de l'analyse, plus les pièces demandées encore en attente que l'analyse ne produit plus */
function piecesDuDossier(){
  const P = ETAT.dossier.pieces, vues = new Set(), liste = [];
  (ETAT.piecesTexte || []).forEach((t) => { const k = cleP(t); if(vues.has(k)) return; vues.add(k);
    const e = P[k] || {}; liste.push(Object.assign({cle: k, libelle: t}, e, {libelle: t})); });
  Object.entries(P).forEach(([k, e]) => { if(!vues.has(k) && e.statut === "demandee") liste.push(Object.assign({cle: k}, e)); });
  return liste;
}
function contact(k){
  const C = ETAT.dossier.contacts || {};
  if(k === "collaborateur" && (C.collaborateur || {}).sans) return Object.assign({}, C.notaire || {}, {sans: true});   /* envoi 65 */
  return C[k] || {};
}
const nomContact = (c) => [c.prenom, c.nom].filter(Boolean).join(" ");
function majDemandes(){
  if(!$("dem-liste")) return;
  rapprocherDepots(); majDepots();
  const D = ETAT.dossier || dossierVide(), toutes = piecesDuDossier(), dansPanier = new Set(Object.values(D.paniers).flat());
  const visibles = toutes.filter((x) => x.statut !== "recue"), recues = toutes.filter((x) => x.statut === "recue");
  [...SEL].forEach((k) => { if(!visibles.some((x) => x.cle === k)) SEL.delete(k); });
  const panierDeCle = new Map(); Object.entries(D.paniers).forEach(([d, l]) => l.forEach((k) => panierDeCle.set(k, d)));
  /* envoi 84 : à attribuer d'abord, puis demandées en attente, puis pièces déjà dans un panier (grisées, en bas) */
  const rangListe = (x) => panierDeCle.has(x.cle) ? 2 : x.statut === "demandee" ? 1 : 0;
  const ordonnees = visibles.map((x, i) => [x, i]).sort((a, b) => rangListe(a[0]) - rangListe(b[0]) || a[1] - b[1]).map((a) => a[0]);
  const ouvert = jours(D.ouvert_le), jamais = visibles.filter((x) => x.statut !== "demandee"), relance = visibles.filter((x) => x.statut === "demandee" && jours(x.derniere_relance || x.demandee_le) >= RAPPEL_RELANCE);
  const alertes = [];
  if(ouvert != null && ouvert >= RAPPEL_JAMAIS && jamais.length) alertes.push(jamais.length + " pièce" + (jamais.length > 1 ? "s" : "") + " jamais demandée" + (jamais.length > 1 ? "s" : "") + " alors que le dossier est ouvert depuis le " + dateCourte(D.ouvert_le) + " (" + ouvert + " jours).");
  if(relance.length) alertes.push(relance.length + " pièce" + (relance.length > 1 ? "s" : "") + " demandée" + (relance.length > 1 ? "s" : "") + " sans réponse depuis " + RAPPEL_RELANCE + " jours ou plus : brouillon de relance à préparer sous le panier du destinataire.");
  $("dem-alerte").hidden = !alertes.length; $("dem-alerte").innerHTML = alertes.map((a) => "<div>" + echap(a) + "</div>").join("");
  const p = $("n-demandes"); p.textContent = nf.format(visibles.length); p.classList.toggle("alerte", !!alertes.length);
  const attente = ouvert != null && ouvert >= SYN_ROUGE ? "rouge" : ouvert != null && ouvert >= SYN_ORANGE ? "orange" : "";   /* envoi 82 : comme la Synthèse */
  $("dem-liste").innerHTML = visibles.length ? ordonnees.map((x) => {
    const dem = x.statut === "demandee", pan = panierDeCle.get(x.cle) || "", ouverte = SEL.has(x.cle) && !dem, dj = dem ? jours(x.derniere_relance || x.demandee_le) : null;
    const note = dem ? "Demandée le " + dateCourte(x.demandee_le) + " à " + (x.dest_nom || x.dest) + (x.relances ? " ; " + x.relances + " relance" + (x.relances > 1 ? "s" : "") + ", la dernière le " + dateCourte(x.derniere_relance) : "")
      + (dj >= RAPPEL_RELANCE ? " — relance due" : "") : pan ? "Dans le panier « " + DESTS.find((d) => d.k === pan).nom + " »" : attente ? "Pas encore demandée (" + ouvert + " jours)" : "Non demandée";
    const choix = ouverte ? '<div class="piece-choix" role="group" aria-label="Panier de la pièce">' + DESTS.map((d) => { const refuse = d.k === "auto" && !AUTO_ADMIS.test(x.libelle);
        return '<button type="button" data-vers="' + d.k + '"' + (d.k === pan ? ' class="actuel" aria-pressed="true"' : "") + (refuse ? ' disabled title="Seules les pièces que MATRICE ou URBA savent demander entrent dans ce panier (certificats d’urbanisme, extraits cadastraux)."' : "") + ">" + d.nom + "</button>"; }).join("")
      + (pan ? '<button type="button" class="retirer" data-vers="">Retirer du panier</button>' : "") + "</div>" : "";
    return '<li class="piece-d ' + (dem ? "jaune" : pan ? "" : attente) + (ouverte ? " choisie" : "") + (pan ? " au-panier" : "") + '" data-cle="' + echap(x.cle) + '" tabindex="0"' + (dem ? "" : ' aria-expanded="' + ouverte + '"') + ">"
      + '<div class="piece-t">' + echap(x.libelle) + '</div><div class="piece-n">' + echap(note)
      + '</div><button type="button" class="lien" data-recue="' + echap(x.cle) + '">reçue</button>' + choix + "</li>"; }).join("")
    : '<li class="aide">Aucune pièce en attente.' + (ETAT.piecesTexte ? "" : " Lancez l’analyse pour générer la liste.") + "</li>";
  $("dem-liste").querySelectorAll("li[data-cle]").forEach((li) => {
    const k = li.dataset.cle, basculer = () => { if(li.classList.contains("jaune")) return; const etait = SEL.has(k); SEL.clear(); if(!etait) SEL.add(k); majDemandes();
      const neuf = [...$("dem-liste").querySelectorAll("li[data-cle]")].find((y) => y.dataset.cle === k); if(neuf) neuf.focus({preventScroll: true}); };
    li.addEventListener("click", (e) => { if(!e.target.closest("button")) basculer(); });
    li.addEventListener("keydown", (e) => { if(e.target === li && (e.key === " " || e.key === "Enter")){ e.preventDefault(); basculer(); } });
    li.querySelectorAll("[data-vers]").forEach((b) => b.addEventListener("click", () => {
      Object.keys(D.paniers).forEach((d) => { D.paniers[d] = D.paniers[d].filter((y) => y !== k); });
      if(b.dataset.vers) D.paniers[b.dataset.vers].push(k);
      SEL.clear(); etat("dem-message", "", false); sauverDossier(); majDemandes(); })); });
  $("dem-liste").querySelectorAll("[data-recue]").forEach((b) => b.addEventListener("click", () => {
    const k = b.dataset.recue, x = toutes.find((y) => y.cle === k); if(!x) return;
    D.pieces[k] = Object.assign(D.pieces[k] || {}, {libelle: x.libelle, statut: "recue", recue_le: new Date().toISOString()});
    Object.keys(D.paniers).forEach((d) => { D.paniers[d] = D.paniers[d].filter((y) => y !== k); });
    sauverDossier(); majDemandes(); }));
  $("dem-sel").textContent = SEL.size ? "Cliquez sur le panier voulu sous la pièce." : "Cliquez sur une pièce, puis sur son panier : elle se grise et descend en bas de liste.";
  $("dem-recues").innerHTML = recues.length ? '<details><summary>' + recues.length + " pièce" + (recues.length > 1 ? "s" : "") + " reçue" + (recues.length > 1 ? "s" : "") + "</summary><ul>"
    + recues.map((x) => "<li>" + echap(x.libelle) + ' <span class="aide">(reçue le ' + dateCourte(x.recue_le) + (x.par_depot ? ", déposée : « " + echap(x.par_depot) + " »" : "") + ')</span>' + (x.par_depot ? "" : ' <button type="button" class="lien" data-annuler="' + echap(x.cle) + '">annuler</button>') + "</li>").join("") + "</ul></details>" : "";
  $("dem-recues").querySelectorAll("[data-annuler]").forEach((b) => b.addEventListener("click", () => {
    const e = D.pieces[b.dataset.annuler]; if(e){ e.statut = e.demandee_le ? "demandee" : null; delete e.recue_le; } sauverDossier(); majDemandes(); }));
  majPaniers(); majEtatDossier(); majSynthese();
}
/* ---------- envoi 74 (07/12/2026, arbitrages JFD du 06/12) : onglet SYNTHÈSE ----------
   Barre du dossier : anneau des pièces reçues, société, chiffres. À gauche, les pièces qu'on n'a pas encore, ligne entière
   colorée : JAUNE = demandée (date et destinataire) ; ORANGE = pas demandée, dossier ouvert depuis 15 jours ; ROUGE = pas
   demandée, dossier ouvert depuis 3 semaines ; sans couleur avant 15 jours. Le triangle « À demander » ouvre la demande de
   la pièce (onglet Demande de pièces, pièce sélectionnée). Choix de Claude, à arbitrer : le triangle figure aussi sur les
   lignes orange et rouges. */
const SYN_ORANGE = 15, SYN_ROUGE = 21;
const SYN_TRI = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg>';
function majSynthese(){
  const z = $("syn-pieces"); if(!z) return;
  const D = ETAT.dossier || dossierVide(), soc = ETAT.societe || {}, C = D.contacts || {};
  const toutes = ETAT.dossier && ETAT.piecesTexte ? piecesDuDossier() : [], manque = toutes.filter((x) => x.statut !== "recue"), recues = toutes.length - manque.length;
  const ouvert = jours(D.ouvert_le), R = 31, P = 2 * Math.PI * R, part = toutes.length ? recues / toutes.length : 0;
  $("syn-anneau").innerHTML = '<svg viewBox="0 0 76 76" role="img" aria-label="' + recues + " pièce" + (recues > 1 ? "s" : "") + " reçue" + (recues > 1 ? "s" : "") + " sur " + toutes.length + '">'
    + '<circle cx="38" cy="38" r="' + R + '" fill="none" stroke="var(--trait)" stroke-width="8"/>'
    + (part ? '<circle cx="38" cy="38" r="' + R + '" fill="none" stroke="var(--vert)" stroke-width="8" stroke-linecap="round" stroke-dasharray="' + (part * P).toFixed(1) + " " + P.toFixed(1) + '" transform="rotate(-90 38 38)"/>' : "")
    + '<text x="38" y="43" text-anchor="middle" font-family="Georgia, serif" font-size="' + (toutes.length > 99 ? 13 : 17) + '" fill="currentColor">' + (toutes.length ? recues + "/" + toutes.length : "—") + "</text></svg><small>pièces<br>reçues</small>";
  const col = C.collaborateur || {}, ligne = [D.mode === "express" ? "Note express" : "Audit complet", D.ouvert_le ? "dossier ouvert le " + dateCourte(D.ouvert_le) : "",
    nomContact(C.notaire || {}) ? "notaire " + nomContact(C.notaire) : "", col.sans ? "sans collaborateur" : nomContact(col) ? "collaborateur " + nomContact(col) : ""].filter(Boolean);
  $("syn-soc").innerHTML = "<b>" + echap(soc.denomination || "") + "</b><span>" + echap(ligne.join(" · ")) + "</span>";
  if(!ETAT.piecesTexte){ z.innerHTML = '<div class="syn-t">Pièces qu’on n’a pas encore</div><p class="aide" style="margin:0">Lancez l’analyse pour établir la liste des pièces.</p>'; return; }
  const panierDe = (k) => { const d = DESTS.find((x) => (D.paniers[x.k] || []).includes(k)); return d ? d.nom : ""; };
  const rang = (x) => (x.statut === "demandee" ? 1 : 0);
  manque.sort((a, b) => rang(a) - rang(b) || String(a.demandee_le || "").localeCompare(String(b.demandee_le || "")));
  const couleurAttente = ouvert != null && ouvert >= SYN_ROUGE ? "rouge" : ouvert != null && ouvert >= SYN_ORANGE ? "orange" : "";
  z.innerHTML = '<div class="syn-t">Pièces qu’on n’a pas encore<small>' + manque.length + " sur " + toutes.length + "</small></div>"
    + (manque.length ? '<ul class="syn-l">' + manque.map((x) => {
        const dem = x.statut === "demandee", pan = dem ? "" : panierDe(x.cle);
        const note = dem ? "Demandée le " + dateCourte(x.demandee_le) + " à " + (x.dest_nom || x.dest) + (x.relances ? " ; " + x.relances + " relance" + (x.relances > 1 ? "s" : "") : "")
          : couleurAttente ? "Pas encore demandée (" + ouvert + " jours)" : pan ? "Dans le panier « " + pan + " »" : "";
        return '<li class="' + (dem ? "jaune" : couleurAttente) + '"><span class="sp-t" title="' + echap(x.libelle) + '">' + echap(x.libelle) + '</span><span class="sp-f">' + (note ? '<span class="sp-n">' + echap(note) + "</span>" : "")
          + (dem ? "" : '<button type="button" class="sp-b" data-demander="' + echap(x.cle) + '" aria-label="Demander la pièce : ' + echap(x.libelle) + '">' + SYN_TRI + "À demander</button>") + "</span></li>"; }).join("") + "</ul>"
      : '<p class="aide" style="margin:0">' + (toutes.length ? "Toutes les pièces sont reçues." : "Aucune pièce à réclamer.") + "</p>")
    + '<div class="syn-leg"><span><i style="background:rgba(224,185,58,.45)"></i>demandée</span><span><i style="background:rgba(229,138,60,.5)"></i>pas demandée à ' + SYN_ORANGE + ' jours</span><span><i style="background:rgba(214,69,80,.5)"></i>pas demandée à 3 semaines</span></div>';
  z.querySelectorAll("[data-demander]").forEach((b) => b.addEventListener("click", () => {
    const k = b.dataset.demander; SEL.clear(); SEL.add(k); onglet("demandes"); majDemandes();
    const li = [...$("dem-liste").querySelectorAll("li[data-cle]")].find((x) => x.dataset.cle === k);
    if(li){ li.scrollIntoView({block: "center"}); li.focus({preventScroll: true}); } }));
}
/* ---------- envoi 52 (04/12/2026, arbitrage JFD du 03/12) : RELANCE réservée au RESPONSABLE DU DOSSIER (toujours le
   notaire choisi à l'ouverture) et à l'ADMINISTRATEUR GÉNÉRAL ; la consultation du dossier reste libre. En attendant CARNET,
   la personne est reconnue au nom saisi dans « Vous » (déclaratif, même limite que « vos dossiers »). Administrateur
   général : Jean-François Dumetz (seul administrateur des paramètres de la suite). */
const ADMIN_GENERAL = ["jean francois dumetz"];
const nomNormal = (t) => String(t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z]+/g, " ").trim();
function peutRelancer(){
  return true;   /* envoi 65 : plus de « Vous », la relance n'est plus réservée */
  const v = nomNormal(moi()); if(!v) return false;
  if(ADMIN_GENERAL.includes(v)) return true;
  const n = nomNormal(nomContact(contact("notaire")));
  return !!n && n === v;
}
function motifRelance(){
  const n = nomContact(contact("notaire"));
  return "Relance réservée au notaire responsable du dossier" + (n ? " (" + n + ")" : "") + " et à l’administrateur général" + (moi() ? "." : " : renseignez « Vous » sur l’écran d’accueil.");
}
function majPaniers(){
  const D = ETAT.dossier || dossierVide(), toutes = piecesDuDossier(), parCle = new Map(toutes.map((x) => [x.cle, x]));
  $("dem-paniers").innerHTML = DESTS.map((d) => {
    const items = (D.paniers[d.k] || []).map((k) => parCle.get(k)).filter(Boolean), c = contact(d.k);
    const attente = toutes.filter((x) => x.statut === "demandee" && x.dest === d.k), plusVieille = attente.length ? Math.max(...attente.map((x) => jours(x.demandee_le) || 0)) : null;
    const aRelancer = attente.filter((x) => jours(x.derniere_relance || x.demandee_le) >= RAPPEL_RELANCE);
    return '<div class="panier" data-dest="' + d.k + '"><div class="panier-t"><b>' + d.nom + "</b>" + (d.k !== "auto" ? ' <span class="aide">' + echap(nomContact(c) || "destinataire à renseigner") + "</span>" : ' <span class="aide">' + d.aide + "</span>") + "</div>"
      + '<div class="compteur">' + (attente.length ? attente.length + " pièce" + (attente.length > 1 ? "s" : "") + " attendue" + (attente.length > 1 ? "s" : "") + ", la plus ancienne demandée " + (plusVieille ? "il y a " + plusVieille + " jour" + (plusVieille > 1 ? "s" : "") : "aujourd’hui") : "aucune pièce attendue") + "</div>"
      + '<ul class="panier-l">' + (items.length ? items.map((x) => '<li data-sortir="' + echap(x.cle) + '" title="Ressortir du panier">← ' + echap(x.libelle.length > 110 ? x.libelle.slice(0, 108) + "…" : x.libelle) + "</li>").join("") : '<li class="vide">vide</li>') + "</ul>"
      + (items.length && d.k === "auto" ? '<button type="button" class="b petit-b" data-brouillon="auto">Préparer les demandes</button>' : "")
      + (aRelancer.length && d.k !== "auto" ? (peutRelancer() ? '<button type="button" class="b petit-b relance" data-relance="' + d.k + '">Préparer la relance (' + aRelancer.length + ")</button>"
        : '<button type="button" class="b petit-b relance" disabled title="' + echap(motifRelance()) + '">Relance réservée (' + aRelancer.length + ')</button><div class="aide">' + echap(motifRelance()) + "</div>") : "")
      + '<div class="brouillon" id="br-' + d.k + '" hidden></div></div>'; }).join("");
  $("dem-paniers").querySelectorAll("[data-sortir]").forEach((li) => li.addEventListener("click", () => {
    const d = li.closest(".panier").dataset.dest; D.paniers[d] = D.paniers[d].filter((k) => k !== li.dataset.sortir); sauverDossier(); majDemandes(); }));
  $("dem-paniers").querySelectorAll("[data-brouillon]").forEach((b) => b.addEventListener("click", () => brouillon(b.dataset.brouillon, false)));
  $("dem-paniers").querySelectorAll("[data-relance]").forEach((b) => b.addEventListener("click", () => brouillon(b.dataset.relance, true)));
  /* envoi 84 : barre toujours visible — un clic remet le brouillon de chaque panier garni (signature comprise), sans passer par chaque panier */
  const garnis = DESTS.filter((d) => d.k !== "auto").map((d) => ({k: d.k, nom: d.nom, n: (D.paniers[d.k] || []).filter((k) => parCle.has(k)).length, a: (contact(d.k) || {}).courriel || ""})).filter((g) => g.n);
  const prets = garnis.filter((g) => g.a), nAuto = (D.paniers.auto || []).filter((k) => parCle.has(k)).length;
  $("dem-barre").innerHTML = '<button type="button" class="b" id="b-courriels"' + (prets.length ? "" : " disabled") + ">" + (prets.length > 1 ? "Générer les " + prets.length + " courriels" : prets.length ? "Générer le courriel" : "Générer les courriels") + "</button>"
    + '<span class="detail">' + (garnis.length ? garnis.map((g) => "<b>" + g.nom + "</b> : " + g.n + " pièce" + (g.n > 1 ? "s" : "") + (g.a ? "" : ' <span class="grave">— adresse électronique à renseigner en haut de l’onglet</span>')).join(" · ")
      : "Aucune pièce dans un panier : cliquez sur une pièce, puis sur son panier.") + (nAuto ? " · <b>Gestion automatique</b> : " + nAuto + " pièce" + (nAuto > 1 ? "s" : "") + " (bouton « Préparer les demandes » dans son panier, sans courriel)" : "") + "</span>"
    + (personneConnectee() ? '<span class="qui">Vous écrivez en tant que <b>' + echap(nomContact(personneConnectee())) + "</b> : les courriels portent votre signature"
      + (() => { const g = signataire(); return g.role === "notaire" ? ", le collaborateur du dossier est en copie" : g.role === "collaborateur" ? ", le notaire du dossier est en copie" : ", le notaire et le collaborateur du dossier sont en copie"; })()
      + '. <button type="button" class="lien" id="acces-changer">Changer de compte</button></span>' : "");
  const ch = $("acces-changer"); if(ch) ch.addEventListener("click", () => { accesGarder(null); location.reload(); });
  const bg = $("b-courriels"); if(bg) bg.addEventListener("click", () => {
    if(!prets.length || !exigerMoi()) return;
    prets.forEach((g, i) => { BR.set(g.k, false);
      const items = (D.paniers[g.k] || []).map((k) => parCle.get(k)).filter(Boolean);
      setTimeout(() => telechargerEml(courriel(g.k, items, false), g.nom.toLowerCase()), i * 700); });
    etat("dem-message", prets.length + " brouillon" + (prets.length > 1 ? "s remis en fichiers" : " remis en fichier") + " : ouvrez-" + (prets.length > 1 ? "les" : "le") + ", Outlook " + (prets.length > 1 ? "les" : "l’") + " affiche prêt" + (prets.length > 1 ? "s" : "") + " à partir, signature comprise. Une fois un courriel envoyé, répondez « Oui » sous son panier.", false);
    majPaniers(); });
  [...BR].forEach(([d, r]) => brouillon(d, r, true));
}
function courriel(dest, items, relance){
  const soc = ETAT.societe || {}, c = contact(dest), notaire = contact("notaire"), collab = contact("collaborateur");
  const sig = signataire(), deuxieme = relance && items.some((x) => (x.relances || 0) >= 1);
  /* envoi 86 : copie à l'autre personne du dossier dès le premier courriel ; à la deuxième relance, notaire et collaborateur tous les deux */
  const cc = [...new Set(copies(sig, c.courriel).concat(deuxieme ? [collab.courriel, notaire.courriel].filter((a) => a && a !== c.courriel && a !== sig.courriel) : []))];
  /* envoi 109 (07/12/2026, JFD) : le courriel au collaborateur est au tutoiement et se termine par « Bonne journée, » */
  const tu = dest === "collaborateur", formule = tu ? "Bonne journée," : "Bien cordialement,";
  const objet = (relance ? "Relance — " : "") + "Société " + (soc.denomination || "") + " — pièces à nous transmettre";
  const corps = "Bonjour" + (c.prenom ? " " + c.prenom : "") + ",\n\n"
    + (relance ? "Sauf erreur de notre part, nous n’avons pas encore reçu les pièces suivantes, " + (tu ? "que je t’avais demandées" : "demandées") + " dans le cadre de l’audit du patrimoine viticole de la société " + (soc.denomination || "") + " :\n\n"
      : "Dans le cadre de l’audit du patrimoine viticole de la société " + (soc.denomination || "") + (soc.siren ? " (SIREN " + soc.siren + ")" : "") + ", " + (tu ? "je te remercie" : "nous vous remercions") + " de bien vouloir nous transmettre les pièces suivantes :\n\n")
    + items.map((x, i) => (i + 1) + ". " + x.libelle + (relance ? " (demandée le " + dateCourte(x.demandee_le) + ")" : "")).join("\n")
    + (tu ? (relance ? "\n\nJe te remercie de bien vouloir nous les transmettre rapidement." : "") : "\n\nNous restons à votre disposition pour toute précision.");   /* envoi 124 : relance au collaborateur au tutoiement */
  return {a: c.courriel || "", cc, objet, message: corps, sig, formule,
    corps: corps + "\n\n" + formule + "\n\n" + [sig.nom, sig.fonction, "FIDAL Notaires", "3 place de la Madeleine – 75008 Paris", sig.telephone, sig.courriel].filter(Boolean).join("\n")};
}
/* envoi 48 (04/12/2026, accord de JFD) : le brouillon porte la SIGNATURE COMMUNE de l'étude, celle du module de signature
   (connexion-omega.vercel.app/signature/signature-modele.html, reprise à l'identique de la signature Outlook, logos hébergés
   en ligne parce qu'Outlook bloque les images incorporées), remplie avec le notaire du dossier. Le lien « mailto » ne passe que
   du texte brut : le brouillon est donc remis en fichier .eml (marqué « non envoyé », Outlook l'ouvre prêt à partir). */
const SIG_MODELE = '<p style="margin:0;font-size:10pt;font-family:\'Segoe UI\',sans-serif;color:#0F2238">{{FORMULE}}</p>\n<p style="margin:0">&nbsp;</p>\n<table border="0" cellspacing="0" cellpadding="0" width="715" style="width:715px;border-collapse:collapse">\n  <tr>\n    <td width="176" valign="top" style="width:176px;border-right:1px solid #000;padding:0 7px">\n      <p style="margin:0;font-size:9pt;font-family:\'Segoe UI\',sans-serif;color:#0F2238">&nbsp;</p><p style="margin:0;font-size:9pt;font-family:\'Segoe UI\',sans-serif;color:#0F2238">&nbsp;</p><p style="margin:0;font-size:9pt;font-family:\'Segoe UI\',sans-serif;color:#0F2238">&nbsp;</p>\n      <p style="margin:0"><img src="https://connexion-omega.vercel.app/signature/logo-fidal-notaires.png" width="145" height="72" alt="FIDAL Notaires" style="display:block;width:145px;height:72px;border:0"></p>\n    </td>\n    <td width="325" valign="top" style="width:325px;border-right:1px solid #000;padding:0 7px">\n      <p style="margin:0;font-size:8pt;font-family:\'Segoe UI\',sans-serif;color:#0F2238">&nbsp;</p>\n      <p style="margin:0 0 4px 15px;font-size:16pt;font-family:Georgia,serif;color:#33838B">{{NOM}}</p>\n      <p style="margin:0 0 0 15px;font-size:10pt;line-height:115%;font-family:\'Segoe UI\',sans-serif;color:#0F2238">{{FONCTION}}</p>\n      <p style="margin:0 0 0 15px;font-size:10pt;line-height:115%;font-family:\'Segoe UI\',sans-serif;color:#0F2238">{{SERVICE}}</p>\n      <p style="margin:0 0 0 15px;font-size:9pt;line-height:115%;font-family:\'Segoe UI\',sans-serif;color:#0F2238">&nbsp;</p>\n      <p style="margin:0 0 0 15px;font-size:9pt;font-family:\'Segoe UI\',sans-serif;color:#0F2238">{{TELEPHONE}}</p>\n      <p style="margin:0 0 0 15px;font-size:9pt;font-family:\'Segoe UI\',sans-serif"><a href="mailto:{{COURRIEL}}" style="color:#0563C1;text-decoration:underline">{{COURRIEL}}</a></p>\n      <p style="margin:0 0 0 15px;font-size:9pt;font-family:\'Segoe UI\',sans-serif;color:#0F2238">3 Place de la Madeleine –&nbsp;75008 Paris</p>\n      <p style="margin:0;font-size:8pt;font-family:\'Segoe UI\',sans-serif;color:#0F2238">&nbsp;</p>\n    </td>\n    <td width="213" valign="top" style="width:213px;padding:0 7px">\n      <p style="margin:0;font-size:9pt;font-family:\'Segoe UI\',sans-serif;color:#0F2238">&nbsp;</p><p style="margin:0;font-size:9pt;font-family:\'Segoe UI\',sans-serif;color:#0F2238">&nbsp;</p><p style="margin:0;font-size:9pt;font-family:\'Segoe UI\',sans-serif;color:#0F2238">&nbsp;</p>\n      <p style="margin:0"><img src="https://connexion-omega.vercel.app/signature/logo-notaires-de-france.png" width="78" height="74" alt="Notaires de France" style="display:block;width:78px;height:74px;border:0"></p>\n    </td>\n  </tr>\n</table>\n<p style="margin:0;font-size:7pt;font-family:\'Segoe UI\',sans-serif;color:#0F2238">&nbsp;</p><p style="margin:0;font-size:7pt;font-family:\'Segoe UI\',sans-serif;color:#0F2238">&nbsp;</p>\n<p style="margin:0;text-align:justify;font-size:8pt;font-family:\'Segoe UI\',sans-serif;color:#000"><b>Confidentiel&nbsp;: </b>Cet e-mail et ses pièces jointes contiennent des informations confidentielles protégées par le secret professionnel. S\'il ne vous est pas destiné, nous vous remercions de le détruire immédiatement, sans le copier ni révéler ou transmettre son contenu à quiconque.</p>';
function signatureHtml(sig, formule){
  const t = (x) => echap(x || "");
  return SIG_MODELE.replace(/\{\{FORMULE\}\}/g, t(formule || "Bien cordialement,")).replace(/\{\{NOM\}\}/g, t(sig.nom)).replace(/\{\{FONCTION\}\}/g, t(sig.fonction))
    .replace(/\{\{SERVICE\}\}/g, "").replace(/\{\{TELEPHONE\}\}/g, t(sig.telephone)).replace(/\{\{COURRIEL\}\}/g, t(sig.courriel));
}
function courrielHtml(m){
  const st = "margin:0 0 10px;font-size:10pt;font-family:'Segoe UI',sans-serif;color:#0F2238";
  const corps = m.message.split(/\n\n/).map((bloc) => '<p style="' + st + '">' + echap(bloc).replace(/\n/g, "<br>") + "</p>").join("");
  return '<html><head><meta charset="utf-8"></head><body>' + corps + signatureHtml(m.sig, m.formule) + "</body></html>";
}
function b64utf8(t){ const o = new TextEncoder().encode(t); let s = ""; for(let i = 0; i < o.length; i += 0x8000) s += String.fromCharCode.apply(null, o.subarray(i, i + 0x8000)); return btoa(s).replace(/.{76}/g, "$&\r\n"); }
/* envoi 85 (07/12/2026, JFD : « dans les mails les logos ne se chargent pas ») : la signature appelait ses deux logos par une adresse
   distante, qu'Outlook bloque dans un brouillon et chez le destinataire. Ils voyagent désormais DANS le message, en images
   incorporées (copie conforme des deux fichiers de la charte servis par CONNEXION, même procédé que FUSION depuis le 18/11/2026). */
const SIG_LOGOS = [
  {url: "https://connexion-omega.vercel.app/signature/logo-fidal-notaires.png", cid: "logo-fidal-notaires@vitis", nom: "logo-fidal-notaires.png", b64: "iVBORw0KGgoAAAANSUhEUgAAAJEAAABICAYAAAD26RfEAAAAAXNSR0IArs4c6QAAAAlwSFlzAAAOxAAADsQBlSsOGwAAABl0RVh0U29mdHdhcmUATWljcm9zb2Z0IE9mZmljZX/tNXEAABdMSURBVHhe7V0HeFTV1l3pFUjoHQSp0pReVYqggLRQI0hRQB4ggiJF+Ck+pP1IUUEgdAIEkBJAihQBlSpFmhTpRWpCeiblrX0mM0zCTDIlMhBn43zgzL3nnrvPuvvsfl2TSXCQgwM2cMDVhnMdpzo4oDjgAJEDCDZzwAEim1noGMABIgcGbOaAA0Q2s9AxgANEDgzYzAEHiGxmoWMAB4gcGLCZAy8QiMQn6mTzDTsGSMsB2/lqEkRx8fGIT0iAiw0Ll4RkeLq7w9U1Y6wm8FpRMbEQ/7mTAVaSkjiGhxu8PDzMxpCwJTY2FolJSXA2Mn/FNl7D2dkZri4uZs3vnwTfg4eP1BxyZM+W6ZdJSExEbFwcuSB/tKQLUXh6uMOF928rmVzd6d8uROiGrXDz9bX6GgnR0RgxfCDebvJ6hmNcuHQF/QaNQnScBk4GoNNERKBjl9YYOuDDDMfQHSAAGvjpWJw7cwGu3l5PnacDkYuLKzw8PeDvnwOF8+VFieJFULZUcVSpVA7Zs2X+ghq7AQF6556DUCBPLiyeN83sezT3wH2/HcXoMVPgwofQKeXplEhXkkaDieOGok6tquYOZfI4kyA6/9dV/LLvMJxy+ll1kWRKEERG4u97D8w6Pyo6BoeOn0F0dBycKXl0lMSntFaDWmaNoT+HT9/hk2dw4uAJOGU38RBwesnyTAqiRPzJh5Iph683ihUrjEZ1qqFt66aoV5NMNhSNFs0k44N37z+In34+CG8fbww+fQ6VXymb8UkWHHH/QRj2/3IY8PKGk4uzVhIlJgHcaR48CrdgJNOHmgSRl5cn4JeD/2W36kKC9seuLnB3fwKI9AYSseoj4tzNHR4G5zwiIDwpLSwheeJ8svnCmfPPkc0nw1N1MWjZOkX8nzl/GSdPnsX3y9aiacM6+LR/T9Sp8VqG41h6gFw3aMlq4tgJUZExCFq6BjMnfmHpMOke7+bmCjfywdvLS23fQkmUfqKuuPK3zKD0R+FNWhvkV+dZmiCQck6qa1o6ho4rxsZK+U0n1tMy0NnZiYwm08lcJ0qk+HgN1oXuwC5K5CH9u2P4oN5Kh8osOnLsD2zevpcPjy8SCd61G3eg/4fvoXTJ4pl1Ce04Keuo46tVa5POjCyGoqyN3PAT9cz46GrfpbKcZC0IMpeNajQBj4ZziqUCr9PSnQgcAYYAR6ShIaPlO/9cuRDN40eP+Rq3b97BjMmj4GaGoWDO9OcsCkFERBSv4U8J7IZbHH/JyvX4cuQgc05/bo6xGEQyc5GKIoLTJaViiG30/JjlAn5fb2+UKFIg5QFNpljXIJwL+Sg8AvGxcXCjxeJDZVzUIK0wS+ZW4Al3LvLsucupWnhi6vjP+bt2a7CWTp7+Ext+3Akv6kJyDQG4O/+9fM1m9O3RCYUL5rd26Gd+nkUgiiGTixUugG8mjUAuKtwJCSKRTFMiFbiXXyr6zG/K1AUjIqPw1pt18B2liZaSodHQtUCl/tKVa9j58wFs4vZy7vwl+NI6E0kkCywfF+p3PpQY075bgmqvVUTnti1suq+FwT/gwd2H8MudUw9oLy8PXLl8HctCNmIYt84XhSwCUWJSApVcd9St+ZpS1F40EotR/DF5UhbOcP6lqIc0a9QAn/TrjumzF2PG98uUAupByaTTIUQaxfD8/06bSzDWQy5/P6tY8NfV6wjZsA2evj5KAum2UGdKNxdeb8mqUHzYrYN6UF8EsghEsjUJY6OiYl5IEMnOKvNPjwrmz4vJYz/jdpIPQ0ZNVXqSi840pkTKxoU/ffo8VtOH1rd7J6vWePGKdUr/8cvpn8pwETDJ+GfPXUTI+q34qKd141s1KRtOsghENlznhTt1YJ9u+OPsRcxfsgb+OXPoDU1lJvMT+uNu9OzSzmwXho4Bt+/cRTD1HjcPulCMkEgmF26jQcvXILB9Czo9rXf2PiumWwUiMYX/DfRxn67Y+OMuRFBn8mD4Rkcenp44TsX4xq07ysttCQWv2YSLF6/CTywyknAyjt5jAadYfUqRp4J97MQZpXh37dDKkuHtcqxFINI6dZ3hZaHzzy53lgkXrVCuFGpUrYjNO/bpQSSLLIB68CgMFy9ftQhEYWHhWLRiPVzJP50uJM7N3NzW4jXxSk2Q7VNcDsmM+s1fuhYB7zYlv41LrUy4xUwZwiIQiZIprvLPx34NHx+vFH9R2nnQFxMTjUqvlEHP9ztmyiTtOUj5Mi9j09Y9qRVgSuI4xviu3rhl0dREzznNLTK7X3a9LiQW44QvBuAUv/9+YQj8qKwr3Yie9l8PHseO3fvx7tuNLbrOsz7YIhCJdSLOsW/mLxcNNUUYp5myOFj4lL7Vphl60MIw5R1+1jdq7fXyyLZjYEHpx+FCR0REmz2sgCVo+Q8qfqXjSWxsPArly4Mu7Vrgd8YNFy5fpzIPXCjtReInJCZg7uI1aN60ofrueSWLQCRPiNycH2MxpsiZDH/Ij+8LoBCasyiZ9RBs2bEHR46dgm9KuoeMGxsVheYdmiOnvz/q162usgeOHj+L7AyDCK99aKnt2ncQPzNI27BBbXOma5djLAKROTPMauW0YeGPta5r0YDT3Jw3vdfmkORKfb94NZI4iEgUAYiGyrQ343Md272jhhA9q0Orpjh06Dh/1waNRfI/ehyJebQQsxSIFAPIFB1fn9KIZDtjhFgYlxXo8vWbBBC3oJSsEbmnpOQkuDLToGD+fGbd4paf9mH/gd/pA9KFOKCU6MZv1EKDWtX0Y7Rp3gQz5izDXaa/KGVapBGl0uYde3Hw6AnUrFrZrOs964MslkQihj34hBh7MtXkxaFHBnsyTPCi00PqdidOnWV2ilsqIaTRJNJ/42OWZSahoaClq6FhjE62JxlIUk7EgdmrS5tUWZXiLmjXsjGm01suIBLBJ2Z/GEEl0ihLgCiGGYPFixTEd1NGwY97u6kAvYYKYS7qTZmlT9gLjNt27qP3+DK3nSc5SXJPcYwhVipbEkULZRwk/eXgEezY85uKxemQqLW+smElrbXNlFK6GKRsX5ev3dCCzYC8vH2wfvNOfNy3KyqWK20vdpi8rkWSSKLgsnfXrlYFKmktC9Odu/cxaeYC5Z12pdTQPTCS2pLE7fqNejXM8ibPpS4UEx3LdA+vJzGyFL0odPvPSGQAWIlv0blo8HowCCtZA4Y5VZ787sH9B7TefsC0L4c9d1y3CETyFIo+EBkVnaVBdOfuPXww8AtuZX+mCnnI6kmiWvac2dGeSnBGdOT4H9hCfcYrRRdKfTylkY/xrMu0iYDKwcljQ9ZvwwAmrb3E9N3niSwC0fM0cavmwsVwE33OBEUwJ3zrzv2YNH0+jjLsIK4Mwy1bHqIYep0De3ZE1SoVMpxC0NIfqM+E69M9dCeIRE+vUEdbSKC15HQkUYKbN25jUfA6jB0+IMNrp3eAzsgUiZcZ9K8CkTu34ms3bjICv01JVHnCZUHv3XuIPy9exuHjp5X0EeAYBl2F0bKoYWGPUYrVIMMH98mQ9+cu/IW1TK31MvCXKX2KkkzD7VAlvZkaRX6k8i0qgz7bkt+5cVuT4G3fHh1RgNkG1pL48uRh+n7RKojel8C8r/SioZqYGFSr+Sqdoi2NXvJfBSIfBjZ/P3kOnT/8VM8MlcYr3neuqBtB5sWsRhW7MhBBkkIbHhYBP1pk304bgxLFMg66zl+2BveoV/nnyqmtKiGJGvBKmZIY/VnflIQ34zAQsN3++z6Gj/+a9XNxyl+knI/MyrzI0qoVazdj8H96WIshrZSj1ReycTsSCeoMC/rCwtDpgy4OEAnHZSHEZHZNY/0IUw2Tw3QAku8kO/Pxg0fIXyA35s/4Ek3eqJvh4l25dhOr1m2FO52ROgAJJjW0bgPbN4f4g8yhbbTc1nKh3SX0kgJqV9aPLWQ+Uo/AtvBPJ3KQ4fgpFqI5+RiPaFj4plM186+SRDrGGnM96IGj3buUQzWSsTFnMvvtxvUwefxQVDDTvF62OhQ3rt6iLqRN9xCSEp3CTC0OaJmxQq47p0vAOyoVRVwAusQ4bwa+T52+gNUbt6E3Y5M2Ee/NrAiDADidA02CSDGV+7JhtYb8O63lYNNNpDlZbS0pH/1PnIM119RuU6nnb3g5fRQj5Z7kWAl+xnOxkyjiPbitNahVBb26BjCfurlyOJpDf3MLW0RJIeke2rpIbRJ+bEQkWnRoieJFC5kzjDqmCVNwK1Uog2PU0yTjUa+Mc7sNYppIYEALtcWlR3KOnqemHHsZzSiDdTcJIimTAeNGj1NSQ9V1GDCMJDMySjHNaE7Gfk/k0xbJ68XGxCHWIAFM5qDmYgHJwkUx2wDh4XhMBTo90uoHTMJnmkuuXH7KfK5RuTyaNWmAWvSHeRspw05vvDkLgnHp6B9gVJV6FONuQoyTyTW6MFPREhLgSDzt6N4DCFdlWimbD+/v0K5fsHzVRvRmZUh6JJ7yRM4jMp7+KGszAZj+E01flykyCaKuHVupnCCpVddRAh1j/qyIFZd/ZlNResKnTx7JbYRNGPTAFe9wLKpyUdO1idNMRqywkUP64PbdB+lKEClo8qSOIQp3Hm494oEuVqSQ1U0OBLyvlC/NipCvyLcnmZAaLmBuptjWrFrJYraJ7uMjfiaeqatgFSjF8MEqWCifNoaZjmLzWuVymD7zS1Xtam01uHjoKzJBzyIQyYQb1q+lPs+K8rKhQZ/unTPlcmK+dmjTPFPGMn8QrdIQ8G4z808x48g8uXPhP70CzTjS+CFSsiVpvv8kGZVE5mjs/+SkXsyxxcJ7MWdu66z/ldaZrUxznJ+aAw4QORBhMwccILKZhY4BHCByYMBmDjhAZDMLHQM4QOTAgM0ccIDIZhY6BnCAyIEBmzlgVxBJYPAo+xaWKF70qV480nTq3J8XGM/KpaocjEXeb935GwcPH8e9h2EsHPBFtVcrqrEMSeJ8R4+fwgOmc0i3DcNgtPgGJWYnNfeFC2m7pxmS9BEqkDePyVTgQ8dOMmfoHooWKYyK5cvoT5UqkeN/nFX5QxqmkvgyJaRsqRIqpJKWLrBL78VLlzk3t5TIGNNPGGuTpLPKFculOjye3+/e+xuuXr/NhqzZVHZlMQZ0M7OPpDWIsiuIJMNu3uIQXGV3sBVLZiKnQX7MGvb/GfHZaNRu3BA/b1oKF6cnJUgSo5odFIwp3yzAlQtX2Pk8jpV+7ihQvDAbZ3Zmt9de/F9t7Eoaug8d/hX2bN/Dbrh+KhFeErKk61syI/bstYc586eiT68uqfgX/jgCgUxeG/N5fzRtVN8ob0eOn45doZvRvW8vBM2aoD9m9/4D6Nx9MBiEg4ZAkr/zF87PVjRtMGJIX/gYNAhbviYU48d9DRdmQGoYfFZIYgpuq86tsT54tn7MW2xJ8+HHo/Aj+wIkR0YwkMZ+kkULYvXCaWjUoI41a59p59gVRHIXUkqzPXQLG4K7YAEDl4VSCgKdGHFOSnBlMPbpnv4z5izGJ5+N59lOqMmqiwplS+AswfTr/iMYOXKSygYcO/xjbQYfP+UrlkU4A5ZS+iNPfgQzEUqVKIr8jNc9fvwY+fLneYqhW5k2euCn/QhmBzVTIJLUVZmjExc0tfRj4D4xmc0ZsqFe4/rERDj2HzqBCV/OpMT1x2B2Y9OR5FFLcmo+fl+SD4HMOZIALlf25VRjTp4xF1tCNqEs01TfqF8dl/66jlOUsL4mkv0zDSFmDGR3EKleR365sX3Xr2gT+B8s+m4SyjOFVFrPUU4/1cjgIre5KbMWch9KxvtMmJ8+YZjqtS0NEz4dPRlz5wZj1rwVaNeqmWos7ubqhhmTvlCLI1W5Tdr2wj62iuk/ZoiqnJDks7TNEmLj4tlIYTUY4sdGlvXI1lQlzdYivFVRdc4xbb8m9T23nnzMDFg2Z5JqJNq171CsXLga23f/ogKiutchODtTwlJa1alWEWsWz0q1ZLpcJNmSTzARTahlszcweYw2vffUmfMo+Rz0xLQ7iBQ3uMDeFOeHfzuG1gTS6kXT+Z4L4x3C9v16BLeu3kBeivJhgz7QN2uX3JuhA3upvtA3L13FXh6nutMTozqdwYVbnC6dQl7JIGSsnfAu6h1yvh9b7oWxOWcQm6LPIhAtIm65Aq4ckqjP+1PJY+x56UrdJzXoqKUxHeXazbuYtzREdduVvOcmjerp9TuZc+1qlbFn809MjV2vEud6vdculR5m0dwy+eDnA0RkSqkSZRGdPzcusMVKYJ+hKqHdiXk+aUm6k7G1GIqwRW8+bkeGlJdpE0WZY3Pz7AXcun3vqXOloZQuS9JUYp00B/02aAVfXZCI6UyJnTZ7CZau3IABvS1oUi7ZjExyC2czhnFTZ0Na7IWEbocLdb727zZJ1b5YzYf5QscpVXqLHiVJdMlRWLRsYSojQRLzr7NkaFlIKGZ8NQsLWQgwqF8PjGDliWEXt0zGh1nD2R1EyupixmRNtvX94L0AdOs3DKfZguUSpY0sRFqrLLu0ZuEW8pAKsSjHT7KY5c1Ccfye2YTUVaxNnNt34Ai2UppVZiKcvNjmwNGTOLnvEOu9fsCEUVxkM8mZcw8jiP5v5GTOh/2GKFnH8fz3O7VONYLq8019rTR1oBYfdVN6tYbbaRVJxDOg3EzWXzp3CjozJVYqSTZSwR43bjorTwrj/c5tzJzVP3OY3UGkuy3RaaoTSKHB3yHwgyE4xBRTWYi0VOPVCvBgluDVy9dU6cwQg9KZleu24CIVbDd2IqtTw7oOGnPZOCGJku48S3NqNAyg8Ubriub0ynU/oh8tOLOalEulMC2tvAXyYvTE4QheuwU/bdrFWzFSsigPEd/GVIGSd+KoT4yuskirC39dQaEC+fDOW6+rT/OOfahob8BvR044QKTlWkrtF//1coliWLt0Fnr2H4Ed67c/lc9drUpFtG3RGCsWrMLoSd9CSp7r8uUth34/iVlBK5FICRXQLQC1q79qckFMdaI4Qmtn06YdyJ4/F+pWq6QKGyV99szFK7jIerVgVnEM/di8V2YlU7H2YopsD3aYLVuqJPay0frE/5+DhrQma9d4Mrdk2b5o8p9i2+ERrDMTa1TcAhXZ8Oo9pigLSSpst37D6a/QoH275qrb2gW6RcTMl7Rie5PdJVGU+FHwCNHqby2J42/14pnoSol05fYdVbWhzTGXMmhXzJgwAtGR0djABZ9KH8tUeWmLvH4puw/admmFb9i1ROcnSsVgCgIx76F5pLY+QxLATJkZhPCbZ9Fj4GDM/3ocr6n1TUn3+56BH2HirAXoyMqPYikLF853sSHhIZ2KLAowICkPYr01uw6G4x6dnLWrV0EbJtyvWjAPAz8fj61rF+idq6oIgZ/TJ87iNJV5LYXhzZbt9SC6/+gRHtKheoFS5+CeX/k7pRf5UKNRXXaXNV6V+iyBZXcQtXqnIVvuelEnqpRK2MtbCBfPm6ra8EpnVe3bG7X5p9IRfxUtuNAtu7Dv0FHcvf+QSnZuvF67Klo0e1OZ9cZIrKIBvQNxnpZP/dqpJZWY9bUofUqX/AqdAprrASTjtG3RBA+/mYj7XMhI1utrKVktYGW2mGlQv2aqy1Vhmc+I8V8gP73d3nRuCkn9fJlSLynJGsaKUl23/KYN6ynr0ZP9iFQRJY+N5psSKzHhX0eFCxbAppWzsZNVH+JuiOZWKb9Ln2tzG239k6CyK4hEQ2jasL76aJclNUllSfdObfRVpIa/ikUS0LqZ+phLYir3DAwwerj4cj6htWOMBNCGupf2GCd21H+6sEDuoXyZUvjvF4b6TTLKvPwSxg57uhHD63WqQz7GSatDiWe/dMmX1Od5JLuCKG1eu6k89+fpTUUZLaLxe7A2g9/a8zKaZeb+blcQZe6tOEazFwccILIX57PQdR0gykKLaa9bcYDIXpzPQtd1gCgLLaa9bsUBIntxPgtd1wGiLLSY9roVB4jsxfksdF0HiLLQYtrrVv4HUjazCz5g0+UAAAAASUVORK5CYII="},
  {url: "https://connexion-omega.vercel.app/signature/logo-notaires-de-france.png", cid: "logo-notaires-de-france@vitis", nom: "logo-notaires-de-france.png", b64: "iVBORw0KGgoAAAANSUhEUgAAAE4AAABKCAYAAAAVO2ILAAAAAXNSR0IArs4c6QAAAAlwSFlzAAAOxAAADsQBlSsOGwAAABl0RVh0U29mdHdhcmUATWljcm9zb2Z0IE9mZmljZX/tNXEAABgYSURBVHhe7VwHVJRH137ovSlVrGBBEUWwg2A3dk0smKCo2Av2QmLUL0qKUaLG3giKYOwioiKIoIKA0iygSJdeRXr977yEXVdAQRdi/uM9Z0/M7sy8M887c8tz7yBeRYIv0mgExBvd40sHDoH/BHD5+fk47XIW31pMhYKCwmfx6poEuMqKChQVFUJOXjiLzMnJweL1OxAeEYv99tv+/wLn6u6BfYcccMvtDERERD95oUnJqVBR08Llm/exLjYW7Tt0+OQxP3WAJtlxXj4B8PJ7hvDHT9CzR49PnSMSXyWjoqISeWVVcL3uBZsl8z55zE8dQOjAVVVVIvJlHESl5eHqflsowMnJyaCwsADySmoIDH76qWsWSn+hA1deWoK8NwVQUlLGzTsBsF1TCnEJyQ9ONjMzE45OZzF40AAYG/cSaG9mOgAzxg+CyyVvFBS0+eBYzdFA6MCJEUjSUpKQlJRAVGwKwp88hVEvQSDqWpiMtBT2HnXBFvtTMDHqjJ9sl6Ffvz5cU3kyMo5H/sBS60AoqajwuldWlMM/4CGyc17DdGBfqLz1W1ODJ3TgREXFYNyjC4Ijb4MtLOhReIOAYxbYbpMNrNfsgG9oIpast8Pd606QlZXnYdC3X1/ev4sKC2G1aC0uegRBQaIMIb6X/tvAsZUtm/8dzl7xRF5BCYwMuzf45VvOmIqsrGxs3+OEZ8/jkEzWtGPHjoiKisLmn3ZASk4J/Y0NMGPqeAJUDiGPn0MUFTj+5/Zmt7RC33EMJR1dXVx22k36qBB9ehs3GDjWcMWyhRg+ZBBevIxB27Ztub5qaqoYO3oE7P44Ace/PXHk1EWcc7DHecfdePPmDUxNBjbqGcJo3CTAsYn1NjbizS8pMQGq6hqQkpJq0Jz19buBfWpEWVkFlt9Ow4ihgzDim0V4GpeLFRt/htu54w0arykaNRlwbLKJBNi2HQdw0fUWnI/vxMjhQ2qt4ez5S0hLz0KH9m2gpamG1q20oKGpVeda2fczp3yF7fvO4kFoFB49CiYLbISy0mLk5r5GaXkFtFu1agqcao3ZZMAlxMdjzPTFiE8vIi0kh7AnkXUCFx2bgO832ENFVwdS4iKoqijDinlTYLt+RZ0A6OvpQkykkkACEpJSyaLexsI125GZnQeL8WY4csD+vw2cf2Awol9lo3XrNrS4XERGxdW5IJvF1oh4EYtLHoGoqJJBXuZrtGzJdzne7VRaVoZKxoRRKJeVnQtjQ1OIiYri63FD8fNP65sFNPaQJttxcnJynD9XSZGEJOm22PhkVFVW0HrFBBYnJy+Pk0d34/rNW3C74Q1NDVXMtZpRLwD+QWEQEZNEFR1PSQlxzoA8C3CDhKR0s4EmdODyycJdveaOGRbT0a5NKwJOHGxzSEpIICUjh1yNLKiqqde5wNGjRoB93ic3bnjgzBVvcogVUV5YhoH9qi12c4MmdOBu3vLGLa+7HHA6HdpBo6UisvLLIUE7IyevEIlJKfUCVx9gjIu75xcA53NuuOEbDGk5FRTl52Ll3Mnk4+k26y57+2FCPao3b9+DgooaNz6LBHp204Wbz2OoSCqguKQcMWQIehn2bNRiY4lGmjLLBiXiKmirrYWy8jJoqcpj08a6jUejBv+ExkIDjumvgOBnGD3SnDcd84G9OaUPKKIKInhOrEljxcDAANfOHsG6LbsQEZsEUTEp5KESKzdsw/TJo9FdX+9fYYWFBlxScjLikzLIpyrlYWM2sA+U5CRRUVnFMSQvYxMbixvX3tzMhOLWXrju4Q2/gBDEJqbhQVAogh8GYcl8S1iQamhuERpwL17GIr+4HClpmbw1dOyoA72OrfE4OrPasiak1GlZG7JoKWlZTJowlvvUJ5evXMWFy+5YZbOQiAXDhgz70W2EBlzCqxTaVVK0q16htKSIgJLhfC2z/r0QEH4JLVq0JFCzkZmRCTUNDd6Emdd/zd2T6CIlDDEf9FELyc3NhbKyMgabDcKOPSfQd9RsrF04Fdt+XNNkFldowOXl5RNYkohJTMfDR2EYOLA/B8KIwQOx5/hF0k2iyM4tQFzCKx5wL15EYZ7NJtwNiMBI856NAi4jPQ03PH3hcOo8TPr1wLatP0BZRRnnTu6FyVhr7DzmRgxLDJyO7oIikarCFqEBJyoqAhFy2qpIeR85eY4HXC9DA+i0UUdyThlKyirxIjoOffoYo5iyYNOsliEsIg1yKi0xZFA10B+SyMhIHKPx3Tz9EZWQBXUlCZw4+BuvmzZFKlvXzIbNloPwfhiDWQvX4fypfdxpEKYIDbj25PBWUpypoqwB11uBOHP2AiymfQMpaRmY9DGAw0VfOrnieBb5kpu/BBmLrbY2CAmPwOG/LqKFstJ715WSnITf9xzF324+pEsBGTkFtFSUxLnjv6F9+/YCfa0sp8P5wg2Ex2TDg5JGW+z+gN3WjcLETXghlznlCvQ6qONxTDJkSJHPWLQZcXEJ2Lh+FUYPHwSHc56QlFFAxD8xq5i4OE/ZS0uKIyUlpd6FnXY5h592HUNyVjFUVVtCRVYEORnJOLZzPUxNa3NxLKxbPv9bzFphxzEt+x1dMXbkYN4pEAaCQttxCopKcDm2E/b7HJBLyRpN9UHk7FanBgf27402mipIf1NFrkQqCvLfCCSrWZThedu31npKigux2nY7HC96k/FQozhWgRzgSmSmJeGPrYsxdcrkejEYOtgE2hot8KakAmJS8tjx5wlcGtBXKHle9lChAccGYzT3gd12tRYjr6CIQaTAT7s9QFpmJUUQ8TAw4FPqomISeBj+XKBfZkYaLBesx92QGNo12kSRV3KgZWWk4Bdba8y3tnrvxomPT8BreoHi0opQVJDHw8fRiI2Ng46OjjA2nHCBe9+Mxo00g/MVHxRUiuJJxAsB4BjFHh6RgMuu17jj++L5c1jbbEZ4dAaRm+S6VBJoFVXIzkjFr7bzsJSoqPeJv/8DrNq0E+WQgiQZLQpbuJAvJTX9vwcc04FtNZUR9SqPDEIkZkzjLz2adKGMUkus3rofhxzOk0uThtdFVVBXbUHsShWKyyqQn5sB+y2L6t1p6Wmp8Pb1h+uNO/C6H0bWRw4KlMiuJNBZuCcuJkKGS1Eou03oR/V9s2JB/5wZY7H6f0cQ/iyamrKyPNoNJIGPnnBZqypRaYS+TIeUpCQU5MU4SirndT6kRYrx1+7vMWniOIFHMF/O644frnvdozg5AimZbyBBjreiYkuIilRxoImIiFCCvBDdOmihE6kSYYlQddyHJrV80Vxcv/0AQaTPUsmKampV5wd69+wCn8AnKCtThrS0NEpLy5CX9wYVZUXo11MXO39ai549q1mVwoI38PK+hyu0s+5Tn+SM1xCTlCGg5aGmLktgV3IvhSOJKXJ5U1CEsoJsbF63gaKID1cUfGgNNb83K3As0D9svwU9TCaCMbmTJ1QDZ/c/WwzoZ4TzlNRJeJUKMYoydNu1xpgRppgwfgzX5jnpPedzV8nx9UN0QgZEJaSrwdKgxA6BRTwCkQmVXHEOA764uAiV5aXo0l6d0oo/Y9jQwQ3FpEHtmhU4NqMOVKK1Zoklzl90JeBG8yY5bswosA9la7gYt+YYx8TE4ke73VTi5Ue7rQxSZKGlqbyigni5nJwssrZsZ5FKExfjGGdlBVloE1j6ejowI1pr1DBzSMnINgiMxjRqduDY5GzXrUBYWHjd8xTh5yTiKVO2YOlqlFRKwmLiMCgpykNGSgIyMlLkZMsQhS4HeTlp+l4RLYgkUGvZgpLXLSlmbdEYDD6q7b8CHEtM9+1bXVDzPlFVVcXFvx1J2QvPGn7omQ39/V8BrqGTY5myz1VqAcf8ppSUZLRqpf3BOaelpZEyrqC2zZM9r29CuTnZHJkgI0McYDNJLeDKSelOs1yEP+3teLFmfXOZNnMxhhHftvn7tc003dqPYW6Nfr/RMCXC9MrZEzyj0tQTqgVcYuIrPHiSSCHPFtx1P1lv5TgrLU1Jz6bkzLCPnmNRURFOOp2BhrpaLee2oYMqER21zmYedHVYZVO1Q90cUgu42z5+GGXSHU+jU2G91BZnHPfVOY9nEVFQJIvW6z31b6WUuJF8j9MZEPgIixZsxN37rh+9VhlyNTauXfbB/kwFsSjibWFqhomYmGB1wbuDsRf8rhqoBZz3nbtYYzMfCmTJ+ppPQTe93dhsu7LWxAKCgqHftRPExSUEfouhPKjDX04oKsznHNTc13nEvkpTYD6PCMd2vLbOzi5w9bgP1U56uOfri9DgR7C2nsNNsIzqQ1yvXkNISAgyMnOQmJyBrl31YLt2KfFxqgLP+/PAMaRnZGDLD2t5c7l05RqCQ8MIUBvs2HUAySmpOLx/Jw849+seuHPHh6w1RRrkObOCndlWlrVUk/v1m/D2vsPt40dhEZg8cQyWLVnAPV8AOIZsYlIyuup1gZaWJhwO2mHO/I3Q66yDad9MEJjww0ehMDMVpLudXM5j/Q92WLdiHiyXLybfSoWc1FzssN+HPoMnw9PVkarQDbjAvVu3rtjvcAm9e3SCmZkpyuntS1CpBBOPW54ICnoEK6vvoKaqhojnUZhqtRoxlCW7dPpgtcdLwpJCdrsd0M+ou8ALPHH6Ml4lp0BGvAoviDhlxdiiVJjDcr8Llm/Eo4fB2PeHHXr3NuLm4nzmPIZPmAmPy44wNjLkxnY+cwH7Dx2H4/F9VILWDl63fejSSxEPAwHgHoWEQ46CbQYak9kzLShrlQAL63Vo31YbfSlXwITdnEkgXWhuyt+JXt6+mDlvPU4c+gVzZvLznIyx3fHzFlz1DMD2nYcpmbKPe/OGhoZIz8zC1IkjiZkdIPBShg4ZjLFj+FHFIBpjzCgzBIc9e2d3JyAnNw+zLMbzvi8tKeYAVmtBpMLcObQWvsX/eed+/H3FC+kv/biYuEbm0Avasf80HF0u84DbdcARwyhr1pHKz5iMHDFU4NkCwHl530W3rl0EGmzfvJ7KSuMwZuoiBPte4KqDIqNeEoMhQcRl9aAs/Nlktw/GfXoJgPb2QK1baSL+VRrvq5DQcCSnZsB0QO1SV3ZcmX6Mjo6hY5aMZDoFnncCKXM/nLfb2EBBwY+5iiiTf4pv2HfRRJKyz6+bdwmAlpOdjWPOV6HXSQcnTzlz8XD1vhVBQSGdtIRECtv4L7BPr+7Yud+Jy85ZWUzkVMXbIgCc34OHWDR/lkAD9j8nD/2OgSMtCLyFCL13mcKlJ9DV5V8LiqeHhj59iTWLv63Vl32Rn/caT59HY/BAfnmrz/0g4seUSE92FuiTm5uDX3fsQS7FoV266KJd23bEdYhyu3PkEMH8gpdvAMWkusSy8Cs4/QNDiIeTpThVMDJ5GR1LLyoL0ycOJ79Tiwda9T9EcNZhJ5VT8Mtnd9nZQltLHUdPXYL9wdPYtGo2Nm1YQUe+2pDwgEtLSyclnIZ+vWvfSZCm43vFZT+MzKbAasn3kKgqpmLmkbwFMwqngkrzNTWqC27elcvuXkiJS8ScP7fyfrpNizY21IcMjV0jrAxs2HhLdO+igwN7fuGFWmfOu0JJQQZ9jQ15bcvLSuEXGIpvJgiWhnl4+6NXj65Qorrht4XpuFIq8e/TywDjxvLVQJ0Tpi8Zf/jjxpVYs9wa32/bi1/3nsRS2lQt/zFOPOCYGyIjK8u9jbqkTZu2uOK8F0Mmk9JXUsBvdj/ymrVv15aUfGe4e/hi2ULBXAA7kotW/oi1q+dixD81wCwJExTyDLO/myTwqIfBYQgLeIJTR+x5oDEH9/c9x2HYszuBocxr//hpJKKpWHFQf/4uZncf7gWEYsmcqbWW0FWvE3kI7XHE8Ry+mVRNVdUIMxAFBXTlibwAJm8nk2QpDamlpgQj/Q4Cz+cB5+RyAV07v7/ebOCA/ti1dTlOuVyEhka1AWHCUn0nD/2G2QtWYYPtJowaMYyzYkFkvS5SLcf2H2ywcvlCXntxcUkMNumFU6fPo3M7DY716NOnD3oROL1NjTFrwWrMnjGRK4ouI8vZU78jbt3xx/4DhzDT8lsO1POXrkG0qhwG3fhH/b5/IJLiYqjgsPapkZWThwsVcFtar8Kkb2Zi4viRVDahiGza5c8inmPB/LmkGrqA0ViTplrBigycXqcOiHoZjVByi5xP7CXLzdds3L8Y4j/9uJqOGr+mo74tvIxY3CGm/BsuNe1Ykd+9267w9LrN+VWMhe1GCpVNSElJMNnMgHY6ao+bt+4gLTWFq/toSZSQLO143+unccXNAxk0Rs+eBhg+bChnhR88COCcadaGybfTJ3M7R7t1a95UmWELunsZPbrXfSmlB2XWgv3c4enpQ0YniXZWAWfsxo0fR9FLdaWoJiWHdu+yQ0REJPmQmeTbGWLliuW14OCAYxMzNvrwfaua3vr1TIz9zhbaEBEjx3kMXfp4V5jOs5hWO1/av38/gab63QStHPuRqZn6VE1NZ+awf/UVWed6hL2YoYMHcZ/3yWdNKzXkBfxbbYQCXHl5OUJCQ7m7qe+LTf+tRTbFc4UCXGj4EyxbaYt73u6NmqOffwAuXb6KTrrtUUTJle76+hjWwKPeqAc1QWOhAOdH1qw/3S2tiTUbOs/DJ5wpdyCFKVO+Btu1Db3r1dDxm7LdRwH34sULzspJU2jEgvanzyLx1T+xHKuO9CbmgWWdysrKSRGPqpOZZZY8Ni4ef5IFa9GCn1xJTU2lwDyau0ouRl768OFDER4ejpfR0UiIT8SQIUMozq0u5mG1ICwsk5WVJiYlDLqdOuGrkXzFz/o8oHIIlk9lIZeJiQlXelFI/t4tTy9ymURQUlyCESOG17L8HwK90cDd8PDCoUNHsXnTei7UYbQLC3N+s9uCV6+SsG7DJqxeuZRciR74y9EZy1ZswPEje2vNg7VllNGTJ2GIjHjKgTthwnhcu+GFw8ccscj6OxiQ9S4pKeEYFgZYGKmEOQtX4r63G+eWHD7hhODgEOz8dQuM6Xrn/CVrKXgSxaiRQ3HV7ToOHj6GHzauIf+sM54+fUbqoBjsCvuK1RuwcN5s9O/fF1dc3TF/8Sr8ffp4Lb5OaFa1mB7MLtzutf8ZRkbVHnvnLnocg6tMcecm+i2vsJT7myM+xLEVk/PKYsy65A7VeXTSbYfB5ubcMa0hEwOJ5/vOYgrmzuFHIJ07d0IM7R4WiKvRzZwaA/T0aQTR9uvRw6B6B3Yi0kGcLqMwgmDztl04dnAXuVnVFQDm5mbcf7ds34mE5OoCbx/fu3hDJWdZ2TmcL/su0Sk04NjRKi6tQP++fEbjAd2JN+qpzz0j/HEEsSPT0LYdEZYUv3bV08McIgjrEq879+gefT9oa/OTQoyuYs+ouTlYSKzFLzt2oZWmOpXsm+J5VAzF0oacB5+WnkHHrJiormr/M4uOYl5eHnGEA8D+TkkZZfRrQHv7+cFEnU0aPxrtKExkMbYevfgpkydykU5jpFFHtRUdTTkZCYoOvMHCr/j4ONjvPYzdv2/nnjnUvD/u3ffD1xNHc7uC6Ss5Shq/K+ya0W2f+1hgLQiqf+BD7lY1i32ZRFP44+h0HqGB3hR+lVA1kh9dK5/EFdNcv+FJF0PkebvP1e0GGRppzkBpEdCtW6lh3/4jFKJN5xhlVouio9OBLgub4u49f8y2nAY5YlFSiB1mF/EaK40CTklJEQ6HqRyB7hOkUVlVa+1W2Pr9SpgM6M09dyvpPafTLrhwkf1hAWU6Vmpo06YNRMUF3yZjUlcvm0s71UBgvlJ0zNauXMT7joVQ27duwAkHB+7G9TbiBtlz2bFqra2J5Uv4dXKa6qoUD8/n+jLr7OJ4CKedz5Cuu8ZVP3Ug0HTQATZLF0CLbihevHSZaPgWRG2p0K5v9cG8w7vANgo41lmPaPWN9KkR/gWk6m8sv6v/ymRNHwboSpsltV5yb1Lw7FMjTO/Nsqx7vOHDBG9bj/6KT3Ox/uxPaSxburjOjTSV3J9PlUYD96kP/P/S/wtwH/kmvwD3BbiPROAju302O475ZIxtTUrJQCr5aOwWYgY5z1k5ecgnwrG4uJQsnwiXiJk4diimfi2Y5/3I9X90t88GuGz6q4THTzjC50E4XqXlIOdNMUUUtC66xiRC5CPzz9hffyhPT4WmmvIX4GpeuRY513/Y76D/pZIEos2Z9x+fmEQ1wSm0C9Np573mIoVRw0yJNv90d+Kjt9o/HT+bHcdfiAj3Bw/YhxEFn6t8hsB9rlAJzusLcB/5nv4PCXTsO/QLH3AAAAAASUVORK5CYII="}];
function emlDe(m){
  const ent = (t) => /^[\x20-\x7E]*$/.test(t) ? t : "=?UTF-8?B?" + b64utf8(t).replace(/\r\n/g, "") + "?=";
  const B = "----vitis-" + Date.now().toString(36), R = "----vitis-rel-" + Date.now().toString(36);
  let html = courrielHtml(m);
  const logos = SIG_LOGOS.filter((l) => html.includes(l.url));
  logos.forEach((l) => { html = html.split(l.url).join("cid:" + l.cid); });
  const alternative = ['Content-Type: multipart/alternative; boundary="' + B + '"', "",
    "--" + B, 'Content-Type: text/plain; charset="UTF-8"', "Content-Transfer-Encoding: base64", "", b64utf8(m.corps),
    "--" + B, 'Content-Type: text/html; charset="UTF-8"', "Content-Transfer-Encoding: base64", "", b64utf8(html),
    "--" + B + "--", ""];
  const entetes = ["X-Unsent: 1", m.a ? "To: " + m.a : null, m.cc.length ? "Cc: " + m.cc.join(", ") : null, "Subject: " + ent(m.objet), "MIME-Version: 1.0"];
  const corps = !logos.length ? alternative
    : ['Content-Type: multipart/related; type="multipart/alternative"; boundary="' + R + '"', "", "--" + R].concat(alternative,
      logos.flatMap((l) => ["--" + R, 'Content-Type: image/png; name="' + l.nom + '"', "Content-Transfer-Encoding: base64", "Content-ID: <" + l.cid + ">", 'Content-Disposition: inline; filename="' + l.nom + '"', "", l.b64.replace(/.{76}/g, "$&\r\n")]),
      ["--" + R + "--", ""]);
  return entetes.concat(corps).filter((x) => x !== null).join("\r\n");
}
function telechargerEml(m, dest){
  const soc = (ETAT.societe || {}).denomination || "societe", nom = ("VITIS - " + soc + " - demande de pieces - " + dest).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^A-Za-z0-9 ._-]+/g, " ").replace(/\s+/g, " ").trim();
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([emlDe(m)], {type: "message/rfc822"})); a.download = nom + ".eml";
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}
/* envoi 56 : routage des extraits de matrice par MATRICE, en simulation (porte machine, comme MARTEAU) */
const initiales = (nom) => String(nom || "").split(/[\s\-]+/).filter(Boolean).map((m) => m.normalize("NFD").replace(/[\u0300-\u036f]/g, "").charAt(0).toUpperCase()).join("").replace(/[^A-Z]/g, "").slice(0, 4);
async function routageMatrice(b, z){
  const soc = ETAT.societe || {}, parCommune = new Map();
  /* envoi 59 (04/12/2026, choix de JFD après vérification du code de MATRICE) : 1 lot par commune — une demande d'extrait par
     commune couvre toutes les parcelles de la société ; dans MATRICE, un lot = un site, et nb_lots ne sert ni au routage ni aux frais. */
  (ETAT.parcelles || []).forEach((p) => { const k = p.ref.slice(0, 5); if(!parCommune.has(k)) parCommune.set(k, {code_insee: k, nom_commune: p.commune || null, nb_lots: 1}); });
  if(!parCommune.size){ z.innerHTML = '<p class="etat erreur">Aucune parcelle : lancez d’abord le relevé des parcelles.</p>'; return; }
  b.disabled = true; z.innerHTML = '<p class="aide">Routage par MATRICE…</p>';
  let d, ok = false;
  try{ const r = await accesAppel("/api/entreprises", {method: "POST", headers: {"Content-Type": "application/json"},
      body: JSON.stringify({action: "matrice", societe: soc.denomination, siren: soc.siren, communes: [...parCommune.values()], auteur: initiales(moi())})});
    d = await r.json(); ok = r.ok; }
  catch(x){ d = {erreur: x.message || String(x)}; }
  b.disabled = false;
  const communes = [...parCommune.values()];
  if(!ok){
    z.innerHTML = '<p class="etat erreur">Routage impossible : ' + echap(d.erreur || "erreur") + "</p>"
      + '<p class="aide">Communes à saisir dans MATRICE (' + communes.length + ") : " + echap(communes.map((c) => (c.nom_commune || "?") + " (" + c.code_insee + ")").join(", ")) + "</p>";
    return;
  }
  const env = d.envois || [], att = d.enAttente || [];
  z.innerHTML = '<p><b>Simulation MATRICE</b> (référentiel du ' + echap(d.referentielDu || "?") + ") : " + env.length + " courriel" + (env.length > 1 ? "s" : "") + " à " + (env.length > 1 ? "des services" : "un service") + " du cadastre, " + att.length + " commune" + (att.length > 1 ? "s" : "") + " en attente. Rien n’a été envoyé.</p>"
    + (env.length ? '<table class="petit"><thead><tr><th>Service</th><th>Adresse</th><th>Communes</th></tr></thead><tbody>' + env.map((e) => "<tr><td>" + echap(e.serviceNom || "—") + (e.issuDeDivergence ? ' <span class="ecart">routage divergent</span>' : "") + "</td><td>" + echap(e.destinataire || "") + (e.etatAdresse && e.etatAdresse !== "confirmee" ? ' <span class="aide">(' + echap(e.etatAdresse === "deduite" ? "adresse déduite" : e.etatAdresse) + ")</span>" : "") + "</td><td>" + echap((e.communes || []).map((c) => c.nom_commune || c.code_insee).join(", ")) + "</td></tr>").join("") + "</tbody></table>" : "")
    + (att.length ? '<p class="ecart">En attente dans MATRICE : ' + echap(att.map((l) => (l.nom_commune || l.commune || l.code_insee || l.code) + (l.motif ? " — " + String(l.motif).split("\n")[0] : "")).join(" ; ")) + "</p>" : "")
    + ((d.nonResolues || []).length ? '<p class="ecart">Communes non identifiées par MATRICE : ' + echap(d.nonResolues.map((x) => x.nom || x.code || JSON.stringify(x)).join(", ")) + "</p>" : "");
}
function brouillon(dest, relance, rejoue){
  if(rejoue){ const c0 = (ETAT.dossier || {}).contacts || {}; if(!((c0.notaire || {}).nom && collabRenseigne(c0.collaborateur))){ BR.delete(dest); return; } }
  else if(!exigerMoi()) return;
  if(relance && !peutRelancer()){ alert(motifRelance()); return; }
  const D = ETAT.dossier, toutes = piecesDuDossier(), cadre = $("br-" + dest);
  const items = relance ? toutes.filter((x) => x.statut === "demandee" && x.dest === dest && jours(x.derniere_relance || x.demandee_le) >= RAPPEL_RELANCE)
    : (D.paniers[dest] || []).map((k) => toutes.find((x) => x.cle === k)).filter(Boolean);
  if(!items.length || !cadre){ BR.delete(dest); return; }
  BR.set(dest, !!relance);
  let html;
  if(dest === "auto"){
    /* envoi 56 : extraits de matrice → routage calculé par MATRICE (simulation, comme MARTEAU) ; certificats d'urbanisme → URBA */
    const mat = items.some((x) => /matrice|extraits? cadastra|extraits? du plan|arpentage|modificatif du parcellaire/i.test(x.libelle)), cu = items.some((x) => /certificats? d.urbanisme/i.test(x.libelle));
    html = '<p class="petit">Pièces à demander par les outils de l’étude :</p><ol class="petit">' + items.map((x) => "<li>" + echap(x.libelle) + "</li>").join("") + "</ol>"
      + (mat ? '<div class="ligne"><button type="button" class="b petit-b" data-routage>Calculer le routage des extraits (MATRICE)</button></div><div class="routage petit" data-routage-res></div>' : "")
      + (cu ? '<p class="petit">Certificats d’urbanisme : lancez-les dans <a href="https://urba-lemon.vercel.app" target="_blank" rel="noopener">URBA</a> ; <button type="button" class="lien" data-copier-refs>copier les références des parcelles concernées</button>.</p>' : "")
      + '<p class="petit">Engagez ensuite les demandes dans <a href="https://matrice-black.vercel.app" target="_blank" rel="noopener">MATRICE</a> (écran de l’étude, sous votre connexion), puis confirmez ici.</p>';
  } else {
    const m = courriel(dest, items, relance), c = contact(dest);
    if(!m.a) html = '<p class="etat erreur">Renseignez d’abord l’adresse électronique du destinataire (' + DESTS.find((d) => d.k === dest).nom.toLowerCase() + ") en haut de l’écran.</p>";
    html = (html || "") + '<div class="petit"><b>À :</b> ' + echap(m.a || "—") + (m.cc.length ? "<br><b>Copie :</b> " + echap(m.cc.join(", ")) : "") + "<br><b>Objet :</b> " + echap(m.objet) + "</div>"
      + (m.a ? '<div class="ligne"><button type="button" class="b petit-b" data-eml>Ouvrir dans Outlook (avec la signature)</button></div>' : "")
      + '<details><summary>Voir le texte du courriel</summary><textarea class="corps" rows="10" readonly>' + echap(m.corps) + "</textarea>"
      + '<div class="ligne"><button type="button" class="b second petit-b" data-copier-sig>Copier mis en forme</button><button type="button" class="b second petit-b" data-copier>Copier le texte</button></div></details>'
      + '<p class="aide">Le brouillon est remis en fichier : ouvrez-le, Outlook l’affiche prêt à partir, signature de l’étude comprise ; relisez puis envoyez.' + (m.sig.reconnu ? " Signé par " + echap(m.sig.nom) + (m.sig.connecte ? ", connecté" + (m.sig.role === "autre" ? " (ni le notaire ni le collaborateur du dossier : tous deux sont en copie)" : "") : "") + (m.sig.courriel ? "" : " : complétez son adresse électronique dans la signature avant l’envoi") + "." : " Ni collaborateur ni notaire identifié : complétez la signature avant l’envoi.") + "</p>";
  }
  html += '<div class="confirmer"><span>' + (dest === "auto" ? "Demandes bien lancées ?" : relance ? "Relance bien envoyée ?" : "Courriel bien envoyé ?") + '</span><button type="button" class="b petit-b" data-oui>Oui</button><button type="button" class="b second petit-b" data-non>Non</button></div>';
  cadre.innerHTML = html; cadre.hidden = false;
  const br = cadre.querySelector("[data-routage]"); if(br) br.addEventListener("click", () => routageMatrice(br, cadre.querySelector("[data-routage-res]")));
  const bc = cadre.querySelector("[data-copier-refs]"); if(bc) bc.addEventListener("click", async () => {
    const refs = ((ETAT.urba || {}).lignes || []).map((x) => x.ref); const liste = (refs.length ? refs : (ETAT.parcelles || []).map((p) => p.ref)).join("\n");
    try{ await navigator.clipboard.writeText(liste); bc.textContent = "références copiées (" + liste.split("\n").length + ")"; }catch(e){ bc.textContent = "copie refusée"; } });
  const be = cadre.querySelector("[data-eml]"); if(be) be.addEventListener("click", () => telechargerEml(courriel(dest, items, relance), DESTS.find((d) => d.k === dest).nom.toLowerCase()));
  const cs = cadre.querySelector("[data-copier-sig]"); if(cs) cs.addEventListener("click", async () => {
    const m = courriel(dest, items, relance);
    try{ await navigator.clipboard.write([new ClipboardItem({"text/html": new Blob([courrielHtml(m)], {type: "text/html"}), "text/plain": new Blob([m.corps], {type: "text/plain"})})]); cs.textContent = "Copié (à coller dans le courriel)"; }
    catch(e){ cs.textContent = "Copie refusée"; } });
  const cp = cadre.querySelector("[data-copier]"); if(cp) cp.addEventListener("click", async () => {
    const m = courriel(dest, items, relance); try{ await navigator.clipboard.writeText("Objet : " + m.objet + "\n\n" + m.corps); cp.textContent = "Copié"; }catch(e){ cp.textContent = "Copie refusée"; } });
  cadre.querySelector("[data-non]").addEventListener("click", () => { BR.delete(dest); cadre.hidden = true; });
  cadre.querySelector("[data-oui]").addEventListener("click", () => {
    const maint = new Date().toISOString(), nom = dest === "auto" ? "gestion automatique" : (nomContact(contact(dest)) || DESTS.find((d) => d.k === dest).nom.toLowerCase());
    items.forEach((x) => { const e = D.pieces[x.cle] = Object.assign(D.pieces[x.cle] || {}, {libelle: x.libelle});
      if(relance){ e.relances = (e.relances || 0) + 1; e.derniere_relance = maint; }
      else { e.statut = "demandee"; e.dest = dest; e.dest_nom = nom; e.demandee_le = maint; e.relances = 0; delete e.derniere_relance; } });
    if(!relance) D.paniers[dest] = [];
    BR.delete(dest); sauverDossier(); majDemandes(); });
}

/* ---------- envoi 47 (04/12/2026, arbitrages de JFD du 03/12, vocal 18 h 20) : ÉCRAN D'ACCUEIL ----------
   À gauche, l'HISTORIQUE des dossiers de toute l'équipe, les plus récemment ouverts en tête ; vos dossiers dépliés, ceux
   des autres repliés ; un clic rouvre le dossier. Pas de recherche séparée : la barre de saisie propose d'abord les
   dossiers déjà ouverts qui correspondent (fond bordeaux clair, « dossier existant »), puis les sociétés de l'annuaire.
   Nouveau dossier : notaire responsable (toujours le notaire, choisi à l'ouverture) et choix note express / audit complet.
   « Vous » : nom saisi une fois sur ce poste, en attendant CARNET, pour reconnaître vos dossiers (choix de Claude). */
const HIST = {liste: [], charge: false, erreur: null};
/* envoi 65 (04/12/2026, arbitrage de JFD, 21 h 17) : la case « VOUS » DISPARAÎT. Le dossier porte deux personnes, choisies dans
   CARNET : le NOTAIRE et le COLLABORATEUR (obligatoire, avec le choix « Sans collaborateur »). Les courriels et les notes sont
   signés par le collaborateur du dossier, ou par le notaire s'il n'y a pas de collaborateur ; « Sans collaborateur » : les
   courriels prévus pour le collaborateur partent au notaire. Conséquences acceptées : plus de « vos dossiers » dans
   l'historique, plus de relance réservée (tout le monde peut relancer). moi() rend désormais le signataire du dossier. */
const moi = () => signataire().nom;
const sansAcc = (t) => String(t || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
function estMoi(x, m){
  const n = sansAcc([x.prenom, x.nom].filter(Boolean).join(" ")), n2 = sansAcc([x.nom, x.prenom].filter(Boolean).join(" "));
  return !!(m && n && (n === m || n2 === m || (x.nom && m.includes(sansAcc(x.nom)) && (!x.prenom || m.includes(sansAcc(x.prenom))))));
}
function estAMoi(){ return false; }
/* envoi 59 (04/12/2026, choix de JFD) : le courriel de demande de pièces est signé par la PERSONNE CONNECTÉE (champ « Vous »),
   et non plus par le notaire du dossier. Si « Vous » correspond au notaire ou au collaborateur du dossier, sa fonction, son
   téléphone et son courriel sont repris ; sinon le nom seul, à compléter dans Outlook. « Vous » vide : signature à compléter. */
/* envoi 59 (04/12/2026, choix de JFD) : « Vous » OBLIGATOIRE pour le brouillon de courriel, la note interne et la note client ;
   l'analyse reste possible sans. Rempli d'office quand CARNET donnera la personne connectée. */
function collabRenseigne(c){ return !!(c && (c.sans || c.nom)); }
function exigerMoi(){
  const c = (ETAT.dossier || {}).contacts || {};
  if((c.notaire || {}).nom && collabRenseigne(c.collaborateur)) return true;
  alert("Choisissez d’abord le notaire et le collaborateur du dossier (onglet « Demande de pièces », en haut ; « Sans collaborateur » est possible) : le courriel est signé par la personne connectée, avec l’autre en copie.");
  return false;
}
/* envoi 86 (07/12/2026, demande de JFD) : trop compliqué pour le suivi d'envoyer un courriel sous la signature de quelqu'un
   d'autre. C'est la PERSONNE CONNECTÉE (connexion CARNET, voile d'accès) qui signe et envoie. Si c'est le notaire du dossier
   qui écrit, le collaborateur est en copie ; si c'est le collaborateur, le notaire est en copie ; si c'est une autre personne
   de l'étude, les deux sont en copie. Sans personne connue (page ouverte hors ligne), l'ancienne règle joue : le collaborateur
   du dossier, à défaut le notaire. */
function personneConnectee(){ const p = (window.ACCES_VITIS || {}).personne; return p && p.nom ? p : null; }
function signataire(){
  const c = (ETAT.dossier || {}).contacts || {}, col = c.collaborateur || {}, not = c.notaire || {}, p = personneConnectee();
  const fiche = (k, x) => ({role: k, nom: nomContact(x), fonction: x.fonction || (k === "notaire" && x.nom ? "Notaire" : ""), telephone: x.telephone || "", courriel: x.courriel || "", reconnu: !!x.nom, connecte: !!p});
  if(!p) return fiche(!col.sans && col.nom ? "collaborateur" : "notaire", !col.sans && col.nom ? col : not);
  const m = sansAcc(nomContact(p));
  if(not.nom && estMoi(not, m)) return fiche("notaire", not);
  if(!col.sans && col.nom && estMoi(col, m)) return fiche("collaborateur", col);
  /* ni le notaire ni le collaborateur du dossier : ses coordonnées sont cherchées dans les listes de CARNET */
  const dansListe = (l) => (l || []).find((n) => estMoi(n, m));
  const n = dansListe(NOTAIRES.liste), k = n || dansListe(NOTAIRES.collabs) || {};
  return {role: "autre", nom: nomContact(p), fonction: k.fonction || (n ? "Notaire" : ""), telephone: k.telephone || "", courriel: k.courriel || "", reconnu: true, connecte: true};
}
/* copies du courriel : l'autre personne du dossier (les deux si une tierce personne écrit), jamais le destinataire ni l'expéditeur */
function copies(sig, destinataire){
  const c = (ETAT.dossier || {}).contacts || {}, col = c.collaborateur || {}, not = c.notaire || {};
  const aCol = !col.sans && col.courriel ? col.courriel : "", aNot = not.courriel || "";
  const l = sig.role === "notaire" ? [aCol] : sig.role === "collaborateur" ? [aNot] : [aCol, aNot];
  const meme = (a, b) => String(a || "").trim().toLowerCase() === String(b || "").trim().toLowerCase();
  return [...new Set(l.filter(Boolean))].filter((a) => !meme(a, destinataire) && !meme(a, sig.courriel));
}
async function chargerHistorique(){
  try{
    const r = await accesAppel("/api/entreprises?dossier=liste"); const d = await r.json();
    if(!r.ok) throw new Error(d.erreur || "erreur " + r.status);
    HIST.liste = d.dossiers || []; HIST.erreur = null;
  }catch(x){ HIST.erreur = x.message || String(x); }
  HIST.charge = true; afficherHistorique(); proposerDossiers();
}
function ligneDossier(d){
  const c = d.compte || {}, n = (d.contacts || {}).notaire || {}, quand = d.dernier_acces || d.maj_le;
  return '<li><button type="button" class="hist-d" data-siren="' + echap(d.siren) + '"><span class="hist-nom">' + echap(d.denomination || d.siren) + "</span>"
    + '<span class="hist-info">' + (quand ? "ouvert le " + new Date(quand).toLocaleDateString("fr-FR") : "") + ([n.prenom, n.nom].filter(Boolean).length ? " · " + echap([n.prenom, n.nom].filter(Boolean).join(" ")) : "") + "</span>"
    + '<span class="hist-pastilles">' + (c.orange ? '<i class="p-orange" title="pièces non demandées">' + c.orange + "</i>" : "") + (c.jaune ? '<i class="p-jaune" title="pièces demandées en attente">' + c.jaune + "</i>" : "") + e94PastilleDelai(d) + "</span></button></li>";
}
function afficherHistorique(){
  const z = $("historique"); if(!z) return;
  if(!HIST.charge){ z.innerHTML = '<p class="aide">Lecture des dossiers…</p>'; return; }
  if(HIST.erreur){ z.innerHTML = '<p class="etat erreur">Historique indisponible : ' + echap(HIST.erreur) + "</p>"; return; }
  /* envoi 97 (JFD) : filtre par notaire et par dossier (société, SIREN, numéro Kivia) */
  const nomN = (d) => { const n = (d.contacts || {}).notaire || {}; return [n.prenom, n.nom].filter(Boolean).join(" "); };
  const sel = $("hist-notaire"), choix = sel.value, noms = [...new Set(HIST.liste.map(nomN).filter(Boolean))].sort((a, b) => a.localeCompare(b, "fr"));
  sel.innerHTML = '<option value="">Tous les notaires (' + HIST.liste.length + ")</option>" + noms.map((n) => '<option value="' + echap(n) + '"' + (n === choix ? " selected" : "") + ">" + echap(n) + " (" + HIST.liste.filter((d) => nomN(d) === n).length + ")</option>").join("");
  const fq = sansAcc($("hist-q").value.trim()), fn = noms.includes(choix) ? choix : "";
  const m = "", autres = [], mien = HIST.liste.filter((d) => (!fn || nomN(d) === fn) && (!fq || sansAcc(d.denomination || "").includes(fq) || String(d.siren).includes(fq.replace(/\s/g, "")) || sansAcc(String((d.ouverture || {}).kivia || "")).includes(fq)));
  z.innerHTML = (HIST.liste.length ? (mien.length ? "" : '<p class="aide">Aucun dossier ne répond à ce filtre.</p>') : '<p class="aide">Aucun dossier ouvert pour l’instant.</p>')
    + (mien.length ? '<div class="hist-t">' + (m ? "Vos dossiers" : "Dossiers") + "</div><ul class=\"hist-l\">" + mien.map(ligneDossier).join("") + "</ul>" : (m && HIST.liste.length ? '<p class="aide">Aucun dossier à votre nom.</p>' : ""))
    + (autres.length ? '<details class="hist-equipe"><summary>Dossiers de l’équipe (' + autres.length + ")</summary><ul class=\"hist-l\">" + autres.map(ligneDossier).join("") + "</ul></details>" : "");
  z.querySelectorAll("[data-siren]").forEach((b) => b.addEventListener("click", () => rouvrir(b.dataset.siren)));
}
function rouvrir(siren){
  const d = HIST.liste.find((x) => x.siren === siren); if(!d) return;
  choisir({siren: d.siren, denomination: d.denomination || d.siren, siege: d.siege || "", dirigeants: []});
}
/* la barre de saisie : les dossiers existants d'abord, pendant la frappe */
function proposerDossiers(){
  const z = $("cartes-dossiers"); if(!z) return;
  const q = sansAcc($("q").value.trim());
  if(q.length < 2 || !HIST.liste.length){ z.innerHTML = ""; return; }
  const t = HIST.liste.filter((d) => sansAcc(d.denomination).includes(q) || String(d.siren).includes(q.replace(/\s/g, ""))).slice(0, 8);
  z.innerHTML = t.length ? '<div class="societe entete"><span>Dossier existant</span><span>SIREN</span><span>Siège</span><span>Notaire</span><span></span></div>'
    + t.map((d) => { const n = (d.contacts || {}).notaire || {};
      return '<div class="societe existant"><div><div class="nom">' + echap(d.denomination || d.siren) + '</div><div class="petit">dossier existant</div></div><div class="siren">' + echap(d.siren) + '</div><div class="petit col-siege">'
        + echap(d.siege || "") + '</div><div class="petit col-dir">' + echap([n.prenom, n.nom].filter(Boolean).join(" ")) + '</div><div><button type="button" class="b" data-rouvrir="' + echap(d.siren) + '">Rouvrir</button></div></div>'; }).join("") : "";
  z.querySelectorAll("[data-rouvrir]").forEach((b) => b.addEventListener("click", () => rouvrir(b.dataset.rouvrir)));
}
/* société choisie dans l'annuaire : dossier existant → rouvert ; sinon panneau d'ouverture (notaire responsable, type) */
/* envoi 63 (04/12/2026, demandé par JFD) : la société retenue reste seule, les autres se replient (comme REDPAR) ;
   un lien les réaffiche ; « Annuler » les réaffiche aussi. */
function replierAutres(siren){
  const z = $("cartes"); if(!z) return;
  const lignes = [...z.querySelectorAll(".societe[data-siren]")], autres = lignes.filter((l) => l.dataset.siren !== String(siren));
  autres.forEach((l) => l.classList.add("replie"));
  const ent = z.querySelector(".entete"); if(ent) ent.classList.toggle("replie", !!siren);
  $("cartes-dossiers").classList.toggle("replie", !!siren);
  let b = z.querySelector(".autres-soc"); if(b) b.remove();
  if(siren && autres.length){
    b = document.createElement("button"); b.type = "button"; b.className = "autres-soc";
    b.textContent = "Afficher les " + autres.length + " autre" + (autres.length > 1 ? "s" : "") + " société" + (autres.length > 1 ? "s" : "") + " trouvée" + (autres.length > 1 ? "s" : "");
    b.addEventListener("click", deplierAutres); z.appendChild(b);
  }
}
function deplierAutres(){
  const z = $("cartes"); if(!z) return;
  z.querySelectorAll(".replie").forEach((l) => l.classList.remove("replie"));
  $("cartes-dossiers").classList.remove("replie");
  const b = z.querySelector(".autres-soc"); if(b) b.remove();
}
function choisirSociete(soc){
  if(HIST.liste.some((d) => d.siren === soc.siren)) return choisir(soc);
  replierAutres(soc.siren);
  const z = $("nouveau"); z.hidden = false; ETAT.nouvelle = soc;
  $("nouveau-titre").textContent = "Nouveau dossier : " + soc.denomination + " (SIREN " + soc.siren + ")";
  etat("etat-nouveau", ""); z.scrollIntoView({behavior: "smooth", block: "center"}); (NOTAIRES.liste ? $("nv-notaire") : $("nv-prenom")).focus();
}
function ouvrirNouveau(){
  const soc = ETAT.nouvelle; if(!soc) return;
  const notaire = {prenom: $("nv-prenom").value.trim(), nom: $("nv-nom").value.trim(), courriel: $("nv-courriel").value.trim()};
  if(!notaire.nom){ etat("etat-nouveau", "Indiquez le notaire responsable du dossier.", true); (NOTAIRES.liste ? $("nv-notaire") : $("nv-nom")).focus(); return; }
  if(NOTAIRES.liste){ const n = NOTAIRES.liste[+$("nv-notaire").value]; if(n){ notaire.fonction = n.fonction; notaire.telephone = n.telephone; } }
  /* envoi 65 : collaborateur obligatoire, « Sans collaborateur » possible */
  let collaborateur = null;
  if(NOTAIRES.collabs){ const v = $("nv-collab").value;
    if(v === "sans") collaborateur = {sans: true};
    else { const n = NOTAIRES.collabs[+v]; if(v !== "" && n) collaborateur = {prenom: n.prenom, nom: n.nom, courriel: n.courriel, fonction: n.fonction, telephone: n.telephone}; } }
  else if($("nv-c-sans").checked) collaborateur = {sans: true};
  else if($("nv-c-nom").value.trim()) collaborateur = {prenom: $("nv-c-prenom").value.trim(), nom: $("nv-c-nom").value.trim(), courriel: $("nv-c-courriel").value.trim()};
  if(!collaborateur){ etat("etat-nouveau", "Indiquez le collaborateur du dossier, ou « Sans collaborateur ».", true); (NOTAIRES.collabs ? $("nv-collab") : $("nv-c-nom")).focus(); return; }
  const mode = (document.querySelector('input[name="nv-mode"]:checked') || {}).value || "audit";
  /* envoi 94 : comme dans MARTEAU, pas d'ouverture sans le numéro Kivia, le type d'opération et le délai de l'audit */
  const ouverture = e94LireOuverture("nv-");
  if(ouverture.manque){ etat("etat-nouveau", ouverture.manque, true); $(ouverture.champ).focus(); return; }
  $("nouveau").hidden = true; ETAT.nouvelle = null;
  choisir(soc, {contacts: {notaire, collaborateur}, mode, ouverture});
}

/* ---------- envoi 49 (04/12/2026, arbitrages de JFD du 03/12) : VERSIONS DU DOSSIER ----------
   Chaque analyse terminée réinterroge les sources : elle est conservée comme VERSION du dossier (écran figé de la synthèse,
   des écarts, de la valorisation et des pièces). Le dossier se rouvre sur la dernière version ; les anciennes restent
   consultables À L'ÉCRAN SEULEMENT (ni Word ni PDF), barrées en leur milieu d'un bandeau « AVERTISSEMENT — ANCIENNE
   VERSION, À USAGE INTERNE SEULEMENT ». Conservation sans limite ; suppression réservée à l'administrateur général (non
   proposée à l'écran). */
const VERS = {liste: [], siren: null};
/* envoi 74 : onglet Filiation gardé dans chaque version (arbitrage du 06/12) ; les blocs sortis de la synthèse (appellations,
   SAFER et structures) y restent aussi, pris dans leurs nouveaux onglets — une clé qui commence par # désigne un bloc. */
const PANNEAUX_VERSION = [["synthese", "Synthèse"], ["#bloc-appellations", "Appellations"], ["#bloc-appreciation", "SAFER et contrôle des structures"], ["ecarts", "Écarts"], ["valeur", "Valorisation"], ["filiation", "Filiation"], ["pieces", "Pièces à réclamer"]];
function figerEcran(){
  return PANNEAUX_VERSION.map(([k, titre]) => {
    const p = document.querySelector(k[0] === "#" ? k : '[data-panneau="' + k + '"]'); if(!p) return "";
    if(k[0] === "#" && p.hidden) return "";
    const c = p.cloneNode(true);
    c.querySelectorAll("button, input, select, textarea, script, canvas, .replier-tout, .tout-deplier").forEach((x) => x.remove());
    c.querySelectorAll("[id]").forEach((x) => x.removeAttribute("id")); c.removeAttribute("id"); c.removeAttribute("hidden");
    c.querySelectorAll("[hidden]").forEach((x) => x.removeAttribute("hidden"));
    c.querySelectorAll("details").forEach((x) => x.setAttribute("open", ""));
    return '<section class="v-section"><h2>' + titre + "</h2>" + c.innerHTML + "</section>";
  }).join("");
}
async function enregistrerVersion(){
  const soc = ETAT.societe; if(!soc || ETAT.dossierSource !== "base") return;
  const pieces = (ETAT.piecesTexte || []).length;
  const resume = {parcelles: ETAT.resultats ? ETAT.resultats.size : 0, ecarts: (ETAT.aRegarder || []).length, pieces,
    valeur: ($("chiffres-valeur") || {}).textContent ? $("chiffres-valeur").textContent.replace(/\s+/g, " ").trim().slice(0, 160) : ""};
  try{
    const r = await accesAppel("/api/entreprises", {method: "POST", headers: {"Content-Type": "application/json"},
      body: JSON.stringify({action: "version", siren: soc.siren, auteur: moi(), mode: (ETAT.dossier || {}).mode || "audit", resume, contenu: figerEcran()})});
    const d = await r.json(); if(!r.ok) throw new Error(d.erreur || "erreur " + r.status);
    VERS.courante = d.version.n; await chargerVersions(soc);
  }catch(x){ const e = $("versions-etat"); if(e){ e.className = "etat erreur"; e.textContent = "Version non enregistrée : " + (x.message || x); } }
}
async function chargerVersions(soc){
  VERS.siren = soc.siren; VERS.liste = []; VERS.notes = [];
  try{ const r = await accesAppel("/api/entreprises?versions=" + encodeURIComponent(soc.siren)); const d = await r.json(); if(r.ok) VERS.liste = d.versions || []; }catch(e){}
  try{ const r = await accesAppel("/api/entreprises?notes=" + encodeURIComponent(soc.siren)); const d = await r.json(); if(r.ok) VERS.notes = d.notes || []; }catch(e){}
  if(VERS.siren === (ETAT.societe || {}).siren) afficherVersions();
}
function afficherVersions(){
  const z = $("versions"); if(!z) return;
  if(!VERS.liste.length && !(VERS.notes || []).length){ z.hidden = true; return; }
  z.hidden = false;
  if(!VERS.liste.length){ z.innerHTML = '<div class="dem-titre">Versions du dossier</div>' + listeNotes() + '<p class="etat" id="versions-etat"></p>'; brancherNotes(z); return; }
  const derniere = VERS.liste[0], dt = (v) => new Date(v.cree_le).toLocaleString("fr-FR", {dateStyle: "short", timeStyle: "short"});
  z.innerHTML = '<div class="dem-titre">Versions du dossier</div>'
    + '<p class="petit">Dernière version : n° ' + derniere.n + " du " + dt(derniere) + (derniere.auteur ? " (" + echap(derniere.auteur) + ")" : "") + (VERS.courante === derniere.n ? " — celle de l’analyse en cours." : ". Relancer l’analyse réinterroge les sources et crée une nouvelle version.")
    + '</p><p class="ligne"><button type="button" class="b second" data-voir="' + derniere.id + '">Voir la version n° ' + derniere.n + '</button></p>'
    + (VERS.liste.length > 1 ? '<details><summary class="petit">Anciennes versions (' + (VERS.liste.length - 1) + ")</summary><ul class=\"petit\">"
      + VERS.liste.slice(1).map((v) => "<li>n° " + v.n + " du " + dt(v) + (v.auteur ? " (" + echap(v.auteur) + ")" : "") + (v.resume && v.resume.ecarts != null ? " — " + v.resume.ecarts + " parcelle(s) à regarder, " + (v.resume.pieces || 0) + " pièce(s)" : "")
        + ' <button type="button" class="lien" data-voir="' + v.id + '" data-ancienne="1">voir</button></li>').join("") + "</ul></details>" : "")
    + listeNotes() + '<p class="etat" id="versions-etat"></p>';
  z.querySelectorAll("[data-voir]").forEach((b) => b.addEventListener("click", () => voirVersion(b.dataset.voir, !!b.dataset.ancienne)));
  brancherNotes(z);
}

/* ---------- envoi 50 (04/12/2026, arbitrages de JFD du 03/12) : NOTE EXPRESS — NOTE INTERNE (Word) ----------
   Synthèse, fourchette de valeur (note interne seulement), toutes les alertes en détail, pièces ventilées en « déjà
   demandées » (date, destinataire) et « à demander ». Conservée dans la base VITIS (table vitis_notes), rattachée à la
   version du dossier dont elle est tirée ; chaque note tirée est inscrite (qui, quel jour). Comme les anciennes
   versions, une note d'une ancienne version n'est plus téléchargeable. Nom du fichier au plan de nommage de l'étude
   (OUT.IA.2.1.1 v2, quatre blocs séparés par un tiret bas) : SIREN_version sur trois chiffres_NOTEINT_AAAAMMJJ —
   premier bloc et code lettre proposés par Claude, à arbitrer. */
const LIB_NOTE = {interne: "Note interne (Word)", client: "Note client (PDF)"};
function aujAAAAMMJJ(){ const d = new Date(); return d.getFullYear() + String(d.getMonth() + 1).padStart(2, "0") + String(d.getDate()).padStart(2, "0"); }
function nomNote(nature, ext){
  const soc = ETAT.societe || {}, v = VERS.courante || (VERS.liste[0] || {}).n || 0;
  return (soc.siren || "000000000") + "_" + String(v).padStart(3, "0") + "_" + (nature === "client" ? "NOTECLI" : "NOTEINT") + "_" + aujAAAAMMJJ() + "." + ext;
}
function listeNotes(){
  const N = VERS.notes || []; if(!N.length) return "";
  const derniere = (VERS.liste[0] || {}).n, dt = (v) => new Date(v.cree_le).toLocaleString("fr-FR", {dateStyle: "short", timeStyle: "short"});
  return '<details><summary class="petit">Notes tirées (' + N.length + ")</summary><ul class=\"petit\">"
    + N.map((x) => "<li>" + (LIB_NOTE[x.nature] || x.nature) + (x.version_n ? ", version n° " + x.version_n : "") + ", le " + dt(x) + (x.auteur ? " (" + echap(x.auteur) + ")" : "")
      + (x.version_n && x.version_n === derniere ? ' <button type="button" class="lien" data-note="' + x.id + '">télécharger</button>' : ' <span class="aide">— ancienne version, non téléchargeable</span>') + "</li>").join("")
    + "</ul></details>";
}
function brancherNotes(z){ z.querySelectorAll("[data-note]").forEach((b) => b.addEventListener("click", () => telechargerNote(b.dataset.note))); }
async function telechargerNote(id){
  try{
    const r = await accesAppel("/api/entreprises?note=" + encodeURIComponent(id)); const d = await r.json(); if(!r.ok) throw new Error(d.erreur || "erreur " + r.status);
    const b = atob(d.note.contenu), o = new Uint8Array(b.length); for(let i = 0; i < b.length; i++) o[i] = b.charCodeAt(i);
    const type = d.note.nature === "client" ? "application/pdf" : "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([o], {type})); a.download = d.note.nom; a.click();
  }catch(x){ const e = $("versions-etat"); if(e){ e.className = "etat erreur"; e.textContent = "Note illisible : " + (x.message || x); } }
}
/* envoi 54 : note client (PDF), jsPDF chargé au premier clic ; seuls les risques élevés, sans valeur ; conservée et inscrite */
$("b-client").addEventListener("click", async () => {
  if(!exigerMoi()) return;
  const b = $("b-client"), avant = b.textContent; b.disabled = true; b.textContent = "Note en cours…";
  try{
    if(!window.jspdf) await chargerScript("https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js");
    if(!window.VITIS_NOTE_CLIENT) await chargerScript("/rapport.js?v=42");
    if(!ETAT.voyants) voyants();
    const points = ((ETAT.voyants || {}).eleves || []).map((x) => x.client ? x.client(x.nb, x.detail) : x.lib + " (" + x.nb + ") : à vérifier.");
    const C = ETAT.dossier ? (ETAT.dossier.contacts || {}) : {};
    const doc = window.VITIS_NOTE_CLIENT(ETAT, window.jspdf.jsPDF, {points, notaire: C.notaire, collaborateur: C.collaborateur, client: C.client});
    const blob = doc.output("blob"), nom = nomNote("client", "pdf");
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = nom; a.click();
    const soc = ETAT.societe, version = ETAT.dossierSource === "base" ? (VERS.courante || null) : null;
    if(soc && ETAT.dossierSource === "base"){
      const r = await accesAppel("/api/entreprises", {method: "POST", headers: {"Content-Type": "application/json"},
        body: JSON.stringify({action: "note", siren: soc.siren, nature: "client", version_n: version, auteur: moi(), nom, contenu: await enBase64(blob)})});
      const d = await r.json(); if(!r.ok) throw new Error("note téléchargée mais non conservée dans le dossier : " + (d.erreur || "erreur " + r.status));
      await chargerVersions(soc);
    } else throw new Error("note téléchargée mais non conservée : dossier rangé dans ce navigateur seulement");
  }catch(x){ const e = $("versions-etat"); if(e){ e.className = "etat erreur"; e.textContent = x.message || String(x); } else alert(x.message || x); }
  b.disabled = false; b.textContent = avant;
});
const enBase64 = (blob) => new Promise((ok, ko) => { const f = new FileReader(); f.onload = () => ok(String(f.result).split(",")[1] || ""); f.onerror = () => ko(f.error); f.readAsDataURL(blob); });
$("b-note").addEventListener("click", async () => {
  if(!exigerMoi()) return;
  const b = $("b-note"), avant = b.textContent; b.disabled = true; b.textContent = "Note en cours…";
  try{
    if(!window.docx) await chargerScript("https://cdn.jsdelivr.net/npm/docx@8.5.0/build/index.umd.js");
    if(!window.VITIS_NOTE_INTERNE) await chargerScript("/rapport.js?v=42");
    let pieces = null; try{ if(ETAT.dossier) pieces = piecesDuDossier(); }catch(e){ pieces = null; }
    const version = ETAT.dossierSource === "base" ? (VERS.courante || null) : null;
    const doc = window.VITIS_NOTE_INTERNE(ETAT, window.docx, {pieces, version, auteur: moi(), notaire: ETAT.dossier ? nomContact(contact("notaire")) : ""});
    const blob = await window.docx.Packer.toBlob(doc), nom = nomNote("interne", "docx");
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = nom; a.click();
    const soc = ETAT.societe;
    if(soc && ETAT.dossierSource === "base"){
      const r = await accesAppel("/api/entreprises", {method: "POST", headers: {"Content-Type": "application/json"},
        body: JSON.stringify({action: "note", siren: soc.siren, nature: "interne", version_n: version, auteur: moi(), nom, contenu: await enBase64(blob)})});
      const d = await r.json(); if(!r.ok) throw new Error("note téléchargée mais non conservée dans le dossier : " + (d.erreur || "erreur " + r.status));
      await chargerVersions(soc);
    } else throw new Error("note téléchargée mais non conservée : dossier rangé dans ce navigateur seulement");
  }catch(x){ const e = $("versions-etat"); if(e){ e.className = "etat erreur"; e.textContent = x.message || String(x); } else alert(x.message || x); }
  b.disabled = false; b.textContent = avant;
});
async function voirVersion(id, ancienne){
  const o = $("voir-version"), c = $("voir-version-corps");
  c.innerHTML = '<p class="aide">Lecture de la version…</p>'; o.hidden = false; document.body.classList.add("sans-defile");
  try{
    const r = await accesAppel("/api/entreprises?version=" + encodeURIComponent(id)); const d = await r.json(); if(!r.ok) throw new Error(d.erreur || "erreur " + r.status);
    const v = d.version;
    $("voir-version-titre").textContent = "Version n° " + v.n + " du " + new Date(v.cree_le).toLocaleString("fr-FR", {dateStyle: "long", timeStyle: "short"}) + (v.auteur ? " — " + v.auteur : "");
    c.innerHTML = v.contenu || '<p class="aide">Version vide.</p>';
  }catch(x){ c.innerHTML = '<p class="etat erreur">Lecture impossible : ' + echap(x.message || x) + "</p>"; }
  $("voir-version-bandeau").hidden = !ancienne;
  o.querySelector(".vv-boite").scrollTop = 0;
}
document.addEventListener("click", (e) => { if(e.target && e.target.id === "voir-version-fermer"){ $("voir-version").hidden = true; document.body.classList.remove("sans-defile"); } });

$("q").addEventListener("input", proposerDossiers);
$("nv-ouvrir").addEventListener("click", ouvrirNouveau);
/* ---------- envoi 60 (04/12/2026, arbitrage de JFD, 19 h 23) : NOTAIRES EN LISTE DÉROULANTE, LUE DANS CARNET ----------
   « On branche CARNET, on ne met que les notaires, pas les collaborateurs. » La liste (associés et personnes dont la fonction
   contient « notaire ») alimente trois champs : « Vous », le notaire responsable à l'ouverture d'un dossier, et le notaire
   dans les destinataires de la demande de pièces (qui reprend alors fonction, téléphone et courriel pour la signature).
   CARNET muet : les champs redeviennent des saisies libres, avec un mot d'explication. */
const NOTAIRES = {liste: null, collabs: null};
const optionsC = (choix) => '<option value="">Choisir le collaborateur…</option><option value="sans"' + (choix === "sans" ? " selected" : "") + ">Sans collaborateur</option>"
  + NOTAIRES.collabs.map((n, i) => '<option value="' + i + '"' + (choix && choix !== "sans" && sansAcc(nomN(n)) === sansAcc(choix) ? " selected" : "") + ">" + echap(nomN(n)) + "</option>").join("");
const nomN = (n) => [n.prenom, n.nom].filter(Boolean).join(" ");
const optionsN = (choix, vide) => '<option value="">' + vide + "</option>" + NOTAIRES.liste.map((n, i) => '<option value="' + i + '"' + (choix && sansAcc(nomN(n)) === sansAcc(choix) ? " selected" : "") + ">" + echap(nomN(n)) + "</option>").join("");
function trouverN(nom){ const m = sansAcc(nom); return m ? NOTAIRES.liste.findIndex((n) => sansAcc(nomN(n)) === m || sansAcc(n.nom + " " + n.prenom) === m) : -1; }
async function chargerNotaires(){
  try{
    const r = await accesAppel("/api/entreprises?notaires=1"); const d = await r.json().catch(() => ({}));
    if(!r.ok || !Array.isArray(d.notaires) || !d.notaires.length) throw new Error(d.erreur || "liste vide");
    NOTAIRES.liste = d.notaires;
    NOTAIRES.collabs = Array.isArray(d.collaborateurs) && d.collaborateurs.length ? d.collaborateurs : null;
  }catch(e){
    NOTAIRES.liste = NOTAIRES.collabs = null; const a = $("listes-aide");
    a.textContent = "Listes du notaire et du collaborateur indisponibles pour l’instant : saisie libre."; a.hidden = false; return;
  }
  /* collaborateur à l'ouverture (envoi 65) */
  if(NOTAIRES.collabs){
    const nc = $("nv-collab"); nc.innerHTML = optionsC(""); nc.hidden = false;
    ["nv-c-prenom", "nv-c-nom", "nv-c-courriel", "nv-c-sans-l"].forEach((k) => { $(k).hidden = true; });
  }
  /* notaire responsable à l'ouverture */
  const nv = $("nv-notaire"); nv.innerHTML = optionsN("", "Choisir le notaire responsable…"); nv.hidden = false;
  ["nv-prenom", "nv-nom", "nv-courriel"].forEach((k) => { $(k).hidden = true; });
  nv.addEventListener("change", () => { const n = NOTAIRES.liste[+nv.value] || {}; $("nv-prenom").value = n.prenom || ""; $("nv-nom").value = n.nom || ""; $("nv-courriel").value = n.courriel || ""; });
  if(ETAT.dossier && $("dem-contacts")) remplirContacts();
}
chargerNotaires();
$("nv-annuler").addEventListener("click", () => { $("nouveau").hidden = true; ETAT.nouvelle = null; deplierAutres(); });
chargerHistorique();

/* tri par catégorie d'écart : ne garder que les parcelles du motif choisi (second clic : tout réafficher) */
function filtrerEcarts(motif){
  ETAT.filtreEcart = ETAT.filtreEcart === motif ? null : motif;
  const f = ETAT.filtreEcart;
  $("motifs-ecarts").querySelectorAll("[data-motif]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.motif === f)));
  const lignes = $("t-ecarts").tBodies[0].rows;
  let vues = 0;
  (ETAT.aRegarder || []).forEach((x, i) => {
    const garde = !f || x.m.some((t) => (t.startsWith("sans réponse") ? "sans réponse" : t) === f);
    if(lignes[i]) lignes[i].hidden = !garde;
    if(garde) vues++;
  });
  $("filtre-ecarts").hidden = !f;
  $("filtre-ecarts").textContent = f ? vues + " parcelle" + (vues > 1 ? "s" : "") + " : « " + f + " ». Cliquez de nouveau sur la catégorie pour tout réafficher." : "";
}

/* ---------- envoi 5 (30/11/2026) : valorisation indicative par le barème des vignes 2025 (tableau 4) ----------
   Arbitrage JFD : fourchette basse / haute parcelle par parcelle, sans moyenne, sans casier ; barèmes ministère et SAFER
   (le tableau 4 est commun : sources Groupe Safer et Agreste). Choix de Claude, à confirmer : appellation la mieux valorisée
   parmi celles de la parcelle ; base = surface en vigne (casier, sinon nature de vigne au cadastre — envoi 67), plafonnée à la surface comprise dans cette appellation. */
const sansAccent = (t) => String(t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[’']/g, " ").replace(/[^a-z0-9]+/g, " ").trim();
/* rapprochements nommés (affichés comme tels) : appellation de l'INAO → lignes du barème */
const RAPPROCHEMENTS = {
  "bordeaux": ["Bordeaux Rouge", "Bordeaux Blanc"], "bordeaux superieur": ["Bordeaux Rouge", "Bordeaux Blanc"],
  "cremant de bordeaux": ["Bordeaux Blanc"], "bordeaux clairet": ["Bordeaux Rouge"], "bordeaux rose": ["Bordeaux Rouge"],
  "graves": ["Graves Rouge", "Graves Blanc"], "graves superieures": ["Graves Blanc"],
  "saint emilion grand cru": ["Saint-Émilion"], "lussac saint emilion": ["Satellites de Saint-Émilion"], "montagne saint emilion": ["Satellites de Saint-Émilion"],
  "puisseguin saint emilion": ["Satellites de Saint-Émilion"], "saint georges saint emilion": ["Satellites de Saint-Émilion"],
  "loupiac": ["Liquoreux Rive Droite"], "sainte croix du mont": ["Liquoreux Rive Droite"], "cadillac": ["Liquoreux Rive Droite"],
  "barsac": ["Sauternes"], "blaye": ["Blaye – Côtes de Bordeaux"], "cotes de blaye": ["Blaye – Côtes de Bordeaux"],
  "castillon cotes de bordeaux": ["Castillon et Francs – Côtes de Bordeaux"], "francs cotes de bordeaux": ["Castillon et Francs – Côtes de Bordeaux"],
  "listrac medoc": ["Listrac"], "moulis en medoc": ["Moulis"], "moulis": ["Moulis"]
};
async function valoriser(){
  etat("etat-valeur", "Valorisation…");
  try{
    if(!ETAT.bareme){ const r = await fetch("/bareme-vignes-2025.json?v=1"); if(!r.ok) throw new Error("barème introuvable (" + r.status + ")"); ETAT.bareme = await r.json(); }
  }catch(x){ etat("etat-valeur", "Valorisation indisponible : " + (x.message || x), true); return; }
  const B = ETAT.bareme, parDep = new Map();
  B.lignes.forEach(([dep, nom, dom, mini, maxi]) => { const l = parDep.get(dep) || []; l.push({nom, cle: sansAccent(nom), dom, mini, maxi}); parDep.set(dep, l); });
  const lignesPour = (dep, appellation) => {
    const l = parDep.get(dep) || [], k = sansAccent(appellation);
    let t = l.filter((x) => x.cle === k);
    if(!t.length) t = l.filter((x) => x.cle === k + " rouge" || x.cle === k + " blanc");
    if(t.length) return {lignes: t, rapprochement: false};
    const noms = RAPPROCHEMENTS[k];
    if(noms){ t = l.filter((x) => noms.includes(x.nom)); if(t.length) return {lignes: t, rapprochement: true}; }
    return null;
  };
  const parRef = new Map(ETAT.parcelles.map((p) => [p.ref, p])), evaluees = [], sansVigne = [], sansLigne = new Map(), nonDiffuse = [];
  /* attestation INAO déposée : elle prime, pour les parcelles qu'elle couvre, sur la délimitation numérisée (arbitrage du 01/12/2026) */
  const INAO = ETAT.inao ? inaoParParcelle() : new Map(), horsInao = [], partielsInao = [], numInao = ETAT.inao ? ETAT.inao.attestation : null;
  ETAT.resultats.forEach((r) => {
    let liste = (r.appellations || {}).liste || [], source = "Géoplateforme";
    const att = INAO.get(r.ref);
    if(att && att.statut){
      if(att.statut === "hors AOC"){ horsInao.push(r.ref); return; }   /* passe au barème des terres */
      const geo = new Map(liste.map((a) => [sansAccent(a.appellation), a])), maxGeo = Math.max(0, ...liste.map((a) => a.surface_m2 || 0));
      liste = [...att.aoc].map((nom) => { const g = geo.get(sansAccent(nom));
        /* entièrement : pas de plafond de surface (la vigne du registre fait la base) ; partiellement : surface comprise selon la Géoplateforme */
        return {appellation: g ? g.appellation : nom.toLowerCase().replace(/(^|[\s-])\S/g, (c) => c.toUpperCase()), surface_m2: att.statut === "partiellement en AOC" ? (g ? g.surface_m2 : maxGeo) || null : null}; });
      if(att.statut === "partiellement en AOC") partielsInao.push(r.ref);
      source = "attestation INAO" + (numInao ? " n° " + numInao : "");
    }
    if(!liste.length || (r.erreur && source === "Géoplateforme")) return;
    const p = parRef.get(r.ref) || {}, dep = r.ref.slice(0, 2);
    const vigne = vigneRef(r, p).m2;   /* envoi 67 : casier, sinon nature de vigne au cadastre */
    let meilleur = null;
    liste.forEach((a) => {
      const m = lignesPour(dep, a.appellation);
      if(!m){ sansLigne.set(a.appellation, (sansLigne.get(a.appellation) || 0) + 1); return; }
      const doms = m.lignes.map((x) => x.dom).filter((v) => v != null), dom = doms.length ? Math.max(...doms) : -1;
      if(!meilleur || dom > meilleur.dom) meilleur = {a, m, dom};
    });
    if(!meilleur) return;
    if(!vigne){ if(p.vigne) sansVigne.push({ref: r.ref, commune: p.commune || "", appellation: meilleur.a.appellation}); return; }
    const minis = meilleur.m.lignes.map((x) => x.mini), maxis = meilleur.m.lignes.map((x) => x.maxi);
    const libelle = meilleur.a.appellation + (meilleur.m.rapprochement || meilleur.m.lignes.length > 1 || meilleur.m.lignes[0].nom !== meilleur.a.appellation ? " (" + meilleur.m.lignes.map((x) => x.nom).join(" / ") + ")" : "");
    const base = Math.min(vigne, meilleur.a.surface_m2 || vigne);
    if(minis.some((v) => v == null) || maxis.some((v) => v == null)){ nonDiffuse.push({ref: r.ref, commune: p.commune || "", libelle, base}); return; }
    const mini = Math.min(...minis), maxi = Math.max(...maxis);
    evaluees.push({ref: r.ref, commune: p.commune || "", libelle, base, mini, maxi, bas: Math.round(base / 10000 * mini * 1000), haut: Math.round(base / 10000 * maxi * 1000), rapprochement: meilleur.m.rapprochement, source});
  });
  evaluees.sort((a, b) => a.ref.localeCompare(b.ref));
  const bas = evaluees.reduce((n, x) => n + x.bas, 0), haut = evaluees.reduce((n, x) => n + x.haut, 0), surf = evaluees.reduce((n, x) => n + x.base, 0);
  const parAoc = new Map(); evaluees.forEach((x) => { const e = parAoc.get(x.libelle) || {n: 0, s: 0, bas: 0, haut: 0}; e.n++; e.s += x.base; e.bas += x.bas; e.haut += x.haut; parAoc.set(x.libelle, e); });
  const recalees = evaluees.filter((x) => x.source !== "Géoplateforme").length;
  ETAT.valorisation = {evaluees, bas, haut, surf, parAoc, sansVigne, sansLigne, nonDiffuse, bareme: {titre: B.titre, texte: B.texte, sources: B.sources},
    inao: ETAT.inao ? {numero: numInao, recalees, hors: horsInao, partiels: partielsInao.length} : null};
  const eur = (v) => nf.format(v) + " €";
  $("chiffres-valeur").innerHTML = chiffre(eur(bas), "bas du barème, total") + chiffre(eur(haut), "haut du barème, total") + chiffre(ha(surf) + " ha", "vigne évaluée") + chiffre(nf.format(evaluees.length), "parcelles évaluées");
  $("t-valeur-aoc").tBodies[0].innerHTML = [...parAoc].sort((a, b) => b[1].haut - a[1].haut).map(([nom, e]) => "<tr><td>" + echap(nom) + '</td><td class="n">' + e.n + '</td><td class="n">' + ha(e.s) + '</td><td class="n">' + nf.format(e.bas) + '</td><td class="n">' + nf.format(e.haut) + "</td></tr>").join("")
    || '<tr><td colspan="5" class="aide">Aucune parcelle évaluée.</td></tr>';
  $("t-valeur").tBodies[0].innerHTML = evaluees.map((x) => '<tr><td class="ref">' + refHtml(x.ref) + "</td><td>" + echap(x.commune) + "</td><td>" + echap(x.libelle) + (x.rapprochement ? ' <span class="aide">rapprochement</span>' : "") + (x.source && x.source !== "Géoplateforme" ? ' <span class="aoc">attestation INAO</span>' : "") + '</td><td class="n">' + nf.format(x.base) + '</td><td class="n">' + nf.format(x.mini) + " à " + nf.format(x.maxi) + '</td><td class="n">' + nf.format(x.bas) + '</td><td class="n">' + nf.format(x.haut) + "</td></tr>").join("")
    || '<tr><td colspan="7" class="aide">Aucune parcelle évaluée.</td></tr>';
  const notes = [];
  if(sansVigne.length) notes.push(sansVigne.length + " parcelle" + (sansVigne.length > 1 ? "s" : "") + " en nature de vigne au cadastre et en aire d’appellation, absente" + (sansVigne.length > 1 ? "s" : "") + " du relevé du casier : non évaluée" + (sansVigne.length > 1 ? "s" : "") + " (" + sansVigne.slice(0, 12).map((x) => x.ref.slice(-6)).join(", ") + (sansVigne.length > 12 ? "…" : "") + ").");
  if(nonDiffuse.length) notes.push(nonDiffuse.length + " parcelle" + (nonDiffuse.length > 1 ? "s" : "") + " dont la ligne du barème n’est pas diffusée (ND) : non évaluée" + (nonDiffuse.length > 1 ? "s" : "") + ".");
  if(ETAT.inao) notes.push("Attestation de délimitation de l’INAO" + (numInao ? " n° " + numInao : "") + " déposée : elle prime sur la délimitation numérisée pour les parcelles qu’elle couvre. " + recalees + " parcelle" + (recalees > 1 ? "s" : "") + " évaluée" + (recalees > 1 ? "s" : "") + " sur ses appellations"
    + (partielsInao.length ? ", dont " + partielsInao.length + " partiellement en AOC (surface comprise selon la Géoplateforme, limite à lire sur le plan joint)" : "") + (horsInao.length ? " ; " + horsInao.length + " hors AOC selon l’attestation, évaluée" + (horsInao.length > 1 ? "s" : "") + " au barème des terres" : "") + ". Les autres parcelles restent évaluées d’après la Géoplateforme.");
  if(sansLigne.size) notes.push("Appellations sans ligne au barème dans le département : " + [...sansLigne].map(([a, n]) => a + " (" + n + ")").join(", ") + ". Une autre appellation de la parcelle a été retenue quand il y en avait une.");
  notes.push("Barème : " + B.texte + " ; " + B.sources + ". Valeurs hors taxes et frais d’acte, pour des vignes libres à la vente ; une vigne louée se négocie en dessous.");
  $("aide-valeur").textContent = notes.join(" ");
  $("n-valeur").textContent = evaluees.length;
  etat("etat-valeur", "");
  const vieux = $("chiffre-valeur"); if(vieux) vieux.remove();
  $("chiffres-synthese").insertAdjacentHTML("beforeend", '<div class="chiffre" id="chiffre-valeur"><b>' + nf.format(Math.round(bas / 1e5) / 10) + " à " + nf.format(Math.round(haut / 1e5) / 10) + " M€</b><span>valeur indicative au barème (vignes)</span></div>");
}

/* ---------- envoi 9 (30/11/2026) : barème des terres (tableaux 1 et 2) ----------
   Arbitrage JFD du 30/11 (réponse « 2 ») : supposées louées non valorisées au barème des vignes ; barème des terres
   appliqué aux supposées louées ET aux parcelles détenues que le barème des vignes n'évalue pas. Fourchette du
   département entier tant que la table communes → régions agricoles n'est pas chargée. */
/* 03/12 (envoi 43) : REDPAR rend les natures en libellé (« T - Terre », « J - Jardins+S - Sols ») et non en code : on garde le code de tête de chaque élément */
const codesNature = (p) => (p.natures || []).flatMap((x) => String(x == null ? "" : x).split("+")).map((x) => { const t = x.trim(), m = t.match(/^([A-Za-z]{1,3})(?=$|\s*[-–—:(])/); return m ? m[1].toUpperCase() : t; }).filter(Boolean);
/* 03/12 (envoi 44, arbitrage JFD) : « PC - Pacages ou Pâtis » compté en pré (barème des terres, surface agricole, surface pondérée) */
const NATURE_TERRE = /^(T|TERRES?)$/i, NATURE_PRE = /^(P|PA|PC|PRES?|PRÉS?|PATURES?|PÂTURES?|PRAIRIES?|PACAGES?|P[AÂ]TIS)$/i, NATURE_PACAGE = /^(PC|PACAGES?|P[AÂ]TIS)$/i;
async function valoriserTerres(){
  try{ if(!ETAT.baremeTerres){ const r = await fetch("/bareme-terres-2025.json?v=1"); if(!r.ok) throw new Error("barème des terres introuvable (" + r.status + ")"); ETAT.baremeTerres = await r.json(); } }
  catch(x){ $("aide-terres").textContent = "Barème des terres indisponible : " + (x.message || x); return; }
  const T = ETAT.baremeTerres;
  ETAT.regionsChoisies = ETAT.regionsChoisies || new Map();
  /* fourchette d'une commune : la région agricole choisie si elle a une valeur dans la table, sinon le département entier */
  const fourchette = (table, dep, commune) => {
    const choix = commune ? ETAT.regionsChoisies.get(commune) : null;
    if(choix){ const r = T[table].find((x) => x[0] === dep && x[1] === choix && x[3] != null && x[4] != null);
      if(r) return {mini: r[3], maxi: r[4], portee: choix}; }
    const l = T[table].filter((x) => x[0] === dep && x[3] != null && x[4] != null);
    return l.length ? {mini: Math.min(...l.map((x) => x[3])), maxi: Math.max(...l.map((x) => x[4])), portee: "département entier" + (choix ? " (« " + choix + " » sans valeur dans cette table)" : "")} : null; };
  const evaluees = new Set(((ETAT.valorisation || {}).evaluees || []).map((x) => x.ref));
  const horsInao = new Set((((ETAT.valorisation || {}).inao) || {}).hors || []);
  const lignes = [], nonCouvertes = new Map();
  ETAT.parcelles.forEach((p) => {
    if(evaluees.has(p.ref)) return;
    const n = codesNature(p);
    let cat = null;
    if(horsInao.has(p.ref)) cat = "hors AOC selon l’attestation INAO (terre nue)";
    else if(p.vigne) cat = "vigne non évaluée au barème des vignes (terre nue)";
    else if(n.some((x) => NATURE_TERRE.test(x))) cat = "terre";
    else if(n.some((x) => NATURE_PRE.test(x))) cat = n.some((x) => NATURE_PACAGE.test(x)) && !n.some((x) => NATURE_PRE.test(x) && !NATURE_PACAGE.test(x)) ? "pré (pacage ou pâtis)" : "pré";
    if(!cat){ const k = (p.natures || []).map((x) => String(x).trim()).join("/") || "nature inconnue"; nonCouvertes.set(k, (nonCouvertes.get(k) || 0) + 1); return; }
    const dep = p.ref.slice(0, 2), f = fourchette("libres", dep, p.ref.slice(0, 5));
    if(!f){ nonCouvertes.set("département sans valeur au tableau 1", (nonCouvertes.get("département sans valeur au tableau 1") || 0) + 1); return; }
    const base = p.contenance_m2 || 0;
    lignes.push({ref: p.ref, commune: p.commune || "", cle: p.ref.slice(0, 5), cat, base, mini: f.mini, maxi: f.maxi, portee: f.portee, table: "tableau 1 (libres)", bas: Math.round(base / 10000 * f.mini), haut: Math.round(base / 10000 * f.maxi), detenue: true});
  });
  (ETAT.louees || []).forEach((x) => {
    const dep = x.ref.slice(0, 2), cle = x.ref.slice(0, 5); let f = fourchette("louees", dep, cle), table = "tableau 2 (louées)";
    if(!f){ f = fourchette("libres", dep, cle); table = "tableau 1 (libres), pas de valeur au tableau 2 dans ce département"; }
    if(!f) return;
    const base = x.contenance_m2 || 0;
    lignes.push({ref: x.ref, commune: x.commune || "", cle, cat: "supposée louée (non détenue)", base, mini: f.mini, maxi: f.maxi, portee: f.portee, table, bas: Math.round(base / 10000 * f.mini), haut: Math.round(base / 10000 * f.maxi), detenue: false});
  });
  lignes.sort((a, b) => (b.detenue - a.detenue) || a.ref.localeCompare(b.ref));
  const somme = (l, k) => l.reduce((n, x) => n + x[k], 0), det = lignes.filter((x) => x.detenue), lou = lignes.filter((x) => !x.detenue);
  /* sélecteurs : une ligne par commune concernée, régions agricoles du département au tableau 1 */
  const communes = new Map(); lignes.forEach((x) => { if(!communes.has(x.cle)) communes.set(x.cle, x.commune || x.cle); });
  $("choix-regions").innerHTML = [...communes].sort((a, b) => String(a[1]).localeCompare(String(b[1]))).map(([cle, nom]) => {
    const dep = cle.slice(0, 2), regions = T.libres.filter((x) => x[0] === dep && x[3] != null), choix = ETAT.regionsChoisies.get(cle) || "";
    return '<label class="petit" style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><span style="min-width:210px"><b>' + echap(nom) + "</b> — région agricole</span>"
      + '<select data-commune="' + cle + '"><option value="">Département entier (' + dep + ")</option>" + regions.map((r) => '<option value="' + echap(r[1]) + '"' + (r[1] === choix ? " selected" : "") + ">" + echap(r[1]) + " (" + nf.format(r[3]) + " à " + nf.format(r[4]) + " €/ha)</option>").join("") + "</select></label>"; }).join("");
  $("choix-regions").querySelectorAll("select").forEach((sel) => sel.addEventListener("change", () => {
    if(sel.value) ETAT.regionsChoisies.set(sel.dataset.commune, sel.value); else ETAT.regionsChoisies.delete(sel.dataset.commune);
    valoriserTerres(); }));
  ETAT.terres = {lignes, nonCouvertes, choix: [...communes].map(([cle, nom]) => ({commune: nom, region: ETAT.regionsChoisies.get(cle) || "département entier"})), bareme: {titre: T.titre, texte: T.texte, sources: T.sources},
    detenues: {n: det.length, surf: somme(det, "base"), bas: somme(det, "bas"), haut: somme(det, "haut")},
    louees: {n: lou.length, surf: somme(lou, "base"), bas: somme(lou, "bas"), haut: somme(lou, "haut")}};
  const D = ETAT.terres.detenues, Lo = ETAT.terres.louees, eur = (v) => nf.format(v) + " €";
  $("chiffres-terres").innerHTML = chiffre(eur(D.bas) + " à " + eur(D.haut), "parcelles détenues au barème des terres (" + D.n + ", " + ha(D.surf) + " ha)")
    + chiffre(eur(Lo.bas) + " à " + eur(Lo.haut), "supposées louées, pour information (" + Lo.n + ", " + ha(Lo.surf) + " ha)");
  $("t-terres").tBodies[0].innerHTML = lignes.map((x) => '<tr><td class="ref">' + refHtml(x.ref) + "</td><td>" + echap(x.commune) + "</td><td>" + echap(x.cat) + '</td><td class="n">' + nf.format(x.base) + '</td><td class="n" title="' + echap(x.table + " — " + x.portee) + '">' + nf.format(x.mini) + " à " + nf.format(x.maxi) + (x.table.includes("pas de valeur") ? " *" : "") + '</td><td class="n">' + nf.format(x.bas) + '</td><td class="n">' + nf.format(x.haut) + "</td></tr>").join("")
    || '<tr><td colspan="7" class="aide">Aucune parcelle à évaluer au barème des terres.</td></tr>';
  const notes = [];
  if(lignes.some((x) => x.table.includes("pas de valeur"))) notes.push("* Département absent du tableau 2 (terres louées) : fourchette du tableau 1 (terres libres) retenue ; une terre louée se vend en principe en dessous.");
  if(nonCouvertes.size) notes.push("Parcelles détenues non couvertes par ce barème (sols, bois, landes, jardins…) : " + [...nonCouvertes].map(([k, n]) => k + " (" + n + ")").join(", ") + ".");
  notes.push("Le barème vise les terres d’au moins 70 ares (tableau 1) ; pour une petite parcelle il n’est qu’un ordre de grandeur. " + T.texte + " ; " + T.sources + ".");
  $("aide-terres").textContent = notes.join(" ");
  const vieux = $("chiffre-terres"); if(vieux) vieux.remove();
  $("chiffres-synthese").insertAdjacentHTML("beforeend", '<div class="chiffre" id="chiffre-terres"><b>' + nf.format(Math.round(D.bas / 1000)) + " à " + nf.format(Math.round(D.haut / 1000)) + " k€</b><span>terres détenues au barème des terres</span></div>");
}

/* ---------- envoi 6 (30/11/2026) : remontée vers la société mère et organigramme reconstitué ---------- */
const VITICOLE = /^(01\.21|11\.02)/;
async function groupe(){
  etat("etat-groupe", "Recherche du groupe dans l’annuaire des entreprises…");
  try{
    const r = await fetch("/api/groupe?siren=" + encodeURIComponent(ETAT.societe.siren));
    const d = await r.json(); if(!r.ok) throw new Error(d.erreur || "erreur " + r.status);
    ETAT.groupe = d;
  }catch(x){ etat("etat-groupe", "Groupe indisponible : " + (x.message || x), true); $("n-groupe").textContent = "!"; return; }
  const d = ETAT.groupe, lien = (s) => '<a href="https://annuaire-entreprises.data.gouv.fr/entreprise/' + s + '" target="_blank" rel="noopener" class="ref">' + s + "</a>";
  const viti = (ape) => ape && VITICOLE.test(ape) ? ' <span class="ecart">viticole</span>' : "";
  $("t-chaine").tBodies[0].innerHTML = d.chaine.map((m) => '<tr><td class="n">' + m.niveau + "</td><td>" + echap(m.denomination) + (m.niveau ? "" : " <b>(société auditée)</b>") + (m.active === false ? ' <span class="ecart">fermée</span>' : "") + viti(m.ape)
    + "</td><td>" + lien(m.siren) + "</td><td>" + echap(m.qualite_envers_le_niveau_inferieur || "—") + ((m.autres_dirigeants_morales || []).length ? '<br><span class="aide">autres dirigeants personnes morales : ' + m.autres_dirigeants_morales.map((o) => echap(o.denomination || o.siren)).join(", ") + "</span>" : "")
    + "</td><td>" + echap(m.siege || "") + "</td></tr>").join("");
  $("t-filiales").tBodies[0].innerHTML = d.filiales.map((f) => "<tr><td>" + echap(f.denomination) + (f.active === false ? ' <span class="ecart">fermée</span>' : "") + "</td><td>" + lien(f.siren) + "</td><td>"
    + f.dirigee_par.map((x) => echap(x.denomination) + (x.qualite ? " (" + echap(x.qualite) + ")" : "")).join("<br>") + "</td><td>" + echap(f.siege || "") + "</td><td>" + echap(f.ape || "") + viti(f.ape) + "</td></tr>").join("")
    || '<tr><td colspan="5" class="aide">Aucune autre société dirigée par les sociétés de la chaîne.</td></tr>';
  const nb = d.chaine.length - 1 + d.filiales.length;
  $("n-groupe").textContent = nb;
  etat("etat-groupe", d.chaine.length > 1 ? "Société de tête apparente : " + d.chaine[d.chaine.length - 1].denomination + " (" + (d.chaine.length - 1) + " niveau" + (d.chaine.length > 2 ? "x" : "") + " au-dessus)." : "Aucun dirigeant personne morale : pas de société mère apparente dans l’annuaire.");
  piecesAReclamer();
}

/* ---------- envoi 14 (01/12/2026) : actes et comptes annuels au RNE (INPI) ----------
   Société auditée, chaîne de contrôle apparente et sociétés dirigées (20 au plus), deux à la fois.
   Les statuts sont repérés dans la nature de l'acte (« Statuts », « Statuts mis à jour », « Statuts constitutifs »…). */
const dateFrRne = (d) => d ? d.slice(8, 10) + "/" + d.slice(5, 7) + "/" + d.slice(0, 4) : "—";
const estStatuts = (a) => a.natures.concat(a.libelle || []).some((n) => /statuts/i.test(n));   /* 01/12 : les dépôts récents n'ont qu'un libellé (« Copie des statuts mis à jour ») */
async function rne(){
  const G = ETAT.groupe, vus = new Set(), liste = [];
  const ajouter = (siren, denomination, role) => { if(siren && !vus.has(siren)){ vus.add(siren); liste.push({siren, denomination, role}); } };
  ajouter(ETAT.societe.siren, ETAT.societe.denomination, "société auditée");
  if(G){ G.chaine.slice(1).forEach((m) => ajouter(m.siren, m.denomination, "chaîne de contrôle, niveau " + m.niveau));
    G.filiales.forEach((f) => ajouter(f.siren, f.denomination, "dirigée par la chaîne")); }
  const lot = liste.slice(0, 20), resultats = new Map(); let fait = 0;
  const file = lot.slice();
  const ouvrier = async () => { while(file.length){ const x = file.shift();
    etat("etat-rne", "Registre national des entreprises : " + fait + " / " + lot.length + " sociétés…");
    try{ const r = await fetch("/api/rne?siren=" + x.siren); const d = await r.json(); if(!r.ok) throw new Error(d.erreur || "erreur " + r.status);
      resultats.set(x.siren, {...x, actes: d.actes || [], bilans: d.bilans || []}); }
    catch(e){ resultats.set(x.siren, {...x, erreur: e.message || String(e)}); }
    fait++; } };
  await Promise.all([ouvrier(), ouvrier()]);
  const lignes = lot.map((x) => resultats.get(x.siren));
  lignes.forEach((x) => { if(!x.erreur){ const st = x.actes.filter(estStatuts); x.statuts = st[0] || null; x.compte = x.bilans[0] || null; } });
  ETAT.rne = {lignes, nonTraitees: liste.length - lot.length};
  const pdf = (sorte, id, nom) => '<a class="pdf" href="/api/rne?' + sorte + "=" + encodeURIComponent(id) + "&nom=" + encodeURIComponent(nom) + '">PDF</a>';
  const nomFichier = (x, t) => (x.denomination || x.siren).replace(/[^A-Za-z0-9]+/g, "_").slice(0, 40) + "_" + t;
  $("t-rne").tBodies[0].innerHTML = lignes.map((x) => "<tr><td>" + echap(x.denomination || "") + '<br><span class="aide">' + echap(x.role) + "</span></td><td class=\"ref\">" + echap(x.siren) + "</td>"
    + (x.erreur ? '<td colspan="3" class="ecart">' + echap(x.erreur) + "</td>"
      : "<td>" + (x.statuts ? dateFrRne(x.statuts.depose_le) + " " + pdf("acte", x.statuts.id, nomFichier(x, "statuts_" + (x.statuts.depose_le || ""))) : '<span class="ecart">aucuns statuts déposés</span>') + '</td><td class="n">' + x.actes.length + "</td><td>"
        + (x.compte ? dateFrRne(x.compte.cloture) + (x.compte.type ? " (" + echap(x.compte.type) + ")" : "") + " " + pdf("bilan", x.compte.id, nomFichier(x, "comptes_" + (x.compte.cloture || ""))) : '<span class="aide">aucun compte déposé</span>') + "</td>") + "</tr>").join("");
  $("detail-rne").innerHTML = lignes.filter((x) => !x.erreur && (x.actes.length || x.bilans.length)).map((x) => '<details class="rne"><summary>' + echap(x.denomination || x.siren) + " <span>" + x.actes.length + " acte" + (x.actes.length > 1 ? "s" : "") + ", " + x.bilans.length + " compte" + (x.bilans.length > 1 ? "s" : "") + " annuel" + (x.bilans.length > 1 ? "s" : "") + "</span></summary>"
    + (x.actes.length ? '<div class="defile"><table style="min-width:560px"><thead><tr><th>Déposé le</th><th>Nature</th><th>Décision</th><th></th></tr></thead><tbody>' + x.actes.map((a) => "<tr><td>" + dateFrRne(a.depose_le) + "</td><td>" + echap(a.natures.join(" ; ") || a.libelle || "—") + "</td><td>" + echap(a.decisions.join(" ; ")) + "</td><td>" + pdf("acte", a.id, nomFichier(x, "acte_" + (a.depose_le || ""))) + "</td></tr>").join("") + "</tbody></table></div>" : "")
    + (x.bilans.length ? '<div class="defile"><table style="min-width:560px"><thead><tr><th>Clôture</th><th>Déposés le</th><th>Comptes</th><th></th></tr></thead><tbody>' + x.bilans.map((b) => "<tr><td>" + dateFrRne(b.cloture) + "</td><td>" + dateFrRne(b.depose_le) + "</td><td>" + echap(b.type || "") + "</td><td>" + pdf("bilan", b.id, nomFichier(x, "comptes_" + (b.cloture || ""))) + "</td></tr>").join("") + "</tbody></table></div>" : "")
    + "</details>").join("");
  const echecs = lignes.filter((x) => x.erreur).length;
  etat("etat-rne", lignes.length - echecs + " société" + (lignes.length - echecs > 1 ? "s" : "") + " interrogée" + (lignes.length - echecs > 1 ? "s" : "") + " au RNE." + (ETAT.rne.nonTraitees ? " " + ETAT.rne.nonTraitees + " société(s) au-delà de 20 non interrogée(s)." : "") + (echecs ? " " + echecs + " sans réponse : " + lignes.find((x) => x.erreur).erreur + "." : ""), echecs > 0);
  piecesAReclamer();
}

/* ---------- envoi 15 (01/12/2026) : marques déposées, base marques de l'INPI ----------
   Société auditée, chaîne de contrôle, sociétés dirigées : 10 au plus, une à la fois (quota de la passerelle INPI).
   Doublons (même ukey trouvée pour deux sociétés) rattachés à la première société qui l'a fait remonter. */
/* ---------- envoi 53 (04/12/2026, arbitrage JFD du 03/12) : SOCIÉTÉS LIÉES AU BODACC et ALERTE DE PÉRIMÈTRE ----------
   Repris de MARTEAU (api/liens.js), servi par /api/groupe?liens=SIREN. Pour les sociétés liées qui ont des parcelles,
   VITIS relève (10 au plus) combien sont en nature de vigne et combien sont sur les communes du portefeuille.
   Rappel dans le même bloc : les parcelles déclarées en propriété au CVI et absentes du fichier des propriétaires. */
async function liensBodacc(){
  ETAT.liens = null;
  etat("etat-liens", "Annonces du BODACC…");
  let d;
  try{ const r = await fetch("/api/groupe?liens=" + encodeURIComponent(ETAT.societe.siren)); d = await r.json(); if(!r.ok) throw new Error(d.erreur || "erreur " + r.status); }
  catch(x){ etat("etat-liens", "Sociétés liées indisponibles : " + (x.message || x), true); afficherLiens(); return; }
  const communes = new Set((ETAT.parcelles || []).map((p) => p.ref.slice(0, 5)));
  const aPeser = d.societes_liees.filter((l) => l.parcelles).slice(0, 10);
  let fait = 0;
  for(const l of aPeser){
    etat("etat-liens", "Parcelles des sociétés liées : " + fait + " / " + aPeser.length + "…");
    try{ const r = await fetch("/api/parcelles?siren=" + l.siren); const p = await r.json(); if(!r.ok) throw new Error(p.erreur || "erreur " + r.status);
      l.vignes = p.vignes; l.vigne_m2 = p.contenance_vigne_m2; l.memes = p.parcelles.filter((x) => communes.has(x.ref.slice(0, 5))).length;
      l.denomination = l.denomination || (p.societe || {}).denomination || null; }
    catch(e){ l.erreurParcelles = e.message || String(e); }
    fait++;
  }
  ETAT.liens = d; afficherLiens(); etat("etat-liens", "");
  piecesAReclamer();
}
function afficherLiens(){
  const d = ETAT.liens, R = ETAT.cviRapprochement;
  const cvi = R ? R.lignes.filter((x) => x.m.some((t) => /d[ée]clar[ée]e en propri[ée]t[ée] au CVI, absente/.test(t))).length : 0;
  if(!d){ $("t-liens").tBodies[0].innerHTML = '<tr><td colspan="6" class="aide">Non interrogé.</td></tr>'; return; }
  const alertes = d.societes_liees.filter((l) => l.parcelles);
  $("chiffres-liens").innerHTML = chiffre(nf.format(d.societes_liees.length), "société" + (d.societes_liees.length > 1 ? "s" : "") + " liée" + (d.societes_liees.length > 1 ? "s" : "") + " au BODACC")
    + chiffre(nf.format(alertes.length), "alerte" + (alertes.length > 1 ? "s" : "") + " de périmètre (parcelles à leur nom)")
    + (cvi ? chiffre(nf.format(cvi), "parcelle" + (cvi > 1 ? "s" : "") + " en propriété au CVI, absente" + (cvi > 1 ? "s" : "") + " du fichier des propriétaires") : "")
    + (d.procedure_collective ? chiffre(d.procedure_collective.en_cours ? "en cours" : "close", "procédure collective : " + d.procedure_collective.nature) : "");
  const roleLib = (l) => l.roles.length ? l.roles.join(", ") + " (à confirmer sur l’acte)" : "lien à qualifier";
  $("t-liens").tBodies[0].innerHTML = d.societes_liees.map((l) => "<tr><td>" + echap(l.denomination || "—") + '</td><td><a class="ref" href="https://annuaire-entreprises.data.gouv.fr/entreprise/' + l.siren + '" target="_blank" rel="noopener">' + l.siren + "</a></td><td>" + echap(roleLib(l))
    + '</td><td class="n">' + (l.parcelles == null ? "non interrogé" : nf.format(l.parcelles)) + (l.vignes != null ? '<br><span class="aide">dont ' + nf.format(l.vignes) + " en vigne, " + nf.format(l.memes) + " sur les communes du portefeuille</span>" : "")
    + "</td><td" + (l.parcelles ? ' class="ecart"' : "") + ">" + echap(l.motif || "—") + "</td><td>" + l.annonces.map((a) => '<a href="' + a.url + '" target="_blank" rel="noopener">' + dateCourte(a.date) + "</a> " + echap(a.famille)).join("<br>") + "</td></tr>").join("")
    || '<tr><td colspan="6" class="aide">Aucune autre société citée dans les ' + nf.format(d.annonces_lues) + " annonces du BODACC de la société.</td></tr>";
  const noms = d.denominations.map((x) => x.denomination);
  $("aide-liens").textContent = "Dénomination" + (noms.length > 1 ? "s" : "") + " sous laquelle" + (noms.length > 1 ? "s" : "") + " la société a publié : " + (noms.join(" ; ") || "—") + "." + (d.tronque ? " Annonces au-delà de 100 non lues (" + d.annonces_total + " au total)." : "")
    + (d.non_pesees ? " " + d.non_pesees + " société(s) liée(s) au-delà de 40 non interrogée(s) au fichier des propriétaires." : "")
    + (d.procedure_collective ? " Procédure collective : " + d.procedure_collective.nature + " (" + dateCourte(d.procedure_collective.date) + ", " + (d.procedure_collective.tribunal || "tribunal non indiqué") + ")." : "") + " Source : " + d.source + ".";
}
async function marques(){
  const G = ETAT.groupe, vus = new Set(), liste = [];
  const ajouter = (siren, denomination, role) => { if(siren && !vus.has(siren)){ vus.add(siren); liste.push({siren, denomination, role}); } };
  ajouter(ETAT.societe.siren, ETAT.societe.denomination, "société auditée");
  if(G){ G.chaine.slice(1).forEach((m) => ajouter(m.siren, m.denomination, "chaîne de contrôle")); G.filiales.forEach((f) => ajouter(f.siren, f.denomination, "dirigée par la chaîne")); }
  const lot = liste.slice(0, 10), toutes = [], modeles = [], dejaVues = new Set(), erreurs = [];
  for(let i = 0; i < lot.length; i++){
    const x = lot[i];
    etat("etat-marques", "Marques à l’INPI : " + i + " / " + lot.length + " sociétés…");
    try{ const r = await fetch("/api/marques", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({siren: x.siren, denomination: x.denomination})});
      const d = await r.json(); if(!r.ok) throw new Error(d.erreur || "erreur " + r.status);
      (d.marques || []).forEach((m) => { const k = m.ukey || m.office + m.numero; if(dejaVues.has(k)) return; dejaVues.add(k); toutes.push({...m, societe: x.denomination || x.siren, role: x.role}); });
      if(d.tronque) erreurs.push((x.denomination || x.siren) + " : plus de 200 marques, liste tronquée");
    }catch(e){ erreurs.push((x.denomination || x.siren) + " : " + (e.message || e)); }
    try{ const r = await fetch("/api/marques", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({siren: x.siren, denomination: x.denomination, base: "modeles"})});
      const d = await r.json(); if(!r.ok) throw new Error(d.erreur || "erreur " + r.status);
      (d.modeles || []).forEach((m) => { const k = "DM" + (m.ukey || m.numero + "-" + m.reference); if(dejaVues.has(k)) return; dejaVues.add(k); modeles.push({...m, societe: x.denomination || x.siren}); });
    }catch(e){ erreurs.push((x.denomination || x.siren) + " (dessins et modèles) : " + (e.message || e)); }
  }
  const ordre = (m) => m.en_vigueur === true ? 0 : m.en_vigueur === null ? 1 : 2;
  toutes.sort((a, b) => ordre(a) - ordre(b) || a.marque.localeCompare(b.marque));
  const vigueur = toutes.filter((m) => m.en_vigueur === true);
  modeles.sort((a, b) => ordre(a) - ordre(b) || String(a.numero).localeCompare(String(b.numero)) || String(a.reference).localeCompare(String(b.reference)));
  ETAT.marques = {toutes, vigueur, modeles, modelesVigueur: modeles.filter((m) => m.en_vigueur === true), erreurs, nonTraitees: liste.length - lot.length};
  $("chiffres-marques").innerHTML = chiffre(nf.format(vigueur.length), "marques en vigueur") + chiffre(nf.format(toutes.length - vigueur.length), "éteintes ou à vérifier") + chiffre(["FR", "EU", "WO"].filter((o) => vigueur.some((m) => m.office === o)).join(", ") || "—", "offices (en vigueur)") + chiffre(nf.format(ETAT.marques.modelesVigueur.length), "dessins et modèles en vigueur");
  $("t-modeles").tBodies[0].innerHTML = modeles.map((m) => "<tr" + (m.en_vigueur === false ? ' style="opacity:.6"' : "") + ">" + imageModele(m) + "<td>" + echap(m.objet) + "</td><td>" + echap(m.office) + '</td><td class="ref">' + echap(m.numero) + "</td><td>" + echap(m.reference) + "</td><td>" + echap(m.classes) + "</td><td>" + echap(m.statut || "à vérifier") + "</td><td>" + echap(m.deposant) + "</td><td>" + echap(m.societe) + "</td></tr>").join("") || '<tr><td colspan="9" class="aide">Aucun dessin ni modèle trouvé pour les sociétés interrogées.</td></tr>';
  sonderVues();
  const ligne = (m) => "<tr" + (m.en_vigueur === false ? ' style="opacity:.6"' : "") + "><td>" + (m.notice ? '<a href="' + echap(m.notice) + '" target="_blank" rel="noopener">' + echap(m.marque) + "</a>" : echap(m.marque)) + "</td><td>" + echap(m.office) + '</td><td class="ref">' + echap(m.numero) + "</td><td" + (m.en_vigueur === false ? ' class="aide"' : "") + ">" + echap(m.statut || "—") + "</td><td>" + echap(m.classes || "") + "</td><td>" + echap(m.deposant) + "</td><td>" + echap(m.societe) + (m.trouvee_par === "SIREN" ? ' <span class="aide">(SIREN)</span>' : "") + "</td></tr>";
  $("t-marques").tBodies[0].innerHTML = toutes.map(ligne).join("") || '<tr><td colspan="7" class="aide">Aucune marque trouvée pour les sociétés interrogées.</td></tr>';
  etat("etat-marques", lot.length + " société" + (lot.length > 1 ? "s" : "") + " interrogée" + (lot.length > 1 ? "s" : "") + " à l’INPI." + (ETAT.marques.nonTraitees ? " " + ETAT.marques.nonTraitees + " société(s) au-delà de 10 non interrogée(s)." : "") + (erreurs.length ? " " + erreurs.join(" ; ") + "." : ""), erreurs.length > 0);
  piecesAReclamer();
}

/* ---------- envoi 30 (01/12/2026) : ventes enregistrées (DVF), second rang ----------
   Une commune par appel (/api/dvf), deux à la fois. Historique : mutations portant sur une parcelle détenue. Comparables :
   « vignes nues » = vente (nature « Vente »), sans local, toutes les parcelles en nature de vigne, au moins 10 ares, prix > 0 ;
   prix à l'hectare = valeur foncière / surface des parcelles. Une mutation présente dans plusieurs communes interrogées
   (même identifiant) est réunie avant calcul. Médiane, plus bas et plus haut par commune ; aucune moyenne. */
function mediane(t){ const a = t.slice().sort((x, y) => x - y), n = a.length; return n ? (n % 2 ? a[(n - 1) / 2] : (a[n / 2 - 1] + a[n / 2]) / 2) : null; }
async function ventesDvf(){
  const P = ETAT.parcelles || []; if(!P.length) return;
  const parCommune = new Map(); P.forEach((p) => { const c = p.ref.slice(0, 5); (parCommune.get(c) || parCommune.set(c, []).get(c)).push(p.ref); });
  const noms = new Map(P.map((p) => [p.ref.slice(0, 5), p.commune || p.ref.slice(0, 5)]));
  const file = [...parCommune], reponses = [], echecs = []; let fait = 0;
  const ouvrier = async () => { while(file.length){ const [c, refs] = file.shift();
    etat("etat-dvf", "Ventes enregistrées (DVF) : " + fait + " / " + parCommune.size + " commune(s)…");
    try{ const r = await fetch("/api/dvf", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({commune: c, parcelles: refs})});
      const d = await r.json(); if(!r.ok) throw new Error(d.erreur || "erreur " + r.status); reponses.push(d); if((d.erreurs || []).length) echecs.push(noms.get(c) + " : " + d.erreurs.join(" ; ")); }
    catch(x){ echecs.push(noms.get(c) + " : " + (x.message || x)); }
    fait++; } };
  await Promise.all([ouvrier(), ouvrier()]);
  /* réunion des mutations par identifiant */
  const muts = new Map();
  reponses.forEach((d) => d.mutations.forEach((m) => { const e = muts.get(m.id);
    if(!e) muts.set(m.id, Object.assign({}, m, {communes: new Set([d.commune]), parcelles: m.parcelles.slice(), locaux: m.locaux.slice(), concerne: m.concerne.slice()}));
    else { e.communes.add(d.commune); e.parcelles.push(...m.parcelles); e.locaux.push(...m.locaux); e.concerne.push(...m.concerne); } }));
  const ventes = [], historique = [];
  muts.forEach((m) => {
    const m2 = m.parcelles.reduce((s, x) => s + (x.m2 || 0), 0), vigneM2 = m.parcelles.filter((x) => x.vigne).reduce((s, x) => s + (x.m2 || 0), 0);
    const contenu = [vigneM2 ? ha(vigneM2) + " ha de vigne" : "", m2 - vigneM2 > 0 ? ha(m2 - vigneM2) + " ha d’autres natures" : "", m.locaux.length ? m.locaux.length + " local" + (m.locaux.length > 1 ? "aux" : "") + " (" + [...new Set(m.locaux.map((l) => l.type))].join(", ") + ")" : ""].filter(Boolean).join(", ");
    if(m.concerne.length) historique.push({date: m.date, nature: m.nature, valeur: m.valeur, nb: new Set(m.parcelles.map((x) => x.ref)).size, refs: [...new Set(m.concerne)].sort(), contenu});
    const nue = /^vente$/i.test(m.nature) && !m.locaux.length && m.parcelles.length && m.parcelles.every((x) => x.vigne) && m2 >= 1000 && m.valeur > 0;
    if(nue) ventes.push({date: m.date, communes: [...m.communes], nb: new Set(m.parcelles.map((x) => x.ref)).size, m2, valeur: m.valeur, ha: m.valeur / (m2 / 1e4),
      obs: [m.concerne.length ? "porte sur des parcelles de la société" : "", m.communes.size > 1 ? "plusieurs communes" : "", m.dispositions > 1 ? m.dispositions + " dispositions" : ""].filter(Boolean).join(" ; ")});
  });
  ventes.sort((a, b) => b.date.localeCompare(a.date)); historique.sort((a, b) => b.date.localeCompare(a.date));
  const communes = new Map();
  ventes.forEach((v) => { const c = v.communes[0], e = communes.get(c) || {nom: noms.get(c) || c, n: 0, m2: 0, prix: []}; e.n++; e.m2 += v.m2; e.prix.push(v.ha); communes.set(c, e); });
  const stats = [...communes].map(([c, e]) => ({c, nom: e.nom, n: e.n, m2: e.m2, bas: Math.min(...e.prix), med: mediane(e.prix), haut: Math.max(...e.prix)})).sort((a, b) => b.n - a.n);
  const annees = new Map(); reponses.forEach((d) => d.annees.forEach((a) => annees.set(a.annee, a.libelle)));
  ETAT.dvf = {ventes, historique, stats, communes: parCommune.size, repondues: reponses.length, echecs, periode: [...annees.values()].sort()};
  const eur = (x) => nf.format(Math.round(x));
  $("chiffres-dvf").innerHTML = chiffre(nf.format(reponses.length) + " / " + nf.format(parCommune.size), "communes interrogées") + chiffre(nf.format(ventes.length), "ventes de vignes nues") + chiffre(nf.format(historique.length), "mutations portant sur des parcelles de la société");
  $("t-dvf-communes").tBodies[0].innerHTML = stats.map((x) => "<tr><td>" + echap(x.nom) + '</td><td class="n">' + x.n + '</td><td class="n">' + ha(x.m2) + '</td><td class="n">' + eur(x.bas) + '</td><td class="n">' + eur(x.med) + '</td><td class="n">' + eur(x.haut) + "</td></tr>").join("")
    || '<tr><td colspan="6" class="aide">Aucune vente de vignes nues dans les communes du portefeuille sur la période.</td></tr>';
  $("t-dvf-ventes").tBodies[0].innerHTML = ventes.map((v) => "<tr><td>" + dateFr(v.date) + "</td><td>" + echap(v.communes.map((c) => noms.get(c) || c).join(", ")) + '</td><td class="n">' + v.nb + '</td><td class="n">' + ha(v.m2) + '</td><td class="n">' + eur(v.valeur) + '</td><td class="n">' + eur(v.ha) + "</td><td>" + echap(v.obs) + "</td></tr>").join("")
    || '<tr><td colspan="7" class="aide">Aucune.</td></tr>';
  $("t-dvf-historique").tBodies[0].innerHTML = historique.map((h) => "<tr><td>" + dateFr(h.date) + "</td><td>" + echap(h.nature) + '</td><td class="n">' + (h.valeur != null ? eur(h.valeur) : "—") + '</td><td class="n">' + h.nb + '</td><td class="ref liste">' + echap(h.refs.join(", ")) + "</td><td>" + echap(h.contenu) + "</td></tr>").join("")
    || '<tr><td colspan="6" class="aide">Aucune mutation publiée sur les parcelles de la société depuis juillet 2021.</td></tr>';
  $("aide-dvf").textContent = "Période couverte : " + (ETAT.dvf.periode.join(", ") || "—") + ". Source : demandes de valeurs foncières (DGFiP), jeu « DVF géolocalisées » (Etalab, data.gouv.fr), Licence ouverte 2.0 ; données sans nom, réidentification des personnes interdite par les conditions d’utilisation de la DGFiP. Prix à l’hectare : valeur foncière rapportée à la surface des parcelles de la vente.";
  etat("etat-dvf", echecs.length ? "Réponse incomplète : " + echecs.join(" ; ") : "", echecs.length > 0);
}

/* ---------- envoi 12 (30/11/2026) : urbanisme par URBA ----------
   Toutes les parcelles analysées, lots de 40, deux lots à la fois. À regarder : parcelle en vigne hors zone agricole
   (zone dont le code ne commence pas par A), toute parcelle en zone d'urbanisation (U, AU), ZAC, servitude ou prescription. */
const PROTEGE_VIGNE = /vigne|vignoble|viticole|\bAOC\b|\bAOP\b|appellation|terroir/i;
async function urbanisme(){
  /* envoi 139 (07/12/2026, JFD : « ok » pour accélérer l'urbanisme, devenu l'étape la plus lente : 27 s sur Lascombes) : lots de 20
     parcelles voisines (triées par référence) au lieu de 40, CINQ à la fois au lieu de deux, comme les protections (envoi 137) */
  const refs = [...ETAT.resultats.keys()].sort();
  if(!refs.length) return;
  const lots = []; for(let i = 0; i < refs.length; i += 20) lots.push(refs.slice(i, i + 20));
  const releve = new Map(); let fait = 0, echecs = 0;
  const ouvrier = async () => { while(lots.length){ const lot = lots.shift();
    etat("etat-urbanisme", "Urbanisme par URBA : " + fait + " / " + refs.length + " parcelles…");
    try{ const r = await fetch("/api/urbanisme", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({parcelles: lot})});
      const d = await r.json(); if(!r.ok) throw new Error(d.erreur || "erreur " + r.status);
      Object.entries(d.parcelles || {}).forEach(([ref, x]) => releve.set(ref, x));
    }catch(x){ lot.forEach((ref) => releve.set(ref, {statut: "erreur", raison: x.message || String(x)})); echecs += lot.length; }
    fait += lot.length; } };
  await Promise.all([ouvrier(), ouvrier(), ouvrier(), ouvrier(), ouvrier()]);
  const parRef = new Map(ETAT.parcelles.map((p) => [p.ref, p])), zones = new Map(), lignes = [], memoire = [], libMemoire = new Set();
  let docs = new Set(), rnu = 0;
  releve.forEach((x, ref) => {
    const p = parRef.get(ref) || {}, m = [];
    if(x.statut !== "ok"){ m.push(x.statut === "introuvable" ? "parcelle absente du cadastre en ligne" : "relevé impossible : " + (x.raison || "erreur")); }
    else {
      (x.documents || []).forEach((d) => docs.add([d.type, d.nom].filter(Boolean).join(" ")));
      if(x.rnu) rnu++;
      const z = (x.zones || [])[0];
      (x.zones || []).forEach((z) => { const k = z.libelle || "?"; const e = zones.get(k) || {libelong: z.libelong || "", n: 0, vigne: 0}; e.n++; if(p.vigne) e.vigne++; zones.set(k, e); });
      const code = z ? String(z.libelle || "").toUpperCase().trim() : "";
      /* envoi 37 (03/12/2026) : parcelle à cheval sur plusieurs zones — « en partie hors zone agricole » dès que l'une est agricole */
      const zonesLib = [...new Set((x.zones || []).map((y) => String(y.libelle || "").trim()).filter(Boolean))], agricole = (c) => /^A(?!U)/i.test(c);
      const horsA = zonesLib.filter((c) => !agricole(c));
      if(p.vigne && horsA.length) m.push("parcelle en vigne " + (horsA.length < zonesLib.length ? "en partie " : "") + "hors zone agricole (" + horsA.join(", ") + ")");
      if(z && /^(U|AU|\dAU)/.test(code) && !p.vigne) m.push("zone d’urbanisation (" + code + ")");
      if((x.zac || []).length) m.push("zone d’aménagement concerté");
      if((x.servitudes || []).length) m.push((x.servitudes.length > 1 ? x.servitudes.length + " servitudes" : "servitude") + " d’utilité publique");
      /* envoi 36 (03/12/2026, essai Lascombes : 74 parcelles sur 75 signalées pour « AOC : MARGAUX ; Terrains en vignes ») :
         une prescription qui PROTÈGE la vigne ou l'appellation est la situation normale d'un vignoble : affichée pour mémoire,
         non comptée à regarder. Toute autre prescription (espace boisé classé, élément de paysage…) reste à regarder. */
      const presc = x.prescriptions || [], autres = presc.filter((t) => !PROTEGE_VIGNE.test(String(t)));
      if(autres.length) m.push("prescription" + (autres.length > 1 ? "s" : ""));
      else if(presc.length){ presc.forEach((t) => libMemoire.add(String(t))); if(!m.length && !(x.zac || []).length && !(x.servitudes || []).length && !x.partiel)
        memoire.push({ref, commune: p.commune || x.commune || "", document: x.rnu ? "règlement national" : (x.documents || []).map((d) => d.type).filter(Boolean).join(", ") || "—",
          zone: (x.zones || []).map((z) => z.libelle).join(", ") || "—", sp: presc.join(" ; "), m: []}); }
      if(x.partiel) m.push("relevé partiel");
    }
    if(m.length) lignes.push({ref, commune: p.commune || x.commune || "", document: x.rnu ? "règlement national" : (x.documents || []).map((d) => d.type).filter(Boolean).join(", ") || "—",
      zone: (x.zones || []).map((z) => z.libelle).join(", ") || "—",
      sp: (x.servitudes || []).map((s) => s.categorie + (s.libelle ? " " + s.libelle : "")).concat(x.prescriptions || []).join(" ; ") || "—", m});
  });
  lignes.sort((a, b) => a.ref.localeCompare(b.ref));
  memoire.sort((a, b) => a.ref.localeCompare(b.ref));
  ETAT.urba = {releve, zones, lignes, docs: [...docs], rnu, echecs, memoire, libMemoire: [...libMemoire]};
  $("chiffres-urbanisme").innerHTML = chiffre(nf.format(releve.size - echecs), "parcelles relevées") + chiffre(nf.format(zones.size), "zones rencontrées") + chiffre(nf.format(lignes.length), "parcelles à regarder")
    + (memoire.length ? chiffre(nf.format(memoire.length), "parcelles sous prescription de protection du vignoble (pour mémoire)") : "");
  $("t-zones").tBodies[0].innerHTML = [...zones].sort((a, b) => b[1].n - a[1].n).map(([k, e]) => "<tr><td>" + echap(k) + "</td><td>" + echap(e.libelong) + '</td><td class="n">' + e.n + '</td><td class="n">' + e.vigne + "</td></tr>").join("")
    || '<tr><td colspan="4" class="aide">Aucune zone relevée (document non numérisé au Géoportail, ou règlement national d’urbanisme).</td></tr>';
  $("t-urbanisme").tBodies[0].innerHTML = (lignes.map((x) => '<tr><td class="ref">' + refHtml(x.ref) + "</td><td>" + echap(x.commune) + "</td><td>" + echap(x.document) + "</td><td>" + echap(x.zone) + "</td><td>" + echap(x.sp) + '</td><td class="ecart">' + echap(x.m.join(" ; ")) + "</td></tr>").join("")
    || '<tr><td colspan="6" class="aide">Rien à regarder : parcelles en vigne en zone agricole, sans servitude ni autre prescription que la protection du vignoble.</td></tr>')
    + memoire.map((x) => '<tr style="opacity:.75"><td class="ref">' + refHtml(x.ref) + "</td><td>" + echap(x.commune) + "</td><td>" + echap(x.document) + "</td><td>" + echap(x.zone) + "</td><td>" + echap(x.sp) + '</td><td class="aide">pour mémoire : prescription de protection du vignoble</td></tr>').join("");
  $("n-urbanisme").textContent = lignes.length;
  etat("etat-urbanisme", (docs.size ? "Document" + (docs.size > 1 ? "s" : "") + " : " + [...docs].join(" ; ") + ". " : "") + (rnu ? rnu + " parcelle(s) sous règlement national d’urbanisme. " : "") + (echecs ? echecs + " parcelle(s) sans réponse d’URBA." : ""), echecs > 0);
  piecesAReclamer();
}

/* ---------- envoi 32 (02/12/2026) : accès et enclavement (second rang « servitudes et accès ») ----------
   /api/acces : pour chaque parcelle analysée, longueur de contour bordant l'espace non cadastré, un tiers ou une autre parcelle de
   la société. Îlots = parcelles de la société contiguës (union). Îlot « sans accès apparent » : bordure non cadastrée < 6 m ;
   « à vérifier » : îlot comprenant une parcelle détenue non analysée (sans dessin), ou parcelle sans réponse.
   Règles (code civil, art. 682 à 685-1, relues le 02/12/2026) : le propriétaire d'un fonds enclavé, sans issue ou avec une issue
   insuffisante sur la voie publique, peut réclamer un passage sur les fonds voisins moyennant indemnité (682) ; enclave née de la
   division d'un fonds : passage sur les terrains issus de la division (684) ; assiette et mode fixés par trente ans d'usage continu
   (685) ; extinction quand l'enclave cesse (685-1). */
const ACCES_MIN_M = 6;
async function acces(){
  const avec = [...ETAT.resultats.values()].filter((r) => r.geometrie);
  if(!avec.length){ etat("etat-acces", "Aucune parcelle dessinée : accès non examiné."); return; }
  const detenues = (ETAT.parcelles || []).map((p) => p.ref), lots = [];
  for(let i = 0; i < avec.length; i += 40) lots.push(avec.slice(i, i + 40).map((r) => ({ref: r.ref, geometrie: r.geometrie})));
  const res = new Map(); let fait = 0, echecs = 0;
  const ouvrier = async () => { while(lots.length){ const lot = lots.shift();
    etat("etat-acces", "Accès par le cadastre : " + fait + " / " + avec.length + " parcelles…");
    try{ const r = await fetch("/api/acces", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({parcelles: lot, detenues})});
      const d = await r.json(); if(!r.ok) throw new Error(d.erreur || "erreur " + r.status); d.resultats.forEach((x) => { res.set(x.ref, x); if(x.erreur) echecs++; }); }
    catch(x){ lot.forEach((p) => res.set(p.ref, {ref: p.ref, erreur: x.message || String(x)})); echecs += lot.length; }
    fait += lot.length; } };
  await Promise.all([ouvrier(), ouvrier()]);
  /* îlots : union des parcelles contiguës */
  const pere = new Map(), racine = (k) => { while(pere.get(k) !== k){ pere.set(k, pere.get(pere.get(k))); k = pere.get(k); } return k; };
  const ajoute = (k) => { if(!pere.has(k)) pere.set(k, k); }, unir = (a, b) => { ajoute(a); ajoute(b); const x = racine(a), y = racine(b); if(x !== y) pere.set(x, y); };
  res.forEach((x) => { ajoute(x.ref); (x.contigues || []).forEach((c) => unir(x.ref, c)); });
  const parRef = new Map((ETAT.parcelles || []).map((p) => [p.ref, p])), ilots = new Map();
  pere.forEach((_, k) => { const r = racine(k), e = ilots.get(r) || {refs: [], libre: 0, tiers: new Set(), nonVues: 0, erreurs: 0, m2: 0}; e.refs.push(k);
    const x = res.get(k); if(!x) e.nonVues++; else if(x.erreur) e.erreurs++; else { e.libre += x.non_cadastre_m || 0; (x.voisins_tiers || []).forEach((t) => e.tiers.add(t)); }
    e.m2 += (parRef.get(k) || {}).contenance_m2 || 0; ilots.set(r, e); });
  const lignes = [];
  ilots.forEach((e) => { if(e.libre >= ACCES_MIN_M) return;
    const constat = e.nonVues ? "à vérifier : " + e.nonVues + " parcelle(s) de l’îlot non analysée(s)" : e.erreurs ? "à vérifier : " + e.erreurs + " parcelle(s) sans réponse du cadastre" : "sans accès apparent à une voie : passage vraisemblable sur le fonds d’un voisin";
    const refs = e.refs.sort(), p0 = parRef.get(refs[0]) || {};
    lignes.push({refs, commune: p0.commune || "", m2: e.m2, libre: Math.round(e.libre), tiers: [...e.tiers].sort(), constat, sur: !e.nonVues && !e.erreurs}); });
  lignes.sort((a, b) => (b.sur - a.sur) || b.m2 - a.m2);
  ETAT.acces = {ilots: ilots.size, lignes, echecs, analysees: res.size};
  const sans = lignes.filter((x) => x.sur);
  $("chiffres-acces").innerHTML = chiffre(nf.format(ilots.size), "îlots de parcelles contiguës") + chiffre(nf.format(sans.length), "îlots sans accès apparent à une voie") + chiffre(nf.format(lignes.length - sans.length), "îlots à vérifier");
  $("t-acces").tBodies[0].innerHTML = lignes.map((x) => '<tr><td class="ref liste">' + echap(x.refs.join(", ")) + "</td><td>" + echap(x.commune) + '</td><td class="n">' + ha(x.m2) + '</td><td class="n">' + x.libre + ' m</td><td class="ref liste">' + echap(x.tiers.slice(0, 8).join(", ") + (x.tiers.length > 8 ? "…" : "")) + '</td><td class="' + (x.sur ? "ecart" : "") + '">' + echap(x.constat) + "</td></tr>").join("")
    || '<tr><td colspan="6" class="aide">Tous les îlots bordent l’espace non cadastré (voie ou chemin apparent).</td></tr>';
  $("aide-acces").textContent = "Code civil, art. 682 à 685-1 : le propriétaire d’un fonds sans issue, ou avec une issue insuffisante, sur la voie publique peut réclamer un passage sur les fonds voisins moyennant indemnité ; si l’enclave résulte de la division d’un fonds, le passage se prend sur les terrains issus de la division ; l’assiette et le mode du passage sont fixés par trente ans d’usage continu ; la servitude s’éteint quand l’enclave cesse. Source du plan : cadastre (API Carto, IGN).";
  const n = $("n-urbanisme"); if(n && /^\d+$/.test(n.textContent)) n.textContent = +n.textContent + sans.length;
  etat("etat-acces", echecs ? echecs + " parcelle(s) sans réponse du cadastre." : "", echecs > 0);
  piecesAReclamer();
}

/* ---------- envoi 8 (30/11/2026) : bâtiments et autorisations par TRAVAUX ----------
   Parcelles relevées d'office : celles dont une nature de culture est « sol » (bâti), 100 au plus.
   Les autres parcelles, sur demande (bouton). Lots de 20, deux lots à la fois. */
const estSol = (p) => (p.natures || []).some((n) => /^S$|^S\b|^sols?\b/i.test(String(n).trim()));
async function batiments(toutes){
  const deja = ETAT.batiments ? ETAT.batiments.releve : new Map();
  let liste = ETAT.parcelles.filter((p) => !deja.has(p.ref) && (toutes ? true : estSol(p)));
  const plafond = toutes ? 200 : 100, coupees = Math.max(0, liste.length - plafond); liste = liste.slice(0, plafond);
  $("b-batiments-tout").hidden = true;
  if(!liste.length && !deja.size){ etat("etat-batiments", "Aucune parcelle en nature de sol (bâti) parmi les parcelles détenues."); $("b-batiments-tout").hidden = false; $("n-batiments").textContent = "0"; return; }
  const lots = []; for(let i = 0; i < liste.length; i += 20) lots.push(liste.slice(i, i + 20).map((p) => p.ref));
  let fait = 0, echecs = 0;
  const releve = deja;
  const ouvrier = async () => { while(lots.length){ const lot = lots.shift();
    etat("etat-batiments", "Relevé des bâtiments par TRAVAUX : " + fait + " / " + liste.length + " parcelles…");
    try{ const r = await fetch("/api/batiments", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({parcelles: lot})});
      const d = await r.json(); if(!r.ok) throw new Error(d.erreur || "erreur " + r.status);
      Object.entries(d.parcelles || {}).forEach(([ref, x]) => releve.set(ref, x));
    }catch(x){ lot.forEach((ref) => releve.set(ref, {statut: "erreur", raison: x.message || String(x)})); echecs += lot.length; }
    fait += lot.length; } };
  await Promise.all([ouvrier(), ouvrier()]);
  ETAT.batiments = {releve};
  afficherBatiments();
  etat("etat-batiments", releve.size + " parcelle" + (releve.size > 1 ? "s" : "") + " relevée" + (releve.size > 1 ? "s" : "") + (echecs ? ", dont " + echecs + " sans réponse de TRAVAUX" : "") + (coupees ? " ; " + coupees + " parcelles au-delà du plafond non relevées" : "") + ".", echecs > 0);
  $("b-batiments-tout").hidden = !!toutes;
  piecesAReclamer();
}
function constatsBatiment(x){
  const m = [], e = x.emprises || {}, a = x.autorisations || [];
  if(x.statut === "erreur") m.push("relevé impossible : " + (x.raison || "erreur"));
  if(a.length) m.push("achèvement et conformité à réclamer pour " + a.length + " autorisation" + (a.length > 1 ? "s" : ""));
  if(e.bati && !a.length && x.statut === "ok") m.push("bâti sans autorisation relevée depuis 2013 : autorisations antérieures à réclamer");
  if(e.ecart_significatif) m.push("bâti IGN supérieur de plus de 5 % à l’emprise cadastrale" + (e.ecart != null ? " (+" + Math.round(e.ecart * 100) + " %)" : "") + " : construction ou extension non portée au cadastre ?");
  if(x.sitadel_partiel && x.sitadel_partiel.length) m.push("Sitadel incomplet (" + x.sitadel_partiel.join(", ") + ")");
  if(e.erreur) m.push(e.erreur);
  return m;
}
/* envoi 72 (05/12/2026, JFD « on regroupe les parcelles par autorisation ? ») : les parcelles qui partagent une
   autorisation (directement ou de proche en proche) forment UNE ligne : parcelles, emprises additionnées, autorisations
   sans doublon, une seule demande d'achèvement et de conformité par autorisation. Les parcelles sans autorisation
   gardent leur ligne. Remplace le renvoi « même autorisation que » de l'envoi 71. */
const cleAut = (a) => a.numero || JSON.stringify(a);
const libAut = (a) => [a.type, a.numero].filter(Boolean).join(" ") + (a.autorise_le ? " du " + a.autorise_le : "") + (a.etat ? ", " + a.etat : "") + (a.nature ? " (" + a.nature + ")" : "");
function groupesBatiments(lignes){
  const parent = new Map(lignes.map(([ref]) => [ref, ref]));
  const racine = (r) => { while(parent.get(r) !== r){ parent.set(r, parent.get(parent.get(r))); r = parent.get(r); } return r; };
  const premier = new Map();
  lignes.forEach(([ref, x]) => (x.autorisations || []).forEach((a) => { const k = cleAut(a);
    if(premier.has(k)){ const r1 = racine(premier.get(k)), r2 = racine(ref); if(r1 !== r2) parent.set(r2 < r1 ? r1 : r2, r2 < r1 ? r2 : r1); } else premier.set(k, ref); }));
  const G = new Map();
  lignes.forEach(([ref, x]) => { const r = racine(ref); if(!G.has(r)) G.set(r, []); G.get(r).push([ref, x]); });
  return [...G.values()].map((membres) => {
    const auts = [...new Map(membres.flatMap(([, x]) => x.autorisations || []).map((a) => [cleAut(a), a])).values()];
    const somme = (k) => { const v = membres.map(([, x]) => (x.emprises || {})[k]).filter((n) => n != null); return v.length ? v.reduce((t, n) => t + n, 0) : null; };
    const plusieurs = membres.length > 1, court = (r) => r.slice(8);
    const constats = [];
    if(auts.length) constats.push("achèvement et conformité à réclamer pour " + auts.length + " autorisation" + (auts.length > 1 ? "s" : "") + (plusieurs ? " (" + membres.length + " parcelles)" : ""));
    membres.forEach(([ref, x]) => constatsBatiment(x).filter((t) => !/^achèvement et conformité/.test(t)).forEach((t) => constats.push((plusieurs ? court(ref) + " : " : "") + t)));
    return {refs: membres.map(([r]) => r), x0: membres[0][1], auts, cadastre_m2: somme("cadastre_m2"), ign_m2: somme("ign_m2"), constats};
  });
}
function afficherBatiments(){
  const parRef = new Map(ETAT.parcelles.map((p) => [p.ref, p])), releve = ETAT.batiments ? ETAT.batiments.releve : new Map();
  const lignes = [...releve].filter(([, x]) => x.statut !== "ok" || (x.emprises && x.emprises.bati) || (x.autorisations || []).length).sort((a, b) => a[0].localeCompare(b[0]));
  const groupes = groupesBatiments(lignes);
  const communeDe = (g) => [...new Set(g.refs.map((r) => (parRef.get(r) || {}).commune || ""))].filter(Boolean).join(", ");
  $("t-batiments").tBodies[0].innerHTML = groupes.map((g) => {
    const aut = g.auts.map((a) => echap(libAut(a))).join("<br>") || "—";
    return '<tr><td class="ref">' + g.refs.map(refHtml).join("<br>") + "</td><td>" + echap(communeDe(g)) + '</td><td class="n">' + (g.cadastre_m2 != null ? nf.format(g.cadastre_m2) : "—") + '</td><td class="n">' + (g.ign_m2 != null ? nf.format(g.ign_m2) : "—") + "</td><td>" + aut + '</td><td class="' + (g.constats.length ? "ecart" : "") + '">' + g.constats.map(echap).join("<br>") + (g.constats.length ? "" : "—") + "</td></tr>"; }).join("")
    || '<tr><td colspan="6" class="aide">Aucun bâtiment ni autorisation relevé sur les parcelles examinées.</td></tr>';
  $("n-batiments").textContent = groupes.length;
  ETAT.batiments.lignes = groupes.map((g) => ({ref: g.refs.join(", "), refs: g.refs, commune: communeDe(g), cadastre_m2: g.cadastre_m2, ign_m2: g.ign_m2,
    autorisations: g.auts.map((a) => [a.type, a.numero].filter(Boolean).join(" ") + (a.autorise_le ? " du " + a.autorise_le : "") + (a.etat ? ", " + a.etat : "")), constats: g.constats}));
  ETAT.batiments.nbReleves = releve.size;
}
$("b-batiments-tout").addEventListener("click", () => batiments(true));

/* ---------- envoi 73 (05/12/2026, JFD « ok ça et tout le reste ») : HISTO branché comme dans MARTEAU ----------
   Appel d'office en fin d'analyse sur toutes les parcelles détenues : POST histo-sand /api/filiation, lots de 100, trois à la
   fois, par le relais de HISTO depuis l'envoi 75 (le jeton Google reste dans le relais). Jamais bloquant : sans accord ou sans HISTO,
   l'onglet le dit et propose la connexion. Voyant de la famille « Propriété et périmètre » (alerte 47, jaune et jamais plus)
   pour toute parcelle issue d'un mouvement cadastral dans les trente ans (premier niveau, comme MARTEAU), avec la phrase
   « vérifier que le titre la vise sous sa référence actuelle, l'état hypothécaire faisant foi ». Les besoins de HISTO
   (état hypothécaire, document d'arpentage) passent dans les pièces à réclamer. */
const LIB_MOTIF_HISTO = {"trentenaire": "trentenaire atteinte", "trentenaire-informatisation": "trentenaire (commune informatisée depuis plus de trente ans)",
  "aucun-mouvement-depuis-informatisation": "aucun mouvement depuis l’informatisation, il y a plus de trente ans", "arret-avant-30-ans": "filiation arrêtée avant trente ans",
  "aucun-mouvement": "aucun mouvement connu, informatisation de moins de trente ans", "commune-non-chargee": "commune non chargée dans HISTO", "introuvable": "parcelle introuvable au DFI"};
const refHistoVitis = (p) => ({insee: p.ref.slice(0, 5), prefixe: p.ref.slice(5, 8), section: p.ref.slice(8, 10), numero: p.ref.slice(10, 14), identifiant: p.ref});
/* envoi 75 (07/12/2026) : appel par le RELAIS de HISTO (même mécanique que SUIVI et ASSISTANT). Le relais, logé sur une adresse
   déjà autorisée chez Google, demande le jeton et interroge /api/filiation ; VITIS ne voit jamais le jeton. Cadre invisible
   pour la demande silencieuse ; si l'accord Google manque, un bouton ouvre le relais dans une petite fenêtre. */
const RELAIS_HISTO = "https://histo-sand.vercel.app/relais.html", ORIGINE_RELAIS = new URL(RELAIS_HISTO).origin;
const RH = {actif: null, n: 0, attentes: {}, prets: []};
window.addEventListener("message", (ev) => {
  const m = ev.data; if(!m || !m.fidalRelais || ev.origin !== ORIGINE_RELAIS) return;
  if(m.fidalRelais === "pret"){ RH.prets.slice().forEach((f) => f(ev)); return; }
  if(m.fidalRelais === "reponse" && RH.attentes[m.n]){ const f = RH.attentes[m.n]; delete RH.attentes[m.n]; f(m); } });
function relaisPret(source, delai){
  return new Promise((res) => { let fini = false;
    const f = (ev) => { if(ev.source === source() && !fini){ fini = true; RH.prets.splice(RH.prets.indexOf(f), 1); res(ev); } };
    RH.prets.push(f);
    setTimeout(() => { if(!fini){ fini = true; RH.prets.splice(RH.prets.indexOf(f), 1); res(null); } }, delai); });
}
async function ouvrirRelaisHisto(){
  if(RH.actif) return RH.actif;
  const cadre = document.createElement("iframe");
  cadre.src = RELAIS_HISTO; cadre.title = "relais de HISTO"; cadre.setAttribute("aria-hidden", "true"); cadre.tabIndex = -1;
  cadre.style.cssText = "position:absolute;width:0;height:0;border:0;visibility:hidden";
  const attente = relaisPret(() => cadre.contentWindow, 10000);
  document.body.appendChild(cadre);
  const ev = await attente;
  if(!ev){ cadre.remove(); throw new Error("relais de HISTO injoignable"); }
  return (RH.actif = {cible: cadre.contentWindow, origine: ev.origin, cadre});
}
async function appelRelaisHisto(op){
  const r = await ouvrirRelaisHisto();
  return new Promise((res, rej) => { const n = ++RH.n;
    const minuterie = setTimeout(() => { delete RH.attentes[n]; rej(new Error("le relais de HISTO ne répond plus")); }, 90000);
    RH.attentes[n] = (m) => { clearTimeout(minuterie); if(m.ok) return res(m.resultat); const e = new Error(m.erreur || "erreur du relais"); e.accord = !!m.accord; rej(e); };
    r.cible.postMessage(Object.assign({}, op, {fidalRelais: "appel", n}), r.origine); });
}
async function filiation(interactif){
  const parcelles = (ETAT.parcelles || []).filter((p) => /^\w{14}$/.test(p.ref || ""));
  $("b-filiation-connexion").hidden = true;
  if(!parcelles.length){ etat("etat-filiation", "Aucune parcelle détenue à interroger."); $("n-filiation").textContent = "0"; return; }
  const parRef = new Map(parcelles.map((p) => [p.ref, p])), lots = [];
  for(let i = 0; i < parcelles.length; i += 100) lots.push(parcelles.slice(i, i + 100).map(refHistoVitis));
  const resultats = [], echecs = []; let faits = 0, situation = null, accord = false;
  const unLot = async (lot) => {
    try{ const j = await appelRelaisHisto({op: "filiation", appelant: "vitis", references: lot});
      situation = (j.histo && j.histo.situation_dfi) || situation; resultats.push(...(j.resultats || []));
    }catch(e){ if(e.accord) accord = true; echecs.push(e.message || String(e)); }
    faits++; etat("etat-filiation", "Filiation cadastrale (HISTO) : lot " + faits + " sur " + lots.length + "…"); };
  etat("etat-filiation", "Filiation cadastrale (HISTO) : lecture…");
  await unLot(lots[0]);   /* le premier lot seul : si l'accord Google manque, on s'arrête là et on propose le bouton */
  if(accord){ etat("etat-filiation", "L’accord Google manque pour lire la filiation : cliquez sur le bouton ci-dessous, puis choisissez votre compte de l’étude. Analyse sans HISTO en attendant.", true);
    $("b-filiation-connexion").hidden = false; $("n-filiation").textContent = "—"; montrerAccord("manque"); return; }
  for(let i = 1; i < lots.length; i += 3) await Promise.all(lots.slice(i, i + 3).map(unLot));
  if(!resultats.length){ etat("etat-filiation", "HISTO sans réponse : " + [...new Set(echecs)].join(" ; ") + ". Analyse sans HISTO.", true);
    $("b-filiation-connexion").hidden = false; $("n-filiation").textContent = "!"; return; }
  const lignes = resultats.map((x) => {
    const ref = x.identifiant || "", p = parRef.get(ref) || {}, arbre = Array.isArray(x.arbre) ? x.arbre : [];
    const erreur = x.statut !== "traite", e = x.etat_dfi || {};
    const mouvements = arbre.filter((m) => m.profondeur === 0 && !m.au_dela_30_ans && ((m.parcelles_origine || []).length || /extraction/i.test(m.nature || "")))
      .map((m) => ({nature: m.nature || "mouvement", origines: (m.parcelles_origine || []).map((o) => o.libelle), annee: m.document && m.document.annee}));
    /* envoi 74 (arbitrage du 06/12) : filiation non retrouvée (commune absente, parcelle introuvable, erreur) = jaune, avec mention claire */
    const sansInfo = erreur || e.motif === "commune-non-chargee" || e.motif === "introuvable" || e.couleur === "carmin";
    return {ref, commune: p.commune || "", sansInfo, couleur: !erreur && e.couleur === "vert" ? "vert" : "jaune",
      motif: erreur ? "erreur : " + ((x.erreur || {}).message || x.statut) : LIB_MOTIF_HISTO[e.motif] || e.motif || "—",
      remonte: x.plus_ancien_mouvement || null, informatisation: x.informatisation ? x.informatisation.annee_debut : null,
      mouvements, besoins: Array.isArray(x.besoins) ? x.besoins : [], maillons: x.nombre_maillons || 0};
  }).filter((x) => x.ref).sort((a, b) => (b.sansInfo ? 1 : 0) - (a.sansInfo ? 1 : 0) || (a.couleur === b.couleur ? 0 : a.couleur === "jaune" ? -1 : 1) || b.mouvements.length - a.mouvements.length || a.ref.localeCompare(b.ref));
  ETAT.histo = {lignes, situation, lu_le: new Date().toISOString()};
  afficherFiliation();
  const nm = lignes.filter((x) => x.mouvements.length).length;
  etat("etat-filiation", lignes.length + " parcelle" + (lignes.length > 1 ? "s" : "") + " lue" + (lignes.length > 1 ? "s" : "") + " par HISTO, dont " + nm + " issue" + (nm > 1 ? "s" : "") + " d’un mouvement cadastral dans les trente ans"
    + (echecs.length ? " ; " + echecs.length + " lot" + (echecs.length > 1 ? "s" : "") + " sans réponse (" + [...new Set(echecs)].join(" ; ") + ")" : "") + ".", echecs.length > 0);
  piecesAReclamer();
  if(interactif) voyants();
}
function afficherFiliation(){
  const H = ETAT.histo; if(!H) return;
  const L = H.lignes, nv = L.filter((x) => x.couleur === "vert").length, nm = L.filter((x) => x.mouvements.length).length;
  const nh = L.filter((x) => x.besoins.some((b) => b.type === "etat-hypothecaire")).length, nd = L.reduce((t, x) => t + x.besoins.filter((b) => b.type === "document-arpentage").length, 0);
  $("chiffres-filiation").innerHTML = chiffre(nf.format(nv), "filiation trentenaire (vert)") + chiffre(nf.format(L.length - nv), "à compléter (jaune)")
    + chiffre(nf.format(L.filter((x) => x.sansInfo).length), "sans information : filiation à rechercher") + chiffre(nf.format(nm), "issues d’un mouvement dans les trente ans") + chiffre(nf.format(nh), "état hypothécaire signalé") + chiffre(nf.format(nd), "documents d’arpentage signalés");
  $("t-filiation").tBodies[0].innerHTML = L.map((x) => {
    const regarder = [];
    if(x.sansInfo) regarder.push("filiation à rechercher : état hypothécaire et service du cadastre");
    if(x.mouvements.length) regarder.push("vérifier que le titre la vise sous sa référence actuelle, l’état hypothécaire faisant foi");
    x.besoins.forEach((b) => regarder.push(b.type === "etat-hypothecaire" ? "état hypothécaire à obtenir" : "document d’arpentage n° " + ((b.document || {}).id_dfi || "?") + ((b.document || {}).date_effet ? " du " + dateFr(b.document.date_effet) : "") + " à obtenir"));
    return '<tr><td class="ref">' + refHtml(x.ref) + "</td><td>" + echap(x.commune) + '</td><td><span class="fil fil-' + x.couleur + '">' + x.couleur + "</span> " + (x.sansInfo ? '<span class="fil-manque">Information manquante</span> — HISTO n’a pas retrouvé la filiation de cette parcelle (' + echap(x.motif) + ") ; recherche à mener." : echap(x.motif)) + '</td><td class="n">'
      + (x.remonte || (x.informatisation ? "inform. " + x.informatisation : "—")) + "</td><td>" + (x.mouvements.map((m) => echap(m.nature + (m.origines.length ? " de " + m.origines.join(", ") : "") + (m.annee ? " (" + m.annee + ")" : ""))).join("<br>") || "—")
      + '</td><td class="' + (regarder.length ? "ecart" : "") + '">' + (regarder.map(echap).join("<br>") || "—") + "</td></tr>"; }).join("")
    || '<tr><td colspan="6" class="aide">Aucune réponse de HISTO.</td></tr>';
  $("n-filiation").textContent = L.length - nv;
}
/* envoi 77 : accord Google demandé dès l'arrivée. verifierAccordGoogle() interroge le relais en silence (une recherche d'un
   seul fichier) ; sans accord, le bandeau d'accueil et le bouton de l'onglet Filiation proposent la petite fenêtre. L'accord
   donné y est remis par le relais à son cadre invisible : VITIS ne voit jamais le jeton et n'a plus à le redemander tant que la
   page reste ouverte. Si le cadre ne l'a pas reçu (ancien relais), la lecture passe par la petite fenêtre, comme à l'envoi 75. */
const ACCORD = {etat: "inconnu"};
/* envoi 89 (07/12/2026, JFD : « l'accord Google tu le mets en on/off pour qu'on voie mieux qu'il faut l'activer ») : le bandeau
   devient un INTERRUPTEUR toujours visible en tête de page — rouge et « Désactivé » tant que l'accord manque (un clic ouvre la
   petite fenêtre Google), vert et « Activé » une fois donné. Il ne s'éteint pas à la main : l'accord tombe à la fermeture de la page. */
function montrerAccord(etatAccord, texte){
  ACCORD.etat = etatAccord; const z = $("accord-google"), b = $("b-accord-google"), oui = etatAccord === "ok" || etatAccord === "ok-discret", attente = etatAccord === "inconnu" || etatAccord === "en-cours";
  z.hidden = false; z.classList.toggle("fait", oui); z.classList.toggle("manque", etatAccord === "manque");
  b.setAttribute("aria-checked", oui ? "true" : "false"); b.classList.toggle("attente", attente);
  b.title = oui ? "Accord Google activé : il le reste tant que cette page est ouverte." : "Cliquez pour activer l’accord Google (petite fenêtre, compte de l’étude).";
  $("accord-etat").textContent = oui ? "Activé" : attente ? "…" : "Désactivé";
  /* envoi 97 (07/12/2026, JFD : « qu'on comprenne facilement qu'il faut commencer par valider l'accord Google ») : tant que l'accord
     manque, le bandeau est une étape préalable bien visible (« À faire en premier », gros bouton) ; une fois donné, il se réduit. */
  $("b-accord-go").hidden = etatAccord !== "manque";
  const t = $("accord-texte");
  if(etatAccord === "manque" && !texte) t.innerHTML = "<b>À faire en premier : activez l’accord Google.</b> Une petite fenêtre s’ouvre, choisissez votre compte de l’étude. Sans cet accord, la filiation cadastrale ne sera pas lue.";
  else t.textContent = texte || (oui ? "Accord Google" : "Accord Google (lecture de la filiation cadastrale) : vérification en cours…");
}
async function verifierAccordGoogle(){
  try{ await appelRelaisHisto({op: "chercher", q: "name = 'HISTO_situation.json'", fields: "files(id)", pageSize: 1}); montrerAccord("ok-discret"); return true; }
  catch(e){ montrerAccord("manque", e.accord ? "" : "Accord Google désactivé : le relais de l’étude n’a pas répondu ; cliquez sur l’interrupteur pour l’activer."); return false; }
}
function demanderAccordGoogle(){
  if(ACCORD.etat === "ok" || ACCORD.etat === "ok-discret") return;   /* déjà allumé : rien à faire */
  const fen = window.open(RELAIS_HISTO + "?fenetre=1", "relaisHistoFidal", "width=520,height=440");
  const dire = (t, err) => { montrerAccord(err ? "manque" : "en-cours", t); if($("etat-filiation")) etat("etat-filiation", t, err); };
  if(!fen){ dire("La petite fenêtre a été bloquée par le navigateur : autorisez les fenêtres pour VITIS, puis recommencez.", true); return; }
  dire("Accord Google en cours dans la petite fenêtre…");
  relaisPret(() => fen, 180000).then(async (ev) => {
    if(!ev){ dire("L’accord Google n’a pas été donné.", true); return; }
    const fermer = () => { try{ fen.postMessage({fidalRelais: "appel", op: "fermer"}, ev.origin); }catch(e){} };
    const aLire = !!(ETAT.parcelles && ETAT.parcelles.length && ETAT.resultats && ETAT.resultats.size && !ETAT.histo);
    if(RH.actif && RH.actif.cadre && await verifierAccordGoogle()){   /* le cadre a reçu l'accord : la fenêtre peut se fermer */
      fermer(); montrerAccord("ok");
      $("b-filiation-connexion").hidden = true; if(aLire) await filiation(true); return; }
    const ancien = RH.actif; RH.actif = {cible: fen, origine: ev.origin, cadre: null};   /* repli : lecture par la petite fenêtre */
    try{ if(aLire) await filiation(true); montrerAccord("manque", "Accord Google donné pour cette lecture seulement : il sera à réactiver pour la suivante."); }
    finally{ fermer(); if(ancien && ancien.cadre) ancien.cadre.remove(); RH.actif = null; } });
}
$("b-filiation-connexion").addEventListener("click", () => { if(ACCORD.etat === "en-cours") ACCORD.etat = "manque"; demanderAccordGoogle(); });
$("b-accord-google").addEventListener("click", demanderAccordGoogle);
$("b-accord-go").addEventListener("click", demanderAccordGoogle);
verifierAccordGoogle();


/* ---------- envoi 11 (30/11/2026) : branchement de RISQUES (portefeuille en mode différé) ----------
   POST https://risques.vercel.app/api/portefeuille { societe, appelant, dossier, groupes } → 202 { travail, interroger } ;
   chaque GET ?travail=… fait avancer le travail d'une tranche (≈ 40 s) ; à la fin { statut: "termine", rapport, erps, biens }.
   Un bien = une commune (groupes repris tels quels par RISQUES, qui sort une parcelle divergente en bien distinct). */
const RISQUES = "https://risques.vercel.app";
const refRisques = (ref) => ref.slice(0, 5) + "-" + ref.slice(5, 8) + "-" + ref.slice(8, ref.length - 4).padStart(2, "0") + "-" + ref.slice(-4);
/* envoi 106 (07/12/2026, JFD : « est-ce qu'on ne générerait pas l'état des risques systématiquement ? », puis « ok ») : l'état des
   risques est commandé d'office dès la fin de la première étape de l'analyse et avance en parallèle ; il n'entre ni dans le pourcentage
   ni dans le temps restant. Il n'est pas commandé de nouveau si un état existe déjà pour la même société et les mêmes parcelles
   depuis l'ouverture de la page (RISQUES_GARDE). Le bouton de l'onglet Protections reste, pour commander de nouveau à la main. */
var RISQUES_GARDE = null;
const cleRisques = () => (ETAT.societe ? ETAT.societe.siren : "") + "|" + [...ETAT.resultats.keys()].sort().join(",");
function majRisquesBandeau(){
  const z = $("encours-risques"); if(!z) return; const R = ETAT.risques;
  let t = "État des risques : sur demande — le commander", cl = "afaire";   /* envoi 133 ; 136 : ambre, à faire */
  if(R && R.fin){ t = "✓ État des risques prêt — l’ouvrir"; cl = "pret"; }
  else if(R && R.interrompu){ t = "État des risques : suivi interrompu — le reprendre"; cl = "alerte"; }
  else if(R && (R.travail || R.envoi)){ cl = "encours-r";   /* envoi 131 (JFD : « on peut pas mettre un pourcentage ? ») : avancée annoncée par RISQUES (phase, fait / total) */
    t = R.total ? "État des risques : " + Math.min(99, Math.round(100 * R.fait / R.total)) + " %…" : "État des risques en cours…";
    z.title = R.total ? "RISQUES : " + (R.phase ? R.phase + ", " : "") + R.fait + " / " + R.total + " — ouvrir l’onglet Protections" : "Ouvrir l’onglet Protections, où se trouvent le rapport et les états des risques"; }
  else if(R && R.refus){ t = "État des risques : " + R.refus; cl = "alerte"; }
  z.textContent = t; z.className = "risques-b" + (cl ? " " + cl : "");
}
function risquesAuto(){
  try{
    const cle = cleRisques(); if(!ETAT.resultats.size) return;
    if(RISQUES_GARDE && RISQUES_GARDE.cle === cle && RISQUES_GARDE.R && !RISQUES_GARDE.R.refus){   /* même société, mêmes parcelles : on reprend l'état déjà commandé */
      ETAT.risques = RISQUES_GARDE.R; ETAT.risques.interrompu = false;
      if(ETAT.risques.fin) afficherRisques(); else if(ETAT.risques.interroger){ $("b-risques").disabled = true; lancerSuiviRisques(); }
      majRisquesBandeau(); return; }
    /* envoi 133 (07/12/2026, JFD : « l'état des risques on va bien prévoir que c'est que sur demande, sinon ça va prendre un temps
       fou ») : plus de commande d'office ; seul un état déjà commandé pour les mêmes parcelles est repris. Commande par la pastille
       du bandeau ou par le bouton de l'onglet Protections. */
    ETAT.risques = null; majRisquesBandeau();
  }catch(e){ console.error("VITIS, état des risques :", e); }
}
$("b-risques").addEventListener("click", () => { const R = ETAT.risques;
  if(R && R.interrompu && R.interroger && !R.fin){ $("b-risques").disabled = true; lancerSuiviRisques(); } else commanderRisques(false); });
async function commanderRisques(auto){
  const b = $("b-risques"); b.disabled = true;
  if(ETAT.risquesMinuterie){ clearTimeout(ETAT.risquesMinuterie); ETAT.risquesMinuterie = null; }
  const refs = [...ETAT.resultats.keys()];
  if(!refs.length){ etat("etat-risques", "Lancez d’abord l’analyse.", true); b.disabled = false; return; }
  if(refs.length > 400){ etat("etat-risques", refs.length + " parcelles : RISQUES en accepte 400 au plus par commande" + (auto ? ", l’état des risques n’a donc pas été commandé d’office" : "") + ". Mettez l’interrupteur du haut sur « Vignes seules » et relancez l’analyse.", true); b.disabled = false;
    ETAT.risques = {refus: "plus de 400 parcelles, à commander en « Vignes seules »"}; majRisquesBandeau(); return; }
  const parRef = new Map(ETAT.parcelles.map((p) => [p.ref, p])), communes = new Map();
  refs.forEach((r) => { const k = r.slice(0, 5); const e = communes.get(k) || {nom: (parRef.get(r) || {}).commune || k, parcelles: []}; e.parcelles.push(refRisques(r)); communes.set(k, e); });
  const ordre = [...communes].sort((a, b) => a[1].nom.localeCompare(b[1].nom));
  ETAT.risques = {communes: ordre.map(([k, e], i) => ({numero: String(i + 1), commune: e.nom, n: e.parcelles.length})), envoi: true, auto: !!auto};
  const R0 = ETAT.risques; RISQUES_GARDE = {cle: cleRisques(), R: R0}; majRisquesBandeau();
  etat("etat-risques", (auto ? "Commande envoyée d’office à RISQUES…" : "Commande envoyée à RISQUES…"));
  try{
    const r = await fetch(RISQUES + "/api/portefeuille", {method: "POST", headers: {"Content-Type": "application/json"},
      body: JSON.stringify({societe: ETAT.societe ? ETAT.societe.denomination : null, appelant: "VITIS", dossier: ETAT.societe ? "SIREN " + ETAT.societe.siren : null,
        groupes: ordre.map(([k, e], i) => ({numero: String(i + 1), parcelles: e.parcelles}))})});
    const d = await r.json(); if(r.status !== 202 && !r.ok) throw new Error(d.cause || "erreur " + r.status);
    R0.envoi = false; R0.travail = d.travail; R0.interroger = d.interroger || (RISQUES + "/api/portefeuille?travail=" + d.travail);
    if(ETAT.risques !== R0) return;   /* une nouvelle analyse a commencé entre-temps : elle reprendra cet état (RISQUES_GARDE) */
    lancerSuiviRisques();
  }catch(x){ etat("etat-risques", "RISQUES indisponible : " + (x.message || x), true); b.disabled = false; if(RISQUES_GARDE && RISQUES_GARDE.R === R0) RISQUES_GARDE = null; if(ETAT.risques === R0){ ETAT.risques = {refus: "RISQUES indisponible, à commander dans l’onglet Protections"}; majRisquesBandeau(); } }
}
function lancerSuiviRisques(){ const R = ETAT.risques; if(!R || !R.interroger) return; R.jeton = (R.jeton || 0) + 1; R.interrompu = false; majRisquesBandeau(); suivreRisques(R.jeton); }
async function suivreRisques(jeton){
  const R = ETAT.risques; if(!R || !R.interroger) return;
  try{
    const r = await fetch(R.interroger), d = await r.json();
    if(ETAT.risques !== R || R.jeton !== jeton) return;   /* envoi 106 : une nouvelle analyse ou une reprise a pris le relais */
    if(d.statut === "termine"){ R.fin = d; afficherRisques(); return; }
    if(d.statut === "expire" || d.statut === "echec" || !r.ok) throw new Error(d.cause || d.statut || "erreur " + r.status);
    R.phase = d.phase || ""; R.fait = +d.fait || 0; R.total = +d.total || 0; majRisquesBandeau();   /* envoi 131 : pourcentage dans le bandeau */
    etat("etat-risques", "RISQUES travaille" + (d.phase ? " (" + d.phase + (d.total ? ", " + (d.fait || 0) + " / " + d.total : "") + ")" : "") + "… " + (d.message || ""));
  }catch(x){ etat("etat-risques", "Suivi interrompu : " + (x.message || x) + ". Le travail continue côté RISQUES : cliquez de nouveau pour reprendre.", true);
    if(ETAT.risques !== R || R.jeton !== jeton) return;
    R.interrompu = true; majRisquesBandeau();
    $("b-risques").disabled = false; $("b-risques").textContent = "Reprendre le suivi"; return; }
  ETAT.risquesMinuterie = setTimeout(() => suivreRisques(jeton), 3000);
}
function afficherRisques(){
  const R = ETAT.risques, F = R.fin, nomBien = (numero) => { const base = String(numero).split(".")[0], c = R.communes.find((x) => x.numero === base); return (c ? c.commune : "bien " + numero) + (String(numero).includes(".") ? " (bien " + numero + ", parcelle divergente)" : ""); };
  etat("etat-risques", "État des risques établi par RISQUES" + (F.expire_le ? ", disponible jusqu’au " + new Date(F.expire_le).toLocaleDateString("fr-FR") : "") + ".");
  const concerne = (F.biens || []).map((b) => ({numero: b.numero, nom: nomBien(b.numero), jaune: b.jaune, rubriques: (b.rubriques || []).filter((x) => x.statut === "concerne")}));
  R.resume = concerne.map((b) => ({bien: b.nom, rubriques: b.rubriques.map((x) => x.intitule), jaune: b.jaune}));
  $("resultat-risques").innerHTML = (F.rapport ? '<p><a class="b" href="' + echap(F.rapport) + '" target="_blank" rel="noopener">Ouvrir le rapport de synthèse (PDF)</a></p>' : "")
    + '<div class="defile"><table style="min-width:620px"><thead><tr><th>Bien</th><th>Rubriques qui concernent le bien</th><th>État des risques</th></tr></thead><tbody>'
    + concerne.map((b) => { const e = (F.erps || []).find((x) => String(x.numero) === String(b.numero));
      return "<tr><td>" + echap(b.nom) + (b.jaune ? ' <span class="ecart">documentation incomplète</span>' : "") + "</td><td>" + (b.rubriques.map((x) => echap(x.intitule) + (x.maximal ? " <b>(niveau maximal)</b>" : "")).join("<br>") || "aucune") + "</td><td>" + (e ? '<a href="' + echap(e.url) + '" target="_blank" rel="noopener">ERP</a>' : "—") + "</td></tr>"; }).join("")
    + "</tbody></table></div>";
  $("b-risques").disabled = false; $("b-risques").textContent = "Commander de nouveau"; majRisquesBandeau();
}

/* ---------- envoi 4 (30/11/2026) : rapport d'audit Word — bibliothèque docx 8.5.0 et /rapport.js chargés au premier clic ---------- */
/* ---------- envoi 18 (01/12/2026) : pièces officielles déposées — casier viticole (CVI) et déclaration de récolte ----------
   Lecture dans le navigateur par pdf.js (pieces.js, calé sur les pièces de Lascombes : CVI du 27/06/2022 relu à 100 %,
   623 sous-parcelles, 128,42 ha, total identique à celui du relevé). Rapprochement par référence cadastrale :
   « 330268 A0051 » → 33268 000 0A 0051 ; « 330268091 D0189 » → 33268 091 0D 0189 ; ancienne commune « 330091 » → préfixe 091. */
/* envoi 124 (07/12/2026, JFD : « ok ») : une photo (JPG, PNG) est acceptée au dépôt ; elle est d'abord mise en PDF d'une page
   dans le navigateur (jsPDF), puis lue comme un scan (lecture optique). Le nom du fichier d'origine est gardé. */
const EST_PIECE = (f) => /pdf$/i.test(f.type) || /\.pdf$/i.test(f.name) || /^image\/(jpeg|png)$/i.test(f.type) || /\.(jpe?g|png)$/i.test(f.name);
const EST_IMAGE = (f) => /^image\//i.test(f.type) || /\.(jpe?g|png)$/i.test(f.name);
async function photoEnPdf(f){
  if(!window.jspdf) await chargerScript("https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js");
  const url = URL.createObjectURL(f);
  try{
    const im = await new Promise((ok, ko) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ko(new Error("photo illisible")); i.src = url; });
    const k = Math.min(1, 2600 / Math.max(im.naturalWidth, im.naturalHeight)), w = Math.round(im.naturalWidth * k), h = Math.round(im.naturalHeight * k);
    const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, w, h); g.drawImage(im, 0, 0, w, h);
    const doc = new window.jspdf.jsPDF({orientation: w > h ? "landscape" : "portrait", unit: "px", format: [w, h], hotfixes: ["px_scaling"]});
    doc.addImage(c.toDataURL("image/jpeg", 0.92), "JPEG", 0, 0, w, h);
    return new File([doc.output("arraybuffer")], f.name, {type: "application/pdf"});
  }finally{ URL.revokeObjectURL(url); }
}
async function lirePieces(fichiers){
  etat("etat-cepages", "Lecture des pièces…");
  if(fichiers.some(EST_IMAGE)){ etat("etat-cepages", "Mise en PDF des photos…"); const pdfs = [];
    for(const f of fichiers){ if(!EST_IMAGE(f)){ pdfs.push(f); continue; } try{ pdfs.push(await photoEnPdf(f)); }catch(e){ alert("« " + f.name + " » : " + (e.message || e) + "."); } }
    fichiers = pdfs; if(!fichiers.length){ etat("etat-cepages", ""); return; } }
  DEPOT.file = fichiers.map((f) => ({fichier: f.name, texte: "en attente"})); majDepots();
  try{
    if(!window.pdfjsLib){ await chargerScript("https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js");
      window.pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js"; }
    if(!window.VITIS_PIECES) await chargerScript("/pieces.js?v=5");
    const lus = [];
    for(const f of fichiers){
      etat("etat-cepages", "Lecture de « " + f.name + " »…");
      const enCours = DEPOT.file.find((x) => x.fichier === f.name); if(enCours){ enCours.texte = "lecture en cours…"; majDepots(); }
      let r;
      try{ r = await window.VITIS_PIECES.lire(window.pdfjsLib, new Uint8Array(await f.arrayBuffer()), {progression: (t) => { etat("etat-cepages", t); if(enCours){ enCours.texte = t; majDepots(); } }, nom: f.name}); }
      catch(x){ r = {type: "inconnu", erreur: String((x && x.message) || x)}; }
      r.fichier = f.name; lus.push(r); noterDepot(r);
      DEPOT.file = DEPOT.file.filter((x) => x.fichier !== f.name); majDepots();
      if(r.type === "cvi") ETAT.cvi = r; else if(r.type === "dr") ETAT.dr = r; else if(r.type === "inao") ETAT.inao = r; else if(r.type === "bail") ETAT.baux = (ETAT.baux || []).filter((b) => b.fichier !== r.fichier).concat([r]);
      else if(r.type === "prix_vins"){ if(r.modificatif && !r.prix.length) ETAT.prixVinsModif = r; else ETAT.prixVins = r; }
    }
    /* envoi 124 : pendant une analyse, pas de recalcul ici (il courrait en même temps que l'étape de valorisation et pouvait
       l'écraser avec des résultats partiels) ; la fin de l'analyse refait l'affichage et la valorisation avec la pièce. */
    if(PROG.actif){ ETAT.piecesPendant = true; afficherCVI(); sauverLectures(); majDemandes(); return; }
    if(lus.some((r) => r.type === "inao") && ETAT.resultats.size && ETAT.bareme){ etat("etat-cepages", "Valorisation recalée sur l’attestation de l’INAO…"); await valoriser(); await valoriserTerres(); }
    $("pieces-deposees").textContent = lus.map((r) => "« " + r.fichier + " » : " + ({cvi: "relevé du casier viticole", dr: "déclaration de récolte", inao: "attestation de délimitation de l’INAO" + (r.attestation ? " n° " + r.attestation : "") + (r.type === "inao" && r.lecture === "optique" ? " (scan, lecture optique : " + r.parcelles.length + " parcelles)" : ""), bail: "bail rural (" + (r.parcelles || []).length + " parcelle" + ((r.parcelles || []).length > 1 ? "s" : "") + (r.lecture === "optique" ? ", lecture optique de " + r.pages_lues + " page" + (r.pages_lues > 1 ? "s" : "") : "") + ")", prix_vins: "arrêté préfectoral " + (r.modificatif ? "modificatif " : "") + "du prix des vins" + (r.date_arrete ? " du " + dateFr(r.date_arrete) : "") + ((r.prix || []).length ? " (" + r.prix.length + " prix lus" + (r.douteux ? ", dont " + r.douteux + " à vérifier" : "") + ")" : r.bouteille_ht ? " (mise en bouteille : " + r.bouteille_ht.toLocaleString("fr-FR") + " € HT)" : ""), inconnu: r.scan ? "pièce scannée non reconnue" : "pièce non reconnue (d’un autre modèle)"}[r.type] || r.type)).join(" ; ");
    afficherCVI();
    /* envoi 67 : le relevé du casier devient la surface en vigne de référence : synthèse, écarts et valeur recalculés */
    if(lus.some((r) => r.type === "cvi") && ETAT.resultats && ETAT.resultats.size){ afficher(); if(ETAT.bareme){ await valoriser(); await valoriserTerres(); } }
    if(ETAT.resultats && ETAT.resultats.size) voyants();   /* envoi 54 */
    sauverLectures(); majDemandes();   /* envoi 88 : ce qui a été lu est gardé au dossier ; les pièces attendues passent « reçues » */
  }catch(e){ etat("etat-cepages", "Lecture impossible : " + (e.message || e), true); }
  DEPOT.file = []; majDepots();
}
$("f-pieces").addEventListener("change", (e) => { const tous = e.target.files.length, f = [...e.target.files].filter(EST_PIECE); e.target.value = ""; if(f.length < tous) alert((tous - f.length) + " fichier" + (tous - f.length > 1 ? "s" : "") + " écarté" + (tous - f.length > 1 ? "s" : "") + " : VITIS lit les PDF (y compris scannés) et les photos JPG ou PNG."); if(f.length) lirePieces(f); });

/* ==================== envoi 88 (07/12/2026, demande de JFD) : alimentation en pièces ====================
   « Comment on le fait de manière simple, comment je vérifie ce que j'ai, l'état d'avancement de l'analyse des pièces. »
   Arbitrage : on garde le RÉSULTAT de la lecture dans le dossier, pas le PDF. Une zone de dépôt en tête de la Synthèse et de
   la Demande de pièces (bouton ou glisser-déposer) ; chaque pièce déposée a sa ligne : nature reconnue, date, qui, lecture
   (entière, partielle, non reconnue) et ce qui en a été tiré. Le casier et l'attestation de l'INAO déposés font passer la
   pièce attendue à « reçue » d'office ; une pièce non reconnue se rattache à la main à une pièce attendue. À la réouverture
   du dossier, tout est relu depuis la base (table vitis_lectures) : plus besoin de redéposer. */
const DEPOT = {file: []};
const NATURES = {cvi: "Relevé du casier viticole", dr: "Déclaration de récolte", inao: "Attestation de délimitation de l’INAO", bail: "Bail rural", prix_vins: "Arrêté du prix des vins", inconnu: "Non reconnue"};
const haD = (m2) => ha(m2 || 0) + " ha";
function resumeLecture(r){
  const pl = (n, mot) => nf.format(n) + " " + mot + (n > 1 ? "s" : "");
  if(r.type === "cvi"){ const lu = r.total_lu_m2 || 0, rel = r.total_releve_m2, n = (r.plantees || []).length;
    const entier = rel != null && Math.abs(lu - rel) <= Math.max(100, rel * 0.01);
    return {etat: !n ? "partiel" : entier || rel == null ? "lu" : "partiel", resume: "Extrait du " + (r.edite_le || "?") + " : " + pl(n, "sous-parcelle") + " plantée" + (n > 1 ? "s" : "") + ", " + haD(lu)
      + (rel == null ? " (total du relevé non retrouvé)" : entier ? " (total identique à celui du relevé)" : " lus pour " + haD(rel) + " au relevé")}; }
  if(r.type === "dr"){ const n = (r.produits || []).length; return {etat: n ? "lu" : "partiel", resume: "Campagne " + (r.campagne || "?") + " : " + pl(n, "produit") + " déclaré" + (n > 1 ? "s" : "")}; }
  if(r.type === "inao"){ const n = (r.parcelles || []).length, trous = (r.pages_sans_tableau || []).length;
    return {etat: n && !trous ? "lu" : "partiel", resume: (r.attestation ? "N° " + r.attestation : "Numéro non lu") + (r.delivree_le ? " du " + r.delivree_le : "") + " : " + pl(n, "parcelle")
      + (r.lecture === "optique" ? " (scan, lecture optique" + (trous ? ", " + pl(trous, "page") + " sans tableau lisible" : "") + ")" : "")}; }
  if(r.type === "bail"){ const n = (r.parcelles || []).length; return {etat: n ? "lu" : "partiel", resume: pl(n, "parcelle") + " désignée" + (n > 1 ? "s" : "") + (r.date_acte ? ", acte du " + dateCourte(r.date_acte) : "") + (n ? "" : " : désignation non lue")}; }
  if(r.type === "prix_vins"){ const n = (r.prix || []).length; return {etat: n && !r.douteux ? "lu" : "partiel", resume: (r.modificatif ? "Arrêté modificatif" : "Arrêté") + (r.date_arrete ? " du " + dateCourte(r.date_arrete) : "") + ", récolte " + (r.recolte || "?") + " : " + nf.format(n) + " prix lu" + (n > 1 ? "s" : "") + (r.douteux ? ", " + r.douteux + " douteux" : "")}; }
  return {etat: "inconnu", resume: r.erreur ? "Lecture impossible : " + r.erreur : r.scan ? "Document scanné dont la nature n’a pas été reconnue." : "Nature non reconnue : VITIS lit le casier viticole, la déclaration de récolte, l’attestation de l’INAO, les baux ruraux et l’arrêté du prix des vins."};
}
function noterDepot(r){
  const type = NATURES[r.type] ? r.type : "inconnu", L = resumeLecture(Object.assign({}, r, {type}));
  const unique = type === "bail" || type === "inconnu" ? (d) => d.fichier === r.fichier : (d) => d.type === type || d.fichier === r.fichier;
  const ancien = (ETAT.depots || []).find((d) => d.fichier === r.fichier);
  ETAT.depots = (ETAT.depots || []).filter((d) => !unique(d)).concat([{fichier: r.fichier, type, le: new Date().toISOString(), par: moi() || "", etat: L.etat, resume: L.resume, rattache: type === "inconnu" && ancien ? ancien.rattache || null : null}]);
}
function lecturesGardees(){ return {depots: ETAT.depots || [], cvi: ETAT.cvi || null, dr: ETAT.dr || null, inao: ETAT.inao || null, baux: ETAT.baux || [], prixVins: ETAT.prixVins || null, prixVinsModif: ETAT.prixVinsModif || null}; }
async function sauverLectures(){
  const soc = ETAT.societe; if(!soc) return;
  const d = lecturesGardees();
  try{ localStorage.setItem("vitis-lectures-" + soc.siren, JSON.stringify(d)); }catch(e){}
  try{ const r = await accesAppel("/api/entreprises", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({action: "lectures", siren: soc.siren, donnees: d, avant: ETAT.depotsConnus || undefined})});
    if(!r.ok){ const x = await r.json().catch(() => ({})); throw new Error(x.erreur || "erreur " + r.status); } ETAT.lecturesErreur = null; ETAT.depotsConnus = (d.depots || []).map((x) => x.fichier);
  }catch(e){ ETAT.lecturesErreur = "Lecture gardée sur ce poste seulement (base injoignable : " + (e.message || e) + ")."; }
  majDepots();
}
async function chargerLectures(soc){
  let d = null; ETAT.depotsConnus = null;   /* envoi 94 : liste des dépôts connus de la base — le serveur ne consigne au journal que les nouveaux */
  try{ const r = await accesAppel("/api/entreprises?lectures=" + encodeURIComponent(soc.siren)); const x = await r.json(); if(r.ok) d = x.lectures; else throw new Error(x.erreur || "erreur " + r.status); ETAT.lecturesErreur = null;
    if(ETAT.societe === soc) ETAT.depotsConnus = ((d && d.depots) || []).map((y) => y.fichier);
  }catch(e){ try{ d = JSON.parse(localStorage.getItem("vitis-lectures-" + soc.siren) || "null"); }catch(e2){} }
  if(ETAT.societe !== soc) return;
  if(!d){ majDepots(); return; }
  /* un dépôt fait pendant le chargement l'emporte sur ce qui était gardé */
  const neufs = new Set((ETAT.depots || []).map((x) => x.type + "|" + x.fichier));
  if(!ETAT.cvi) ETAT.cvi = d.cvi || null; if(!ETAT.dr) ETAT.dr = d.dr || null; if(!ETAT.inao) ETAT.inao = d.inao || null;
  if(!ETAT.prixVins) ETAT.prixVins = d.prixVins || null; if(!ETAT.prixVinsModif) ETAT.prixVinsModif = d.prixVinsModif || null;
  const bauxLa = new Set((ETAT.baux || []).map((b) => b.fichier)); ETAT.baux = (ETAT.baux || []).concat((d.baux || []).filter((b) => !bauxLa.has(b.fichier)));
  ETAT.depots = (d.depots || []).filter((x) => !neufs.has(x.type + "|" + x.fichier) && !(ETAT.depots || []).some((y) => y.type === x.type && x.type !== "bail" && x.type !== "inconnu")).concat(ETAT.depots || []);
  try{ afficherCVI(); if(ETAT.resultats && ETAT.resultats.size){ afficher(); voyants(); } }catch(e){}
  if(ETAT.dossier) majDemandes(); else majDepots();
}
/* pièces attendues que le dépôt fait passer « reçues » : le casier (sauf quand VITIS en réclame un extrait plus récent), l'attestation
   de l'INAO, la déclaration de récolte ; les baux ne le sont jamais d'office (un bail déposé ne couvre pas toutes les parcelles) */
const REGLES_DEPOT = [["cvi", /^Relevé du casier viticole/i, /en obtenir un extrait à jour/i], ["inao", /^Attestation de délimitation parcellaire de l.INAO pour les parcelles en vigne/i, null], ["dr", /^Déclaration de récolte/i, null]];
function rapprocherDepots(){
  const D = ETAT.dossier, dep = ETAT.depots || []; if(!D || !dep.length) return;
  let change = false;
  const marquer = (k, libelle, d) => { const e = D.pieces[k] = Object.assign(D.pieces[k] || {}, {libelle}); if(e.statut === "recue") return;
    e.statut = "recue"; e.recue_le = d.le; e.par_depot = d.fichier; Object.keys(D.paniers).forEach((p) => { D.paniers[p] = D.paniers[p].filter((y) => y !== k); }); change = true; };
  REGLES_DEPOT.forEach(([t, re, sauf]) => { const d = dep.find((x) => x.type === t); if(!d) return;
    (ETAT.piecesTexte || []).forEach((lib) => { if(re.test(lib) && !(sauf && sauf.test(lib))) marquer(cleP(lib), lib, d); });
    Object.entries(D.pieces).forEach(([k, e]) => { if(e.statut === "demandee" && re.test(e.libelle || "") && !(sauf && sauf.test(e.libelle || ""))) marquer(k, e.libelle, d); }); });
  dep.forEach((d) => { if(!d.rattache) return; const x = piecesDuDossier().find((p) => p.cle === d.rattache); if(x) marquer(x.cle, x.libelle, d); });
  if(change) sauverDossier();
}
function retirerDepot(fichier, type){
  const d = (ETAT.depots || []).find((x) => x.fichier === fichier && x.type === type); if(!d) return;
  if(!confirm("Retirer « " + fichier + " » du dossier ? Ce que VITIS en avait tiré est effacé ; la pièce redevient attendue.")) return;
  ETAT.depots = ETAT.depots.filter((x) => x !== d);
  if(type === "cvi"){ ETAT.cvi = null; ETAT.cviParParcelle = null; ETAT.cviRapprochement = null; } else if(type === "dr") ETAT.dr = null; else if(type === "inao"){ ETAT.inao = null; ETAT.inaoRapprochement = null; }
  else if(type === "bail") ETAT.baux = (ETAT.baux || []).filter((b) => b.fichier !== fichier); else if(type === "prix_vins"){ ETAT.prixVins = null; ETAT.prixVinsModif = null; }
  const D = ETAT.dossier; if(D) Object.values(D.pieces).forEach((e) => { if(e.par_depot === fichier && e.statut === "recue"){ e.statut = e.demandee_le ? "demandee" : null; delete e.recue_le; delete e.par_depot; } });
  sauverLectures(); if(D) sauverDossier();
  try{ afficherCVI(); if(ETAT.resultats && ETAT.resultats.size){ afficher(); voyants(); } }catch(e){}
  majDemandes();
}
function majDepots(){
  const dep = (ETAT.depots || []).slice().sort((a, b) => String(b.le).localeCompare(String(a.le))), file = DEPOT.file || [];
  const lib = {lu: "Lue", partiel: "Lue en partie", inconnu: "Non reconnue"};
  const attendues = ETAT.dossier && ETAT.piecesTexte ? piecesDuDossier().filter((x) => x.statut !== "recue") : [];
  const reconnues = dep.filter((d) => d.type !== "inconnu").length, aVoir = dep.filter((d) => d.etat !== "lu").length;
  document.querySelectorAll("[data-depot]").forEach((z) => {
    const cadre = z.querySelector(".depot-liste"), court = cadre.dataset.detail === "court";
    z.querySelector(".depot-etat").textContent = file.length ? "Lecture en cours : " + file.map((f) => "« " + f.fichier + " » (" + f.texte + ")").join(" ; ") : ETAT.lecturesErreur || "";
    z.querySelector(".depot-etat").className = "etat depot-etat" + (!file.length && ETAT.lecturesErreur ? " erreur" : "");
    if(!dep.length && !file.length){ cadre.innerHTML = '<p class="aide" style="margin:8px 0 0">' + (ETAT.societe ? "Aucune pièce déposée pour ce dossier." : "Choisissez d’abord la société.") + "</p>"; return; }
    if(court){ cadre.innerHTML = '<p class="petit" style="margin:8px 0 0">' + nf.format(dep.length) + " pièce" + (dep.length > 1 ? "s" : "") + " déposée" + (dep.length > 1 ? "s" : "") + " : "
      + dep.map((d) => "<span class=\"" + d.etat + "\">" + echap(NATURES[d.type] || d.type) + "</span>").join(", ") + (aVoir ? " — " + aVoir + " à regarder" : "")
      + ' · <button type="button" class="lien" data-voir-depots>voir le détail</button></p>';
      const b = cadre.querySelector("[data-voir-depots]"); if(b) b.addEventListener("click", () => onglet("demandes")); return; }
    cadre.innerHTML = '<div class="defile"><table style="min-width:640px"><thead><tr><th>Pièce déposée</th><th>Nature reconnue</th><th>Déposée</th><th>Lecture</th><th>Ce que VITIS en a tiré</th><th></th></tr></thead><tbody>'
      + file.map((f) => "<tr><td>" + echap(f.fichier) + '</td><td colspan="5" class="aide">' + echap(f.texte) + "</td></tr>").join("")
      + dep.map((d, i) => "<tr><td>" + echap(d.fichier) + "</td><td>" + echap(NATURES[d.type] || d.type) + "</td><td>" + dateCourte(d.le) + (d.par ? '<br><span class="aide">' + echap(d.par) + "</span>" : "") + "</td>"
        + '<td class="' + d.etat + '">' + lib[d.etat] + "</td><td>" + echap(d.resume)
        + (d.type === "inconnu" ? '<br><select data-rattacher="' + i + '"><option value="">' + (attendues.length || d.rattache ? "La rattacher à une pièce attendue…" : "Aucune pièce attendue : lancez l’analyse") + "</option>"
          + attendues.map((x) => '<option value="' + echap(x.cle) + '">' + echap(x.libelle.length > 90 ? x.libelle.slice(0, 88) + "…" : x.libelle) + "</option>").join("") + "</select>"
          + (d.rattache ? ' <span class="aide">rattachée : la pièce est comptée reçue</span>' : "") : "")
        + '</td><td><button type="button" class="lien" data-retirer="' + i + '">retirer</button></td></tr>').join("")
      + "</tbody></table></div>" + (dep.length ? '<p class="aide" style="margin:6px 0 0">' + reconnues + " pièce" + (reconnues > 1 ? "s" : "") + " reconnue" + (reconnues > 1 ? "s" : "") + " sur " + dep.length + (aVoir ? " ; " + aVoir + " à regarder (lecture partielle ou nature non reconnue)" : " ; toutes lues entièrement") + ". Le détail de ce qui a été lu est dans l’onglet Cépages.</p>" : "");
    cadre.querySelectorAll("[data-retirer]").forEach((b) => b.addEventListener("click", () => { const d = dep[+b.dataset.retirer]; retirerDepot(d.fichier, d.type); }));
    cadre.querySelectorAll("[data-rattacher]").forEach((sl) => sl.addEventListener("change", () => { const d = dep[+sl.dataset.rattacher]; if(!sl.value) return; d.rattache = sl.value; sauverLectures(); majDemandes(); }));
  });
  if(dep.length && $("pieces-deposees") && !$("pieces-deposees").textContent) $("pieces-deposees").textContent = dep.map((d) => "« " + d.fichier + " » : " + (NATURES[d.type] || d.type).toLowerCase()).join(" ; ");
}
document.querySelectorAll("[data-depot]").forEach((z) => {
  const pdf = (liste) => [...liste].filter(EST_PIECE);
  z.querySelector(".f-depot").addEventListener("change", (e) => { const tous = e.target.files.length, f = pdf(e.target.files); e.target.value = ""; if(!ETAT.societe){ alert("Choisissez d’abord la société."); return; } if(f.length < tous) alert((tous - f.length) + " fichier" + (tous - f.length > 1 ? "s" : "") + " écarté" + (tous - f.length > 1 ? "s" : "") + " : VITIS lit les PDF (y compris scannés) et les photos JPG ou PNG."); if(f.length) lirePieces(f); });
  ["dragenter", "dragover"].forEach((n) => z.addEventListener(n, (e) => { e.preventDefault(); z.classList.add("survol"); }));
  ["dragleave", "drop"].forEach((n) => z.addEventListener(n, (e) => { e.preventDefault(); z.classList.remove("survol"); }));
  z.addEventListener("drop", (e) => { const f = pdf(e.dataTransfer ? e.dataTransfer.files : []); if(!ETAT.societe){ alert("Choisissez d’abord la société."); return; } if(f.length) lirePieces(f); else alert("Format non accepté : VITIS lit les fichiers PDF (y compris scannés) et les photos JPG ou PNG. Enregistrez d’abord la pièce dans l’un de ces formats."); });
});
majDepots();

function idCVI(c){ return c ? "33" + c.commune + c.prefixe + c.section + c.numero : null; }
function afficherCVI(){
  const C = ETAT.cvi, D = ETAT.dr, annee = new Date().getFullYear();
  if(!C && !D && !ETAT.inao && !(ETAT.baux || []).length && !ETAT.prixVins){ etat("etat-cepages", ""); return; }
  const BX = bauxIndex();
  const parts = [];
  if(C){
    const detenues = new Map((ETAT.parcelles || []).map((p) => [p.ref, p]));
    /* rapprochement : référence directe, sinon ancienne commune devenue préfixe (même section, même numéro) */
    const trouver = (c) => { if(!c) return null; const d = idCVI(c); if(detenues.has(d)) return d;
      for(const r of detenues.keys()) if(r.slice(5, 8) === c.commune && r.slice(8) === c.section + c.numero) return r; return null; };
    const parParcelle = new Map();
    C.plantees.forEach((x) => { const ref = trouver(x.cle) || idCVI(x.cle) || x.code_commune + x.ref; x.idu = ref; x.detenue = detenues.has(ref);
      const e = parParcelle.get(ref) || {ref, lieu: x.lieu_dit, m2: 0, fv: new Set(), detenue: x.detenue}; e.m2 += x.surface_m2; if(x.faire_valoir) e.fv.add(x.faire_valoir); parParcelle.set(ref, e); });
    const age = (x) => { const m = /(\d{4})$/.exec(x.campagne || ""); return m ? Math.max(0, annee - +m[1]) : null; };
    const cep = new Map();
    C.plantees.forEach((x) => { const e = cep.get(x.cepage) || {m2: 0, ageP: 0, ageM: 0, denP: 0, denM: 0}; e.m2 += x.surface_m2;
      const a = age(x); if(a != null){ e.ageP += a * x.surface_m2; e.ageM += x.surface_m2; } if(x.densite){ e.denP += x.densite * x.surface_m2; e.denM += x.surface_m2; } cep.set(x.cepage, e); });
    const tot = C.total_lu_m2, fermier = C.plantees.filter((x) => /fermier/i.test(x.faire_valoir || "")).reduce((s, x) => s + x.surface_m2, 0);
    const ageMoy = C.plantees.reduce((s, x) => s + (age(x) || 0) * x.surface_m2, 0) / (tot || 1), denMoy = C.plantees.reduce((s, x) => s + (x.densite || 0) * x.surface_m2, 0) / (tot || 1);
    const jeunes = C.plantees.filter((x) => (age(x) ?? 99) < 4).reduce((s, x) => s + x.surface_m2, 0);
    /* écarts à regarder */
    const lignes = [];
    parParcelle.forEach((e) => { const fv = [...e.fv].join(", "), m = [];
      if(e.fv.has("Propriétaire") && !e.detenue) m.push("déclarée en propriété au CVI, absente du fichier des propriétaires de la société (autre propriétaire du groupe, apport, ou relevé à corriger)");
      if(e.fv.has("Fermier") && e.detenue) m.push("déclarée en fermage au CVI alors que la société en est propriétaire");
      if(e.fv.has("Fermier") && !e.detenue){ const b = BX.get(cleRef(e.ref)); m.push(b ? "exploitée en fermage, bail déposé (" + b.bail.fichier + ")" : "exploitée en fermage : bail rural à obtenir"); }
      const p = detenues.get(e.ref); if(p && p.contenance_m2 && e.m2 > p.contenance_m2 * 1.02) m.push("plantée sur plus que la contenance cadastrale (" + nf.format(p.contenance_m2) + " m²)");
      if(m.length) lignes.push({ref: e.ref, lieu: e.lieu || (p && p.adresse) || "", m2: e.m2, fv, detenue: e.detenue ? "détenue" : "non détenue", m}); });
    ETAT.cviParParcelle = new Map([...parParcelle].map(([k, e]) => [k, e.m2]));   /* envoi 51 : contrôle des surfaces */
    const auCVI = new Set(parParcelle.keys()), nonPlantees = new Set((C.non_plantees || []).map((x) => trouver(x.cle) || idCVI(x.cle)));
    (ETAT.parcelles || []).filter((p) => p.vigne && !auCVI.has(p.ref)).forEach((p) => lignes.push({ref: p.ref, lieu: p.adresse || "", m2: 0, fv: nonPlantees.has(p.ref) ? "non plantée (arrachée)" : "—", detenue: "détenue, en vigne au cadastre",
      m: [nonPlantees.has(p.ref) ? "arrachée selon le CVI, toujours en nature de vigne au cadastre" : "en nature de vigne au cadastre, absente du relevé CVI"]}));
    lignes.sort((a, b) => a.ref.localeCompare(b.ref));
    /* supposées louées (déduction) confrontées au CVI */
    const louees = ETAT.louees || [], confirmees = louees.filter((l) => parParcelle.has(l.ref) && parParcelle.get(l.ref).fv.has("Fermier")).length;
    const motifs = new Map(); lignes.forEach((x) => x.m.forEach((t) => { const k = t.split(" (")[0].split(" : ")[0]; motifs.set(k, (motifs.get(k) || 0) + 1); }));
    ETAT.cviRapprochement = {lignes, cep, tot, fermier, ageMoy, denMoy, jeunes, confirmees, nbLouees: louees.length, motifs};
    if(ETAT.resultats && ETAT.resultats.size){ controleSurfaces(); voyants(); }
    $("chiffres-cepages").innerHTML = chiffre(ha(tot) + " ha", "plantés au CVI" + (C.total_releve_m2 != null ? (C.total_releve_m2 === tot ? " (total du relevé ✓)" : " (relevé : " + ha(C.total_releve_m2) + " ha)") : ""))
      + chiffre(ha(tot - fermier) + " ha", "en propriété") + chiffre(ha(fermier) + " ha", "en fermage") + chiffre(Math.round(ageMoy) + " ans", "âge moyen des vignes")
      + chiffre(nf.format(Math.round(denMoy)), "pieds/ha en moyenne") + chiffre(ha(jeunes) + " ha", "jeunes vignes (moins de 4 ans)");
    $("t-cepages").tBodies[0].innerHTML = [...cep].sort((a, b) => b[1].m2 - a[1].m2).map(([k, e]) => "<tr><td>" + echap(k) + '</td><td class="n">' + ha(e.m2) + '</td><td class="n">' + Math.round(e.m2 / tot * 100) + ' %</td><td class="n">' + (e.ageM ? Math.round(e.ageP / e.ageM) + " ans" : "—") + '</td><td class="n">' + (e.denM ? nf.format(Math.round(e.denP / e.denM)) : "—") + "</td></tr>").join("");
    $("motifs-cvi").innerHTML = [...motifs].map(([k, n]) => chiffre(nf.format(n), k)).join("") + (louees.length ? chiffre(confirmees + " / " + louees.length, "supposées louées confirmées en fermage par le CVI") : "");
    $("t-cvi-ecarts").tBodies[0].innerHTML = lignes.map((x) => '<tr><td class="ref">' + refHtml(x.ref, true) + "</td><td>" + echap(x.lieu) + '</td><td class="n">' + (x.m2 ? nf.format(x.m2) : "—") + "</td><td>" + echap(x.fv) + "</td><td>" + echap(x.detenue) + '</td><td class="ecart">' + echap(x.m.join(" ; ")) + "</td></tr>").join("")
      || '<tr><td colspan="6" class="aide">Rien à regarder : le relevé CVI concorde avec le fichier des propriétaires.</td></tr>';
    $("t-cvi").tBodies[0].innerHTML = C.plantees.map((x) => '<tr><td class="ref">' + refHtml(x.idu, true) + "</td><td>" + echap(x.lieu_dit) + "</td><td>" + echap(x.produit) + "</td><td>" + echap(x.cepage) + '</td><td class="n">' + nf.format(x.surface_m2) + "</td><td>" + echap(x.campagne) + '</td><td class="n">' + (x.densite ? nf.format(x.densite) : "—") + "</td><td>" + echap(x.faire_valoir || "—") + "</td></tr>").join("");
    $("n-sous-parcelles").textContent = "(" + nf.format(C.plantees.length) + ")";
    $("bloc-cvi").hidden = false;
    const K = afficherConformite();
    $("n-cepages").textContent = lignes.length + (ETAT.inao && ETAT.inaoRapprochement ? ETAT.inaoRapprochement.lignes.length : 0) + (K ? K.lignes.filter((x) => x.niveau === "non" || x.niveau === "verifier").length + K.proportions.filter((x) => x.niveau === "non").length : 0);
    parts.push("Relevé CVI n° " + (C.cvi || "?") + " du " + (C.edite_le || "?") + " lu : " + nf.format(C.plantees.length) + " sous-parcelles, " + ha(tot) + " ha." + (C.total_releve_m2 != null && C.total_releve_m2 !== tot ? " Attention : le total lu diffère du total imprimé (" + ha(C.total_releve_m2) + " ha)." : ""));
    if(!(ETAT.parcelles || []).length) parts.push("Lancez l’analyse de la société pour le rapprochement avec les parcelles détenues.");
  }
  if(D){
    $("t-dr").tBodies[0].innerHTML = D.produits.map((p) => "<tr><td>" + echap(p.produit) + " <span class=\"aide\">" + echap(p.code) + '</span></td><td class="n">' + ha(p.surface_m2) + '</td><td class="n">' + nf.format(p.commercialisable_hl) + '</td><td class="n">' + (p.surface_m2 ? (p.commercialisable_hl / (p.surface_m2 / 10000)).toLocaleString("fr-FR", {maximumFractionDigits: 1}) : "—") + "</td></tr>").join("");
    $("bloc-dr").hidden = false;
    parts.push("Déclaration de récolte, campagne " + (D.campagne || "?") + " : " + D.produits.length + " produit(s).");
  }
  if(ETAT.inao) parts.push(afficherINAO());
  if(ETAT.prixVins){ const P = ETAT.prixVins, M = ETAT.prixVinsModif;
    $("prix-vins-titre").textContent = "— arrêté du " + dateFr(P.date_arrete) + ", campagne " + (P.campagne || "?") + (M ? ", modifié le " + dateFr(M.date_arrete) : "") + ((M && M.bouteille_ht) || P.bouteille_ht ? " ; mise en bouteille : " + ((M && M.bouteille_ht) || P.bouteille_ht).toLocaleString("fr-FR") + " € HT" : "");
    $("n-prix-vins").textContent = "(" + P.prix.length + (P.douteux ? ", dont " + P.douteux + " à vérifier" : "") + ")";
    const lib = (x) => x.couleur === "blanc" ? "blancs " + (x.sorte === "liquoreux" ? "liquoreux" : "secs") : "rouges et rosés", eu = (v) => v != null ? v.toLocaleString("fr-FR", {minimumFractionDigits: 2}) : "—";
    $("t-prix-vins").tBodies[0].innerHTML = P.prix.map((x) => "<tr><td>" + lib(x) + "</td><td>" + echap(x.appellation) + '</td><td class="n">' + eu(x.tonneau) + '</td><td class="n">' + eu(x.hl) + '</td><td class="' + (x.douteux ? "ecart" : "") + '">' + (x.douteux ? "à vérifier" + (x.hl_lu != null && x.hl_lu !== x.hl ? " (lu " + eu(x.hl_lu) + ")" : "") : "concordante") + "</td></tr>").join("");
    $("bloc-prix-vins").hidden = false; }
  if(ETAT.prixVins) parts.push("Arrêté préfectoral du prix des vins" + (ETAT.prixVins.date_arrete ? " du " + dateFr(ETAT.prixVins.date_arrete) : "") + " lu (campagne " + (ETAT.prixVins.campagne || "?") + ", récolte " + (ETAT.prixVins.recolte || "?") + ") : " + ETAT.prixVins.prix.length + " prix" + (ETAT.prixVins.douteux ? ", dont " + ETAT.prixVins.douteux + " à vérifier" : "") + ".");
  else if(ETAT.prixVinsModif) parts.push("Arrêté modificatif du prix des vins lu ; déposez aussi l’arrêté principal.");
  if((ETAT.baux || []).length) parts.push(afficherBaux(BX));
  etat("etat-cepages", parts.join(" "));
  piecesAReclamer();
  afficherAppreciation();
}

/* ---------- envoi 24 (01/12/2026) : conformité des cépages et des densités aux cahiers des charges de l'INAO ----------
   Premier rang (classement du 30/11/2026). Règles relevées sur les cahiers des charges homologués en vigueur au 01/12/2026
   (BO du ministère de l'Agriculture), chapitres V (encépagement, proportions), VI 1° a (densité, écartements) et XI (mesures
   transitoires). Écartements en cm ; « bascule » = date avant laquelle la vigne relève des dispositions anciennes. */
const CDC_ROUGES = ["cabernet franc", "cabernet sauvignon", "carmenere", "cot", "merlot", "petit verdot"];
const CDC_BLANCS = ["muscadelle", "sauvignon", "sauvignon gris", "semillon"];
const CDC_ACC_BLANCS = ["colombard", "merlot blanc", "ugni blanc"];
const CDC_ADAPT_ROUGES = ["arinarnoa", "castets", "marselan", "touriga nacional"];
const CDC_ADAPT_BLANCS = ["alvarinho", "floreal", "liliorila", "sauvignac", "souvignier gris"];
/* vignes plantées avant le 1er août 2008 entre 2 000 et 3 300 pieds/ha (Bordeaux, Bordeaux supérieur, Crémant) : fin de campagne → dernière récolte */
const CDC_GIRONDE_ANCIENNES = {min: 2000, max: 3300, tranches: [[1980, 2033, " (avec réduction progressive des surfaces revendiquées, 100 % au 1er août 2034)"], [1985, 2036, ""], [1990, 2041, ""], [1995, 2046, ""], [2008, 2050, ""]]};
const CDC = {
  margaux: {nom: "Margaux", rang: 1, texte: "arrêté du 31 mars 2023 (JORF du 5 avril 2023)", url: "https://info.agriculture.gouv.fr/boagri/document_administratif-e303df21-7cba-4e9b-9c6a-b1d80356019f/telechargement",
    couleurs: {rouge: {principaux: CDC_ROUGES, adaptation: ["castets"], maxAdaptation: 0.05}},
    bascule: 2009, enPlace: "en place au 31 juillet 2009", regles: [{min: 7000, rangMax: 150, surfaceMax: 1.43}],
    anciennes: [{min: 7000, max: Infinity, fin: null, texte: "écartements non contrôlés (vigne en place au 31 juillet 2009)"}, {min: 6500, max: 7000, fin: null, texte: "droit maintenu jusqu’à l’arrachage"}, {min: 4000, max: 6500, fin: 2035, texte: "droit maintenu jusqu’à l’arrachage et au plus tard en 2035, sous réserve des règles de palissage et de hauteur de feuillage"}]},
  "haut medoc": {nom: "Haut-Médoc", rang: 2, texte: "arrêté du 31 juillet 2025 (JORF du 5 août 2025)", url: "https://info.agriculture.gouv.fr/boagri/document_administratif-f1b84e6a-7c8c-4bdb-916f-9cae0b31ba08/telechargement",
    couleurs: {rouge: {principaux: CDC_ROUGES, adaptation: CDC_ADAPT_ROUGES, maxAdaptation: 0.05}},
    bascule: 2009, enPlace: "en place au 31 juillet 2009", regles: [{min: 6500, rangMax: 180, piedMin: 70}],
    anciennes: [{min: 6500, max: Infinity, fin: null, texte: "écartements non contrôlés (vigne antérieure au 31 juillet 2009)"}, {min: 5000, max: 6500, fin: 2035, texte: "droit maintenu jusqu’à la récolte 2035 incluse"}]},
  medoc: {nom: "Médoc", rang: 3, texte: "arrêté du 31 juillet 2025 (JORF du 5 août 2025)", url: "https://info.agriculture.gouv.fr/boagri/document_administratif-215c7e43-3794-4aea-b062-4ed370573b8c/telechargement",
    couleurs: {rouge: {principaux: CDC_ROUGES, adaptation: CDC_ADAPT_ROUGES, maxAdaptation: 0.05}, blanc: {principaux: CDC_BLANCS, adaptation: CDC_ADAPT_BLANCS, maxAdaptation: 0.05}},
    bascule: 2009, enPlace: "en place au 31 juillet 2009", regles: [{min: 5000, rangMax: 200, piedMin: 70}],
    anciennes: [{min: 5000, max: Infinity, fin: null, texte: "écartements non contrôlés (vigne antérieure au 31 juillet 2009)"}]},
  "bordeaux superieur": {nom: "Bordeaux supérieur", rang: 4, texte: "arrêté du 4 juin 2026 (JORF du 7 juin 2026)", url: "https://info.agriculture.gouv.fr/boagri/document_administratif-c512f50d-019b-4db3-99fc-e61092b553a8/telechargement",
    couleurs: {rouge: {principaux: CDC_ROUGES, adaptation: CDC_ADAPT_ROUGES.concat("vidoc"), maxAdaptation: 0.05},
      blanc: {principaux: CDC_BLANCS, accessoires: CDC_ACC_BLANCS, maxAccessoires: 0.30, adaptation: CDC_ADAPT_BLANCS.slice(1), maxAdaptation: 0.05}},
    bascule: 2008, enPlace: "plantée avant le 1er août 2008", regles: [{min: 4500, rangMax: 220, piedMin: 80}, {min: 3300, rangMax: 300, piedMin: 80, libelle: "densité réduite à 3 300 pieds/ha"}],
    anciennes: [{min: 3300, max: Infinity, fin: null, texte: "écartements non contrôlés (vigne antérieure au 1er août 2008)"}], gironde: true},
  bordeaux: {nom: "Bordeaux", rang: 5, texte: "arrêté du 13 mai 2026 (JORF du 19 mai 2026)", url: "https://info.agriculture.gouv.fr/boagri/document_administratif-b4abea2e-df6b-4d43-96b2-ec396770aa24/telechargement",
    couleurs: {rouge: {principaux: CDC_ROUGES, adaptation: CDC_ADAPT_ROUGES.concat("vidoc"), maxAdaptation: 0.05},
      blanc: {principaux: CDC_BLANCS, accessoires: CDC_ACC_BLANCS, maxAccessoires: 0.30, adaptation: CDC_ADAPT_BLANCS, maxAdaptation: 0.05}},
    bascule: 2008, enPlace: "plantée avant le 1er août 2008", regles: [{min: 4000, rangMax: 250, piedMin: 80}, {min: 3300, rangMax: 300, piedMin: 80, libelle: "densité réduite à 3 300 pieds/ha"}],
    anciennes: [{min: 3300, max: Infinity, fin: null, texte: "écartements non contrôlés (vigne antérieure au 1er août 2008)"}], gironde: true},
  "cremant de bordeaux": {nom: "Crémant de Bordeaux", rang: 6, texte: "arrêté du 4 juin 2026 (BO du 18 juin 2026)", url: "https://info.agriculture.gouv.fr/boagri/document_administratif-fa74935f-073a-41fa-8a16-c18a275e5abc/telechargement",
    couleurs: {blanc: {principaux: CDC_ROUGES.concat(CDC_BLANCS), accessoires: CDC_ACC_BLANCS, maxAccessoires: 0.30}, rose: {principaux: CDC_ROUGES.concat(CDC_BLANCS)}},
    bascule: 2008, enPlace: "plantée avant le 1er août 2008", regles: [{min: 4000, rangMax: 250, piedMin: 85}, {min: 3300, rangMax: 300, piedMin: 85, libelle: "densité réduite à 3 300 pieds/ha"}],
    anciennes: [{min: 3300, max: Infinity, fin: null, texte: "écartements non contrôlés (vigne antérieure au 1er août 2008)"}], gironde: true, mousseux: true},
};
/* « CABERNET-SAUVIGNON N » → « cabernet sauvignon » ; « MALBEC », « PRESSAC » → « cot » */
function cepageCdc(t){
  let c = sansAccent(t).replace(/\b(n|b|g|rs|rg)$/, "").trim();
  if(/^(malbec|pressac|cot)\b/.test(c)) return "cot";
  return c;
}
function couleurCepage(t){ const m = /\b(N|B|G|RS|RG)\s*$/.exec(String(t || "").toUpperCase().trim()); return m ? (m[1] === "N" ? "rouge" : "blanc") : null; }
/* campagne de plantation « 1998/1999 » ou « 1999 » → {fin, sure} (fin = année de fin de campagne, au 31 juillet) */
function campagnePlantation(t){
  const a = String(t || "").match(/\d{4}/g); if(!a) return null;
  return a.length >= 2 ? {fin: +a[a.length - 1], sure: true} : {fin: +a[0], sure: false};
}
/* appellation contrôlée pour une sous-parcelle : produit du relevé, sinon la plus précise couvrant la parcelle */
function cdcDuProduit(produit){
  const p = " " + sansAccent(produit) + " ";
  for(const k of Object.keys(CDC).sort((a, b) => b.length - a.length)) if(p.includes(" " + k + " ")) return k;
  return null;
}
function appellationsDeParcelle(ref, INAO){
  const att = INAO.get(ref);
  if(att && att.statut && att.statut !== "hors AOC") return {liste: [...att.aoc].map(sansAccent), source: "attestation INAO"};
  if(att && att.statut === "hors AOC") return {liste: [], source: "attestation INAO (hors AOC)"};
  const r = ETAT.resultats.get(ref); const l = r && r.appellations && r.appellations.liste ? r.appellations.liste.map((a) => sansAccent(a.appellation)) : [];
  return {liste: l, source: "délimitation numérisée"};
}
/* contrôle d'une sous-parcelle au regard d'un cahier des charges : {niveau, constats, fin} — niveaux : conforme, transitoire, verifier, non */
function controlerCdc(x, k, couleur){
  const R = CDC[k], c = cepageCdc(x.cepage), constats = []; let niveau = "conforme", fin = null;
  const pire = (n) => { const o = {conforme: 0, transitoire: 1, verifier: 2, non: 3}; if(o[n] > o[niveau]) niveau = n; };
  const C = R.couleurs[couleur];
  if(!C){ pire("non"); constats.push(R.nom + " n’admet pas de vin " + couleur); return {niveau, constats, fin}; }
  if((C.adaptation || []).includes(c)) constats.push("variété d’intérêt à fin d’adaptation (« " + c + " ») : admise sous réserve d’une convention INAO, ODG et opérateur");
  else if((C.accessoires || []).includes(c)) {}
  else if(!C.principaux.includes(c)){ pire("non"); constats.push("cépage « " + (x.cepage || "?") + " » non admis en " + R.nom + " " + couleur); }
  const camp = campagnePlantation(x.campagne), d = x.densite, pied = x.pied_cm, rang = x.rang_cm;
  if(!camp){ pire("verifier"); constats.push("date de plantation non lue"); return {niveau, constats, fin}; }
  if(!d){ pire("verifier"); constats.push("écartements non lus : densité non calculée"); return {niveau, constats, fin}; }
  /* vigne relevant des dispositions anciennes ? (fin de campagne ≤ année de bascule ; une année seule sur l'année de bascule est ambiguë) */
  const ancienne = camp.fin <= R.bascule, ambigue = !camp.sure && camp.fin === R.bascule;
  if(ambigue) constats.push("campagne de plantation « " + x.campagne + " » : à confirmer au regard de la date de bascule (" + R.enPlace + ")");
  if(ancienne){
    const a = R.anciennes.find((t) => d >= t.min && d < t.max);
    if(a){ if(a.fin || /^droit/.test(a.texte)){ pire("transitoire"); fin = a.fin; constats.push(nf.format(d) + " pieds/ha, vigne " + R.enPlace + " : " + a.texte); } }
    else if(R.gironde && d >= CDC_GIRONDE_ANCIENNES.min && d < CDC_GIRONDE_ANCIENNES.max){
      const t = CDC_GIRONDE_ANCIENNES.tranches.find((q) => camp.fin <= q[0]) || CDC_GIRONDE_ANCIENNES.tranches[CDC_GIRONDE_ANCIENNES.tranches.length - 1];
      pire("transitoire"); fin = t[1]; constats.push(nf.format(d) + " pieds/ha, vigne " + R.enPlace + " : droit maintenu jusqu’à l’arrachage et au plus tard jusqu’à la récolte " + t[1] + " incluse" + t[2]); }
    else { pire("non"); constats.push(nf.format(d) + " pieds/ha : en dessous du minimum, même pour une vigne " + R.enPlace + " (" + nf.format(Math.min(...R.anciennes.map((t) => t.min), R.gironde ? CDC_GIRONDE_ANCIENNES.min : Infinity)) + " pieds/ha)"); }
    if(fin && fin < new Date().getFullYear()){ niveau = "non"; constats.push("échéance dépassée"); }
  } else {
    /* première règle satisfaite, sinon la plus proche */
    const essai = R.regles.map((g) => { const m = [];
      const mt = (cm) => (cm / 100).toLocaleString("fr-FR", {minimumFractionDigits: 2, maximumFractionDigits: 2});
      if(g.rangMax && rang && rang > g.rangMax) m.push({t: "écartement entre rangs de " + mt(rang) + " m (maximum " + mt(g.rangMax) + " m)", n: "non"});
      if(g.piedMin && pied && pied < g.piedMin) m.push({t: "écartement entre pieds de " + mt(pied) + " m (minimum " + mt(g.piedMin) + " m)", n: "non"});
      if(g.surfaceMax && pied && rang && pied * rang / 1e4 > g.surfaceMax + 1e-9) m.push({t: "superficie par pied de " + (pied * rang / 1e4).toLocaleString("fr-FR", {maximumFractionDigits: 2}) + " m² (maximum " + g.surfaceMax.toLocaleString("fr-FR") + " m²)", n: "non"});
      /* densité : un manque de moins de 1 % seul peut venir de l'arrondi des écartements au relevé → à vérifier */
      if(d < g.min){ const seul = !m.length && d >= g.min * 0.99; m.unshift({t: nf.format(d) + " pieds/ha pour un minimum de " + nf.format(g.min) + (seul ? " (écart d’arrondi des écartements ?)" : ""), n: seul ? "verifier" : "non"}); }
      return {g, m}; });
    const ok = essai.find((e) => !e.m.length);
    if(ok){ if(ok.g.libelle) constats.push(ok.g.libelle); }
    else { const e = essai.find((q) => q.m.every((z) => z.n === "verifier")) || essai[0]; e.m.forEach((z) => { pire(z.n); constats.push(z.t); }); }
  }
  return {niveau, constats, fin};
}
function controlerConformite(){
  const C = ETAT.cvi; if(!C || !C.plantees.length) return null;
  const INAO = ETAT.inao ? inaoParParcelle() : new Map();
  const valo = new Map(((ETAT.valorisation || {}).evaluees || []).map((x) => [x.ref, x]));
  const lignes = [], parAoc = new Map(); let controle = 0, conforme = 0, transitoire = 0, nonConf = 0, verifier = 0, horsChamp = 0, adaptation = 0;
  C.plantees.forEach((x) => {
    let k = cdcDuProduit(x.produit), source = "produit du relevé", couvre = null;
    if(!k){ couvre = appellationsDeParcelle(x.idu, INAO); const cands = couvre.liste.filter((a) => CDC[a] && !CDC[a].mousseux).sort((a, b) => CDC[a].rang - CDC[b].rang);
      if(cands.length){ k = cands[0]; source = "appellation la plus précise (" + couvre.source + ")"; } }
    if(!k){ horsChamp += x.surface_m2; return; }
    const pr = sansAccent(x.produit), couleur = CDC[k].mousseux ? (/\brose\b/.test(pr) ? "rose" : "blanc") : (/\bblanc\b/.test(pr) ? "blanc" : /\brose\b/.test(pr) ? "rose" : couleurCepage(x.cepage) || "rouge");
    const r = controlerCdc(x, k, couleur); controle += x.surface_m2;
    ({conforme: () => conforme += x.surface_m2, transitoire: () => transitoire += x.surface_m2, verifier: () => verifier += x.surface_m2, non: () => nonConf += x.surface_m2})[r.niveau]();
    const g = k + "|" + couleur, e = parAoc.get(g) || {k, couleur, m2: 0, adapt: 0, acc: 0, nonAdmis: 0}; e.m2 += x.surface_m2;
    const cc = cepageCdc(x.cepage), CC = CDC[k].couleurs[couleur] || {};
    if((CC.adaptation || []).includes(cc)){ e.adapt += x.surface_m2; adaptation += x.surface_m2; } if((CC.accessoires || []).includes(cc)) e.acc += x.surface_m2; parAoc.set(g, e);
    if(r.niveau === "conforme" && !r.constats.some((t) => /adaptation|à confirmer/.test(t))) return;
    /* repli : appellations moins précises couvrant la parcelle, pour lesquelles la sous-parcelle serait conforme */
    let repli = [];
    if(r.niveau === "non" || r.niveau === "transitoire"){ couvre = couvre || appellationsDeParcelle(x.idu, INAO);
      repli = couvre.liste.filter((a) => CDC[a] && !CDC[a].mousseux && CDC[a].rang > CDC[k].rang).sort((a, b) => CDC[a].rang - CDC[b].rang).filter((a) => controlerCdc(x, a, couleur).niveau === "conforme").map((a) => CDC[a].nom); }
    const v = valo.get(x.idu), m = r.constats.slice();
    if(repli.length) m.push("conforme pour " + repli.join(", "));
    if(r.niveau === "non" && v && sansAccent(v.libelle).startsWith(k)) m.push("la valorisation compte la parcelle en « " + v.libelle + " »");
    lignes.push({ref: x.idu, cepage: x.cepage, campagne: x.campagne, densite: x.densite, ecart: x.pied_cm && x.rang_cm ? [x.rang_cm, x.pied_cm].map((c) => (c / 100).toLocaleString("fr-FR", {minimumFractionDigits: 2})).join(" × ") + " m" : "—",
      m2: x.surface_m2, aoc: CDC[k].nom + (couleur !== "rouge" ? " " + couleur : ""), source, niveau: r.niveau, fin: r.fin, m});
  });
  const proportions = [...parAoc.values()].sort((a, b) => CDC[a.k].rang - CDC[b.k].rang).map((e) => { const CC = CDC[e.k].couleurs[e.couleur] || {}, regles = [], m = []; let niveau = "conforme";
    if(CC.maxAdaptation != null){ const t = e.adapt / e.m2; regles.push("variétés d’adaptation ≤ " + Math.round(CC.maxAdaptation * 100) + " % (relevé : " + (t * 100).toLocaleString("fr-FR", {maximumFractionDigits: 1}) + " %)"); if(t > CC.maxAdaptation){ niveau = "non"; m.push("part des variétés d’adaptation dépassée"); } }
    if(CC.maxAccessoires != null){ const t = e.acc / e.m2; regles.push("cépages accessoires ≤ " + Math.round(CC.maxAccessoires * 100) + " % (relevé : " + (t * 100).toLocaleString("fr-FR", {maximumFractionDigits: 1}) + " %)"); if(t > CC.maxAccessoires){ niveau = "non"; m.push("part des cépages accessoires dépassée"); } }
    if(!regles.length) regles.push("pas de règle de proportion");
    return {aoc: CDC[e.k].nom + (e.couleur !== "rouge" ? " " + e.couleur : ""), m2: e.m2, regles, niveau, m}; });
  const ordre = {non: 0, verifier: 1, transitoire: 2, conforme: 3};
  lignes.sort((a, b) => ordre[a.niveau] - ordre[b.niveau] || a.ref.localeCompare(b.ref));
  const echeances = lignes.filter((x) => x.niveau === "transitoire" && x.fin).map((x) => x.fin);
  const textes = [...new Set([...parAoc.values()].map((e) => e.k))].sort((a, b) => CDC[a].rang - CDC[b].rang).map((k) => CDC[k]);
  return {lignes, proportions, controle, conforme, transitoire, nonConf, verifier, horsChamp, adaptation, prochaine: echeances.length ? Math.min(...echeances) : null, textes,
    nbNon: lignes.filter((x) => x.niveau === "non").length, nbTrans: lignes.filter((x) => x.niveau === "transitoire").length, nbVerif: lignes.filter((x) => x.niveau === "verifier").length};
}
function afficherConformite(){
  const K = controlerConformite(); ETAT.conformite = K;
  if(!K){ $("bloc-conformite").hidden = true; return null; }
  const lib = {non: "non conforme", verifier: "à vérifier", transitoire: "régime transitoire", conforme: "conforme"};
  $("chiffres-conformite").innerHTML = chiffre(ha(K.controle) + " ha", "contrôlés au regard d’un cahier des charges") + chiffre(ha(K.conforme) + " ha", "conformes")
    + chiffre(ha(K.transitoire) + " ha", "sous régime transitoire" + (K.prochaine ? " (première échéance : récolte " + K.prochaine + ")" : "")) + chiffre(ha(K.nonConf) + " ha", "non conformes")
    + (K.verifier ? chiffre(ha(K.verifier) + " ha", "à vérifier") : "") + (K.horsChamp ? chiffre(ha(K.horsChamp) + " ha", "non contrôlés (appellation sans règles intégrées)") : "");
  $("t-proportions").tBodies[0].innerHTML = K.proportions.map((p) => "<tr><td>" + echap(p.aoc) + '</td><td class="n">' + ha(p.m2) + "</td><td>" + echap(p.regles.join(" ; ")) + '</td><td class="' + (p.niveau === "non" ? "grave" : "") + '">' + echap(p.m.join(" ; ") || "conforme") + "</td></tr>").join("");
  $("t-conformite").tBodies[0].innerHTML = K.lignes.map((x) => '<tr><td class="ref">' + refHtml(x.ref, true) + "</td><td>" + echap(x.cepage) + "</td><td>" + echap(x.campagne || "—") + '</td><td class="n">' + (x.densite ? nf.format(x.densite) : "—") + "</td><td>" + echap(x.ecart) + "</td><td>" + echap(x.aoc) + '<br><span class="aide">' + echap(x.source) + '</span></td><td class="' + (x.niveau === "non" ? "grave" : "ecart") + '"><b>' + lib[x.niveau] + "</b> : " + echap(x.m.join(" ; ")) + "</td></tr>").join("")
    || '<tr><td colspan="7" class="aide">Toutes les sous-parcelles contrôlées sont conformes (cépage admis, densité et écartements).</td></tr>';
  $("textes-cdc").innerHTML = K.textes.map((t) => '<li><a href="' + t.url + '" target="_blank" rel="noopener">Cahier des charges de l’AOC « ' + echap(t.nom) + " »</a>, homologué par " + echap(t.texte) + "</li>").join("");
  $("bloc-conformite").hidden = false;
  return K;
}

/* ---------- envoi 28 (01/12/2026) : éléments d'appréciation SAFER et contrôle des structures (second rang, arbitrage du 13/11 :
   faits seulement, aucune conclusion). Règles relevées le 01/12/2026 : loi n° 2026-796 du 18 août 2026 (art. 37, C. rur. L. 143-6
   réécrit), loi n° 2021-1756 du 23 décembre 2021 (C. rur. L. 333-1 et s.), arrêté du préfet de la région Nouvelle-Aquitaine du
   22 juillet 2024 (seuil d'agrandissement significatif : 140 ha), SDREA Nouvelle-Aquitaine du 6 septembre 2023 (seuil : 70 ha de
   SAU pondérée, équivalences des vignes en annexe 2). */
const NATURE_AGRI = /^(T|TERRES?|P|PA|PC|PP|PRES?|PRÉS?|PATURES?|PÂTURES?|PRAIRIES?|PACAGES?|P[AÂ]TIS|VI|VIGNES?|VE|VERGERS?)$/i;
/* ---------- envoi 29 (01/12/2026) : surface pondérée au sens du SDREA Nouvelle-Aquitaine ----------
   Arrêté du préfet de la région Nouvelle-Aquitaine du 6 septembre 2023 (R75-2023-09-06-00001), relu sur la pièce déposée par JFD :
   annexe 2 « Coefficients d'équivalence pour les productions » — vignes à raisin de cuve d'AOP : groupe 1 = 3, groupe 2 = 6,
   groupe 3 = 10, groupe 4 = 16,9 ; autres vignes (IGP, sans IG, eau-de-vie, raisin de table, vignes mères) = 2,2 ;
   vignes destinées au Cognac = 5,3 ; céréales, oléagineux, protéagineux, fourrages et prairies = 1.
   Liste « Groupes d'appellation pour le coefficient viticulture AOP » (même annexe), recopiée telle quelle.
   Art. 4 : zone 1 (11 départements hors Pyrénées-Atlantiques) : seuil de contrôle 70 ha de SAU pondérée ; art. 5 : agrandissement
   excessif au-delà de 140 ha de SAU pondérée par chef d'exploitation (zone 1). */
const SDREA_COEF = {1: 3, 2: 6, 3: 10, 4: 16.9, autres: 2.2, cognac: 5.3, terres: 1};
/* [clé normalisée, groupe, précision de couleur éventuelle] — la clé doit ouvrir l'intitulé (après « AOC », « AOP ») */
const SDREA_GROUPES = [
  ["cotes du marmandais", 1, "rouge"], ["1eres cotes de bordeaux", 1], ["premieres cotes de bordeaux", 1], ["bergerac", 1], ["blaye cotes de bordeaux", 1],
  ["bordeaux superieur", 1], ["bordeaux", 1], ["buzet", 1, "rouge"], ["cadillac cotes de bordeaux", 1], ["cadillac", 1], ["castillon cotes de bordeaux", 1],
  ["cerons", 1], ["clairet", 1], ["cotes bourg", 1], ["cotes bx saint macaire", 1], ["cotes de bordeaux saint macaire", 1], ["cotes de bergerac", 1, "blanc"],
  ["cotes de blaye", 1], ["cotes de bordeaux", 1], ["cotes de bourg", 1], ["cotes du brulhois", 1], ["duras", 1, "rouge"], ["entre deux mers haut benauge", 1],
  ["entre deux mers", 1], ["francs cotes de bordeaux", 1], ["fronsac", 1], ["graves de vayres", 1], ["graves superieur", 1], ["graves superieures", 1], ["montravel", 1, "blanc"],
  ["ste foy bordeaux", 1], ["sainte foy bordeaux", 1], ["sainte foy cotes de bordeaux", 1], ["bearn", 1], ["jurancon sec", 1], ["madiran", 1], ["pacherenc sec", 1],
  ["pacherenc du vic bilh sec", 1], ["tursan", 1], ["haut poitou", 1], ["anjou villages", 1], ["anjou", 1], ["cabernet d anjou", 1], ["coteaux de saumur", 1],
  ["cremant de loire", 1], ["rose d anjou", 1], ["rose de loire", 1], ["saumur", 1],
  ["barsac", 2], ["canon fronsac", 2], ["cotes de bergerac", 2, "rouge"], ["cotes montravel", 2], ["cotes de montravel", 2], ["graves", 2], ["haut montravel", 2],
  ["irouleguy", 2], ["jurancon", 2], ["loupiac", 2], ["medoc", 2], ["monbazillac", 2], ["montravel", 2, "rouge"], ["pacherenc", 2], ["pecharmant", 2], ["rosette", 2],
  ["sainte croix du mont", 2], ["saussignac", 2], ["sauternes", 2], ["haut medoc", 2], ["lussac", 2], ["montagne", 2], ["puisseguin", 2], ["saint georges", 2],
  ["lalande de pomerol", 3], ["listrac", 3], ["moulis", 3], ["saint emilion", 3],
  ["margaux", 4], ["pauillac", 4], ["pessac leognan", 4], ["pomerol", 4], ["saint estephe", 4], ["saint julien", 4]];
/* groupe d'un intitulé d'appellation ou de produit : {g, coef, libelle} — g = 1 à 4, « autres », « cognac », ou null (AOP non classée) */
function groupeSdrea(texte, couleur){
  let t = " " + sansAccent(texte).replace(/\b(aoc|aop|ao|vin|vins)\b/g, " ").replace(/\s+/g, " ").trim() + " ";
  if(/ (igp|vsig|sans ig|vin de france|table|porte greffe|vignes? meres?) /.test(t)) return {g: "autres", coef: SDREA_COEF.autres, libelle: "autres vignes (hors AOP)"};
  if(/ (cognac|pineau des charentes) /.test(t)) return {g: "cognac", coef: SDREA_COEF.cognac, libelle: "vignes destinées au Cognac"};
  const c = couleur || (/ blanc /.test(t) ? "blanc" : / rose /.test(t) ? "rose" : / rouge /.test(t) ? "rouge" : null);
  t = t.trim();
  const cands = SDREA_GROUPES.filter(([k, g, col]) => (t === k || t.startsWith(k + " ")) && (!col || !c || col === c)).sort((a, b) => b[0].length - a[0].length);
  if(!cands.length) return {g: null, coef: null, libelle: "AOP absente de la liste du schéma"};
  const [k, g] = cands[0];
  return {g, coef: SDREA_COEF[g], libelle: "vignes d’AOP, groupe " + g, cle: k};
}
/* surface pondérée de la société, estimée : vignes du relevé du casier (propriété et fermage), à défaut vigne au cadastre des parcelles
   détenues ; terres et prés détenus au coefficient 1 ; vergers non pondérés (coefficient selon l'espèce, non lu). */
function surfacePondereeSdrea(){
  const C = ETAT.cvi, INAO = ETAT.inao ? inaoParParcelle() : new Map(), grp = new Map(), nonClassees = new Map(); let base = null, vigneM2 = 0, ponderee = 0, aConfirmer = 0;
  const ajoute = (cle, libelle, coef, m2) => { const e = grp.get(cle) || {libelle, coef, m2: 0}; e.m2 += m2; grp.set(cle, e); vigneM2 += m2; ponderee += m2 * coef; };
  /* appellation la plus précise couvrant la parcelle (même ordre que l'anneau de la Synthèse : le groupe le plus élevé l'emporte à défaut) */
  const parParcelle = (ref, couleur) => { const a = appellationsDeParcelle(ref, INAO); if(/hors AOC/.test(a.source)) return {g: "autres", coef: SDREA_COEF.autres, libelle: "autres vignes (hors AOP)", source: a.source};
    const l = a.liste.map((x) => Object.assign(groupeSdrea(x, couleur), {app: x})).filter((x) => x.g != null).sort((x, y) => (+y.g || 0) - (+x.g || 0));
    return l.length ? Object.assign(l[0], {source: a.source}) : null; };
  const range = (G, m2, intitule) => { if(G && G.g != null) ajoute(String(G.g), G.libelle, G.coef, m2);
    else { const k = intitule || "appellation inconnue"; nonClassees.set(k, (nonClassees.get(k) || 0) + m2); aConfirmer += m2; ajoute("1", "vignes d’AOP, groupe 1", SDREA_COEF[1], m2); } };
  if(C && C.plantees && C.plantees.length){ base = "relevé du casier viticole (vignes plantées, en propriété et en fermage)";
    C.plantees.forEach((x) => { const coul = couleurCepage(x.cepage); let G = x.produit ? groupeSdrea(x.produit, coul) : null;
      /* produit illisible ou absent : groupe de la parcelle ; produit reconnu mais absent de la liste (Crémant de Bordeaux…) : gardé tel quel, à confirmer */
      if(!G || (G.g == null && !cdcDuProduit(x.produit))){ const P = x.idu ? parParcelle(x.idu, coul) : null; if(P) G = P; }
      range(G, x.surface_m2 || 0, x.produit || null); }); }
  else { base = "vigne au cadastre des parcelles détenues (relevé du casier non déposé)";
    (ETAT.parcelles || []).filter((p) => p.vigne).forEach((p) => range(parParcelle(p.ref, null), p.contenance_m2 || 0, "parcelle " + p.ref)); }
  let terres = 0, vergers = 0;
  (ETAT.parcelles || []).filter((p) => !p.vigne).forEach((p) => { const n = codesNature(p);
    if(n.some((x) => /^(VE|VERGERS?)$/i.test(x))) vergers += p.contenance_m2 || 0; else if(n.some((x) => NATURE_AGRI.test(x))) terres += p.contenance_m2 || 0; });
  ponderee += terres;
  const lignes = [...grp].sort((a, b) => (+b[0] || 0) - (+a[0] || 0)).map(([, e]) => ({libelle: e.libelle, coef: e.coef, m2: e.m2, pond: e.m2 * e.coef}));
  if(terres) lignes.push({libelle: "terres et prés détenus (hors vigne)", coef: 1, m2: terres, pond: terres});
  return {base, lignes, vigneM2, terres, vergers, ponderee, aConfirmer, nonClassees: [...nonClassees], seuil: 70, excessif: 140};
}
function afficherAppreciation(){
  const P = ETAT.parcelles || []; if(!P.length){ $("bloc-appreciation").hidden = true; ETAT.appreciation = null; return; }
  const dep = new Map(); let tot = 0, agri = 0, vigne = 0;
  P.forEach((p) => { const d = p.ref.slice(0, 2), e = dep.get(d) || {n: 0, m2: 0, agri: 0, vigne: 0}, c = p.contenance_m2 || 0, n = codesNature(p);
    e.n++; e.m2 += c; tot += c; if(p.vigne || n.some((x) => NATURE_AGRI.test(x))){ e.agri += c; agri += c; } if(p.vigne){ e.vigne += c; vigne += c; } dep.set(d, e); });
  const R = ETAT.cviRapprochement, siren = String((ETAT.societe || {}).siren || "").replace(/\s/g, ""), auj = new Date();
  const baux = (ETAT.baux || []).filter((b) => b.preneur_siren && b.preneur_siren === siren), bauxTiers = (ETAT.baux || []).filter((b) => !(b.preneur_siren && b.preneur_siren === siren));
  const anciennete = (b) => b.effet ? Math.floor((auj - new Date(b.effet)) / 3.156e10) : null;
  const A = {tot, agri, vigne, dep: [...dep].sort(), cviTot: R ? R.tot : null, cviFermage: R ? R.fermier : null, louees: (ETAT.louees || []).length,
    baux: baux.map((b) => ({bailleur: b.bailleur, ans: anciennete(b), m2: b.total_lu_m2 || 0})), bauxTiers: bauxTiers.length};
  const regles = [
    "Vente des biens : la SAFER dispose d’un droit de préemption sur l’aliénation à titre onéreux de biens à usage ou vocation agricole (C. rur., art. L. 143-1). Il ne peut s’exercer contre le preneur en place (ou son conjoint, partenaire ou descendant subrogé) qui exploite le bien depuis plus de trois ans, est titulaire du droit de préemption du preneur (art. L. 412-5) et exploite régulièrement au regard du contrôle des structures (art. L. 143-6, réécrit par la loi n° 2026-796 du 18 août 2026).",
    "Cession des titres de la société : la préemption de la SAFER ne vise que la cession de la totalité des parts ou actions d’une société ayant pour objet principal l’exploitation ou la propriété agricole (art. L. 143-1). Toute cession de titres d’une société possédant ou exploitant du foncier agricole doit en outre être déclarée à la SAFER (loi n° 2021-1756 du 23 décembre 2021) ; une autorisation préfectorale est requise si le cessionnaire prend le contrôle de la société et dépasse, toutes surfaces détenues ou exploitées additionnées, le seuil d’agrandissement significatif : 140 ha en Nouvelle-Aquitaine (arrêté du préfet de région du 22 juillet 2024), après application des équivalences du schéma directeur régional.",
    "Contrôle des structures (autorisation d’exploiter, C. rur., art. L. 331-2) : en Nouvelle-Aquitaine, seuil de 70 ha de surface agricole utile pondérée (schéma directeur régional du 6 septembre 2023, zone 1) ; les vignes sont converties par les coefficients d’équivalence de l’annexe 2 du schéma (vignes d’AOP : groupe 1 × 3, groupe 2 × 6, groupe 3 × 10, groupe 4 × 16,9 ; autres vignes × 2,2 ; terres et prairies × 1) ; au-delà de 140 ha de surface pondérée par chef d’exploitation, l’agrandissement est réputé excessif (art. 5). L’opération s’apprécie au niveau de l’exploitant repreneur, toutes ses surfaces additionnées, inconnu à ce stade : la surface pondérée ci-dessus est celle de la société seule.",
    "Les seuils cités sont ceux de la Nouvelle-Aquitaine (Gironde comprise) ; pour une autre région, voir l’arrêté du préfet de région et le schéma directeur régional. Seuils, équivalences et conditions de ces régimes évoluent : à vérifier sur les textes en vigueur à la date de l’opération ; la notification à la SAFER, la déclaration des cessions de titres et, le cas échéant, l’autorisation d’exploiter relèvent de la préparation de l’acte."];
  const S = surfacePondereeSdrea(); A.sdrea = S;
  ETAT.appreciation = Object.assign(A, {regles});
  $("chiffres-appreciation").innerHTML = chiffre(ha(tot) + " ha", "surface cadastrale détenue") + chiffre(ha(agri) + " ha", "dont terres, prés, vignes et vergers (natures cadastrales)")
    + chiffre(ha(vigne) + " ha", "dont vigne au cadastre")
    + (R ? chiffre(ha(R.tot) + " ha", "plantés au relevé du casier, dont " + ha(R.fermier) + " ha en fermage") : "")
    + (A.louees ? chiffre(nf.format(A.louees), "parcelles supposées louées à la société (fermier en place : la société)") : "")
    + (baux.length ? chiffre(nf.format(baux.length), "bail" + (baux.length > 1 ? "x" : "") + " déposé" + (baux.length > 1 ? "s" : "") + " au nom de la société, en place depuis " + baux.map((b) => anciennete(b) != null ? anciennete(b) + " ans" : "?").join(", ")) : "")
    + (bauxTiers.length ? chiffre(nf.format(bauxTiers.length), "bail" + (bauxTiers.length > 1 ? "x" : "") + " déposé" + (bauxTiers.length > 1 ? "s" : "") + " au nom d’un autre preneur") : "");
  const vs = (x) => x.toLocaleString("fr-FR", {maximumFractionDigits: 1});
  $("chiffres-appreciation").innerHTML += chiffre(ha(S.ponderee) + " ha", "surface agricole pondérée estimée de la société (schéma directeur, annexe 2)")
    + chiffre(S.ponderee >= S.excessif * 1e4 ? "&gt; 140 ha" : S.ponderee >= S.seuil * 1e4 ? "&gt; 70 ha" : "&lt; 70 ha", S.ponderee >= S.excessif * 1e4 ? "au-delà du seuil d’agrandissement excessif du schéma (140 ha)" : S.ponderee >= S.seuil * 1e4 ? "au-delà du seuil de contrôle (70 ha), en deçà de 140 ha" : "en deçà du seuil de contrôle du schéma (70 ha)");
  $("t-sdrea").tBodies[0].innerHTML = S.lignes.map((l) => "<tr><td>" + echap(l.libelle) + '</td><td class="n">' + vs(l.coef) + '</td><td class="n">' + ha(l.m2) + '</td><td class="n">' + ha(l.pond) + "</td></tr>").join("")
    + '<tr><td><b>Total</b></td><td></td><td class="n"><b>' + ha(S.vigneM2 + S.terres) + '</b></td><td class="n"><b>' + ha(S.ponderee) + "</b></td></tr>";
  $("note-sdrea").innerHTML = echap("Base des vignes : " + S.base + ". Groupe tiré de l’intitulé du produit au relevé, à défaut de l’appellation la plus élevée couvrant la parcelle (attestation INAO, sinon délimitation numérisée)."
    + (S.aConfirmer ? " " + ha(S.aConfirmer) + " ha sans groupe au schéma (" + S.nonClassees.map(([k, m]) => k + " : " + ha(m) + " ha").join(" ; ") + ") : comptés au groupe 1, à confirmer auprès de la DDTM." : "")
    + (S.vergers ? " Vergers détenus (" + ha(S.vergers) + " ha) non pondérés : coefficient selon l’espèce (8,8 à 9,2 pour les fruits à noyau et à pépins)." : "")
    + " Terres et prés : contenance cadastrale des parcelles détenues, qu’elles soient exploitées par la société ou louées. Estimation à reprendre sur la déclaration de l’exploitant pour toute demande d’autorisation.");
  $("t-appreciation-dep").tBodies[0].innerHTML = A.dep.map(([d, e]) => "<tr><td>" + echap(d) + '</td><td class="n">' + nf.format(e.n) + '</td><td class="n">' + ha(e.m2) + '</td><td class="n">' + ha(e.agri) + '</td><td class="n">' + ha(e.vigne) + "</td></tr>").join("");
  $("regles-appreciation").innerHTML = regles.map((t) => "<li>" + echap(t) + "</li>").join("");
  $("bloc-appreciation").hidden = false;
}

/* ---------- envoi 23 (01/12/2026) : baux ruraux déposés ----------
   Rapprochement des parcelles des baux avec le relevé du casier (parcelles en fermage) et les parcelles détenues :
   clé commune INSEE + section + numéro (préfixe d'ancienne commune ignoré : « MARGAUX » au bail de 2008 = Margaux-Cantenac). */
const cleRef = (ref) => ref ? ref.slice(0, 5) + "|" + ref.slice(8, 10) + "|" + ref.slice(10) : null;
function inseeDeCommune(nom){
  const k = sansAccent(nom || ""); if(!k) return null; const mots = k.split(" ");
  for(const p of (ETAT.parcelles || [])){ const c = sansAccent(p.commune || ""); if(c === k || mots.every((m) => c.split(" ").includes(m))) return p.ref.slice(0, 5); }
  return null;
}
function bauxIndex(){
  const idx = new Map();
  (ETAT.baux || []).forEach((b) => (b.parcelles || []).forEach((p) => { const i = inseeDeCommune(p.commune); p.insee = i;
    if(i && p.section && p.numero) idx.set(i + "|" + p.section.padStart(2, "0") + "|" + String(p.numero).padStart(4, "0"), {bail: b, parcelle: p}); }));
  return idx;
}
const dateFr = (iso) => iso ? iso.split("-").reverse().join("/") : "?";
function termeBail(b){
  const auj = new Date().toISOString().slice(0, 10);
  if(!b.fin) return {texte: "terme non lu", alerte: "terme non lu : vérifier sur la pièce"};
  if(b.fin >= auj){ const ans = (new Date(b.fin) - new Date(auj)) / 3.156e10; return {texte: "jusqu’au " + dateFr(b.fin), alerte: ans < 3 ? "échéance le " + dateFr(b.fin) + " : congé, renouvellement ou nouveau bail à anticiper" : null}; }
  if(/neuf ans/.test(b.renouvellement || "")){ let f = new Date(b.fin); while(f.toISOString().slice(0, 10) < auj) f.setFullYear(f.getFullYear() + 9);
    return {texte: "terme initial " + dateFr(b.fin) + " ; renouvelé par périodes de 9 ans sauf congé, période en cours jusqu’au " + dateFr(f.toISOString().slice(0, 10)), alerte: "terme initial dépassé : vérifier l’absence de congé (renouvellement de neuf ans présumé)"}; }
  if(/ann[ée]e/.test(b.renouvellement || "")) return {texte: "terme initial " + dateFr(b.fin) + " ; reconduit d’année en année", alerte: "terme initial dépassé : bail reconduit d’année en année, vérifier l’absence de congé"};
  return {texte: "terme " + dateFr(b.fin) + " dépassé", alerte: "terme dépassé : renouvellement ou congé à vérifier"};
}
/* ---------- envoi 25 (01/12/2026) : fermage théorique des baux viticoles (Gironde) ----------
   Arrêté-cadre du 8 décembre 2021 (statut du fermage en Gironde), art. 7 A : fermage des vignes AOC = quantité de vin
   (hl/ha, entre minima et maxima par catégorie) × prix annuel de l'hectolitre de l'appellation fixé par arrêté préfectoral
   (vin de la récolte de l'année, hors taxes) ; les parties choisissent l'AOC de base quand la vigne peut prétendre à plusieurs.
   Arbitrage JFD du 01/12/2026 : le prix est lu sur l'arrêté déposé (lecture optique). */
const FERMAGE_GIRONDE_HAUT = ["pauillac", "saint julien", "margaux", "saint estephe", "moulis", "listrac", "pomerol", "lalande de pomerol", "pessac leognan", "saint emilion", "lussac", "puisseguin", "montagne", "saint georges", "haut medoc", "canon fronsac"];
const FERMAGE_LIQUOREUX = ["sauternes", "barsac", "loupiac", "sainte croix du mont", "cadillac", "cerons"];
function fourchetteFermage(appellation, hl){
  const k = sansAccent(appellation || ""), liq = FERMAGE_LIQUOREUX.some((a) => k.startsWith(a)), haut = !liq && FERMAGE_GIRONDE_HAUT.some((a) => k.startsWith(a));
  const max1 = liq ? 8 : haut ? 14 : 11, min = liq ? 2 : 3, texte = liq ? "2 à 8 hl/ha" : "3 à " + max1 + " hl/ha";
  if(hl >= min && hl <= max1) return {ok: true, texte: nf.format(hl) + " hl/ha : dans les fourchettes de l’arrêté-cadre du 8 décembre 2021 (" + texte + " selon la catégorie de la vigne" + (hl >= 7 && !liq ? ", soit la 1re catégorie" : "") + ")"};
  if(hl > max1 && hl <= max1 * 2) return {ok: false, texte: nf.format(hl) + " hl/ha : au-dessus de la 1re catégorie (" + max1 + " hl/ha au plus), admis seulement en catégorie exceptionnelle (crus classés, plafond doublé)"};
  return {ok: false, texte: nf.format(hl) + " hl/ha : hors des fourchettes de l’arrêté-cadre en vigueur (" + texte + ") ; le bail a pu être conclu sous un arrêté antérieur"};
}
function prixDuVin(appellation, couleur){
  const P = ETAT.prixVins; if(!P || !appellation) return null;
  const k = sansAccent(appellation).replace(/\b(aoc|aop|rouge|blanc|rose|sec)\b/g, "").replace(/\s+/g, " ").trim();
  const lignes = P.prix.filter((x) => x.couleur === (couleur || "rouge") && x.hl);
  return lignes.find((x) => sansAccent(x.appellation) === k) || lignes.find((x) => sansAccent(x.appellation).replace(/s\b/g, "") === k.replace(/s\b/g, "")) || null;
}
function fermageTheorique(b, produits){
  if(!b.fermage_hl_ha) return null;
  const m2 = b.total_lu_m2 || 0, incomplet = (b.controles || []).some((c) => Math.abs((c.imprime_m2 || 0) - (c.lu_m2 || 0)) > Math.max(5, (c.imprime_m2 || 0) * 0.005));
  let app = b.fermage_appellation, source = "appellation de référence du bail";
  if(!app && produits && produits.size){ const l = [...produits].map((p) => cdcDuProduit(p)).filter(Boolean).sort((a, b) => CDC[a].rang - CDC[b].rang); if(l.length){ app = CDC[l[0]].nom; source = "appellation déduite du relevé du casier (le bail ne la précise pas)"; } }
  const couleur = /blanc/i.test(app || "") ? "blanc" : "rouge", f = fourchetteFermage(app, b.fermage_hl_ha);
  const r = {hl_ha: b.fermage_hl_ha, appellation: app, source, fourchette: f, m2, m2_douteux: incomplet, montant: null, prix: null, texte: ""};
  if(!app){ r.texte = "appellation de référence ni précisée au bail ni déductible : fermage théorique non calculé (les parties doivent choisir l’AOC de base, arrêté-cadre art. 7 A)"; return r; }
  if(!ETAT.prixVins){ r.texte = "déposez l’arrêté préfectoral fixant le prix annuel des vins pour calculer le fermage théorique"; return r; }
  const p = prixDuVin(app, couleur);
  if(!p){ r.texte = "prix de l’appellation « " + app + " » non trouvé dans l’arrêté déposé"; return r; }
  r.prix = p; r.montant = Math.round(m2 / 10000 * b.fermage_hl_ha * p.hl);
  r.texte = "fermage théorique, récolte " + (ETAT.prixVins.recolte || "?") + " : " + ha(m2) + " ha × " + nf.format(b.fermage_hl_ha) + " hl/ha × " + p.hl.toLocaleString("fr-FR", {minimumFractionDigits: 2}) + " €/hl (" + p.appellation.toLowerCase() + ") = " + nf.format(r.montant) + " € HT"
    + (p.douteux ? " (prix lu de façon incertaine : à vérifier sur l’arrêté)" : "") + (r.m2_douteux ? " ; surface lue incomplète, à rapprocher du total du bail" : "");
  return r;
}
function afficherBaux(BX){
  const B = ETAT.baux || [], C = ETAT.cvi, siren = String((ETAT.societe || {}).siren || "").replace(/\s/g, "");
  const det = new Map((ETAT.parcelles || []).map((p) => [cleRef(p.ref), p]));
  const cvi = new Map(); ((C || {}).plantees || []).forEach((x) => { if(!x.idu) return; const k = cleRef(x.idu), e = cvi.get(k) || {m2: 0, fv: new Set(), produits: new Set()}; e.m2 += x.surface_m2; if(x.faire_valoir) e.fv.add(x.faire_valoir); if(x.produit) e.produits.add(x.produit); cvi.set(k, e); });
  const lignesBaux = B.map((b) => {
    const t = termeBail(b), m = [];
    if(siren && b.preneur_siren && b.preneur_siren !== siren) m.push("preneur : " + (b.preneur || "autre société") + " (SIREN " + b.preneur_siren + "), autre que la société auditée : justifier la transmission du bail" + (b.clauses.some((c) => c.cle === "cession") ? ", la cession étant interdite par le bail" : ""));
    if(t.alerte) m.push(t.alerte);
    b.clauses.filter((c) => c.alerte).forEach((c) => m.push(c.texte));
    (b.controles || []).forEach((c) => { if(Math.abs(c.imprime_m2 - c.lu_m2) > 1) m.push("lecture incomplète à " + c.commune + " : " + nf.format(c.lu_m2) + " m² lus pour " + nf.format(c.imprime_m2) + " m² au total du bail, ligne illisible à vérifier sur la pièce"); });
    if(b.fermage_devise === "francs") m.push("fermage exprimé en francs (bail antérieur à 2002)");
    if(!b.parcelles.length) m.push("aucune parcelle lue : vérifier la désignation sur la pièce");
    const ferm = [b.fermage_hl_ha ? nf.format(b.fermage_hl_ha) + " hl/ha" + (b.fermage_appellation ? " de " + b.fermage_appellation : "") : "", b.fermage_montant ? nf.format(b.fermage_montant) + " " + (b.fermage_devise === "francs" ? "F" : "€") + " par an" : "", b.fermage_bouteilles ? b.fermage_bouteilles + " bouteilles" : "", b.prix_arrete ? "prix de l’arrêté préfectoral" : ""].filter(Boolean).join(" ; ");
    const produits = new Set(); b.parcelles.forEach((p) => { const i = inseeDeCommune(p.commune); const c = i && p.section && p.numero ? cvi.get(i + "|" + p.section.padStart(2, "0") + "|" + String(p.numero).padStart(4, "0")) : null; if(c) c.produits.forEach((x) => produits.add(x)); });
    const theo = fermageTheorique(b, produits);
    if(theo && !theo.fourchette.ok) m.push("fermage de " + theo.fourchette.texte);
    return {b, t, m, ferm, theo, n: b.parcelles.length, m2: b.total_lu_m2 || 0};
  });
  /* parcelle par parcelle */
  const lp = [], couverts = new Set();
  B.forEach((b) => b.parcelles.forEach((p) => {
    const k = p.insee && p.section && p.numero ? p.insee + "|" + p.section.padStart(2, "0") + "|" + String(p.numero).padStart(4, "0") : null; if(k) couverts.add(k);
    const c = k ? cvi.get(k) : null, d = k ? det.get(k) : null, m = [];
    if(!k) m.push(p.insee ? "référence incomplète" : "commune « " + (p.commune || "?") + " » sans parcelle analysée : rapprochement impossible");
    else if(C && !c) m.push("absente du relevé du casier (arrachée, non exploitée, ou relevé à mettre à jour)");
    else if(c && !c.fv.has("Fermier")) m.push("déclarée au casier en " + [...c.fv].join(", ").toLowerCase() + ", non en fermage");
    if(d) m.push("parcelle détenue par la société : un bail sur son propre bien est à expliquer");
    if(p.section_deduite) m.push("section corrigée à la lecture optique : à vérifier sur la pièce");
    if(p.douteuse) m.push("référence douteuse à la lecture optique : à vérifier sur la pièce");
    lp.push({ref: k ? k.replace(/\|/g, " ") : (p.commune || "?") + " " + (p.section || "?") + " " + p.numero, lieu: p.lieu_dit || "", m2: p.surface_m2, bail: b.fichier, cvi: c ? [...c.fv].join(", ") + " (" + nf.format(c.m2) + " m²)" : C ? "absente" : "relevé non déposé", m});
  }));
  /* parcelles en fermage au casier sans bail déposé */
  const sansBail = []; cvi.forEach((e, k) => { if(e.fv.has("Fermier") && !couverts.has(k) && !det.has(k)) sansBail.push({k, m2: e.m2}); });
  sansBail.forEach((x) => lp.push({ref: x.k.replace(/\|/g, " "), lieu: "", m2: null, bail: "—", cvi: "Fermier (" + nf.format(x.m2) + " m²)", m: ["en fermage au casier, aucun bail déposé"]}));
  ETAT.bauxRapprochement = {baux: lignesBaux.map((x) => ({fichier: x.b.fichier, bailleur: x.b.bailleur, date: x.b.date_acte, notaire: x.b.notaire, preneur: x.b.preneur, siren: x.b.preneur_siren, n: x.n, m2: x.m2, terme: x.t.texte, fermage: x.ferm, theorique: x.theo ? x.theo.texte : "", theoMontant: x.theo ? x.theo.montant : null, clauses: x.b.clauses.map((c) => c.texte), m: x.m})),
    parcelles: lp, sansBail: sansBail.length, sansBailM2: sansBail.reduce((s, x) => s + x.m2, 0), autrePreneur: lignesBaux.filter((x) => x.m.some((t) => /^preneur :/.test(t))).map((x) => x.b)};
  /* envoi 26 (01/12/2026) : opération sur la société preneuse. Point « toujours prêt » du 13/11 vérifié : Cass. 3e civ., 23 avril 1976,
     n° 75-10.009 (Bull. III n° 167) — l'interdiction de céder le bail rural (ancien art. 832, aujourd'hui L. 411-35) empêche de
     transmettre le droit au bail par apport en société comme par fusion ; à l'inverse du bail commercial (C. com., L. 145-16). */
  const preneursSociete = lignesBaux.filter((x) => x.b.preneur_siren || /\b(SOCI[ÉE]T[ÉE]|SCEA|SCA|SAS|SA|SARL|EARL|GFA|GAEC|GFV|SCI|CH[ÂA]TEAU)\b/i.test(x.b.preneur || ""));
  ETAT.bauxRapprochement.fusion = preneursSociete.length ? {n: preneursSociete.length, cessibles: preneursSociete.filter((x) => /cessible/i.test(x.b.nature || "")).length,
    texte: "Opération sur la société preneuse : la fusion de la société titulaire d’un bail rural, comme l’apport de ce bail à une autre société, la substitue comme preneur et s’analyse en une cession du bail, interdite sans l’agrément du bailleur (code rural et de la pêche maritime, art. L. 411-35 ; Cass. 3e civ., 23 avril 1976, n° 75-10.009, publié au Bulletin). À défaut d’agrément, le bailleur peut demander la résiliation du bail (art. L. 411-31, II, 1°). Même analyse probable pour la scission ou la dissolution avec transmission universelle du patrimoine (aucune décision relevée). À la différence du bail commercial, aucun texte n’écarte la clause d’agrément en cas de fusion. Une transformation régulière de la société, sans création d’une personne morale nouvelle, n’est pas une cession."} : null;
  if(ETAT.bauxRapprochement.fusion){ const F = ETAT.bauxRapprochement.fusion;
    $("note-fusion").innerHTML = "<b>" + F.n + (F.n > 1 ? " baux consentis" : " bail consenti") + " à une société.</b> " + echap(F.texte) + (F.cessibles ? " " + F.cessibles + " bail" + (F.cessibles > 1 ? "x sont" : " est") + " cessible" + (F.cessibles > 1 ? "s" : "") + " hors du cadre familial (art. L. 418-1 et suivants) : la cession y reste soumise à l’agrément du bailleur ou, à défaut, à l’autorisation du tribunal paritaire." : "");
    $("note-fusion").hidden = false; } else $("note-fusion").hidden = true;
  ETAT.bauxRapprochement.prixVins = ETAT.prixVins ? {date: ETAT.prixVins.date_arrete, campagne: ETAT.prixVins.campagne, recolte: ETAT.prixVins.recolte, bouteille: (ETAT.prixVinsModif && ETAT.prixVinsModif.bouteille_ht) || ETAT.prixVins.bouteille_ht, modif: ETAT.prixVinsModif ? ETAT.prixVinsModif.date_arrete : null} : null;
  const theoTot = lignesBaux.reduce((s, x) => s + (x.theo && x.theo.montant || 0), 0);
  const surf = lignesBaux.reduce((s, x) => s + x.m2, 0), eur = lignesBaux.reduce((s, x) => s + (x.b.fermage_devise === "euros" && x.b.fermage_montant || 0), 0);
  $("chiffres-baux").innerHTML = chiffre(nf.format(B.length), B.length > 1 ? "baux déposés" : "bail déposé") + chiffre(ha(surf) + " ha", "parcelles lues aux baux")
    + (eur ? chiffre(nf.format(eur) + " €", "fermages annuels lus aux actes (en euros)") : "") + (theoTot ? chiffre(nf.format(theoTot) + " € HT", "fermages théoriques, récolte " + (ETAT.prixVins.recolte || "?")) : "") + (C ? chiffre(nf.format(sansBail.length), "parcelles en fermage au casier sans bail déposé") : "");
  $("t-baux").tBodies[0].innerHTML = lignesBaux.map((x) => "<tr><td><b>" + echap(x.b.bailleur || "bailleur non lu") + "</b><br><span class=\"aide\">" + echap((x.b.nature || "bail") + (x.b.date_acte ? " du " + dateFr(x.b.date_acte) : "") + (x.b.notaire ? ", " + x.b.notaire : "")) + "<br>" + echap(x.b.fichier) + "</span></td><td>" + echap(x.b.preneur || "?") + (x.b.preneur_siren ? '<br><span class="aide">SIREN ' + echap(x.b.preneur_siren) + "</span>" : "")
    + '</td><td class="n">' + x.n + "<br>" + ha(x.m2) + " ha</td><td>" + echap((x.b.duree_ans ? x.b.duree_ans + " ans" : "durée non lue") + (x.b.effet ? " à compter du " + dateFr(x.b.effet) : "")) + "<br>" + echap(x.t.texte) + "</td><td>" + echap(x.ferm || "non lu") + (x.theo ? '<br><b>' + echap(x.theo.texte) + "</b>" + (x.theo.fourchette.ok ? '<br><span class="aide">' + echap(x.theo.fourchette.texte) + "</span>" : "") + (x.theo.appellation && x.theo.source !== "appellation de référence du bail" ? '<br><span class="aide">' + echap(x.theo.source) + "</span>" : "") : "") + (x.b.clauses.length ? '<br><span class="aide">' + echap(x.b.clauses.filter((c) => !c.alerte).map((c) => c.texte).join(" ; ")) + "</span>" : "") + '</td><td class="ecart">' + echap(x.m.join(" ; ") || "—") + "</td></tr>").join("");
  $("t-baux-parcelles").tBodies[0].innerHTML = lp.map((x) => '<tr><td class="ref">' + refHtml(x.ref, true) + "</td><td>" + echap(x.lieu) + '</td><td class="n">' + (x.m2 != null ? nf.format(x.m2) : "—") + "</td><td>" + echap(x.bail) + "</td><td>" + echap(x.cvi) + '</td><td class="ecart">' + echap(x.m.join(" ; ")) + "</td></tr>").join("");
  $("bloc-baux").hidden = false;
  return (B.length > 1 ? B.length + " baux ruraux lus" : "1 bail rural lu") + " : " + lp.filter((x) => x.bail !== "—").length + " parcelles." + (!(ETAT.parcelles || []).length ? " Lancez l’analyse de la société pour le rapprochement." : "");
}

/* ---------- envoi 20 (01/12/2026) : attestation de délimitation de l'INAO, scannée, lue par lecture optique ----------
   Rapprochement avec les parcelles détenues : commune (par son nom), section (préfixe d'ancienne commune « 91 » → 091 ;
   confusions de lecture I / 1 / L tolérées), numéro. Confrontation avec la délimitation numérisée (Géoplateforme) et avec
   l'appellation retenue pour la valorisation : l'attestation est la pièce opposable, la Géoplateforme est informative. */
/* 01/12/2026 (arbitrage JFD « ok ») : attestation INAO → parcelles détenues, pour la valorisation. Renvoie ref → {statut, aoc} ;
   une parcelle sur plusieurs lignes (« partiellement – MARGAUX » puis « entièrement » pour les autres AOC) : AOC réunies, et
   « partiellement » l'emporte, pour ne pas appliquer l'appellation la mieux cotée à toute la vigne (surface Géoplateforme). */
function inaoParParcelle(){
  const I = ETAT.inao; if(!I || !(ETAT.parcelles || []).length) return new Map();
  rapprocherINAO(true);
  const rang = {"partiellement en AOC": 3, "entièrement en AOC": 2, "hors AOC": 1}, m = new Map();
  I.parcelles.forEach((x) => { if(!x.ref) return; const e = m.get(x.ref) || {statut: null, aoc: new Set()};
    if((rang[x.statut] || 0) > (rang[e.statut] || 0)) e.statut = x.statut; x.aoc.forEach((a) => e.aoc.add(a)); m.set(x.ref, e); });
  return m;
}
function rapprocherINAO(associerSeulement){
  const I = ETAT.inao, det = ETAT.parcelles || [], cle = (t) => sansAccent(t).replace(/\s+/g, " ");
  const insee = new Map(); det.forEach((p) => { if(p.commune) insee.set(cle(p.commune), p.ref.slice(0, 5)); });
  const idx = new Map(), dejaVu = new Set(); det.forEach((p) => { if(dejaVu.has(p.ref)) return; dejaVu.add(p.ref); const k = p.ref.slice(0, 5) + "|" + p.ref.slice(8, 10) + "|" + p.ref.slice(10); (idx.get(k) || idx.set(k, []).get(k)).push(p); });
  const variantes = (s) => { const v = new Set([s]), conf = {I: "1L", "1": "IL", L: "I1", O: "0D", "0": "OD", D: "O0", B: "8", "8": "B", S: "5", "5": "S", Z: "2", "2": "Z"};
    [...s].forEach((c, i) => (conf[c] || "").split("").forEach((d) => v.add(s.slice(0, i) + d + s.slice(i + 1)))); return [...v].map((x) => x.padStart(2, "0")); };
  const cviIdu = new Map(); ((ETAT.cvi || {}).plantees || []).forEach((x) => { if(x.idu) cviIdu.set(x.idu, x); });
  const valo = new Map(((ETAT.valorisation || {}).evaluees || []).map((x) => [x.ref, x]));
  const lignes = [], vues = new Set(), communes = new Set();
  /* 1re passe : rattacher chaque ligne à une parcelle détenue */
  I.parcelles.forEach((x) => {
    const code = insee.get(cle(x.commune)); if(code) communes.add(code);
    let p = null, ambigu = false;
    if(code && x.numero){ const num = x.numero.padStart(4, "0"), pref = x.prefixe ? x.prefixe.padStart(3, "0") : "000";
      /* section lue telle quelle d'abord (« AI » et « AL » coexistent à Soussans) ; variantes de lecture seulement à défaut */
      const exacte = idx.get(code + "|" + x.section.padStart(2, "0") + "|" + num) || [];
      const c = exacte.length ? exacte : variantes(x.section).flatMap((s) => idx.get(code + "|" + s + "|" + num) || []);
      const bon = c.filter((q) => q.ref.slice(5, 8) === pref), autres = x.prefixe ? c.filter((q) => q.ref.slice(5, 8) !== "000") : c;
      const l = bon.length ? bon : autres; if(l.length === 1) p = l[0]; else if(l.length > 1){ ambigu = true; p = l.find((q) => q.ref.slice(8, 10) === x.section.padStart(2, "0")) || l[0]; } }
    x.ref = p ? p.ref : null; x.ambigu = ambigu; x.code = code; if(p) vues.add(p.ref);
  });
  if(associerSeulement) return null;
  /* une parcelle peut figurer sur deux lignes (« partiellement en AOC – MARGAUX » puis ses autres appellations) : AOC réunies */
  const parRef = new Map(); I.parcelles.forEach((x) => { if(!x.ref) return; const e = parRef.get(x.ref) || new Set(); x.aoc.forEach((a) => e.add(a)); parRef.set(x.ref, e); });
  const traitees = new Set();
  /* 2e passe : confrontations */
  I.parcelles.forEach((x) => {
    const code = x.code, ambigu = x.ambigu, p = x.ref ? (det.find((q) => q.ref === x.ref)) : null;
    if(p && traitees.has(p.ref) && x.statut !== "partiellement en AOC") return;
    const aocs = p ? [...parRef.get(p.ref)] : x.aoc;
    const m = [], r = p ? ETAT.resultats.get(p.ref) : null, A = aocs.map(cle);
    const G = r && r.appellations && r.appellations.liste ? r.appellations.liste.map((a) => a.appellation) : null, Gc = G ? G.map(cle) : null;
    const vigneRpg = r && r.rpg && r.rpg.vigne_m2 ? r.rpg.vigne_m2 : 0, v = p ? valo.get(p.ref) : null;
    if(!p){ const id = code ? code + (x.prefixe ? x.prefixe.padStart(3, "0") : "000") + x.section.padStart(2, "0") + x.numero.padStart(4, "0") : null, c = id ? cviIdu.get(id) : null;
      m.push(!code ? "commune sans parcelle détenue par la société" : "non retrouvée parmi les parcelles détenues" + (c && /fermier/i.test(c.faire_valoir || "") ? " (exploitée en fermage selon le CVI)" : " (autre propriétaire, fermage, ou référence à vérifier sur la pièce)")); }
    if(ambigu) m.push("référence lue « " + x.section_lue + " » rapprochée de " + p.ref + " : à vérifier");
    if(x.statut === "partiellement en AOC") m.push("partiellement en AOC : limite à lire sur le plan joint à l’attestation");
    if(x.statut === "hors AOC" && p && (vigneRpg || v || (Gc && Gc.length))) m.push("hors AOC selon l’attestation" + (v ? ", alors que la valorisation la compte en « " + v.libelle + " »" : vigneRpg ? ", alors que " + nf.format(vigneRpg) + " m² de vigne sont déclarés au registre (valorisée au barème des terres)" : ", alors que la Géoplateforme la place en appellation"));
    if(p && Gc && A.length){
      if(!Gc.includes(A[0])) m.push(aocs[0] + " attestée par l’INAO, absente de la délimitation numérisée (Géoplateforme)");
      const enTrop = G.filter((g, i) => !A.includes(Gc[i])); if(enTrop.length) m.push(enTrop.join(", ") + " selon la Géoplateforme, non retenue" + (enTrop.length > 1 ? "s" : "") + " par l’attestation");
      if(v){ const ret = cle(v.libelle.split(" (")[0]); if(!A.includes(ret)) m.push("valorisée en « " + v.libelle + " », appellation que l’attestation ne retient pas : valorisation à revoir"); } }
    if(p) traitees.add(p.ref);
    if(m.length) lignes.push({ref: p ? p.ref : (x.commune + " " + x.section_lue + " " + x.numero), lieu: x.lieu_dit, statut: x.statut || "?", aoc: aocs[0] || "néant", m});
  });
  /* parcelles détenues en vigne, dans les communes de l'attestation, qu'elle ne couvre pas */
  const manquantes = det.filter((p) => communes.has(p.ref.slice(0, 5)) && !vues.has(p.ref) && (p.vigne || ((ETAT.resultats.get(p.ref) || {}).rpg || {}).vigne_m2));
  manquantes.forEach((p) => lignes.push({ref: p.ref, lieu: p.adresse || "", statut: "absente", aoc: "—", m: ["en vigne, absente de l’attestation : délimitation à demander à l’INAO"], manquante: true}));
  const n = (s) => I.parcelles.filter((x) => x.statut === s).length;
  return {lignes, manquantes: manquantes.length, retrouvees: I.parcelles.filter((x) => x.ref).length, entier: n("entièrement en AOC"), partiel: n("partiellement en AOC"), hors: n("hors AOC"),
    sansDetenues: !det.length};
}
function afficherINAO(){
  const I = ETAT.inao, R = ETAT.inaoRapprochement = rapprocherINAO();
  $("inao-titre").textContent = (I.attestation ? "n° " + I.attestation : "") + (I.delivree_le ? " du " + I.delivree_le : "") + (I.demandeur ? ", délivrée à " + I.demandeur : "");
  $("chiffres-inao").innerHTML = chiffre(nf.format(I.parcelles.length), "parcelles attestées (" + I.pages + " pages)") + chiffre(nf.format(R.entier), "entièrement en AOC") + chiffre(nf.format(R.partiel), "partiellement en AOC")
    + chiffre(nf.format(R.hors), "hors AOC") + (R.sansDetenues ? "" : chiffre(nf.format(R.retrouvees) + " / " + nf.format(I.parcelles.length), "retrouvées parmi les parcelles détenues") + chiffre(nf.format(R.manquantes), "détenues en vigne absentes de l’attestation"));
  $("t-inao-ecarts").tBodies[0].innerHTML = R.lignes.map((x) => '<tr><td class="ref">' + refHtml(x.ref, true) + "</td><td>" + echap(x.lieu) + "</td><td>" + echap(x.statut) + "</td><td>" + echap(x.aoc) + '</td><td class="ecart">' + echap(x.m.join(" ; ")) + "</td></tr>").join("")
    || '<tr><td colspan="5" class="aide">Rien à regarder : l’attestation concorde avec les parcelles détenues et la délimitation numérisée.</td></tr>';
  $("t-inao").tBodies[0].innerHTML = I.parcelles.map((x) => '<tr><td class="n">' + x.page + "</td><td>" + echap(x.commune) + "</td><td>" + echap((x.prefixe ? x.prefixe + " " : "") + x.section) + '</td><td class="n">' + echap(x.numero) + "</td><td>" + echap(x.lieu_dit) + "</td><td>" + echap(x.statut || "?") + "</td><td>" + (x.aoc.length ? x.aoc.map((a) => '<span class="aoc">' + echap(a) + "</span>").join("") : '<span class="aide">néant</span>') + '</td><td class="ref">' + echap(x.ref || "—") + "</td></tr>").join("");
  $("n-inao").textContent = "(" + nf.format(I.parcelles.length) + ")";
  $("bloc-inao").hidden = false;
  return "Attestation de l’INAO" + (I.attestation ? " n° " + I.attestation : "") + " lue" + (I.lecture === "optique" ? " par lecture optique" : "") + " : " + nf.format(I.parcelles.length) + " parcelles, " + R.lignes.length + " à regarder." + (R.sansDetenues ? " Lancez l’analyse de la société pour le rapprochement." : "");
}

/* envoi 137 (07/12/2026, JFD : « ok pour 2 ») : les plans colorisés A3 produits (ou repris et validés dans PAINT) passent en annexe du
   rapport Word, une page à l'italienne par plan. Chaque PDF est lu par pdf.js et réduit en image (JPEG, 1 800 points de large) ;
   le PDF lui-même reste dans l'archive du dossier pour l'impression en taille réelle. */
async function chargerPdfJs(){
  if(!window.pdfjsLib){ await chargerScript("https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js");
    window.pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js"; }
  return window.pdfjsLib;
}
/* envoi 142 (07/12/2026, arbitrage vocal de JFD) : éléments de l'executive summary du rapport d'audit — pièces (avec la raison de
   leur absence), étapes en erreur, date de l'analyse, auteur et version du dossier */
function resumeRapport(){
  let pieces = null; try{ if(ETAT.dossier) pieces = piecesDuDossier(); }catch(e){ pieces = null; }
  let auteur = ""; try{ auteur = moi() || ""; }catch(e){}
  return {pieces, auteur, version: ETAT.dossierSource === "base" ? (VERS.courante || null) : null, analyseLe: ETAT.analyseLe || null,
    erreurs: ETAT.etapesErreur || [], risquesCommandes: !!(ETAT.risques && ETAT.risques.fin)};
}
async function annexesRapport(suivi){
  const pl = (ETAT.plansProduits || []).filter((x) => x.blob), plans = [];
  let aFaire = false; try{ aFaire = !pl.length && listePlansAProduire().length > 0; }catch(e){}
  if(!pl.length) return {plans, plansAFaire: aFaire};
  let lib; try{ lib = await chargerPdfJs(); }catch(e){ console.error("VITIS, plans du rapport :", e); return {plans, plansAFaire: false}; }
  for(let i = 0; i < pl.length; i++){
    const x = pl[i]; if(suivi) suivi("Rapport : plan " + (i + 1) + " sur " + pl.length + "…");
    let doc = null;
    try{
      doc = await lib.getDocument({data: new Uint8Array(await x.blob.arrayBuffer())}).promise;
      const page = await doc.getPage(1), v1 = page.getViewport({scale: 1}), v = page.getViewport({scale: 1800 / Math.max(v1.width, v1.height)});
      const cv = document.createElement("canvas"); cv.width = Math.round(v.width); cv.height = Math.round(v.height);
      const cx = cv.getContext("2d"); cx.fillStyle = "#fff"; cx.fillRect(0, 0, cv.width, cv.height);
      await page.render({canvasContext: cx, viewport: v}).promise;
      const jpg = await new Promise((ok) => cv.toBlob(ok, "image/jpeg", 0.85));
      plans.push({titre: x.nom + " — section " + x.lib + (x.nv > 1 ? " — plan " + x.vol + " sur " + x.nv : ""), data: new Uint8Array(await jpg.arrayBuffer()), l: cv.width, h: cv.height, valide: x.etat === "valide"});
    }catch(e){ console.error("VITIS, plan " + x.id + " non repris au rapport :", e); }
    finally{ if(doc) try{ doc.destroy(); }catch(e){} }
  }
  return {plans, plansAFaire: false};
}
function chargerScript(src){ return new Promise((ok, ko) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = () => ko(new Error("chargement impossible : " + src)); document.head.appendChild(s); }); }
/* envoi 143 (07/12/2026, JFD) : bouton « Rapport en anglais » à côté de « Rapport Word », même rapport, langue « en » */
["b-rapport", "b-rapport-en"].forEach((idB) => $(idB).addEventListener("click", async () => {
  const b = $(idB), en = idB === "b-rapport-en", avant = b.textContent; b.disabled = true; b.textContent = en ? "Report in progress…" : "Rapport en cours…";
  try{
    if(!window.docx) await chargerScript("https://cdn.jsdelivr.net/npm/docx@8.5.0/build/index.umd.js");
    if(!window.VITIS_RAPPORT) await chargerScript("/rapport.js?v=42");
    const doc = window.VITIS_RAPPORT(ETAT, window.docx, undefined, Object.assign(await annexesRapport((t) => { b.textContent = t; }), {resume: resumeRapport(), lang: en ? "en" : "fr"}));
    const blob = await window.docx.Packer.toBlob(doc);
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob);
    const jour = new Date().toISOString().slice(0, 10);
    a.download = "VITIS_" + (ETAT.societe ? ETAT.societe.denomination.replace(/[^A-Za-z0-9]+/g, "_") : "societe") + "_" + jour + (en ? "_EN" : "") + ".docx"; a.click();
  }catch(x){ alert("Rapport impossible : " + (x.message || x)); }
  b.disabled = false; b.textContent = avant;
}));

/* ---------- export du tableau (tableur) ---------- */
$("b-export").addEventListener("click", () => {
  const parRef = new Map(ETAT.parcelles.map((p) => [p.ref, p]));
  const l = [["Parcelle", "Commune", "Cadastre (m2)", "Dessinée (m2)", "Vigne au registre (m2)", "Campagne du registre", "Déclaration antérieure (pour information)", "Appellations (part)", "Hors appellation (m2)", "À regarder"]];
  ETAT.resultats.forEach((r) => { const p = parRef.get(r.ref) || {};
    l.push([r.ref, p.commune || "", p.contenance_m2 || "", r.surface_calculee_m2 || "", r.rpg && r.rpg.vigne_m2 != null ? r.rpg.vigne_m2 : "", r.rpg && r.rpg.campagne || "", r.rpg && r.rpg.non_declaree ? (histRpg(r.rpg) || "non déclarée") : r.rpg && r.rpg.indisponible_ref ? "registre indisponible" + (r.rpg.historique ? " ; " + histRpg(r.rpg) : "") : "",
      ((r.appellations || {}).liste || []).map((a) => a.appellation + " " + Math.round(a.part * 100) + " %").join(" ; ") || r.erreur || "", r.appellations && r.appellations.hors_appellation_m2 != null ? Math.round(r.appellations.hors_appellation_m2) : "", motifs(r, p).join(" ; ")]); });
  const csv = "\ufeff" + l.map((x) => x.map((v) => '"' + String(v).replace(/"/g, '""') + '"').join(";")).join("\r\n");
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv], {type: "text/csv;charset=utf-8"}));
  a.download = "VITIS_" + (ETAT.societe ? ETAT.societe.siren : "societe") + "_surfaces.csv"; a.click();
});

/* =====================================================================================================================
   ENVOI 94 (07/12/2026, JFD : « ok pour les 8, code tout ») — huit reprises de MARTEAU, FUSION et REDPAR, après revue du code :
   1) OUVERTURE DU DOSSIER à la MARTEAU : numéro Kivia, opération envisagée, délai de l'audit (10 à 180 jours), signature
      prévue ; alertes à quinze jours (audits de trente jours ou plus), à 48 heures et « dépassée » ;
   2) TITULAIRE des parcelles « supposées louées » par la recherche inverse de REDPAR (personnes morales seulement) ;
   3) COMPTEUR DE JUSTIFICATIFS (FUSION, MARTEAU) : on compte chaque information, une source publique seule ne justifie
      rien ; seuil de 85 %, accord du notaire avant toute sortie destinée au client ;
   4) PROCÉDURE COLLECTIVE publiée au BODACC : divergence GRAVE, à lever par le notaire avec son motif ;
   5) LOCAUX BÂTIS au fichier de la DGFiP (REDPAR) ; 6) classeur EXCEL, archive ZIP, extraits de plan (PAINT) ;
   7) SENS DES CLAUSES des baux par Claude, après anonymisation dans ce navigateur, sur le geste de la personne habilitée ;
   8) JOURNAL CHAÎNÉ par empreinte (tenu par le serveur) et NOTE DE RÉUNION.
   CHOIX DE CLAUDE, non arbitrés par JFD : liste des opérations ; règles du compteur (une information = une pièce attendue,
   plus les contradictions entre une pièce et une source publique) ; sous 85 %, c'est le notaire du dossier qui lève le
   blocage, motif obligatoire ; le rapport Word et la note client sont les deux « sorties client ».
   ===================================================================================================================== */
const E94 = {
  OPS: [["vente_biens", "Vente des biens"], ["cession_titres", "Cession des parts ou actions"], ["fusion_apport", "Fusion, apport ou scission"], ["transmission", "Transmission à titre gratuit"],
    ["financement", "Opération de financement"], ["audit", "Simple audit"], ["autre", "Autre ou non arrêtée"]],   /* envoi 95 (JFD) : financement et simple audit ajoutés */
  DELAIS: [10, 20, 30, 60, 90, 120, 180], SEUIL: 85,
  COUL: {justifie: "#33838B", main: "#7FB8BD", sans: "#C9CED6", incomplet: "#C9A000", divergence: "#FF982D", grave: "#A01040"},
  PAINT: "https://paint-blue.vercel.app", ANONYMISATION: "https://anonymisation-olive.vercel.app/anonymisation.js",
  fiche: false, detail: false, clauses: {}
};
const e94Jour = (iso) => { try{ return new Date(iso).toLocaleDateString("fr-FR"); }catch(e){ return ""; } };
const e94LibOp = (k) => (E94.OPS.find((x) => x[0] === k) || [null, ""])[1];

/* ---------- 1) fiche d'ouverture et alertes de délai ---------- */
function e94Options(prefixe, o){
  $(prefixe + "operation").innerHTML = '<option value="">Opération envisagée…</option>' + E94.OPS.map(([k, t]) => '<option value="' + k + '"' + (o && o.operation === k ? " selected" : "") + ">" + t + "</option>").join("");
  $(prefixe + "delai").innerHTML = '<option value="">Délai de l’audit…</option>' + E94.DELAIS.map((n) => '<option value="' + n + '"' + (o && +o.delai === n ? " selected" : "") + ">" + n + " jours</option>").join("");
}
function e94LireOuverture(prefixe){
  const kivia = $(prefixe + "kivia").value.trim().slice(0, 40), operation = $(prefixe + "operation").value, delai = +$(prefixe + "delai").value || null, signature = $(prefixe + "signature").value || null;
  if(!kivia) return {manque: "Indiquez le numéro du dossier dans Kivia.", champ: prefixe + "kivia"};
  if(!operation) return {manque: "Indiquez l’opération envisagée.", champ: prefixe + "operation"};
  if(!delai) return {manque: "Indiquez le délai de l’audit.", champ: prefixe + "delai"};
  return {kivia, operation, delai, signature};
}
function e94Ouv(){ return (ETAT.dossier || {}).ouverture || {}; }
function e94OuvertureOk(){ const o = e94Ouv(); return !!(o.kivia && o.operation && o.delai); }
/* dates calendaires, à l'heure de Paris (comme lib/delais.js de MARTEAU) : « à 48 heures » veut dire aujourd'hui, demain ou après-demain */
function e94Paris(d){ return new Intl.DateTimeFormat("en-CA", {timeZone: "Europe/Paris"}).format(d || new Date()); }
function e94Echeance(ouvert_le, delai){
  if(!ouvert_le || !delai) return null;
  const d = new Date(e94Paris(new Date(ouvert_le)) + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() + Number(delai)); return d.toISOString().slice(0, 10);
}
function e94Alerte(ouvert_le, delai, enAttente){
  const ech = e94Echeance(ouvert_le, delai); if(!ech) return null;
  const jours = Math.round((Date.parse(ech + "T12:00:00Z") - Date.parse(e94Paris() + "T12:00:00Z")) / 864e5), le = ech.slice(8, 10) + "/" + ech.slice(5, 7) + "/" + ech.slice(0, 4);
  const att = enAttente ? " ; " + enAttente + " pièce" + (enAttente > 1 ? "s" : "") + " encore attendue" + (enAttente > 1 ? "s" : "") : "";
  if(jours < 0) return {niveau: "depassee", jours, le, texte: "Échéance de l’audit dépassée depuis " + (-jours) + " jour" + (jours < -1 ? "s" : "") + " (" + le + ")" + att + "."};
  if(jours <= 2) return {niveau: "h48", jours, le, texte: "Échéance de l’audit " + (jours === 0 ? "aujourd’hui" : jours === 1 ? "demain" : "après-demain") + " (" + le + ") : générer, signer et adresser la version définitive" + att + "."};
  if(Number(delai) >= 30 && jours <= 15) return {niveau: "j15", jours, le, texte: "Échéance de l’audit dans " + jours + " jours (" + le + ")" + att + "."};
  return {niveau: null, jours, le, texte: ""};
}
function e94PastilleDelai(d){
  const o = d.ouverture || {}, a = e94Alerte(d.ouvert_le, o.delai, 0);
  if(!a || !a.niveau) return "";
  return '<i class="p-delai' + (a.niveau === "j15" ? " j15" : "") + '" title="' + echap(a.texte) + '">' + (a.jours < 0 ? "J+" + (-a.jours) : "J-" + a.jours) + "</i>";
}
/* envoi 134 (07/12/2026, JFD : « mets juste l'échéance de l'audit entre parenthèses à côté du nom de la société, entre les deux
   le SIREN, et le reste tu l'enlèves, comme ça on a tout sur une ligne ») : nom, SIREN, (échéance de l'audit) sur une seule ligne.
   N° Kivia, opération et signature prévue restent dans « Vérifier la fiche du dossier » ; le nombre de parcelles en infobulle. */
function majEnteteSociete(){
  const z = $("qui-societe"), soc = ETAT.societe; if(!z || !soc) return;
  z.innerHTML = echap(soc.denomination) + "<small>SIREN " + echap(soc.siren) + "</small>" + (ETAT.echeanceTexte ? '<small class="ech">' + ETAT.echeanceTexte + "</small>" : "");
}
function e94Fiche(forcer){
  const z = $("e94-fiche"); if(!z) return; const D = ETAT.dossier;
  if(!ETAT.societe || !D || !ETAT.dossierSource){ z.hidden = true; z.dataset.mode = ""; E94.fiche = false; ficheEnPlace(); ETAT.echeanceTexte = ""; majEnteteSociete(); return; }
  z.hidden = false; const o = e94Ouv(), complet = e94OuvertureOk();
  if(forcer) E94.fiche = true;
  if(!complet || E94.fiche){
    if(z.dataset.mode === "saisie" && !forcer) return;   /* ne pas effacer une saisie en cours */
    z.dataset.mode = "saisie";
    z.innerHTML = (complet ? "" : '<b style="color:var(--carmin)">Fiche du dossier à compléter</b>')
      + '<label>N° Kivia <input type="text" id="e94-kivia" maxlength="40" value="' + echap(o.kivia || "") + '" style="width:120px"></label>'
      + '<label>Opération <select id="e94-operation"></select></label><label>Délai de l’audit <select id="e94-delai"></select></label>'
      + '<label>Signature prévue (facultatif) <input type="date" id="e94-signature" value="' + echap(o.signature || "") + '"></label>'
      + '<button type="button" class="b second" id="e94-ouv-ok">Enregistrer</button>' + (complet ? '<button type="button" class="e94-lien" id="e94-ouv-non">Annuler</button>' : "") + '<span id="e94-ouv-etat" style="color:var(--carmin)"></span>';
    e94Options("e94-", o);
    $("e94-ouv-ok").addEventListener("click", () => { const n = e94LireOuverture("e94-");
      if(n.manque){ $("e94-ouv-etat").textContent = n.manque; $(n.champ).focus(); return; }
      D.ouverture = n; E94.fiche = false; z.dataset.mode = ""; sauverDossier(); etat("etat-parcelles", ""); e94Maj(); });
    const non = $("e94-ouv-non"); if(non) non.addEventListener("click", () => { E94.fiche = false; z.dataset.mode = ""; e94Fiche(); });
    return;
  }
  z.dataset.mode = ""; ficheEnPlace();   /* envoi 114 : saisie close, la fiche regagne sa place */
  const a = e94Alerte(D.ouvert_le, o.delai, 0);
  /* envoi 134 : la ligne de la fiche disparaît ; l'échéance passe à côté du nom */
  ETAT.echeanceTexte = a ? "(échéance de l’audit le <b" + (a.niveau ? ' style="color:var(--' + (a.niveau === "j15" ? "orange" : "carmin") + ')"' : "") + ">" + a.le + "</b>, " + (a.jours < 0 ? "dépassée" : a.jours + " j") + ")" : "";
  majEnteteSociete(); z.hidden = true;
  z.innerHTML = "<span>Kivia n° <b>" + echap(o.kivia) + "</b></span><span>" + echap(e94LibOp(o.operation)) + "</span>"
    + (a ? "<span>échéance de l’audit le <b" + (a.niveau ? ' style="color:var(--' + (a.niveau === "j15" ? "orange" : "carmin") + ')"' : "") + ">" + a.le + "</b> (" + (a.jours < 0 ? "dépassée" : a.jours + " j") + ")</span>" : "")
    + (o.signature ? "<span>signature prévue le " + e94Jour(o.signature + "T12:00:00Z") + "</span>" : "") + '<button type="button" class="e94-lien" id="e94-ouv-modif">Modifier</button>';
  $("e94-ouv-modif").addEventListener("click", () => e94Fiche(true));
}

/* ---------- 3) et 4) compteur de justificatifs ---------- */
const E94_CONTRADICTIONS = [
  [/déclarée en fermage au CVI alors que/, "Parcelles déclarées en fermage au casier viticole alors que la société en est propriétaire au fichier"],
  [/déclarée en propriété au CVI, absente du fichier/, "Parcelles déclarées en propriété au casier viticole, absentes du fichier des propriétaires"],
  [/plantée sur plus que la contenance cadastrale/, "Parcelles plantées, selon le casier, sur plus que leur contenance cadastrale"],
  [/absente du relevé du casier/, "Parcelles en vigne au cadastre, absentes du relevé du casier viticole"]];
function e94Infos(){
  const D = ETAT.dossier || {}, C = D.compteur || {}, main = C.main || {}, levees = C.levees || {}, infos = [];
  piecesDuDossier().forEach((x) => { const id = "p:" + x.cle; let et = "sans", note = "";
    if(x.statut === "recue"){ const dep = x.par_depot ? (ETAT.depots || []).find((d) => d.fichier === x.par_depot) : null;
      et = x.par_depot ? (dep && dep.etat === "partiel" ? "incomplet" : "justifie") : "main";
      note = x.par_depot ? "pièce déposée : " + x.par_depot + (et === "incomplet" ? " (lue en partie)" : "") : "marquée reçue à la main le " + e94Jour(x.recue_le); }
    else if(main[id]){ et = "main"; note = "validée à la main par " + (main[id].par || "?") + " : " + main[id].motif; }
    else if(x.statut === "demandee") note = "demandée le " + e94Jour(x.demandee_le);
    infos.push({id, libelle: x.libelle, etat: et, note, validable: et === "sans"}); });
  const div = (id, libelle, grave, note) => { const l = levees[id];
    infos.push({id, libelle, etat: l ? "main" : (grave ? "grave" : "divergence"), grave: !!grave, note: l ? "levée par " + (l.par || "?") + " : " + l.motif : note, levable: !l}); };
  const L = ETAT.liens; if(L && L.procedure_collective && L.procedure_collective.en_cours)
    div("g:procedure", "Procédure collective publiée au BODACC : " + L.procedure_collective.nature, true, "divergence grave : à lever par le notaire, pièces à l’appui (jugement, plan, accord du mandataire)");
  const R = ETAT.cviRapprochement; if(R && R.lignes) E94_CONTRADICTIONS.forEach(([motif, lib], i) => { const n = R.lignes.filter((x) => (x.m || []).some((t) => motif.test(t))).length;
    if(n) div("d:cvi" + i, lib + " (" + n + ")", false, "le casier viticole et le fichier public se contredisent : à expliquer"); });
  const B = ETAT.bauxRapprochement; if(B && B.autrePreneur) B.autrePreneur.forEach((b) => div("d:preneur:" + (b.fichier || ""), "Bail « " + (b.fichier || "") + " » consenti à un autre preneur que la société" + (b.preneur ? " (" + b.preneur + ")" : ""), false, "transmission du bail à justifier"));
  /* envoi 146 (07/12/2026, JFD « ok pour ta proposition », 23 h 43) : le compteur compte aussi chaque TYPE D'ALERTE relevé par
     l'analyse — risque faible = sans pièce (à valider à la main), moyen = divergence (à lever), élevé = divergence grave (levée par
     le notaire du dossier seulement) — et chaque FAMILLE SANS ALERTE comme une information justifiée. Les alertes déjà comptées
     ci-dessus ne sont pas doublées : procédure collective (5), contradictions du casier viticole (2, 24, 25). */
  const VY = ETAT.voyants;
  if(VY && VY.alertes){ const DEJA = new Set([5, 2, 24, 25]);
    VY.alertes.forEach((x) => { if(DEJA.has(x.n)) return; const id = "a:" + x.n, lib = x.lib + " (" + x.nb + ")";
      if(x.niveau === "faible"){ const m = main[id];
        infos.push({id, libelle: lib, etat: m ? "main" : "sans", note: m ? "validée à la main par " + (m.par || "?") + " : " + m.motif : "alerte de risque faible : à justifier par une pièce ou à valider à la main", validable: !m}); }
      else div(id, lib, x.niveau === "eleve", x.niveau === "eleve" ? "risque élevé : divergence grave, à lever par le notaire du dossier, motif à l’appui" : "risque moyen : à lever, motif à l’appui"); });
    (VY.familles || []).filter((f) => !f.alertes.length).forEach((f) => infos.push({id: "f:" + f.k, libelle: f.nom + " : rien relevé", etat: "justifie", note: "aucune alerte dans cette famille au vu des sources interrogées"})); }
  return infos;
}
function e94Compte(){
  const infos = e94Infos(), n = {justifie: 0, main: 0, sans: 0, incomplet: 0, divergence: 0, grave: 0};
  infos.forEach((x) => { n[x.etat]++; });
  const total = infos.length, taux = total ? Math.floor((n.justifie + n.main) * 100 / total) : null;
  return {infos, n, total, taux};
}
function e94EstNotaire(){ const s = signataire(); return !!(s && s.connecte && s.role === "notaire"); }
/* La sortie destinée au client (rapport Word, note client) peut-elle partir ? */
function e94Sortie(){
  const c = e94Compte(), acc = ((ETAT.dossier || {}).compteur || {}).accord;
  if(c.total === 0) return {ok: true, c};
  if(c.n.grave) return {ok: false, c, motif: c.n.grave + " divergence" + (c.n.grave > 1 ? "s" : "") + " grave" + (c.n.grave > 1 ? "s" : "") + " non levée" + (c.n.grave > 1 ? "s" : "") + " : le notaire du dossier doit la lever, avec son motif."};
  if(c.taux >= 100 && !c.n.divergence) return {ok: true, c};
  if(acc && !acc.refus && c.taux >= acc.taux) return {ok: true, c, accord: acc};
  return {ok: false, c, accord: true, motif: c.taux < E94.SEUIL
    ? "Justificatifs à " + c.taux + " %, sous le seuil de " + E94.SEUIL + " % : la sortie est bloquée tant que le notaire du dossier ne l’a pas autorisée, avec son motif."
    : "Justificatifs à " + c.taux + " % : la sortie demande l’accord du notaire du dossier."};
}
function e94Camembert(c){
  const ordre = ["justifie", "main", "incomplet", "sans", "divergence", "grave"], R = 34, P = 2 * Math.PI * R; let dec = 0;
  const arcs = c.total ? ordre.map((k) => { const part = c.n[k] / c.total * P, a = '<circle cx="45" cy="45" r="' + R + '" fill="none" stroke="' + E94.COUL[k] + '" stroke-width="14" stroke-dasharray="' + part.toFixed(2) + " " + (P - part).toFixed(2) + '" stroke-dashoffset="' + (-dec).toFixed(2) + '" transform="rotate(-90 45 45)"/>'; dec += part; return c.n[k] ? a : ""; }).join("")
    : '<circle cx="45" cy="45" r="' + R + '" fill="none" stroke="' + E94.COUL.sans + '" stroke-width="14"/>';
  return '<svg width="90" height="90" viewBox="0 0 90 90" role="img" aria-label="Justificatifs : ' + (c.taux == null ? "sans objet" : c.taux + " %") + '">' + arcs
    + '<text x="45" y="50" text-anchor="middle" font-size="17" font-weight="700" fill="currentColor">' + (c.taux == null ? "—" : c.taux + " %") + "</text></svg>";
}
function e94Compteur(){
  const z = $("e94-compteur"); if(!z) return;
  if(!ETAT.societe || !ETAT.dossier || !ETAT.piecesTexte){ z.hidden = true; return; }
  if(z.querySelector(".e94-motif input") && z.querySelector(".e94-motif input").value) return;   /* un motif est en cours de saisie */
  z.hidden = false; const S = e94Sortie(), c = S.c, notaire = e94EstNotaire(), acc = ((ETAT.dossier || {}).compteur || {}).accord;
  const leg = [["justifie", "appuyées par une pièce lue"], ["main", "validées à la main"], ["incomplet", "pièce lue en partie"], ["sans", "sans pièce"], ["divergence", "contradictions"], ["grave", "divergences graves"]]
    .filter(([k]) => c.n[k]).map(([k, t]) => '<div><i style="background:' + E94.COUL[k] + '"></i>' + c.n[k] + " " + t + "</div>").join("");
  const ligne = (x) => '<li data-info="' + echap(x.id) + '"><span class="lib"><i style="display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:6px;background:' + E94.COUL[x.etat] + '"></i>' + echap(x.libelle)
    + (x.note ? "<small>" + echap(x.note) + "</small>" : "") + "</span>"
    + (x.validable ? '<button type="button" class="e94-lien" data-main="' + echap(x.id) + '">Valider à la main</button>' : "")
    + (x.levable ? (x.grave && !notaire ? '<span class="petit">à lever par le notaire du dossier</span>' : '<button type="button" class="e94-lien" data-lever="' + echap(x.id) + '">Lever</button>') : "") + "</li>";
  const tri = {grave: 0, divergence: 1, incomplet: 2, sans: 3, main: 4, justifie: 5};
  z.innerHTML = "<h3 style=\"margin:0 0 10px\">Justificatifs</h3>"
    + '<div class="e94-cpt">' + e94Camembert(c) + '<div class="e94-leg">' + (c.total ? leg : "Aucune information à justifier pour l’instant.") + "</div></div>"
    + '<p class="aide" style="margin:10px 0 0">' + (S.ok ? (S.accord ? "Sortie client autorisée par " + echap(S.accord.par || "le notaire") + " le " + e94Jour(S.accord.le) + (S.accord.motif ? " : " + echap(S.accord.motif) : "") + "." : "Rapport et note client peuvent sortir.")
      : "<b>Rapport Word et note client bloqués.</b> " + echap(S.motif)) + "</p>"
    + (!S.ok && S.accord ? (notaire ? '<div class="e94-motif" style="margin-top:6px"><input type="text" id="e94-acc-motif" placeholder="Motif' + (c.taux < E94.SEUIL ? " (obligatoire)" : " (facultatif)") + '"><button type="button" class="b second" id="e94-acc-oui">J’autorise la sortie</button></div>'
      : '<p class="aide" style="margin:6px 0 0">L’accord se donne par le notaire du dossier, connecté à VITIS avec son compte.</p>') : "")
    + (acc && !acc.refus && S.ok && notaire ? '<p style="margin:6px 0 0"><button type="button" class="e94-lien" id="e94-acc-retirer">Retirer mon accord</button></p>' : "")
    + '<p style="margin:8px 0 0"><button type="button" class="e94-lien" id="e94-detail">' + (E94.detail ? "Fermer le détail" : "Détail (" + c.total + ")") + "</button></p>"
    + (E94.detail ? '<ul class="e94-liste">' + c.infos.slice().sort((a, b) => tri[a.etat] - tri[b.etat]).map(ligne).join("") + "</ul>" : "");
  $("e94-detail").addEventListener("click", () => { E94.detail = !E94.detail; e94Compteur(); });
  const geste = (id, cle, libBouton) => { const li = z.querySelector('li[data-info="' + CSS.escape(id) + '"]'); if(!li || li.querySelector(".e94-motif")) return;
    const d = document.createElement("div"); d.className = "e94-motif"; d.innerHTML = '<input type="text" placeholder="Motif (obligatoire)"><button type="button" class="b second">' + libBouton + "</button>"; li.appendChild(d);
    const champ = d.querySelector("input"); champ.focus();
    d.querySelector("button").addEventListener("click", () => { const motif = champ.value.trim(); if(motif.length < 4){ champ.style.borderColor = "#FF982D"; champ.focus(); return; }
      const D = ETAT.dossier, info = c.infos.find((x) => x.id === id); D.compteur = D.compteur || {}; D.compteur[cle] = D.compteur[cle] || {};
      D.compteur[cle][id] = {motif, par: moi() || "", le: new Date().toISOString(), libelle: info ? info.libelle : id}; champ.value = ""; sauverDossier(); e94Maj(); }); };
  z.querySelectorAll("[data-main]").forEach((b) => b.addEventListener("click", () => geste(b.dataset.main, "main", "Valider")));
  z.querySelectorAll("[data-lever]").forEach((b) => b.addEventListener("click", () => geste(b.dataset.lever, "levees", "Lever")));
  const oui = $("e94-acc-oui"); if(oui) oui.addEventListener("click", () => { const champ = $("e94-acc-motif"), motif = champ.value.trim();
    if(c.taux < E94.SEUIL && motif.length < 4){ champ.style.borderColor = "#FF982D"; champ.focus(); return; }
    const D = ETAT.dossier; D.compteur = D.compteur || {}; D.compteur.accord = {le: new Date().toISOString(), par: moi() || "", taux: c.taux, motif}; champ.value = ""; sauverDossier(); e94Maj(); });
  const ret = $("e94-acc-retirer"); if(ret) ret.addEventListener("click", () => { const D = ETAT.dossier; D.compteur.accord = {le: new Date().toISOString(), par: moi() || "", taux: c.taux, motif: "accord retiré", refus: true}; sauverDossier(); e94Maj(); });
}
function e94Alertes(){
  const z = $("e94-alertes"); if(!z) return; const D = ETAT.dossier; if(!ETAT.societe || !D){ z.innerHTML = ""; return; }
  const h = [], o = e94Ouv(), att = ETAT.piecesTexte ? piecesDuDossier().filter((x) => x.statut !== "recue").length : 0, a = e94Alerte(D.ouvert_le, o.delai, att);
  if(a && a.niveau) h.push('<div class="e94-alerte' + (a.niveau === "j15" ? "" : " grave") + '"><b>Délai de l’audit.</b> ' + echap(a.texte) + "</div>");
  const L = ETAT.liens, levee = ((D.compteur || {}).levees || {})["g:procedure"];
  if(L && L.procedure_collective && L.procedure_collective.en_cours) h.push('<div class="e94-alerte grave"><b>Divergence grave — procédure collective.</b> Le BODACC publie : ' + echap(L.procedure_collective.nature)
    + (L.procedure_collective.date ? " (" + e94Jour(L.procedure_collective.date) + ")" : "") + ". " + (levee ? "Levée par " + echap(levee.par || "?") + " : " + echap(levee.motif) + "." : "Tant qu’elle n’est pas levée par le notaire, le rapport et la note client ne sortent pas.") + "</div>");
  z.innerHTML = h.join("");
}
/* porte des sorties client : les deux boutons existants ne sont pas touchés, le clic est arrêté avant eux s'il le faut */
["b-rapport", "b-rapport-en", "b-client"].forEach((id) => $(id).addEventListener("click", (ev) => {
  const S = e94Sortie(); if(S.ok) return;
  ev.stopImmediatePropagation(); ev.preventDefault(); E94.detail = true; onglet("synthese"); e94Compteur();
  const z = $("e94-compteur"); if(z){ z.scrollIntoView({behavior: "smooth", block: "center"}); z.style.outline = "2px solid var(--carmin)"; setTimeout(() => { z.style.outline = ""; }, 2500); }
}, true));

/* ---------- 2) titulaires des parcelles supposées louées ; extraits de plan ---------- */
function e94LienPlan(ref){
  const r = String(ref || ""); if(r.length !== 14) return "";
  const q = new URLSearchParams({commune: r.slice(0, 5), prefixe: r.slice(5, 8), section: r.slice(8, 10), parcelle: r.slice(10, 14), echelle: "1000", taille: "A4"});
  return E94.PAINT + "/api/extrait?" + q.toString();
}
function e94CellulesLouees(){
  const T = ETAT.loueesTitulaires || new Map(), corps = $("t-louees").tBodies[0];
  [...corps.rows].forEach((tr) => { if(tr.cells.length < 5 || tr.cells[0].colSpan > 1){ if(tr.cells[0]) tr.cells[0].colSpan = 7; return; }
    while(tr.cells.length > 5) tr.deleteCell(5);
    const aRef = tr.cells[0].querySelector("[data-ref]"), ref = aRef ? aRef.dataset.ref : tr.cells[0].textContent.trim(), t = T.get(ref), c = tr.insertCell(5), p = tr.insertCell(6);
    c.style.whiteSpace = "normal";
    c.innerHTML = t === undefined ? '<span class="petit">' + (ETAT.loueesTitulairesEtat || "…") + "</span>" : !t.length ? '<span class="petit">aucune personne morale (personne physique, le plus souvent)</span>'
      : t.map((x) => echap(x.denomination || x.siren || "?") + (x.siren ? ' <span class="petit">' + echap(x.siren) + "</span>" : "") + (x.droit && x.droit !== "P" ? ' <span class="petit">(' + echap(DROITS[x.droit] || x.droit) + ")</span>" : "")).join("<br>");
    const u = e94LienPlan(ref); p.innerHTML = u ? '<a href="' + echap(u) + '" target="_blank" rel="noopener">extrait</a>' : ""; });
}
async function e94Titulaires(){
  const soc = ETAT.societe, refs = [...new Set((ETAT.louees || []).map((x) => x.ref))].filter((r) => /^[0-9A-Z]{14}$/.test(r));
  const z = $("e94-titulaires"), cle = (soc ? soc.siren : "") + "|" + refs.join(",");
  if(ETAT.loueesTitulairesCle === cle && ETAT.loueesTitulaires){ e94CellulesLouees(); return; }   /* même liste : on ne réinterroge pas REDPAR */
  ETAT.loueesTitulairesCle = cle; ETAT.loueesTitulaires = new Map(); ETAT.loueesTitulairesEtat = "recherche…"; e94CellulesLouees();
  if(!refs.length){ if(z) z.textContent = ""; return; }
  try{
    for(let i = 0; i < refs.length; i += 100){ const lot = refs.slice(i, i + 100);
      const r = await fetch("/api/parcelles?proprietaires=" + lot.join(",")), d = await r.json(); if(!r.ok) throw new Error(d.erreur || "erreur " + r.status);
      if(ETAT.societe !== soc) return;
      (d.parcelles || []).forEach((p) => ETAT.loueesTitulaires.set(p.ref, p.titulaires || [])); lot.forEach((x) => { if(!ETAT.loueesTitulaires.has(x)) ETAT.loueesTitulaires.set(x, []); }); e94CellulesLouees(); }
    const par = new Map(); ETAT.loueesTitulaires.forEach((t) => t.forEach((x) => { const k = x.denomination || x.siren; par.set(k, (par.get(k) || 0) + 1); }));
    const sans = [...ETAT.loueesTitulaires.values()].filter((t) => !t.length).length;
    if(z) z.textContent = "Titulaires au fichier des personnes morales : " + ([...par.entries()].sort((a, b) => b[1] - a[1]).map(([k, n]) => k + " (" + n + " parcelle" + (n > 1 ? "s" : "") + ")").join(" ; ") || "aucun")
      + ". " + sans + " parcelle" + (sans > 1 ? "s" : "") + " sans personne morale titulaire : le propriétaire est alors, le plus souvent, une personne physique, que ce fichier ne connaît pas. Source : REDPAR, fichier des propriétaires des personnes morales de la DGFiP.";
  }catch(x){ ETAT.loueesTitulairesEtat = "indisponible"; ETAT.loueesTitulairesCle = null; e94CellulesLouees(); if(z) z.textContent = "Titulaires indisponibles : " + (x.message || x); }
}

/* ---------- 5) locaux bâtis ---------- */
async function e94Locaux(){
  const soc = ETAT.societe; if(!soc) return; ETAT.locaux = null;
  etat("e94-etat-locaux", "Relevé des locaux…"); $("e94-t-locaux").tBodies[0].innerHTML = ""; $("e94-chiffres-locaux").innerHTML = "";
  try{
    const r = await fetch("/api/parcelles?locaux=" + encodeURIComponent(soc.siren)), d = await r.json(); if(!r.ok) throw new Error(d.erreur || "erreur " + r.status);
    if(ETAT.societe !== soc) return; ETAT.locaux = d; e94AfficherLocaux();
  }catch(x){ etat("e94-etat-locaux", "Locaux indisponibles : " + (x.message || x), true); }
}
function e94AfficherLocaux(){
  const d = ETAT.locaux; if(!d) return;
  const par = new Map(); (d.locaux || []).forEach((l) => { const e = par.get(l.ref) || {ref: l.ref, commune: l.commune, adresse: l.adresse, lots: new Set(), droits: new Set()};
    e.lots.add([l.batiment, l.entree, l.niveau, l.porte].map((x) => x || "–").join(" · ")); if(l.droit) e.droits.add(l.droit); par.set(l.ref, e); });
  const detenues = new Map((ETAT.parcelles || []).map((p) => [p.ref, p])), releve = ETAT.batiments ? ETAT.batiments.releve : new Map();
  const lignes = [...par.values()].sort((a, b) => a.ref.localeCompare(b.ref));
  $("e94-t-locaux").tBodies[0].innerHTML = lignes.map((e) => { const p = detenues.get(e.ref), m = [];
    if(!p) m.push("parcelle absente des parcelles détenues : local sur le sol d’un tiers ou lot de copropriété");
    else if(p.vigne) m.push("parcelle en nature de vigne au cadastre : bâti à situer");
    if(p && releve.size && !releve.has(e.ref)) m.push("non relevée par TRAVAUX");
    [...e.droits].filter((x) => x !== "P").forEach((x) => m.push("droit : " + (DROITS[x] || x)));
    const lots = [...e.lots];
    return '<tr><td class="ref">' + refHtml(e.ref) + "</td><td>" + echap(e.commune) + "</td><td>" + echap(e.adresse) + '</td><td class="n">' + lots.length + '</td><td style="white-space:normal">' + lots.slice(0, 6).map(echap).join(" ; ") + (lots.length > 6 ? " ; …" : "") + '</td><td style="white-space:normal">' + m.map(echap).join(" ; ") + "</td></tr>"; }).join("")
    || '<tr><td colspan="6" class="aide">Aucun local bâti au nom de cette société au fichier.</td></tr>';
  $("e94-chiffres-locaux").innerHTML = chiffre(nf.format(d.total || (d.locaux || []).length), "locaux au fichier") + chiffre(nf.format(lignes.length), "parcelles portant un local")
    + chiffre(nf.format(lignes.filter((e) => !detenues.has(e.ref)).length), "hors des parcelles détenues");
  etat("e94-etat-locaux", d.tronque ? "Liste tronquée par REDPAR." : "");
}

/* ---------- 6) classeur Excel et archive ZIP ---------- */
async function e94Zip(){ if(!window.JSZip) await chargerScript("https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js"); return new window.JSZip(); }
const e94Xml = (t) => String(t == null ? "" : t).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
function e94Col(i){ let s = ""; i++; while(i){ s = String.fromCharCode(65 + (i - 1) % 26) + s; i = Math.floor((i - 1) / 26); } return s; }
/* classeur .xlsx minimal (un fichier ZIP de XML), sans bibliothèque de tableur : chaînes en ligne, nombres, en-tête en gras */
async function e94Classeur(feuilles){
  const z = await e94Zip(), N = "http://schemas.openxmlformats.org/";
  z.file("[Content_Types].xml", '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="' + N + 'package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>'
    + '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>'
    + feuilles.map((f, i) => '<Override PartName="/xl/worksheets/sheet' + (i + 1) + '.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>').join("") + "</Types>");
  z.file("_rels/.rels", '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="' + N + 'package/2006/relationships"><Relationship Id="rId1" Type="' + N + 'officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>');
  z.file("xl/workbook.xml", '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="' + N + 'spreadsheetml/2006/main" xmlns:r="' + N + 'officeDocument/2006/relationships"><sheets>'
    + feuilles.map((f, i) => '<sheet name="' + e94Xml(f.nom.replace(/[\\\/?*\[\]:]/g, " ").slice(0, 31)) + '" sheetId="' + (i + 1) + '" r:id="rId' + (i + 1) + '"/>').join("") + "</sheets></workbook>");
  z.file("xl/_rels/workbook.xml.rels", '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="' + N + 'package/2006/relationships">'
    + feuilles.map((f, i) => '<Relationship Id="rId' + (i + 1) + '" Type="' + N + 'officeDocument/2006/relationships/worksheet" Target="worksheets/sheet' + (i + 1) + '.xml"/>').join("")
    + '<Relationship Id="rId' + (feuilles.length + 1) + '" Type="' + N + 'officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>');
  z.file("xl/styles.xml", '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="' + N + 'spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts>'
    + '<fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>'
    + '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/></cellXfs></styleSheet>');
  feuilles.forEach((f, i) => {
    const larg = []; f.lignes.forEach((l) => l.forEach((v, c) => { larg[c] = Math.min(60, Math.max(larg[c] || 8, String(v == null ? "" : v).length + 2)); }));
    z.file("xl/worksheets/sheet" + (i + 1) + ".xml", '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="' + N + 'spreadsheetml/2006/main">'
      + (larg.length ? "<cols>" + larg.map((w, c) => '<col min="' + (c + 1) + '" max="' + (c + 1) + '" width="' + w + '" customWidth="1"/>').join("") + "</cols>" : "") + "<sheetData>"
      + f.lignes.map((l, r) => '<row r="' + (r + 1) + '">' + l.map((v, c) => { const a = e94Col(c) + (r + 1);
          if(v == null || v === "") return "";
          if(typeof v === "number" && isFinite(v)) return '<c r="' + a + '"><v>' + v + "</v></c>";
          return '<c r="' + a + '" t="inlineStr"' + (r === 0 ? ' s="1"' : "") + '><is><t xml:space="preserve">' + e94Xml(v) + "</t></is></c>"; }).join("") + "</row>").join("")
      + "</sheetData></worksheet>"); });
  return z.generateAsync({type: "blob", mimeType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"});
}
function e94Feuilles(journal){
  const soc = ETAT.societe || {}, D = ETAT.dossier || {}, o = e94Ouv(), c = e94Compte(), f = [];
  const n = (D.contacts || {}).notaire || {}, col = (D.contacts || {}).collaborateur || {};
  f.push({nom: "Dossier", lignes: [["Rubrique", "Valeur"], ["Société", soc.denomination || ""], ["SIREN", soc.siren || ""], ["Numéro Kivia", o.kivia || ""], ["Opération envisagée", e94LibOp(o.operation)],
    ["Dossier ouvert le", D.ouvert_le ? e94Jour(D.ouvert_le) : ""], ["Délai de l’audit (jours)", o.delai || ""], ["Échéance de l’audit", (e94Alerte(D.ouvert_le, o.delai, 0) || {}).le || ""], ["Signature prévue", o.signature ? e94Jour(o.signature + "T12:00:00Z") : ""],
    ["Notaire", nomContact(n)], ["Collaborateur", col.sans ? "sans collaborateur" : nomContact(col)], ["Justificatifs (%)", c.taux == null ? "" : c.taux], ["Classeur tiré le", new Date().toLocaleString("fr-FR")], ["Tiré par", moi() || ""]]});
  const res = ETAT.resultats || new Map();
  f.push({nom: "Parcelles", lignes: [["Parcelle", "Commune", "Adresse", "Contenance (m²)", "Vigne au cadastre", "Natures", "Droits", "Surface dessinée (m²)", "Vigne au registre (m²)", "Appellations (part)", "Extrait de plan"]].concat(
    (ETAT.parcelles || []).map((p) => { const r = res.get(p.ref) || {};
      return [p.ref, p.commune || "", p.adresse || "", p.contenance_m2 || 0, p.vigne ? "oui" : "non", (p.natures || []).join(", "), (p.droits || []).map((x) => DROITS[x] || x).join(", "),
        r.surface_calculee_m2 || "", r.rpg && r.rpg.vigne_m2 != null ? r.rpg.vigne_m2 : "", ((r.appellations || {}).liste || []).map((a) => a.appellation + " " + Math.round(a.part * 100) + " %").join(" ; "), e94LienPlan(p.ref)]; }))});
  const T = ETAT.loueesTitulaires || new Map();
  f.push({nom: "Supposées louées", lignes: [["Parcelle non détenue", "Commune", "Contenance (m²)", "Vigne déclarée dessus (m²)", "D’un seul tenant avec", "Titulaire au fichier (personnes morales)", "Extrait de plan"]].concat(
    (ETAT.louees || []).map((x) => [x.ref, x.commune || "", x.contenance_m2 || 0, Math.round(x.recouvre_m2 || 0), (x.avec || []).join(", "),
      T.has(x.ref) ? (T.get(x.ref).map((t) => (t.denomination || "") + (t.siren ? " (" + t.siren + ")" : "")).join(" ; ") || "aucune personne morale") : "", e94LienPlan(x.ref)]))});
  f.push({nom: "Locaux", lignes: [["Parcelle", "Commune", "Adresse", "Bâtiment", "Entrée", "Niveau", "Porte", "Droit"]].concat(((ETAT.locaux || {}).locaux || []).map((l) => [l.ref, l.commune, l.adresse, l.batiment, l.entree, l.niveau, l.porte, DROITS[l.droit] || l.droit || ""]))});
  f.push({nom: "Pièces", lignes: [["Pièce", "État", "Demandée le", "À", "Relances", "Reçue le", "Fichier déposé"]].concat(piecesDuDossier().map((x) => [x.libelle, x.statut === "recue" ? "reçue" : x.statut === "demandee" ? "demandée" : "à demander",
    x.demandee_le ? e94Jour(x.demandee_le) : "", x.dest_nom || "", x.relances || "", x.recue_le ? e94Jour(x.recue_le) : "", x.par_depot || ""]))});
  const lib = {justifie: "appuyée par une pièce lue", main: "validée à la main", sans: "sans pièce", incomplet: "pièce lue en partie", divergence: "contradiction", grave: "divergence grave"};
  f.push({nom: "Justificatifs", lignes: [["Information", "État", "Précision"]].concat(c.infos.map((x) => [x.libelle, lib[x.etat], x.note || ""]))});
  if(journal) f.push({nom: "Journal", lignes: [["Date", "Qui", "Geste", "Détail", "Empreinte"]].concat(journal.map((j) => [new Date(j.le).toLocaleString("fr-FR"), j.qui, j.geste, j.detail, j.empreinte]))});
  return f;
}
async function e94LireJournal(){
  const soc = ETAT.societe; if(!soc) return null;
  const r = await accesAppel("/api/entreprises?journal=" + encodeURIComponent(soc.siren)), d = await r.json(); if(!r.ok) throw new Error(d.erreur || "erreur " + r.status); return d;
}
const e94Nom = (ext) => "VITIS_" + (ETAT.societe ? ETAT.societe.denomination.replace(/[^A-Za-z0-9]+/g, "_") : "societe") + "_" + e94Paris() + "." + ext;
function e94Telecharger(blob, nom){ const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = nom; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); }
async function e94Exporter(quoi, bouton){
  const avant = bouton.textContent; bouton.disabled = true; bouton.textContent = "Préparation…";
  try{
    let J = null; try{ J = await e94LireJournal(); }catch(e){}
    const classeur = await e94Classeur(e94Feuilles(J && J.journal ? J.journal.slice().reverse() : null));
    if(quoi === "excel"){ e94Telecharger(classeur, e94Nom("xlsx")); return; }
    const z = await e94Zip(), S = e94Sortie(), notes = ["Archive du dossier VITIS — " + (ETAT.societe || {}).denomination + " (SIREN " + (ETAT.societe || {}).siren + "), tirée le " + new Date().toLocaleString("fr-FR") + " par " + (moi() || "?") + ".", ""];
    z.file(e94Nom("xlsx"), classeur); notes.push("- " + e94Nom("xlsx") + " : parcelles, supposées louées, locaux, pièces, justificatifs, journal.");
    if(S.ok){ try{ if(!window.docx) await chargerScript("https://cdn.jsdelivr.net/npm/docx@8.5.0/build/index.umd.js"); if(!window.VITIS_RAPPORT) await chargerScript("/rapport.js?v=42");
        z.file(e94Nom("docx"), await window.docx.Packer.toBlob(window.VITIS_RAPPORT(ETAT, window.docx, undefined, Object.assign(await annexesRapport(), {resume: resumeRapport()})))); notes.push("- " + e94Nom("docx") + " : rapport d’audit.");
      }catch(e){ notes.push("- rapport d’audit : non joint (" + (e.message || e) + ")."); } }
    else notes.push("- rapport d’audit : NON JOINT. " + S.motif);
    z.file("lectures_des_pieces.json", JSON.stringify(lecturesGardees(), null, 1)); notes.push("- lectures_des_pieces.json : ce que VITIS a tiré des pièces déposées (les PDF ne sont pas conservés).");
    z.file("pieces_a_reclamer.txt", piecesDuDossier().map((x) => (x.statut === "recue" ? "[reçue]    " : x.statut === "demandee" ? "[demandée] " : "[à demander] ") + x.libelle).join("\r\n"));
    notes.push("- pieces_a_reclamer.txt : la liste des pièces et leur état.");
    if(J){ z.file("journal.json", JSON.stringify(J, null, 1)); notes.push("- journal.json : journal chaîné du dossier ; tête de chaîne " + ((J.chaine || {}).tete || "?") + (J.chaine && (J.chaine.fausses || J.chaine.rompues) ? " — CHAÎNE ROMPUE" : " — chaîne intègre") + "."); }
    { const pl = (ETAT.plansProduits || []).filter((x) => x.blob);   /* envoi 129 : plans colorisés A3 */
      pl.forEach((x) => z.file("plans/" + nomPlanProduit(x), x.blob));
      if(pl.length) notes.push("- plans/ : " + pl.length + " plan" + (pl.length > 1 ? "s" : "") + " colorisé" + (pl.length > 1 ? "s" : "") + " par section, en A3 couleur (à imprimer en taille réelle)."); }
    z.file("LISEZ-MOI.txt", notes.join("\r\n"));
    e94Telecharger(await z.generateAsync({type: "blob"}), e94Nom("zip"));
  }catch(x){ alerteDouce("Export impossible : " + (x.message || x)); }
  finally{ bouton.disabled = false; bouton.textContent = avant; }
}
function alerteDouce(t){ const z = $("e94-alertes"); if(!z) return; const d = document.createElement("div"); d.className = "e94-alerte"; d.textContent = t; z.prepend(d); setTimeout(() => d.remove(), 9000); }
$("b-excel").addEventListener("click", (e) => e94Exporter("excel", e.currentTarget));
$("b-zip").addEventListener("click", (e) => e94Exporter("zip", e.currentTarget));

/* ---------- 7) sens des clauses des baux, par Claude ---------- */
const E94_LIB_CLAUSE = {cession_sous_location: "cession et sous-location", apport_mise_a_disposition: "apport et mise à disposition", preemption_preneur: "préemption du preneur", reprise: "reprise",
  duree_renouvellement: "durée et renouvellement", fermage: "fermage", plantations: "plantations"};
let e94AnonPrete = null;
function e94Anonymisation(){
  if(window.FidalAnonymisation) return Promise.resolve(window.FidalAnonymisation);
  if(!e94AnonPrete) e94AnonPrete = chargerScript(E94.ANONYMISATION).then(() => { if(!window.FidalAnonymisation) throw new Error("bibliothèque d’anonymisation illisible"); return window.FidalAnonymisation; }).catch((e) => { e94AnonPrete = null; throw e; });
  return e94AnonPrete;
}
async function e94Anonymiser(b){
  const A = await e94Anonymisation(), joint = b._extraits.map((x) => "@@" + x.clause + "@@\n" + x.texte).join("\n");
  /* pas de fiche de règles « bail rural » dans la bibliothèque : type « non défini », donc traitement maximal (arbitrage du 01/10/2026) */
  const r = A.anonymiser(joint, "non_defini", {outil: "VITIS", fichier: b.fichier});
  if(!r.ok) return r;
  const m = r.texte.split(/@@([a-z_]+)@@\n/).slice(1), extraits = [];
  for(let k = 0; k < m.length; k += 2) extraits.push({clause: m[k], texte: (m[k + 1] || "").trim()});
  return Object.assign({}, r, {extraits});
}
function e94Clauses(){
  const z = $("e94-clauses"); if(!z) return; const baux = ETAT.baux || [];
  if(!baux.length){ z.hidden = true; return; }
  z.hidden = false;
  z.innerHTML = '<div class="syn-carte"><h3 style="margin:0 0 6px">Clauses des baux</h3><p class="aide" style="margin:0 0 6px">Seuls les passages des clauses repérées partent, après anonymisation dans ce navigateur ; l’envoi est réservé à la personne habilitée de l’étude et inscrit au journal.</p>'
    + baux.map((b, i) => { const a = b.clauses_analyse, ex = b._extraits || [], E = E94.clauses[b.fichier] || {};
      const car = ex.reduce((n, x) => n + x.texte.length, 0), entree = Math.round(car / 3.5) + 700, cout = (entree * 2 + 500 * 10) / 1e6;
      return '<div style="border-top:1px dotted var(--trait);padding:8px 0"><b>' + echap(b.fichier || "bail") + "</b>" + (b.bailleur ? ' <span class="petit">' + echap(b.bailleur) + "</span>" : "")
        + (a ? '<ul class="e94-liste">' + Object.keys(E94_LIB_CLAUSE).map((k) => '<li><span class="lib">' + E94_LIB_CLAUSE[k] + " : " + (a[k] && a[k].present ? echap(a[k].resume || "présente") : '<span class="petit">absente des extraits</span>') + "</span></li>").join("")
            + '</ul><p class="petit" style="margin:4px 0 0">Lu par Claude le ' + e94Jour(a.le) + (a.par ? ", à la demande de " + echap(a.par) : "") + " ; anonymisation " + echap((a.anonymisation || {}).version || "?") + " ; coût " + (a.cout_dollars || 0).toLocaleString("fr-FR", {maximumFractionDigits: 4}) + " $. Lecture à confirmer sur la pièce.</p>"
          : ex.length ? '<p class="aide" style="margin:4px 0">' + ex.map((x) => E94_LIB_CLAUSE[x.clause] || x.clause).join(", ") + " — " + nf.format(car) + " caractères, environ " + nf.format(entree) + " jetons ; coût estimé ≈ " + cout.toLocaleString("fr-FR", {maximumFractionDigits: 3}) + ' $.</p>'
              + '<div class="ligne"><button type="button" class="b second" data-voir="' + i + '">Voir ce qui partirait</button><button type="button" class="b second" data-envoyer="' + i + '">Envoyer à Claude</button></div>'
          : '<p class="aide" style="margin:4px 0">' + (b._extraits ? "Aucune clause repérée dans ce bail." : "Redéposez ce bail pour faire lire ses clauses : son texte n’est pas conservé.") + "</p>")
        + (E.texte ? "<pre>" + echap(E.texte) + "</pre>" : "") + "</div>"; }).join("") + "</div>";
  z.querySelectorAll("[data-voir]").forEach((bt) => bt.addEventListener("click", async () => { const b = baux[+bt.dataset.voir];
    try{ const r = await e94Anonymiser(b);
      E94.clauses[b.fichier] = {texte: r.ok ? "Éléments retirés : " + (Object.entries(r.retires).map(([k, v]) => v + " × " + k.toLowerCase()).join(", ") || "aucun") + " (anonymisation " + r.version + ")\n\n" + r.extraits.map((x) => "— " + (E94_LIB_CLAUSE[x.clause] || x.clause) + " —\n" + x.texte).join("\n\n")
        : "Envoi bloqué — " + r.motif + ". " + r.geste};
    }catch(x){ E94.clauses[b.fichier] = {texte: "Anonymisation impossible : " + (x.message || x) + ". Rien ne part."}; }
    e94Clauses(); }));
  z.querySelectorAll("[data-envoyer]").forEach((bt) => bt.addEventListener("click", async () => { const b = baux[+bt.dataset.envoyer], soc = ETAT.societe; bt.disabled = true; bt.textContent = "Envoi…";
    try{ const r = await e94Anonymiser(b); if(!r.ok) throw new Error(r.motif + ". " + r.geste);
      const q = await accesAppel("/api/entreprises", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({action: "clauses", siren: soc.siren, fichier: b.fichier, extraits: r.extraits,
        anonymisation: {version: r.version, type: r.type, retires: Object.values(r.retires || {}).reduce((n, v) => n + v, 0)}})});
      const d = await q.json(); if(!q.ok) throw new Error(d.erreur || "envoi refusé");
      b.clauses_analyse = d.analyse; delete E94.clauses[b.fichier]; sauverLectures();
    }catch(x){ E94.clauses[b.fichier] = {texte: "Échec : " + (x.message || x)}; }
    e94Clauses(); }));
}

/* ---------- 8) journal chaîné et note de réunion ---------- */
async function e94Journal(){
  const z = $("e94-journal-corps"); if(!z || !$("e94-journal").open) return;
  z.textContent = "Lecture du journal…";
  try{ const d = await e94LireJournal(), c = d.chaine || {}, rompue = c.fausses || c.rompues;
    z.className = ""; z.innerHTML = '<p class="aide" style="margin:6px 0">' + (rompue ? '<b style="color:var(--carmin)">Chaîne rompue</b> : ' + (c.fausses || 0) + " ligne(s) modifiée(s), " + (c.rompues || 0) + " rupture(s) d’enchaînement, sur " + c.lignes + " lignes de tous les dossiers."
        : "Chaîne intègre : " + (c.lignes || 0) + " lignes, tous dossiers confondus, chacune scellée par l’empreinte de la précédente.") + (c.tete ? " Tête de chaîne : <code>" + echap(String(c.tete).slice(0, 16)) + "…</code>" : "") + "</p>"
      + (d.journal.length ? '<table class="e94-j"><tbody>' + d.journal.map((j) => { let det = ""; try{ det = Object.entries(JSON.parse(j.detail)).filter(([, v]) => v != null && v !== "").map(([k, v]) => k + " : " + (typeof v === "object" ? JSON.stringify(v) : v)).join(" ; "); }catch(e){ det = j.detail; }
          return "<tr><td style=\"white-space:nowrap\">" + new Date(j.le).toLocaleString("fr-FR", {dateStyle: "short", timeStyle: "short"}) + "</td><td>" + echap(j.qui || "") + "</td><td><b>" + echap(j.geste) + "</b>" + (det ? '<div class="petit">' + echap(det) + "</div>" : "") + "</td></tr>"; }).join("") + "</tbody></table>"
        : '<p class="aide">Aucune ligne pour ce dossier : le journal commence avec cet envoi.</p>');
  }catch(x){ z.textContent = "Journal indisponible : " + (x.message || x); }
}
$("e94-journal").addEventListener("toggle", e94Journal);
/* prochain mardi ou jeudi, strictement après aujourd'hui (même règle que la note de réunion de MARTEAU) */
function e94ProchaineReunion(){ const d = new Date(); d.setHours(12, 0, 0, 0); for(let i = 1; i <= 7; i++){ const c = new Date(d); c.setDate(d.getDate() + i); if(c.getDay() === 2 || c.getDay() === 4) return c; } return d; }
function e94NoteReunion(d){
  const E = (t) => String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"), auj = Date.now();
  const blocs = (d.dossiers || []).map((x) => { const o = x.ouverture || {}, P = Object.values(x.pieces || {}), dem = P.filter((p) => p.statut === "demandee");
    const age = (p) => Math.floor((auj - Date.parse(p.demandee_le || 0)) / 864e5), vieux = dem.filter((p) => age(p) > 15), jeunes = dem.filter((p) => age(p) <= 15);
    const a = e94Alerte(x.ouvert_le, o.delai, dem.length), nonDem = (x.compte || {}).orange || 0, gestes = (d.gestes || []).filter((g) => g.siren === x.siren);
    const points = dem.length + (a && a.niveau ? 1 : 0) + (nonDem ? 1 : 0) + (!o.kivia ? 1 : 0);
    const n = (x.contacts || {}).notaire || {}, c = (x.contacts || {}).collaborateur || {};
    const liste = (l) => "<ul>" + l.map((p) => "<li>" + E(p.libelle || "pièce") + " — demandée le " + e94Jour(p.demandee_le) + (p.dest_nom ? ", destinataire : " + E(p.dest_nom) : "") + " (" + age(p) + " j)" + (p.relances ? ", " + p.relances + " relance" + (p.relances > 1 ? "s" : "") : ", relance à proposer") + "</li>").join("") + "</ul>";
    return {nom: x.denomination || x.siren, points, notaire: [n.prenom, n.nom].filter(Boolean).join(" ") || "Notaire non indiqué", collab: c.sans ? "Sans collaborateur" : ([c.prenom, c.nom].filter(Boolean).join(" ") || "Sans collaborateur"), kivia: o.kivia || "", html: "<section><h2>" + E(x.denomination || x.siren) + " <small>(" + points + " point" + (points > 1 ? "s" : "") + ")</small></h2>"
      + "<p class=\"m\">SIREN " + E(x.siren) + (o.kivia ? " · Kivia n° " + E(o.kivia) : "") + (o.operation ? " · " + E(e94LibOp(o.operation)) : "") + " · notaire : " + E([n.prenom, n.nom].filter(Boolean).join(" ") || "?") + (c.nom ? " · collaborateur : " + E([c.prenom, c.nom].filter(Boolean).join(" ")) : "") + "</p>"
      + (!o.kivia ? '<p class="al">Fiche du dossier à compléter (numéro Kivia, opération, délai).</p>' : "") + (a && a.niveau ? '<p class="al">' + E(a.texte) + "</p>" : "")
      + (vieux.length ? "<h3>En attente depuis plus de quinze jours (" + vieux.length + ")</h3>" + liste(vieux) : "") + (jeunes.length ? "<h3>En attente depuis moins de quinze jours (" + jeunes.length + ")</h3>" + liste(jeunes) : "")
      + (nonDem ? "<p>" + nonDem + " pièce" + (nonDem > 1 ? "s" : "") + " à demander, non encore demandée" + (nonDem > 1 ? "s" : "") + ".</p>" : "")
      + (gestes.length ? "<h3>Décisions des huit derniers jours</h3><ul>" + gestes.map((g) => { let t = ""; try{ const j = JSON.parse(g.detail); t = [j.divergence || j.information, j.motif].filter(Boolean).join(" — "); }catch(e){} return "<li>" + E(g.geste) + " par " + E(g.qui || "?") + " le " + e94Jour(g.le) + (t ? " : " + E(t) : "") + "</li>"; }).join("") + "</ul>" : "")
      + (!points && !gestes.length ? "<p class=\"m\">Rien en attente.</p>" : "") + "</section>"}; });
  /* envoi 99 (07/12/2026, JFD : « dans la marge à gauche ce serait mieux de mettre les réf notaire par notaire et pour chaque notaire
     collab par collab ») : la note est rangée par notaire puis par collaborateur ; la marge de gauche porte le notaire, le
     collaborateur et les références de ses dossiers (numéro Kivia, société), en face des dossiers eux-mêmes. */
  const fr = (a, b) => a.localeCompare(b, "fr"), parN = new Map();
  blocs.forEach((b) => { const N = parN.get(b.notaire) || new Map(); parN.set(b.notaire, N); const C = N.get(b.collab) || []; N.set(b.collab, C); C.push(b); });
  const fin = (k) => /^(Notaire non indiqué|Sans collaborateur)$/.test(k) ? 1 : 0, tri = (a, b) => fin(a) - fin(b) || fr(a, b);
  const ref = (b) => "<li>" + (b.kivia ? "<b>" + E(b.kivia) + "</b> " : "") + E(b.nom) + " <i>(" + b.points + ")</i></li>";
  const quand = e94ProchaineReunion().toLocaleDateString("fr-FR", {weekday: "long", day: "numeric", month: "long", year: "numeric"});
  let corps = "", sommaire = "";
  [...parN.keys()].sort(tri).forEach((nomN) => { const N = parN.get(nomN), total = [...N.values()].reduce((t, l) => t + l.reduce((u, b) => u + b.points, 0), 0);
    sommaire += "<li><b>" + E(nomN) + "</b> (" + total + " point" + (total > 1 ? "s" : "") + ")<ul>" + [...N.keys()].sort(tri).map((nomC) => "<li>" + E(nomC) + " : " + N.get(nomC).map((b) => E(b.nom) + " (" + b.points + ")").join(" ; ") + "</li>").join("") + "</ul></li>";
    corps += '<div class="notaire"><h2 class="tn">' + E(nomN) + " <small>(" + total + " point" + (total > 1 ? "s" : "") + ")</small></h2>";
    [...N.keys()].sort(tri).forEach((nomC) => { const l = N.get(nomC).sort((a, b) => b.points - a.points || fr(a.nom, b.nom)), actifs = l.filter((b) => b.points), calmes = l.filter((b) => !b.points);
      corps += '<div class="rang"><aside><div class="mn">' + E(nomN) + '</div><div class="mc">' + E(nomC) + "</div><ul>" + l.map(ref).join("") + "</ul></aside><div class=\"dossiers\">"
        + actifs.map((b) => b.html).join("") + (calmes.length ? '<p class="m">Sans point en attente : ' + calmes.map((b) => E(b.nom)).join(" ; ") + ".</p>" : "") + "</div></div>"; });
    corps += "</div>"; });
  return '<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>VITIS — note de réunion du ' + E(quand) + '</title><style>body{font:14px/1.5 "Segoe UI",system-ui,sans-serif;color:#0F2238;max-width:980px;margin:0 auto;padding:28px}'
    + "h1{font:600 26px Georgia,serif;margin:0 0 4px}h2{font:600 17px Georgia,serif;margin:0 0 2px}h2 small{font:400 13px \"Segoe UI\",sans-serif;color:#5b6675}h3{font-size:12.5px;text-transform:uppercase;letter-spacing:.5px;margin:10px 0 2px;color:#33838B}"
    + "h2.tn{font-size:21px;border-bottom:2px solid #6E1F30;padding-bottom:4px;margin:26px 0 10px;color:#6E1F30}"
    + ".rang{display:grid;grid-template-columns:210px minmax(0,1fr);gap:0 22px;border-top:1px solid #C9CED6;padding:12px 0}"
    + "aside{border-right:3px solid #6E1F30;padding-right:14px;font-size:12.5px}aside .mn{font:600 13px Georgia,serif;color:#6E1F30}aside .mc{font-weight:700;margin:2px 0 6px}aside ul{list-style:none;margin:0;padding:0}aside li{margin:0 0 4px;line-height:1.35}aside i{color:#5b6675;font-style:normal}"
    + ".dossiers section{page-break-inside:avoid;margin:0 0 14px}"
    + ".m{color:#5b6675;margin:2px 0}.al{border-left:4px solid #A01040;padding:4px 10px;margin:6px 0;background:#fbf1f4}ul{margin:2px 0 6px;padding-left:20px}.garde{page-break-after:always}.garde ul ul{margin:0 0 6px}button{font:inherit;padding:6px 14px}"
    + "@media print{button{display:none}body{padding:0;max-width:none}.rang{grid-template-columns:150px minmax(0,1fr)}}</style></head><body>"
    + '<div class="garde"><p class="m">FIDAL Notaires — VITIS, audit du patrimoine viticole</p><h1>Note de réunion du ' + E(quand) + '</h1><p class="m">Générée le ' + new Date().toLocaleString("fr-FR") + ". Lecture seule : rien n’est envoyé, les relances sont proposées. Entre parenthèses : le nombre de points en attente.</p><button onclick=\"print()\">Imprimer</button>"
    + "<h3>Par notaire et par collaborateur</h3><ul>" + sommaire + "</ul></div>" + corps + "</body></html>";
}
$("hist-q").addEventListener("input", afficherHistorique); $("hist-notaire").addEventListener("change", afficherHistorique);
$("b-reunion").addEventListener("click", async (e) => { const b = e.currentTarget, avant = b.textContent, f = window.open("", "_blank"); b.disabled = true; b.textContent = "Préparation…";
  try{ const r = await accesAppel("/api/entreprises?reunion=1"), d = await r.json(); if(!r.ok) throw new Error(d.erreur || "erreur " + r.status);
    const html = e94NoteReunion(d); if(f){ f.document.open(); f.document.write(html); f.document.close(); } else e94Telecharger(new Blob([html], {type: "text/html;charset=utf-8"}), "VITIS_note_de_reunion_" + e94Paris() + ".html");
  }catch(x){ if(f) f.close(); etat("etat-recherche", "Note de réunion indisponible : " + (x.message || x), true); }
  finally{ b.disabled = false; b.textContent = avant; } });

/* ---------- raccords avec l'existant ---------- */
function e94Maj(){ try{ e94Fiche(); e94Alertes(); e94Compteur(); e94Clauses(); }catch(x){ console.error("envoi 94", x); } }
function e94FinAnalyse(){ e94Locaux(); e94Maj(); }
{ const m = majDemandes; majDemandes = function(){ const r = m.apply(this, arguments); e94Maj(); return r; };
  const v = voyants; voyants = function(){ const r = v.apply(this, arguments); e94Maj(); return r; };
  const f = afficherFermages; afficherFermages = function(){ const r = f.apply(this, arguments); e94Titulaires(); return r; };
  const md = majDepots; majDepots = function(){ const r = md.apply(this, arguments); try{ e94Clauses(); }catch(x){} return r; }; }
e94Options("nv-", null);

window.VITIS_ESSAI = { suiteAnalyse, afficherCVI, ETAT, choisir, afficher, fermages, afficherFermages, dessinerPlan, valoriser, valoriserTerres, groupe, rne, marques, urbanisme, batiments, constatsBatiment };
/* ==================== ACCÈS PAR PERSONNE — envoi 86 (07/12/2026) ====================
   Voile repris de FUSION (étape 3 de PLATEFORME) : identifiant (initiales) et mot de passe tenus dans CARNET ; outil non
   ouvert = « En attente d'ouverture d'accès » ; CARNET muet = derniers droits connus du poste, valables sept jours.
   En plus de FUSION : l'écran sait demander le code du téléphone (double authentification) et retient le poste reconnu.
   Le voile protège l'ÉCRAN et dit à VITIS qui écrit ; depuis l'envoi 87, /api/entreprises vérifie aussi la personne (voir accesAppel). */
const ACCES = { CARNET: "https://carnet-ivory.vercel.app/api/carnet", OUTIL: "vitis", PLATEFORME: "https://phare-ashy.vercel.app/", CLE: "vitis.acces", POSTE: "vitis.poste", REPLI_MS: 7 * 864e5 };
window.ACCES_VITIS = { verifie: false, niveau: 0, personne: null };
function accesEchap(t){ return String(t == null ? "" : t).replace(/[&<>"]/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])); }
function accesLire(){ try{ return JSON.parse(localStorage.getItem(ACCES.CLE) || "null"); }catch(e){ return null; } }
function accesGarder(o){ try{ if(o) localStorage.setItem(ACCES.CLE, JSON.stringify(o)); else localStorage.removeItem(ACCES.CLE); }catch(e){} }
function accesPoste(v){ try{ if(v === undefined) return localStorage.getItem(ACCES.POSTE) || ""; if(v) localStorage.setItem(ACCES.POSTE, v); }catch(e){} return ""; }
async function accesCarnet(action, corps){
  let r;
  try{ r = await fetch(ACCES.CARNET, {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify(Object.assign({action}, corps || {}))}); }
  catch(e){ const x = new Error("Le service de connexion ne répond pas."); x.muet = true; throw x; }
  const d = await r.json().catch(() => ({}));
  if(!r.ok){ const x = new Error(d.erreur || ("Erreur " + r.status)); x.code = r.status; if(r.status >= 500) x.muet = true; throw x; }
  return d;
}
/* envoi 87 (07/12/2026) : appels au serveur sous la garde de CARNET (repris de FUSION). /api/entreprises (dossiers, versions,
   notes, listes, annuaire) vérifie désormais la personne : chaque appel porte sa connexion (en-tête X-Carnet-Jeton) et attend
   que le voile soit levé ; connexion expirée en cours de travail : l'écran de connexion revient par-dessus la page, rien n'est
   perdu, et l'appel repart seul une fois la personne reconnectée. */
function accesAttendre(){
  if(window.ACCES_OUVERT) return Promise.resolve();
  if(!window.ACCES_PRET) window.ACCES_PRET = new Promise((r) => { window.ACCES_PRET_OK = r; });
  return window.ACCES_PRET;
}
function accesMarquerOuvert(){
  window.ACCES_OUVERT = true;
  const ok = window.ACCES_PRET_OK; window.ACCES_PRET = null; window.ACCES_PRET_OK = null;
  if(ok) ok();
}
function accesJeton(){ const g = accesLire(); return g && g.jeton ? g.jeton : ""; }
async function accesAppel(url, options){
  let jeton = "";
  const envoi = async () => {
    await accesAttendre();
    const o = Object.assign({}, options || {}); o.headers = Object.assign({}, o.headers || {});
    jeton = accesJeton(); if(jeton) o.headers["X-Carnet-Jeton"] = jeton;
    return fetch(url, o);
  };
  let r = await envoi();
  if(r.status === 401 && r.headers.get("X-Acces") === "carnet"){
    /* la connexion refusée est encore celle du poste : on redemande les initiales ; sinon un autre appel l'a déjà fait */
    if(window.ACCES_OUVERT && accesJeton() === jeton){
      window.ACCES_OUVERT = false; window.ACCES_PRET = null; window.ACCES_PRET_OK = null;
      accesGarder(null); accesEcranConnexion("Connexion expirée, reconnectez-vous.");
    }
    r = await envoi();
  }
  return r;
}
function accesCarte(html){ const v = document.getElementById("acces-voile"); v.hidden = false; document.getElementById("acces-carte").innerHTML = "<h2>VITIS</h2>" + html; }
function accesOuvrir(niveau, personne, repli){
  window.ACCES_VITIS = { verifie: true, niveau, personne: personne || null };
  accesMarquerOuvert();   /* les appels au serveur en attente partent */
  document.getElementById("acces-voile").hidden = true;
  const b = document.getElementById("acces-bandeau"); if(b) b.remove();
  if(repli){ const z = document.createElement("div"); z.id = "acces-bandeau"; z.textContent = "Le service de connexion ne répond pas : accès ouvert sur vos derniers droits connus (valables sept jours)."; document.body.appendChild(z); }
  try{ if(ETAT.dossier && typeof majDemandes === "function") majDemandes(); }catch(e){}
}
function accesEcranConnexion(message, garde){
  const code = !!(garde && garde.code);
  accesCarte('<p class="acces-msg">' + (code ? "Saisissez le code à six chiffres affiché par votre téléphone (ou un code de secours)." : "Connectez-vous avec vos initiales et votre mot de passe, les mêmes que sur PLATEFORME.") + "</p>"
    + (message ? '<p class="acces-err">' + accesEchap(message) + "</p>" : "")
    + '<form id="acces-form"><label for="acces-id">Identifiant (initiales)</label><input id="acces-id" autocomplete="username" autocapitalize="none" spellcheck="false">'
    + '<label for="acces-mdp">Mot de passe</label><input id="acces-mdp" type="password" autocomplete="current-password">'
    + (code ? '<label for="acces-code">Code du téléphone</label><input id="acces-code" inputmode="numeric" autocomplete="one-time-code">' : "")
    + '<div class="acces-actions"><button type="submit">Se connecter</button><a href="' + ACCES.PLATEFORME + '">Ouvrir PLATEFORME</a></div></form>');
  const f = document.getElementById("acces-form"), ci = document.getElementById("acces-id"), cm = document.getElementById("acces-mdp"), cc = document.getElementById("acces-code");
  if(garde){ ci.value = garde.id || ""; cm.value = garde.mdp || ""; }
  f.addEventListener("submit", async (ev) => {
    ev.preventDefault(); const bt = f.querySelector("button"); bt.disabled = true;
    const id = ci.value.trim(), mdp = cm.value, corps = {identifiant: id, mdp, deux_facteurs: true, poste: accesPoste()};
    if(cc && cc.value.trim()) corps.code = cc.value.trim();
    try{
      const d = await accesCarnet("p_connexion", corps);
      if(d.code_demande){ accesEcranConnexion("", {code: true, id, mdp}); return; }
      if(d.poste) accesPoste(d.poste);
      accesDecider(d, d.jeton);
    }catch(e){ accesEcranConnexion(e.muet ? "Le service de connexion ne répond pas pour l'instant : réessayez dans un moment." : e.message, {code, id, mdp: code ? mdp : ""}); }
  });
  const c = code ? cc : ci; if(c) c.focus();
}
function accesDecider(d, jeton){
  const nom = d.personne ? [d.personne.prenom, d.personne.nom].filter(Boolean).join(" ") : "";
  if(d.provisoire){
    accesGarder(null);
    accesCarte('<p class="acces-msg">' + (nom ? accesEchap(nom) + ", votre " : "Votre ") + "mot de passe est encore provisoire. Choisissez d'abord votre mot de passe personnel dans PLATEFORME, puis revenez dans VITIS.</p>"
      + '<div class="acces-actions"><a href="' + ACCES.PLATEFORME + '">Ouvrir PLATEFORME</a></div>'); return;
  }
  const niveau = Number((d.acces || {})[ACCES.OUTIL]) || 0;
  accesGarder({jeton, niveau, le: Date.now(), personne: d.personne || null, contact: d.contact || ""});
  if(niveau >= 1){ accesOuvrir(niveau, d.personne, false); return; }
  const sujet = "PLATEFORME — demande d'accès à VITIS", corps = "Bonjour,\n\nJe souhaite accéder à l'outil VITIS.\n\n" + nom;
  accesCarte('<p class="acces-msg">' + (nom ? accesEchap(nom) + " : " : "") + "<b>en attente d'ouverture d'accès.</b><br>Votre compte n'a pas encore accès à VITIS.</p>"
    + '<div class="acces-actions">' + (d.contact ? '<a href="mailto:' + encodeURIComponent(d.contact) + "?subject=" + encodeURIComponent(sujet) + "&body=" + encodeURIComponent(corps) + '">Demander l\'accès par courriel</a>' : "")
    + '<a href="' + ACCES.PLATEFORME + '">Ouvrir PLATEFORME</a><a href="#" id="acces-autre">Changer de compte</a></div>');
  const a = document.getElementById("acces-autre"); if(a) a.addEventListener("click", (ev) => { ev.preventDefault(); accesGarder(null); accesEcranConnexion(); });
}
async function accesVerifier(){
  /* en local (fichier ouvert hors ligne) le voile ne joue pas : aucune fonction du serveur n'y est joignable */
  if(location.protocol === "file:" && !window.ACCES_ESSAI){ document.getElementById("acces-voile").hidden = true; accesMarquerOuvert(); return; }
  let jeton = null; const m = /[#&]acces=([^&]+)/.exec(location.hash || "");
  if(m){ try{ jeton = decodeURIComponent(m[1]); }catch(e){ jeton = null; }
    try{ history.replaceState(null, "", location.pathname + location.search); }catch(e){} }
  const garde = accesLire();
  if(!jeton && garde && garde.jeton) jeton = garde.jeton;
  if(!jeton){ accesEcranConnexion(); return; }
  try{ accesDecider(await accesCarnet("p_moi", {jeton}), jeton); }
  catch(e){
    if(e.muet){
      if(garde && garde.jeton === jeton && garde.niveau >= 1 && Date.now() - (garde.le || 0) < ACCES.REPLI_MS){ accesOuvrir(garde.niveau, garde.personne, true); return; }
      accesCarte('<p class="acces-err">Le service de connexion ne répond pas pour l\'instant.</p><p class="acces-msg">Votre accès ne peut pas être vérifié. Réessayez dans un moment.</p><div class="acces-actions"><button type="button" id="acces-re">Réessayer</button></div>');
      document.getElementById("acces-re").addEventListener("click", () => { accesCarte('<p class="acces-msg">Vérification de votre accès…</p>'); accesVerifier(); });
      return;
    }
    accesGarder(null); accesEcranConnexion(e.code === 401 ? "Connexion expirée, reconnectez-vous." : e.message);
  }
}
accesVerifier();
</script>
<div class="voir-version" id="voir-version" hidden>
  <div class="vv-boite">
    <div class="vv-tete"><b id="voir-version-titre"></b><span class="aide">Affichage à l’écran seulement</span><button type="button" class="b second" id="voir-version-fermer">Fermer</button></div>
    <div id="voir-version-corps"></div>
  </div>
  <div class="vv-bandeau" id="voir-version-bandeau" hidden>AVERTISSEMENT — ANCIENNE VERSION, À USAGE INTERNE SEULEMENT</div>
</div>
</body>
</html>
