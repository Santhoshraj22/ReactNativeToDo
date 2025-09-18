

import React, { useState } from "react";
import { Modal, View, TextInput, Button, StyleSheet,Image } from "react-native";

function Taskinput(props: any) {
  const [data, setdata] = useState<string>("");

  function handleinput(text: string) {
    setdata(text);
  }
  function addtaskdata() {
    if (data.trim().length === 0) {
      alert("Please enter a task");
      return;
    }
    props.onAddtask(data);
    props.onclose();
  }
  
  return (
    <Modal visible={props.visible} animationType="slide">
      <View style={styles.inputcontainer}>
        
      <Image style={styles.image}
        source={require('../assets/images/task.jpg')}
     
      />

        <TextInput
          onChangeText={handleinput}
          style={styles.testinput}
          placeholder="Add data"
        />
        <View style={styles.buttoncontainer}>
          <View style={styles.button}>
          <Button title="Cancel" color="red"  onPress={props.onclose} />
          </View>
          <View style={styles.button}> 
            <Button title="Add Task" color="green" onPress={addtaskdata} />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  inputcontainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 15,
    backgroundColor: "#1E90FF",
  },

  testinput: {
    borderWidth: 1.5,
    borderColor: "black",
    width: "100%",
    borderRadius: 5,
    padding: 10,
    backgroundColor: "#F5FFFA",
  },

  buttoncontainer: {
    flexDirection: "row",
    marginTop: 20,
    justifyContent: "space-between",
    width: "60%",
  },

  button: {
    width: "45%",
  },

  image:{
    width:200,
    height:200,
    marginBottom:30,
    borderRadius:10
  }
});

export default Taskinput;
