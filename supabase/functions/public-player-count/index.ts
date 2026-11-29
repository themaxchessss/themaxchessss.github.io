import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
const cors = {"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"authorization, x-client-info, apikey, content-type","Access-Control-Allow-Methods":"GET, OPTIONS"};
Deno.serve(async (req: Request) => {
 if (req.method === "OPTIONS") return new Response("ok",{headers:cors});
 if (req.method !== "GET") return new Response(JSON.stringify({error:"Method not allowed"}),{status:405,headers:{...cors,"Content-Type":"application/json"}});
 const url=Deno.env.get("SUPABASE_URL"), key=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
 if(!url||!key) return new Response(JSON.stringify({error:"Counter is not configured"}),{status:503,headers:{...cors,"Content-Type":"application/json"}});
 try {
  const admin=createClient(url,key,{auth:{autoRefreshToken:false,persistSession:false}});
  let page=1,total=0;
  while(true){const {data,error}=await admin.auth.admin.listUsers({page,perPage:1000});if(error)throw error;const users=data.users??[];total+=users.length;if(users.length<1000)break;if(++page>10000)throw new Error("Count safety limit");}
  return new Response(JSON.stringify({registered_players:total}),{headers:{...cors,"Content-Type":"application/json","Cache-Control":"public, max-age=60, s-maxage=60"}});
 } catch {return new Response(JSON.stringify({error:"Could not load player count"}),{status:500,headers:{...cors,"Content-Type":"application/json"}});}
});