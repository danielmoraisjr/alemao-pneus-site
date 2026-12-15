const url=Deno.env.get("SUPABASE_URL")!;
const secret=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const cors={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"authorization, apikey, content-type, x-client-info","Access-Control-Allow-Methods":"POST, OPTIONS","Cache-Control":"no-store"};
const reply=(data:unknown,status=200)=>new Response(JSON.stringify(data),{status,headers:{...cors,"Content-Type":"application/json"}});
Deno.serve(async(req)=>{
 if(req.method==="OPTIONS")return new Response(null,{status:204,headers:cors});
 if(req.method!=="POST")return reply({error:"Método não permitido"},405);
 const auth=req.headers.get("Authorization");
 if(!auth?.startsWith("Bearer "))return reply({error:"Autenticação necessária"},401);
 try{
  const userRes=await fetch(url+"/auth/v1/user",{headers:{Authorization:auth,apikey:secret}});
  if(!userRes.ok)return reply({error:"Sessão inválida"},401);
  const user=await userRes.json();
  if(user.app_metadata?.alemao_role!=="admin")return reply({error:"Acesso restrito à equipe de testes"},403);
  const raw=await req.text();if(raw.length>12000)return reply({error:"Pedido muito grande"},413);
  let b;try{b=JSON.parse(raw)}catch{return reply({error:"JSON inválido"},400)}
  if(!b||typeof b!=="object")return reply({error:"Pedido inválido"},400);
  const {request_id,name,phone,vehicle,items}=b;
  const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  if(typeof request_id!=="string"||!uuid.test(request_id)||typeof name!=="string"||name.trim().length<2||name.length>100||typeof phone!=="string"||!/^[0-9+() -]{8,20}$/.test(phone)||(vehicle!=null&&(typeof vehicle!=="string"||vehicle.length>100))||!Array.isArray(items)||items.length<1||items.length>20||items.some(i=>!i||typeof i.id!=="string"||!uuid.test(i.id)||!Number.isInteger(i.quantity)||i.quantity<1||i.quantity>20))return reply({error:"Dados do pedido inválidos"},400);
  const result=await fetch(url+"/rest/v1/rpc/create_pending_order",{method:"POST",headers:{apikey:secret,Authorization:"Bearer "+secret,"Content-Type":"application/json"},body:JSON.stringify({p_request_id:request_id,p_actor:user.id,p_name:name,p_phone:phone,p_vehicle:vehicle??null,p_items:items})});
  if(!result.ok){const err=await result.json().catch(()=>({}));if(["item_unavailable","duplicate_items","invalid_order","invalid_quantity"].includes(err.message))return reply({error:"Pedido não confirmado: verifique os itens e a disponibilidade"},409);return reply({error:"Falha ao registrar pedido"},500)}
  return reply(await result.json(),201);
 }catch{return reply({error:"Não foi possível registrar o pedido"},500)}
});