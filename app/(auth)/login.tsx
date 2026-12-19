import { useState } from "react";
import { Link, router } from "expo-router";
import { Alert, Text, TextInput, Pressable, StyleSheet } from "react-native";
import { Screen } from "../../src/components/Screen";
import { supabase } from "../../src/lib/supabase";

export default function Login() {
  const [email,setEmail]=useState(""); const [password,setPassword]=useState(""); const [busy,setBusy]=useState(false);
  async function submit(){
    if(!email.trim()||!password){Alert.alert("Missing details","Enter your email and password.");return;}
    setBusy(true); const {error}=await supabase.auth.signInWithPassword({email:email.trim(),password}); setBusy(false);
    if(error) Alert.alert("Unable to log in",error.message); else router.replace("/(tabs)");
  }
  return <Screen>
    <Link href="/(auth)/welcome" style={s.back}>← Back</Link>
    <Text style={s.logo}>ZUNO</Text><Text style={s.title}>Welcome back</Text><Text style={s.sub}>Log in to continue to your world.</Text>
    <TextInput style={s.input} placeholder="Email address" placeholderTextColor="#778099" autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail}/>
    <TextInput style={s.input} placeholder="Password" placeholderTextColor="#778099" secureTextEntry value={password} onChangeText={setPassword}/>
    <Pressable style={s.button} onPress={submit} disabled={busy}><Text style={s.buttonText}>{busy?"Logging in…":"Log in"}</Text></Pressable>
    <Link href="/(auth)/signup" style={s.link}>New to ZUNO? Create an account</Link>
  </Screen>;
}
const s=StyleSheet.create({back:{color:"#A78BFA",marginBottom:35},logo:{color:"white",fontSize:25,fontWeight:"900",letterSpacing:4},title:{color:"white",fontSize:30,fontWeight:"800",marginTop:35},sub:{color:"#9CA3B8",marginTop:8,marginBottom:28},input:{backgroundColor:"#171D30",borderWidth:1,borderColor:"#29314A",borderRadius:13,padding:16,color:"white",marginBottom:14},button:{backgroundColor:"#8B5CF6",padding:17,borderRadius:13,alignItems:"center",marginTop:8},buttonText:{color:"white",fontWeight:"800"},link:{color:"#C4B5FD",textAlign:"center",marginTop:24}});
