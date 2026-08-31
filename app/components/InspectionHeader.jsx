import { LinearGradient } from "expo-linear-gradient";
import {
    StyleSheet,
    Text,
    View,
} from "react-native";

export default function InspectionHeader() {
  return (
    <LinearGradient
      colors={["#4F0A11", "#9E1E21"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={styles.header}
    >
      <View style={styles.content}>

        <Text style={styles.title}>
          Vehicle Inspection
        </Text>

        <Text style={styles.subtitle}>
          Inspection Assignments.
        </Text>

      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({

  header: {
    height: 145,

    width: "100%",

    paddingTop: 50,

    paddingHorizontal: 24,
  },

  content: {
    width: "100%",
  },

  title: {
    color: "#FFFFFF",

    fontSize: 23,

    fontWeight: "700",

    marginBottom: 2,
  },

  subtitle: {
    color: "#D9BFC1",

    fontSize: 15,

    fontWeight: "400",
  },

});