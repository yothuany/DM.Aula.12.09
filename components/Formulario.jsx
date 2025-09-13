import React, { useState } from "react";
import {View, Text, TextInput, TouchableOpacity, Alert } from "react-native-web";
import { globalStyles } from '../styles/globalStyles';

export default function Formulario(){
    const [nome, SetNome] = useState('');
    const [nomeError, SetNomeError] = useState('');

    const validateForm = () => {
        let isValid = true;

        if(!nome.trim()){
            SetNomeError("Nome é obrigatório");
            isValid =  false;
        }else {
            SetNomeError("");
        }
        return isValid;
    };

    const handleSubmit = () => {
        if(validateForm()){
             const dados = {nome};
             console.log("Dados do formulario válidos", dados);
             Alert.alert("Sucesso", "Formulario sucesso");
            alert("Sucesso!");

            SetNome("");
        }else {
        Alert.alert("Erro","Formulario erro!");
        alert("Erro");
        }
    }

    return(
        <View style={globalStyles.container}>
            <View style={globalStyles.scrollContent}>
                <Text style={globalStyles.title}> Formulario </Text>

                <View style = {globalStyles.inputContainer}>
                    <TextInput 
                    style={[globalStyles.input, nomeError && globalStyles.inputError]}
                    placeholder="Nome completo"
                    value={nome}
                    onChangeText={SetNome}
                    ></TextInput>
                    {nomeError ? <Text style={globalStyles.errorText}>{nomeError}</Text>: null}
                </View>
                   <View style = {globalStyles.inputContainer}>
                    <TextInput 
                    style={[globalStyles.input, nomeError && globalStyles.inputError]}
                    placeholder="Telefone"
                    value={nome}
                    onChangeText={SetNome}
                    ></TextInput>
                    {nomeError ? <Text style={globalStyles.errorText}>{nomeError}</Text>: null}
                </View>
                <TouchableOpacity style={globalStyles.button} onPress={handleSubmit}>
                    <Text style={globalStyles.buttonText}>Enviar</Text>

                </TouchableOpacity>
            </View>
        </View>
)

}