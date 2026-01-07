import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, Image, ImageBackground } from "react-native";

const developersImage = require("./assets/developer.avif");
// const developersImage = require("./assets/splash-icon.png");
export default function App() {
  return (
    <View style={styles.container}>
      <Text>
        React Nativee
        <Text style={{ fontWeight: "bold" }}> App </Text>is runrgning!
      </Text>
      <Image source={developersImage} style={{ width: 300, height: 300 }} />
      <Image
        source={{ uri: "https://dummyimage.com/600x400/000/fff" }}
        style={{ width: 300, height: 300 }}
      />
      <ImageBackground source={{}}>
        <Text>Background Image</Text>
      </ImageBackground>
      <StatusBar style="dark" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
