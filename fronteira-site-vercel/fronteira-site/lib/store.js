import {Redis} from '@upstash/redis';import crypto from 'crypto';import T from './template';
const url=process.env.KV_REST_API_URL||process.env.UPSTASH_REDIS_REST_URL,tk=process.env.KV_REST_API_TOKEN||process.env.UPSTASH_REDIS_REST_TOKEN;
const r=url&&tk?new Redis({url,token:tk}):null;
const RE=/(<script type="application\/json" id="cfg">)([\s\S]*?)(<\/script>)/;
const merge=(a,b)=>{if(b&&typeof b=='object'&&!Array.isArray(b)){const o={...a};for(const k in b)o[k]=merge(a?.[k],b[k]);return o}return b===undefined?a:b};
export async function getCfg(){let s=null;try{s=r&&await r.get('cfg')}catch(e){}return merge(JSON.parse(T.match(RE)[2]),s||{})}
export async function setCfg(c){if(!r)throw new Error('Banco de dados nao configurado');await r.set('cfg',c)}
export const render=c=>T.replace(RE,(m,a,b,d)=>a+JSON.stringify(c).replace(/</g,'\\u003c')+d);
const DEF='Fronteir@0109';
const hs=(p,s)=>crypto.scryptSync(p,s,32).toString('hex');
async function cred(){try{return r&&await r.get('pwd')}catch(e){return null}}
export async function checkPw(p){const c=await cred();if(c)return hs(String(p),c.s)===c.h;return p===DEF||(!!process.env.ADMIN_PASSWORD&&p===process.env.ADMIN_PASSWORD)}
export async function setPw(p){if(!r)throw new Error('Banco de dados nao configurado');const s=crypto.randomBytes(8).toString('hex');await r.set('pwd',{s,h:hs(String(p),s)})}
export async function token(){const c=await cred();return crypto.createHmac('sha256',process.env.ADMIN_SECRET||'fronteira-paintball-secret').update('adm'+(c?c.h:DEF)).digest('hex')}
export const isAdmin=async req=>req.cookies.get('adm')?.value===await token();
export async function getSlots(){try{return(r&&await r.get('slots'))||{}}catch(e){return{}}}
export async function setSlots(s){if(!r)throw new Error('Banco de dados nao configurado');const t=new Date(Date.now()-864e5).toISOString().slice(0,10),o={};for(const k of Object.keys(s).sort())if(k>=t)o[k]=s[k];await r.set('slots',o)}
