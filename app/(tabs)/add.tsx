import {use, useEffect, useState} from 'react'
import {View , Text , TextInput , TouchableOpacity , StyleSheet} from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'

export default function Add() {
  const [name, setName] = useState(" ")
  const [price,setPrice] = useState(" ")
  const [allSnack,setAllSnack] = useState(" ")


  useEffect(() => {
    loadSnack()
  },[])

  async function loadSnack(){
    const data = await AsyncStorage.getItem("snack")
    if (data !== null) 
      setAllSnack(JSON.parse(data)
    )
  }

  async function addSnack(){
    const snack = {
      snackName : name,
      snackPrice : price
    }
  

  console.log(snack)

  const newSnack = [...allSnack,snack]
  await AsyncStorage.setItem("snack",JSON.stringify(newSnack))
  setName("")
  setPrice("")
  }

  return (
      <View style={myStyle.container}>
          <Text style={myStyle.title}>เพิ่มข้อมูลขนม {name} {price}</Text>
          <TextInput style={myStyle.input} value={name} onChangeText={setName} placeholder='กรุณากรอกชื่อขนม'/>
          <TextInput style={myStyle.input} value={price} onChangeText={setPrice} placeholder='กรุณากรอกราคา' />

          <TouchableOpacity onPress={addSnack} style={myStyle.button}>
            <Text style={myStyle.buttonText}>บันทึก</Text>
          </TouchableOpacity>
        </View>

  )
}

const myStyle = StyleSheet.create({
container: {
  flex: 1,
  backgroundColor: '#F8F9FA', 
  paddingHorizontal: 25,
  paddingTop: 60,
},
title: {
  fontSize: 26,
  fontWeight: 'bold',
  color: '#2D3436',
  marginBottom: 30,
  textAlign: 'center',
},
input: {
  backgroundColor: '#FFFFFF',
  height: 55,
  borderRadius: 12,
  paddingHorizontal: 15,
  fontSize: 16,
  marginBottom: 15,
  borderWidth: 1,
  borderColor: '#E0E0E0',
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 1 },
  shadowOpacity: 0.05,
  shadowRadius: 2,
  elevation: 2,
},
button: {
  backgroundColor: '#00B894', 
  height: 55,
  borderRadius: 12,
  justifyContent: 'center',
  alignItems: 'center',
  marginTop: 10,
  shadowColor: '#00B894',
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.3,
  shadowRadius: 5,
  elevation: 5,
},
buttonText: {
  color: '#FFFFFF',
  fontSize: 18,
  fontWeight: 'bold',
  }
})
