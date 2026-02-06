import useTheme from "@/hooks/useTheme";
import { Link } from "expo-router";
import { Text, View, StyleSheet, TouchableOpacity } from "react-native";

export default function Index() {
  const {toggleDarkMode}=useTheme()
  return (
    <View
      style={styles.container}
    >
      <Text style={styles.content}>This is the to Do application. We are in the learning stage</Text>

      <Text style={styles.content}> Hi</Text>

      <TouchableOpacity onPress={toggleDarkMode}>
        <Text>Toggle the Mode</Text>
        </TouchableOpacity>

     

    </View>
  );
}

  const styles=StyleSheet.create({
    container:{
      flex:1,
      justifyContent: "center",
      alignItems: "center",
       backgroundColor: "gray",
      gap:10,
    },

    content:{
      fontSize:45,
    },

  })
