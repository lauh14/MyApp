import { Image, View, StyleSheet, Text, ScrollView, KeyboardAvoidingView, Platform, Alert} from "react-native";
import { Link } from "expo-router";

import { Input } from "@/src/components/input";
import { Button } from "../components/button";
import { SafeAreaView } from "react-native-safe-area-context";
import { useState } from "react";

export default function SignIn(){
    const [nome, setNome] =  useState('')
    const [password, setPassword] = useState('')
    const [email, setEmail] = useState('')
    const [confirmarSenha, setConfirmar] = useState('')
    
    function handleSignin(){
        if (password != confirmarSenha){
            Alert.alert('Entrar', 'As senhas são diferentes')
            return
        }

        if (!nome.trim() || !email.trim() || !password.trim() || !confirmarSenha.trim()){
            Alert.alert('Entrar', 'Preencha os campos para entrar');
        }

        Alert.alert('Bem - vindo', `Login realizado por ${nome}`);
    }

    return(
        <SafeAreaView style={{flex: 1}}>
            <KeyboardAvoidingView style={{flex: 1}} behavior={Platform.select({ios: "padding", android: "height"})}>
                <ScrollView contentContainerStyle={{flexGrow: 1}} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
                    <View style={styles.container}>
                        <Image
                            source={require('@/src/assets/img2.jpg')}
                            style={styles.img}
                        />
                        <Text style={styles.title}>Cadastrar</Text>
                        <Text style={styles.subtitle}>Crie uma conta para acessar.</Text>
            
                        <View style={styles.form}>
                            <Input placeholder='Nome'onChangeText={setNome}/>
                            <Input placeholder='Email' keyboardType="email-address" onChangeText={setEmail}/>
                            <Input placeholder='Senha' secureTextEntry onChangeText={setPassword}/>
                            <Input placeholder='Confirmar Senha' secureTextEntry onChangeText={setConfirmar}/>
                            <Button label = 'Entrar' onPress={handleSignin}/>
                        </View>
            
                            <Text style={styles.footerText}>Já possui uma conta? <Link href={'/'} style={styles.footerLink}>Entre aqui.</Link></Text>
                        </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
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