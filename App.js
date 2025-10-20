import React from 'react';
import { View, Text, Image } from 'react-native';

export default function App() {
  return (
    <View style={{flex:1,justifyContent:'center',alignItems:'center',backgroundColor:'#000'}}>
      <Image source={require('./assets/icon.png')} style={{width:120,height:120,marginBottom:20}} />
      <Text style={{color:'#FFD700',fontSize:20,fontWeight:'bold',textAlign:'center'}}>
        SIR MAPPING APP BY SUKAMAL
      </Text>
      <Text style={{color:'#00BFFF',marginTop:10}}>v6.4 Branded Edition</Text>
    </View>
  );
}
