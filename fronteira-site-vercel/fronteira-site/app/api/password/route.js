import {NextResponse} from 'next/server';import {token,checkPw,setPw,isAdmin} from '../../../lib/store';
export async function POST(req){if(!await isAdmin(req))return NextResponse.json({error:'Faça login de novo.'},{status:401});const {atual,nova}=await req.json();
if(!await checkPw(atual))return NextResponse.json({error:'Senha atual incorreta.'},{status:400});if(!nova||String(nova).length<6)return NextResponse.json({error:'A nova senha precisa ter pelo menos 6 caracteres.'},{status:400});
try{await setPw(nova)}catch(e){return NextResponse.json({error:'Não foi possível salvar. Conecte o Upstash Redis na Vercel.'},{status:500})}
const res=NextResponse.json({ok:true});res.cookies.set('adm',await token(),{httpOnly:true,secure:true,sameSite:'lax',path:'/',maxAge:604800});return res}
