import {getCfg,render} from '../lib/store';export const dynamic='force-dynamic';
export async function GET(){return new Response(render(await getCfg()),{headers:{'content-type':'text/html; charset=utf-8','cache-control':'no-store'}})}
