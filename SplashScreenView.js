import React from 'react';
import { StyleSheet, View, Text } from "react-native";
import { Image } from 'expo-image'; // Importation performante pour les GIFs
// Import de ton GIF ou Image
// import Splashintro from '../assets/splashintro.gif'; 

export default function SplashScreen() {
    return (
        <View style={styles.container}>
            <View style={styles.content}>
                {/* <Image 
                    source={Splashintro} 
                    style={styles.image}
                    contentMode="contain" // Évite de couper le GIF
                /> */}
                <Text style={styles.text}>Welcome to Splash Screen</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff'
    },
    content: {
        alignItems: 'center', // Centre l'image et le texte horizontalement
    },
    image: {
        width: 300,  // Augmenté pour iPad
        height: 300, // Augmenté pour iPad
    },
    text: {
        marginTop: 20,
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333'
    }
});
