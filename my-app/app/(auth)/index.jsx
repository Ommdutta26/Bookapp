import React, { Component, useState } from 'react'
import { Text, View,Image, TextInput, TouchableOpacity, ActivityIndicator, KeyboardAvoidingView, Platform, Alert } from 'react-native'
import styles from '../../assets/styles/login.styles'
import COLORS from '../../constants/colors'
import {Ionicons} from '@expo/vector-icons'
import { Link } from 'expo-router'
import { useAuthStore } from '../../store/authStore'
export default function login() {
    const [email,setEmail]=useState("")
    const[password,setPassword]=useState("")
    const [showPassword,setShowPassword]=useState(false);
    const {login,isLoading,isCheckingAuth}=useAuthStore()
    const handleLogin=async()=>{
        const result=await login(email,password)
        if(!result.success){
            Alert.alert("error",result.error)
        }
    }
    if(isCheckingAuth) return null;
    return (
        <KeyboardAvoidingView style={{flex:1}} behavior={Platform.OS==='ios'?'padding':'height'}>
      <View style={styles.container}>
       <View style={styles.topIllustration}>
        <Image
            style={styles.illustrationImage}
            source={require('../../assets/images/Reading glasses-bro.png')}
            resizeMode="contain"
       />
       </View>
       <View style={styles.card}>
        <View style={styles.formContainer}>
            <View style={styles.inputGroup}>
                <Text style={styles.label}>Email</Text>
                <View style={styles.inputContainer}>
                    <Ionicons
                        name="mail-outline"
                        size={20}
                        color={COLORS.primary}
                        style={styles.inputIcon}
                    />
                    <TextInput style={styles.input}
                        placeholder='Enter your email'
                        placeholderTextColor={COLORS.placeholderText}
                        value={email}
                        onChangeText={setEmail}
                        keyboardType='email address'
                        autoCapitalize='none'
                    />
                        
                </View>
            </View>
            {/* password */}
            <View style={styles.inputGroup}>
                <Text style={styles.label}>Password</Text>
                <View style={styles.inputContainer}>
                    {/* Left icon */}
                    <Ionicons
                        name='lock-closed-outline'
                        size={20}
                        color={COLORS.primary}
                        style={styles.inputIcon}
                    />
                    <TextInput
                        style={styles.input}
                        placeholder='Enter your Password'
                        placeholderTextColor={COLORS.placeholderText}
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry={!showPassword}
                    />
                    <TouchableOpacity onPress={()=>setShowPassword(!showPassword)}>
                        <Ionicons
                            name={showPassword?"eye-outline":"eye-off-outline"}
                            size={20}
                            color={COLORS.primary}
                        />
                    </TouchableOpacity>
                </View>
            </View>
            <TouchableOpacity style={styles.button} onPress={handleLogin} disabled={isLoading}>
                {
                    isLoading?(
                        <ActivityIndicator color="fff"/>
                    ):(
                        <Text style={styles.buttonText}>Login</Text>
                    )
                }
            </TouchableOpacity>
            {/* Footer */}
            <View style={styles.footer}>
                <Text style={styles.footerText}>Don't have an account?</Text>
                <Link href='/signUp' asChild>
                    <TouchableOpacity>
                        <Text style={styles.link}>Signup</Text>
                    </TouchableOpacity>
                </Link>
            </View>
        </View>

       </View>
      </View>
      </KeyboardAvoidingView>
    )
  }
