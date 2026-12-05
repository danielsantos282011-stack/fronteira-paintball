import {NextResponse} from 'next/server';import {getSlots,setSlots,isAdmin} from '../../../lib/store';export const dynamic='force-dynamic';
export async function GET(){return NextResponse.json(await getSlots(),{headers:{'cache-control':'no-store'}})}
export async function POST(req){if(!await isAdmin(req))return NextResponse.json({},{status:401});try{await setSlots((await req.json()).slots||{});return NextResponse.json({ok:true})}catch(e){return NextResponse.json({error:e.message},{status:500})}}
