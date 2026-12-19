import { createContext, useContext, useEffect, useState, ReactNode, useCallback } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "../lib/supabase";
type Profile={id:string;display_name:string;username:string;avatar_url:string|null};
type AuthContextType={session:Session|null;profile:Profile|null;loading:boolean;refreshProfile:()=>Promise<void>};
const AuthContext=createContext<AuthContextType>({session:null,profile:null,loading:true,refreshProfile:async()=>{}});
export function AuthProvider({children}:{children:ReactNode}){
 const [session,setSession]=useState<Session|null>(null);const [profile,setProfile]=useState<Profile|null>(null);const [loading,setLoading]=useState(true);
 const refreshProfile=useCallback(async()=>{if(!session?.user.id){setProfile(null);return;}const {data}=await supabase.from("profiles").select("*").eq("id",session.user.id).maybeSingle();setProfile(data as Profile|null);},[session]);
 useEffect(()=>{supabase.auth.getSession().then(({data})=>setSession(data.session)).finally(()=>setLoading(false));const {data:{subscription}}=supabase.auth.onAuthStateChange((_event,next)=>setSession(next));return()=>subscription.unsubscribe();},[]);
 useEffect(()=>{refreshProfile();},[refreshProfile]);
 return <AuthContext.Provider value={{session,profile,loading,refreshProfile}}>{children}</AuthContext.Provider>;
}
export const useAuth=()=>useContext(AuthContext);
