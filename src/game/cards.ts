export type Suit='spades'|'clubs'|'hearts'|'diamonds';
export type Rank='A'|'2'|'3'|'4'|'5'|'6'|'7'|'8'|'9'|'10'|'J'|'Q'|'K';
export type Card={id:string;rank:Rank;suit:Suit;value:number;image:string};
const ranks:Rank[]=['A','2','3','4','5','6','7','8','9','10','J','Q','K'];
const stamp:Record<Suit,string[]>={
spades:['20.16','20.26','20.33','20.41','20.47','20.58','21.07','21.20','21.32','21.40','21.54','22.00','22.07'],
clubs:['22.19','22.29','22.36','22.42','22.48','22.57','23.04','23.16','23.24','23.31','23.42','23.51','24.00'],
hearts:['27.51','28.01','28.10','28.21','28.30','29.10','29.21','29.27','29.34','29.40','29.49','29.57','30.04'],
diamonds:['30.20','30.28','30.34','30.40','30.59','31.04','34.08','34.20','34.28','34.39','34.46','35.07','35.19']};
const value=(r:Rank)=>r==='A'?1:r==='J'?11:r==='Q'?12:r==='K'?13:Number(r);
export const DECK:Card[]=(Object.keys(stamp) as Suit[]).flatMap(suit=>ranks.map((rank,i)=>({id:`${rank}-${suit}`,rank,suit,value:value(rank),image:`${(import.meta.env?.BASE_URL||'/')}cards/Screenshot 2026-12-04 at 14.${stamp[suit][i]}.png`})));
export const BACK=`${(import.meta.env?.BASE_URL||'/')}cards/Screenshot 2026-12-04 at 14.41.05.png`;
export function cardAssetUrl(path:string){const base=import.meta.env.BASE_URL||'/';if(/^(https?:|data:)/i.test(path)||path.startsWith(base))return path;return `${base}${path.replace(/^\/+/, '')}`}
export function shuffle<T>(items:T[],random=Math.random):T[]{const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
