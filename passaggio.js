/* se il browser non sta già facendo il passaggio fra le due pagine, il contenuto sale da solo */
{const h=document.documentElement,sola=()=>{h.classList.add('da-sola');setTimeout(()=>h.classList.remove('da-sola'),900)};'onpagereveal'in window?addEventListener('pagereveal',e=>{if(!e.viewTransition&&performance.getEntriesByType('navigation')[0]?.type!=='back_forward')sola()},{once:true}):sola()}
