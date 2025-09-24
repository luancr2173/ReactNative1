import {Text, View, StyleSheet } from 'react-native';

function pagina1 (){
    return(
        <View style={style.view}>
            <Text style={style.text}>
                hello world!
            </Text>
        </View>
    )
}

const style = StyleSheet.create({

    view:{
        flex:1
    },

    text:{  
        color: 'white',
        fontWeight: 'bold'
    }
});

export default pagina1;