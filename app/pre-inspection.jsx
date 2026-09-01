import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

import InspectionChecklistCard from "@/components/preInspection/InspectionChecklistCard";
import VehicleInspectionCard from "@/components/preInspection/VehicleInspectionCard";

export default function PreInspection() {
  const router = useRouter();

  const [progress, setProgress] = useState({
    completed: 0,
    total: 8,
  });

  return (
    <View style={styles.screen}>

      {/* =================================
          HEADER
      ================================= */}
      <LinearGradient
        colors={["#4F0A11", "#9E1E21"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={styles.header}
      >
        <Pressable
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons
            name="arrow-back"
            size={28}
            color="#FFFFFF"
          />
        </Pressable>

        <Text style={styles.headerTitle}>
          Pre - Inspection
        </Text>
      </LinearGradient>


      {/* =================================
          CONTENT
      ================================= */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >

        {/* =================================
            VEHICLE CARD
        ================================= */}
        <VehicleInspectionCard
          image={require("../assets/images/truckpic.jpg")}
          vehicle="ABC - 1234"
          vehicleType="10 Wheeler - FUSO"
          odometer="67,000 km"
          completed={progress.completed}
          total={progress.total}
        />


        {/* =================================
            CHECKLIST
        ================================= */}
        <InspectionChecklistCard
          onProgressChange={(newProgress) => {
            setProgress(newProgress);
          }}
        />

      </ScrollView>


      {/* =================================
          BOTTOM ACTIONS
      ================================= */}
      <View style={styles.bottomActions}>

        {/* REPORT ISSUE */}
        <Pressable
          style={({ pressed }) => [
            styles.reportButton,
            pressed && styles.buttonPressed,
          ]}
          onPress={() => {
            router.push("/ReportIssue");
          }}
        >
          <Ionicons
            name="warning"
            size={18}
            color="#E32E2E"
          />

          <Text style={styles.reportText}>
            Report Issue
          </Text>
        </Pressable>


        {/* COMPLETE INSPECTION */}
        <Pressable
          style={({ pressed }) => [
            styles.completeButton,
            pressed && styles.buttonPressed,
          ]}
          onPress={() => {
            if (progress.completed < progress.total) {
              console.log(
                `Inspection incomplete: ${progress.completed}/${progress.total}`
              );
              return;
            }

            console.log("Inspection completed!");
            router.replace({
             pathname: "/(tabs)/home",
             params: {
                inspectionCompleted: "true",
               },
             });
          }}
        >
          <Text style={styles.completeText}>
            Complete Inspection
          </Text>
        </Pressable>

      </View>

    </View>
  );
}


const styles = StyleSheet.create({

  /* =================================
     SCREEN
  ================================= */

  screen: {
    flex: 1,
    backgroundColor: "#E5E7F0",
  },


  /* =================================
     HEADER
  ================================= */

  header: {
    height: 98,
    paddingTop: 48,
    paddingHorizontal: 18,
    flexDirection: "row",
    alignItems: "center",
    position: "relative",
    zIndex: 5,
  },

  backButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 28,
  },

  headerTitle: {
    color: "#FFFFFF",
    fontSize: 19,
    fontWeight: "700",
  },


  /* =================================
     SCROLL
  ================================= */

  scrollView: {
    flex: 1,
  },

  content: {
    paddingHorizontal: 15,
    paddingTop: 10,

    /*
      Extra space at the bottom so the
      floating buttons don't cover content.
    */
    paddingBottom: 120,
  },


  /* =================================
     BOTTOM ACTIONS
  ================================= */

  bottomActions: {
    position: "absolute",

    left: 14,
    right: 14,

    /*
      Move the buttons away from the
      absolute bottom edge.
    */
    bottom: 18,

    height: 58,

    flexDirection: "row",
    alignItems: "center",

    gap: 7,

    backgroundColor: "transparent",
  },


  /* =================================
     REPORT BUTTON
  ================================= */

  reportButton: {
    height: 43,

    flex: 0.43,

    borderWidth: 1,
    borderColor: "#E32E2E",

    borderRadius: 7,

    backgroundColor: "#FFFFFF",

    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",

    gap: 6,
  },

  reportText: {
    color: "#E32E2E",
    fontSize: 11,
    fontWeight: "700",
  },


  /* =================================
     COMPLETE BUTTON
  ================================= */

  completeButton: {
    height: 43,

    flex: 0.57,

    borderRadius: 7,

    backgroundColor: "#E32E2E",

    justifyContent: "center",
    alignItems: "center",
  },

  completeText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "700",
  },


  /* =================================
     PRESS EFFECT
  ================================= */

  buttonPressed: {
    opacity: 0.7,
  },

});