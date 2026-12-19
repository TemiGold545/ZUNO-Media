import { useState } from "react";
import { Alert, Pressable, Text, TextInput, StyleSheet } from "react-native";
import { router } from "expo-router";
import { useAuth } from "../../src/auth/AuthProvider";
import { supabase } from "../../src/lib/supabase";
import { Screen } from "../../src/components/Screen";
export default function Create(){
 const {session}=useAuth();const [content,setContent]=useState("");const [busy,setBusy]=useState(false);
 async function publish(){if(!content.trim())return;setBusy(true);const {error}=await supabase.from("posts").insert({user_id:session!.user.id,content:content.trim()});setBusy(false);if(error){Alert.alert("Post not published",error.message);return;}setContent("");Alert.alert("Published","Your post is now on ZUNO.");router.replace("/(tabs)");}
 return <Screen><Text style={s.title}>Create a post</Text><Text style={s.sub}>Share something with your ZUNO community.</Text><TextInput multiline value={content} onChangeText={setContent} placeholder="What's happening?" placeholderTextColor="#778099" style={s.input}/><Pressable style={s.button} onPress={publish} disabled={busy}><Text style={s.buttonText}>{busy?"Publishing…":"Publish post"}</Text></Pressable></Screen>;
}
const s=StyleSheet.create({title:{color:"white",fontSize:27,fontWeight:"800"},sub:{color:"#9CA3B8",marginTop:8,marginBottom:20},input:{minHeight:180,backgroundColor:"#171D30",borderColor:"#29314A",borderWidth:1,borderRadius:15,padding:16,color:"white",textAlignVertical:"top"},button:{backgroundColor:"#8B5CF6",padding:16,borderRadius:13,alignItems:"center",marginTop:15},buttonText:{color:"white",fontWeight:"800"}});
