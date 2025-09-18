// app/index.tsx

import { useState } from "react";
import { Text, View, StyleSheet,Button, TextInput,ScrollView , FlatList , StatusBar} from "react-native";

import Taskdata from "./Taskdata"
import Taskinput from "./Taskinput"

export default function Index() {

  const [Addata, Setaddata] = useState<string[]>([]);
  const [Modelvisible,SetModelvisible]= useState<boolean>(false)

  function Addtask (data:string){   // pass the paraeter from thr another component 
    Setaddata ((currentdata)=> [...currentdata , data])
  }

  function deleteitem(index:number){
    const newdata = Addata.filter((el,i) => i!=index)
    Setaddata(newdata)
  }

  function setadddata (){
    SetModelvisible(true)
  }

  function Closepage (){
    SetModelvisible(false)
  }

  return (
        <>
           <StatusBar backgroundColor="#708090" />
              <View style={styles.appcontainer}>   
                  <Button title="Add Task" color="green" onPress={setadddata}/>
                { Modelvisible &&  <Taskinput  onclose={Closepage} visible={Modelvisible} onAddtask ={Addtask}/>}
              <View style={styles.goalscontainer}>
              <FlatList
                  data={Addata}
                  renderItem={(itemdata) => {
                  return  <Taskdata text={itemdata.item} onDelete={() => deleteitem(itemdata.index)}/>
                  }}
      />      
    </View>
      
    </View>
        </>
            
   
  );
}

const styles = StyleSheet.create({       // create the particuler Style to call the name for the style purpose
 
  appcontainer:{
    paddingTop:40,
    paddingHorizontal:10,
    flex:1,
    backgroundColor:"#F5DEB3"
  },

 
  goalscontainer:{
    flex:3
  },
  

});


