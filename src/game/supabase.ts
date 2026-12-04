import {createClient} from '@supabase/supabase-js';
const url=import.meta.env.VITE_SUPABASE_URL as string|undefined, key=import.meta.env.VITE_SUPABASE_ANON_KEY as string|undefined;
export const configured=!!url&&!!key&&url.startsWith('https://')&&!key.includes('YOUR_');
export const supabase=configured?createClient(url!,key!,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}}):null;
export async function ensurePlayer(){if(!supabase)throw Error('Online play needs the Supabase project settings in .env.');const {data:{session},error}=await supabase.auth.getSession();if(error)throw error;if(session)return session;const {data,error:authError}=await supabase.auth.signInAnonymously();if(authError)throw authError;if(!data.session)throw Error('Anonymous sessions are disabled in Supabase Auth.');return data.session}
