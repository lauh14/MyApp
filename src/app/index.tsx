import { Image, View, StyleSheet, Text, ScrollView, KeyboardAvoidingView, Platform, Alert} from "react-native";
import { Link } from "expo-router";

import { Input } from "@/src/components/input";
import { Button } from "../components/button";
import { useState } from "react";

export default function App(){
    const [email, setEmail] =  useState('')
    const [password, setPassword] = useState('')

    function handleSignin(){
        if (!email.trim() || !password.trim()){
            Alert.alert('Entrar', 'Preencha e-mail e senha para entrar');
            return
        }
        Alert.alert('Bem - vindo', `Login realizado com ${email}`);
    }

    return (
        <KeyboardAvoidingView style={{flex: 1}} behavior={Platform.select({ios: "padding", android: "height"})}>
            <ScrollView contentContainerStyle={{flexGrow: 1}} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
                <View style={styles.container}>
                    <Image
                        source={require('@/src/assets/img1.jpg')}
                        style={styles.img}
                    />
                    <Text style={styles.title}>Entrar</Text>
                    <Text style={styles.subtitle}>Acesse sua conta com e-mail e senha</Text>
                    <View style={styles.form}>
                        <Input placeholder='Email' keyboardType="email-address" onChangeText={setEmail}/>
                        <Input placeholder='Senha' secureTextEntry onChangeText={setPassword}/>
                        <Button label = 'Entrar' onPress={handleSignin} />
                    </View>

                    <Text style={styles.footerText}>Não possui uma conta? <Link href={'/signin'} style={styles.footerLink}>Cadastre-se aqui.</Link></Text>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 32,
        backgroundColor: "#fdfdfd"
    },

    img: {
        width:"100%",
        height: 330,
        marginTop: 64,
        resizeMode: "contain"
    },

    title:{
        fontSize: 32,
        fontWeight: 900,
        marginTop: 30
    }, 

    subtitle:{
        fontSize: 16,
    },

    form:{
        marginTop: 24,
        gap: 12
    }, 

    footerText: {
        textAlign: 'center',
        marginTop: 24,
        color: '#585860'
    },

    footerLink: {
        color:'#3366ff',
        fontWeight: 900
    }
})