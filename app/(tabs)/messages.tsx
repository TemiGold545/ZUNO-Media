import { Text, StyleSheet } from "react-native";
import { Screen } from "../../src/components/Screen";
export default function Messages(){return <Screen><Text style={s.title}>Messages</Text><Text style={s.sub}>Your conversations will live here.</Text><Text style={s.note}>Private messaging and calls are planned for Stage 4.</Text></Screen>}
const s=StyleSheet.create({title:{color:"white",fontSize:28,fontWeight:"800"},sub:{color:"#9CA3B8",marginTop:8},note:{color:"#A78BFA",backgroundColor:"#171D30",padding:18,borderRadius:14,marginTop:28,lineHeight:22}});
