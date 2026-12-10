import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { User } from '@supabase/supabase-js';
import { useRouter, useNavigate } from '@tanstack/react-router';
import { supabase } from '@/integrations/supabase/client';
const Context=createContext<{user:User|null;role:string;loading:boolean;signOut:()=>Promise<void>}>({user:null,role:'user',loading:true,signOut:async()=>{}});
export function SessionProvider({children}:{children:ReactNode}){
 const [user,setUser]=useState<User|null>(null);const [role,setRole]=useState('user');const [loading,setLoading]=useState(true);const router=useRouter();const navigate=useNavigate();
 useEffect(()=>{let active=true; const refresh=async()=>{const {data}=await supabase.auth.getUser();if(!active)return;setUser(data.user);if(data.user){const {data:roles}=await supabase.from('user_roles').select('role').eq('user_id',data.user.id);if(active)setRole(roles?.some(r=>r.role==='owner')?'owner':roles?.some(r=>r.role==='admin')?'admin':'user');}else setRole('user');setLoading(false);};void refresh();const {data:{subscription}}=supabase.auth.onAuthStateChange(event=>{if(!['SIGNED_IN','SIGNED_OUT','USER_UPDATED'].includes(event))return;setTimeout(()=>{void refresh();void router.invalidate();if(event!=='SIGNED_OUT')void router.options.context.queryClient.invalidateQueries();},0);});return()=>{active=false;subscription.unsubscribe();};},[router]);
 const signOut=async()=>{await router.options.context.queryClient.cancelQueries();router.options.context.queryClient.clear();await supabase.auth.signOut();setUser(null);setRole('user');await navigate({to:'/auth',replace:true});};
 return <Context.Provider value={{user,role,loading,signOut}}>{children}</Context.Provider>;
}
export const useSession=()=>useContext(Context);
