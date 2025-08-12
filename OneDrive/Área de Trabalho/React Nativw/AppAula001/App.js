import { View, Text, StyleSheet,} from 'react-native'


export default function App(){
  return (
    <View style={[estilos.container, estilos.cor]}>
      <Text style ={{color: '#ffffff'}}>Olá Mundo!!!</Text>
    </View>
  )
}

const estilos = StyleSheet.create({
  container:{
    flex:1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  cor:{
    backgroundColor: '#00ff00'
  }
})