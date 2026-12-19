import { useState } from "react";
import { Link, router } from "expo-router";
import { Alert, Text, TextInput, Pressable, StyleSheet } from "react-native";
import { Screen } from "../../src/components/Screen";
import { supabase } from "../../src/lib/supabase";

export default function Signup() {
  const [name,setName]=useState(""); const [username,setUsername]=useState(""); const [email,setEmail]=useState(""); const [password,setPassword]=useState(""); const [busy,setBusy]=useState(false);
  async function submit(){
    if(!name.trim()||!username.trim()||!email.trim()||password.length<8){Alert.alert("Check your details","Complete every field. Passwords must be at least 8 characters.");return;}
    setBusy(true);
    const {data,error}=await supabase.auth.signUp({email:email.trim(),password,options:{data:{display_name:name.trim(),username:username.trim().toLowerCase()}}});
    setBusy(false);
    if(error){Alert.alert("Could not create account",error.message);return;}
    if(data.session) router.replace("/(tabs)");
    else Alert.alert("Check your email","Your account request is ready. Confirm your email, then log in.",[{text:"OK",onPress:()=>router.replace("/(auth)/login")}]);
  }
  return <Screen>
    <Link href="/(auth)/welcome" style={s.back}>← Back</Link>
    <Text style={s.logo}>ZUNO</Text><Text style={s.title}>Join the community</Text><Text style={s.sub}>Create your ZUNO account.</Text>
    {[[name,setName,"Full name"],[username,setUsername,"Username"],[email,setEmail,"Email address"]] .map(([value,setter,placeholder]:any,i)=><TextInput key={i} style={s.input} placeholder={placeholder} placeholderTextColor="#778099" autoCapitalize={i===2?"none":"none"} keyboardType={i===2?"email-address":"default"} value={value} onChangeText={setter}/>)}
    <TextInput style={s.input} placeholder="Password (at least 8 characters)" placeholderTextColor="#778099" secureTextEntry value={password} onChangeText={setPassword}/>
    <Pressable style={s.button} onPress={submit} disabled={busy}><Text style={s.buttonText}>{busy?"Creating account…":"Create account"}</Text></Pressable>
    <Link href="/(auth)/login" style={s.link}>Already a member? Log in</Link>
  </Screen>;
}
const s=StyleSheet.create({back:{color:"#A78BFA",marginBottom:28},logo:{color:"white",fontSize:25,fontWeight:"900",letterSpacing:4},title:{color:"white",fontSize:29,fontWeight:"800",marginTop:25},sub:{color:"#9CA3B8",marginTop:8,marginBottom:24},input:{backgroundColor:"#171D30",borderWidth:1,borderColor:"#29314A",borderRadius:13,padding:16,color:"white",marginBottom:12},button:{backgroundColor:"#8B5CF6",padding:17,borderRadius:13,alignItems:"center",marginTop:8},buttonText:{color:"white",fontWeight:"800"},link:{color:"#C4B5FD",textAlign:"center",marginTop:24}});
