import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import Header from "../components/Header";
import OverviewCard from "../components/OverviewCard";
import ReportMessage from "../components/ReportMessage";
import SuccessCard from "../components/SuccessCard";
import TaskCard from "../components/TaskCard";

export default function Home() {
  const router = useRouter();
  const params = useLocalSearchParams();

  // =================================
  // SUCCESS MESSAGE
  // =================================

  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (params.inspectionCompleted === "true") {
      setShowSuccess(true);

      const timer = setTimeout(() => {
        setShowSuccess(false);
        router.replace("/(tabs)/home");
      }, 3500);

      return () => clearTimeout(timer);
    }
  }, [params.inspectionCompleted]);

  // =================================
  // REPORT MESSAGE
  // =================================

  const [showReportMessage, setShowReportMessage] = useState(false);

  useEffect(() => {
    if (params.reportSubmitted === "true") {
      setShowReportMessage(true);

      const timer = setTimeout(() => {
        setShowReportMessage(false);
        router.replace("/(tabs)/home");
      }, 3500);

      return () => clearTimeout(timer);
    }
  }, [params.reportSubmitted]);

  // =================================
  // TASK DATA
  // =================================

  const tasks = [
    {
      id: 1,
      vehicle: "ABC - 1234",
      type: "10 wheeler - Fuso",
      time: "10:30 AM",
      image: require("../../assets/images/truckpic.jpg"),
    },
    {
      id: 2,
      vehicle: "ABC - 1234",
      type: "10 wheeler - Fuso",
      time: "10:20 AM",
      image: require("../../assets/images/truckpic.jpg"),
    },
    {
      id: 3,
      vehicle: "ABC - 1234",
      type: "10 wheeler - Fuso",
      time: "10:00 AM",
      image: require("../../assets/images/truckpic.jpg"),
    },
    {
      id: 4,
      vehicle: "ABC - 1234",
      type: "10 wheeler - Fuso",
      time: "09:30 AM",
      image: require("../../assets/images/truckpic.jpg"),
    },
    {
      id: 5,
      vehicle: "ABC - 1234",
      type: "10 wheeler - Fuso",
      time: "09:20 AM",
      image: require("../../assets/images/truckpic.jpg"),
    },
    {
      id: 6,
      vehicle: "ABC - 1234",
      type: "10 wheeler - Fuso",
      time: "09:00 AM",
      image: require("../../assets/images/truckpic.jpg"),
    },
    {
      id: 7,
      vehicle: "ABC - 1234",
      type: "10 wheeler - Fuso",
      time: "08:45 AM",
      image: require("../../assets/images/truckpic.jpg"),
    },
    {
      id: 8,
      vehicle: "ABC - 1234",
      type: "10 wheeler - Fuso",
      time: "08:30 AM",
      image: require("../../assets/images/truckpic.jpg"),
    },
  ];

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
        <Header
          name="John Staff"
          onNotificationPress={() => {
            console.log("Notifications pressed");
          }}
        />

        {/* =================================
            OVERVIEW CARD
        ================================= */}

        <View style={styles.overviewWrapper}>
          <OverviewCard
            preTripChecks={2}
            checksCompleted={3}
            issuesReported={1}
          />
        </View>
      </LinearGradient>

      {/* =================================
          MAIN CONTENT
      ================================= */}

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* =================================
            SPACE FOR OVERLAPPING CARD
        ================================= */}

        <View style={styles.overviewSpacer} />

        {/* =================================
            TODAY'S TASKS
        ================================= */}

        <View style={styles.tasksCard}>
          {/* TASK HEADER */}

          <View style={styles.tasksHeader}>
            <Text style={styles.tasksTitle}>
              Today's Tasks
            </Text>

            <Text
              style={styles.viewAll}
              onPress={() =>
                router.push("/(tabs)/inspections")
              }
            >
              View All
            </Text>
          </View>

          {/* =================================
              TASK LIST
          ================================= */}

          <ScrollView
            style={styles.tasksScroll}
            contentContainerStyle={styles.tasksList}
            showsVerticalScrollIndicator={false}
            nestedScrollEnabled={true}
          >
            {tasks.map((task) => (
              <TaskCard
                key={task.id}
                image={task.image}
                vehicle={task.vehicle}
                type={task.type}
                time={task.time}
              />
            ))}
          </ScrollView>
        </View>
      </ScrollView>

      {/* =================================
          SUCCESS MESSAGE
      ================================= */}

      {showSuccess && <SuccessCard />}

      {/* =================================
          REPORT MESSAGE
      ================================= */}

      {showReportMessage && <ReportMessage />}
    </View>
  );
}

const styles = StyleSheet.create({
  // =================================
  // SCREEN
  // =================================

  screen: {
    flex: 1,
    backgroundColor: "#E5E7F0",
  },

  // =================================
  // HEADER
  // =================================

  header: {
    height: 210,
    paddingTop: 30,
    position: "relative",
    zIndex: 10,
  },

  // =================================
  // OVERVIEW CARD
  // =================================

  overviewWrapper: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: -82,
    zIndex: 20,
  },

  // =================================
  // MAIN SCROLL
  // =================================

  scrollView: {
    flex: 1,
  },

  scrollContent: {
    paddingBottom: 100,
  },

  // =================================
  // OVERVIEW SPACER
  // =================================

  overviewSpacer: {
    height: 105,
  },

  // =================================
  // TASKS CARD
  // =================================

  tasksCard: {
    height: 500,
    marginHorizontal: 10,
    marginTop: 8,
    backgroundColor: "#F5F7FF",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: 10,
    shadowColor: "#000000",
    shadowOpacity: 0.12,
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowRadius: 6,
    elevation: 5,
  },

  // =================================
  // TASK HEADER
  // =================================

  tasksHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },

  tasksTitle: {
    color: "#50515A",
    fontSize: 17,
    fontWeight: "700",
  },

  viewAll: {
    color: "#E53935",
    fontSize: 12,
    textDecorationLine: "underline",
  },

  // =================================
  // TASK SCROLL
  // =================================

  tasksScroll: {
    flex: 1,
  },

  tasksList: {
    width: "100%",
    paddingBottom: 5,
  },
});