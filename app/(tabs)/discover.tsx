import { Text, StyleSheet } from "react-native";
import { Screen } from "../../src/components/Screen";
export default function Discover(){return <Screen><Text style={s.title}>Discover</Text><Text style={s.sub}>Find your people, interests and new ideas.</Text><Text style={s.note}>Explore, trending topics and recommendations arrive in Stage 2.</Text></Screen>}
const s=StyleSheet.create({title:{color:"white",fontSize:28,fontWeight:"800"},sub:{color:"#9CA3B8",marginTop:8},note:{color:"#A78BFA",backgroundColor:"#171D30",padding:18,borderRadius:14,marginTop:28,lineHeight:22}});
