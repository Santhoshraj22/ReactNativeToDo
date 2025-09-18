
import React from "react";
import { View, StyleSheet, Text, Pressable } from "react-native";

export default function Taskdata(props: { text: string; onDelete: () => void }) {
  return (
    <View style={styles.taskitems}>
      <Pressable
        onPress={props.onDelete}
        style={({ pressed }) => (pressed ? styles.presseditem : undefined)}
      >
        <Text style={styles.testbox}>{props.text}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  taskitems: {
    borderRadius: 5,
    backgroundColor: "#1E90FF",
    marginVertical: 8,
    padding: 3,  
      
  },
  testbox: {
    color: "black",
    margin: 7,
    padding: 3,
  },
  presseditem: {
    opacity: 0.5,
  },
});
