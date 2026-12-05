import {NextResponse} from 'next/server';import {token,checkPw} from '../../../lib/store';
export async function POST(req){const {password}=await req.json();if(!await checkPw(password))return NextResponse.json({ok:false},{status:401});const res=NextResponse.json({ok:true});res.cookies.set('adm',await token(),{httpOnly:true,secure:true,sameSite:'lax',path:'/',maxAge:604800});return res}
