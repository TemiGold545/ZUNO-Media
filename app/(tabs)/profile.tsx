import { useState } from "react";
import { Alert, Pressable, Text, TextInput, StyleSheet } from "react-native";
import { useAuth } from "../../src/auth/AuthProvider";
import { supabase } from "../../src/lib/supabase";
import { Screen } from "../../src/components/Screen";
export default function Profile(){
 const {session,profile,refreshProfile}=useAuth();const [name,setName]=useState(profile?.display_name||"");const [username,setUsername]=useState(profile?.username||"");const [busy,setBusy]=useState(false);
 async function save(){setBusy(true);const {error}=await supabase.from("profiles").update({display_name:name.trim(),username:username.trim().toLowerCase()}).eq("id",session!.user.id);setBusy(false);if(error){Alert.alert("Profile not saved",error.message);return;}await refreshProfile();Alert.alert("Saved","Your profile has been updated.");}
 async function logout(){const {error}=await supabase.auth.signOut();if(error)Alert.alert("Unable to log out",error.message);}
 return <Screen><Text style={s.title}>Your profile</Text><Text style={s.email}>{session?.user.email}</Text><Text style={s.label}>Display name</Text><TextInput style={s.input} value={name} onChangeText={setName}/><Text style={s.label}>Username</Text><TextInput style={s.input} value={username} onChangeText={setUsername} autoCapitalize="none"/><Pressable style={s.button} onPress={save} disabled={busy}><Text style={s.buttonText}>{busy?"Saving…":"Save profile"}</Text></Pressable><Pressable style={s.logout} onPress={logout}><Text style={s.logoutText}>Log out</Text></Pressable></Screen>;
}
const s=StyleSheet.create({title:{color:"white",fontSize:28,fontWeight:"800"},email:{color:"#9CA3B8",marginTop:7,marginBottom:28},label:{color:"#C7CDE0",fontWeight:"700",marginBottom:8},input:{backgroundColor:"#171D30",borderColor:"#29314A",borderWidth:1,borderRadius:13,padding:15,color:"white",marginBottom:18},button:{backgroundColor:"#8B5CF6",padding:16,borderRadius:13,alignItems:"center"},buttonText:{color:"white",fontWeight:"800"},logout:{padding:16,alignItems:"center",marginTop:12},logoutText:{color:"#FCA5A5",fontWeight:"700"}});
