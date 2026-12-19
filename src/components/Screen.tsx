import { ReactNode } from "react";
import { ScrollView, View, StyleSheet, useWindowDimensions } from "react-native";
export function Screen({children,centered=false}:{children:ReactNode;centered?:boolean}){
 const {width}=useWindowDimensions();const wide=width>760;
 return <ScrollView style={s.root} contentContainerStyle={[s.content,{maxWidth:wide?760:560,alignSelf:"center",width:"100%"},centered&&s.center]} keyboardShouldPersistTaps="handled"><View style={s.inner}>{children}</View></ScrollView>;
}
const s=StyleSheet.create({root:{flex:1,backgroundColor:"#090D1C"},content:{flexGrow:1,paddingHorizontal:22,paddingTop:widePadding(),paddingBottom:40},inner:{flex:1},center:{justifyContent:"center",alignItems:"center"}});
function widePadding(){return 28;}
