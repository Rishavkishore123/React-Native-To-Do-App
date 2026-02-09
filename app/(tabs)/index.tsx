import { createHomeStyles } from "@/assets/styles/home.styles";
import useTheme, { ColorScheme } from "@/hooks/useTheme";
import { Text, View, StyleSheet, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


export default function Index() {
  const {toggleDarkMode, colors}=useTheme()

  const homeStyles=createHomeStyles(colors)

  const styles=createStyles(colors)
  
  return (
    <SafeAreaView
      style={homeStyles.safeArea}
    >
      


      <TouchableOpacity onPress={toggleDarkMode}>
        <Text>Toggle the Mode</Text>
      </TouchableOpacity>
    

    </SafeAreaView>
  );
}

  const createStyles=(colors: ColorScheme)=>{
    const styles=StyleSheet.create({
      container:{
        flex: 1,
        justifyContent: "center",
        alignItems:"center",
        gap:10,
        backgroundColor: colors.bg
      },
      content:{
        fontSize: 22,
      },
    })

    return styles;
  }
