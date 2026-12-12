const normalize = value => String(value ?? '').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const ignored = new Set('i me my a an the please can could would you do have want need looking search find show get buy add to cart some any related items item products product parts part for of in is are what which about tell with bike motorcycle spare'.split(' '));
const canonical = t => ({break:'brake',breaks:'brake',clucth:'clutch',fogg:'fog',ligths:'light',lights:'light',levers:'lever',visors:'visor',windscreens:'windscreen',kits:'kit',pistons:'piston',tyres:'tire',oils:'oil',brakes:'brake',pads:'pad',filters:'filter',tyres:'tire',tyre:'tire',tires:'tire',lubricant:'oil',lubricants:'oil',headlights:'headlight',chains:'chain',plugs:'plug'}[t] || t);
export function searchProducts(products, query) {
 const terms = normalize(query).split(' ').filter(t=>t&&!ignored.has(t)).map(canonical);
 if (!terms.length) return [];
 return products.map(p=>{
  const fields=[p.name,p.brand,p.id,terms.includes('oil')?'':p.category,p.fit,terms.includes('oil')?'':p.description].map(v=>normalize(v).split(' ').map(canonical));
  const scores=terms.map(t=>Math.max(0,...fields.map((words,i)=>words.some(w=>w===t||w.startsWith(t))?[12,8,10,5,4,2][i]:0)));
  return {p,score:scores.every(Boolean)?scores.reduce((a,b)=>a+b,0):0};
 }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).map(x=>x.p);
}
