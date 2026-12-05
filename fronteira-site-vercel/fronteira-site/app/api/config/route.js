import {NextResponse} from 'next/server';import {getCfg,setCfg,isAdmin} from '../../../lib/store';export const dynamic='force-dynamic';
export async function GET(req){if(!await isAdmin(req))return NextResponse.json({},{status:401});return NextResponse.json(await getCfg())}
export async function POST(req){if(!await isAdmin(req))return NextResponse.json({},{status:401});try{await setCfg(await req.json());return NextResponse.json({ok:true})}catch(e){return NextResponse.json({error:e.message},{status:500})}}
