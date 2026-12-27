const forms={
 sword:'<path d="M22 66L60 20l13-8-4 16-36 45z"/><path d="M18 53l19 17M17 75l-6 8"/>',
 shield:'<path d="M48 12L80 25v28c0 18-13 28-32 38C29 81 16 71 16 53V25z"/><path d="M48 24v50M29 47h38"/>',
 helm:'<path d="M18 75V42C18 9 78 9 78 42v33L62 86V58H34v28z"/><path d="M40 29h16l8 18H32z"/>',
 armor:'<path d="M34 15l14 10 14-10 22 17-12 19-10-6v39H34V45l-10 6L12 32z"/><path d="M48 25v57M37 43h22"/>',
 glove:'<path d="M24 79V45l-10-18 7-5 14 16V18h9v20h4V12h9v26h4V16h9v27l5-13 8 3-6 35-13 20H42z"/>',
 gem:'<path d="M48 9L84 44 48 88 12 44z"/><path d="M48 9l-13 35 13 44 13-44zM12 44h72"/>',
 charm:'<rect x="26" y="12" width="44" height="72" rx="8"/><path d="M48 22l15 25-15 27-15-27z"/>',
 flame:'<path d="M49 11c8 25 25 31 25 51 0 17-11 25-26 25-20 0-30-13-30-26 0-17 13-26 15-42 7 12 11 22 11 22z"/><path d="M49 49c-3 12-16 18-11 29h20c6-12-7-20-9-29z"/>',
 boss:'<path d="M31 31L12 10l5 38 12 18 19 22 19-22 12-18 5-38-19 21-17-7z"/><path d="M30 51l11 6-11 6M66 51l-11 6 11 6"/>',
 book:'<path d="M16 21h29l4 6 4-6h27v55H54l-5 5-5-5H16zM49 27v54M23 34h17M23 45h17M58 34h15M58 45h15"/>',
 spear:'<path d="M14 85L62 37M62 37l10-25 12 12-22 13z"/><path d="M54 43l-8-8"/>',
 crown:'<path d="M17 34l16 13 15-28 15 28 16-13-7 38H24zM26 80h44"/>',
 amulet:'<path d="M15 14c5 47 21 44 33 57 12-13 28-10 33-57M48 58l14 14-14 15-14-15z"/>'
};
const map={grief:'sword',seta:'shield',helm:'helm',guardian:'armor',dracul:'glove',stone:'gem',sunder:'charm',thunder:'gem',smite:'shield',fanat:'flame',baal:'boss',talic:'boss',madawc:'boss',korlic:'boss',spear:'spear',book:'book',crown:'crown',amulet:'amulet',flame:'flame'};
export const imgs=Object.fromEntries(Object.entries(map).map(([key,kind])=>[key,'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#f4d29a"/><stop offset="1" stop-color="#9f7240"/></linearGradient></defs><g fill="#282a32" stroke="url(#g)" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">'+forms[kind]+'</g></svg>')]));
