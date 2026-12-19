import { Link, router } from "expo-router";
import { Text, View, Pressable, StyleSheet } from "react-native";
import { Screen } from "../../src/components/Screen";

export default function Welcome() {
  return <Screen centered>
    <View style={s.mark}><Text style={s.markText}>Z</Text></View>
    <Text style={s.logo}>ZUNO</Text>
    <Text style={s.tag}>YOUR WORLD. ONE PLATFORM.</Text>
    <Text style={s.heading}>A place for everything you share.</Text>
    <Text style={s.sub}>Connect with people, share moments and discover communities from one home.</Text>
    <Pressable style={s.primary} onPress={() => router.push("/(auth)/signup")}><Text style={s.primaryText}>Create your account</Text></Pressable>
    <Link href="/(auth)/login" style={s.link}>I already have an account · Log in</Link>
    <Text style={s.foot}>A new social experience starts here.</Text>
  </Screen>;
}
const s = StyleSheet.create({
  mark:{width:68,height:68,borderRadius:22,backgroundColor:"#8B5CF6",alignItems:"center",justifyContent:"center",marginBottom:18},
  markText:{color:"white",fontSize:40,fontWeight:"900"}, logo:{color:"white",fontSize:38,fontWeight:"900",letterSpacing:5},
  tag:{color:"#A78BFA",fontSize:10,fontWeight:"800",letterSpacing:3,marginTop:8},
  heading:{color:"white",fontSize:29,fontWeight:"800",textAlign:"center",marginTop:42,maxWidth:340},
  sub:{color:"#9CA3B8",fontSize:15,lineHeight:23,textAlign:"center",maxWidth:330,marginTop:14,marginBottom:30},
  primary:{backgroundColor:"#8B5CF6",padding:17,borderRadius:15,width:"100%",maxWidth:360,alignItems:"center"},
  primaryText:{color:"white",fontWeight:"800",fontSize:15},link:{color:"#C4B5FD",marginTop:22,fontWeight:"600"},
  foot:{color:"#626B82",fontSize:11,marginTop:60}
});
