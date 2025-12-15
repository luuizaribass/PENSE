import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
  Image,
  ScrollView,
  Dimensions,
  Platform,
  Alert, // <--- 1. Importei o Alert aqui
} from "react-native";
import { Picker } from "@react-native-picker/picker";

// Certifique-se que o caminho da imagem está correto
import bgImage from "./assets/fundo1.png"; 

const { width, height } = Dimensions.get("window");

export default function PaginaFormulario({ navigation }) {
  const [duracao, setDuracao] = useState("");
  const [dificuldade, setDificuldade] = useState("");
  const [retorno, setRetorno] = useState("");
  const [desejo, setDesejo] = useState("");

  // Estados para controlar a visibilidade do Picker no iOS
  const [showDificuldadePicker, setShowDificuldadePicker] = useState(false);
  const [showRetornoPicker, setShowRetornoPicker] = useState(false);

  // --- 2. Função de Validação ---
  const handleEnviar = () => {
    // Verifica se algum campo está vazio ou se o texto contém apenas espaços
    if (!duracao.trim() || !dificuldade || !retorno || !desejo.trim()) {
      Alert.alert(
        "Campos obrigatórios", 
        "Por favor, preencha todas as perguntas antes de continuar."
      );
      return; // Para a execução aqui e não navega
    }

    // Se passou pela verificação, navega para o resultado
    navigation.navigate("PaginaResultado", {
      duracao: Number(duracao),
      dificuldade: Number(dificuldade),
      retorno: Number(retorno),
      desejo,
    });
  };
  // ------------------------------

  // Função auxiliar para renderizar o Picker de forma correta em cada plataforma
  const renderPicker = (selectedValue, onValueChange, showPicker, setShowPicker) => {
    // Lista de opções (1 a 10)
    const options = [...Array(10)].map((_, i) => (i + 1).toString());

    if (Platform.OS === "ios") {
      return (
        <View>
          {/* Botão que simula o Input fechado */}
          <TouchableOpacity
            style={styles.pickerBoxIOS}
            onPress={() => setShowPicker(!showPicker)}
          >
            <Text style={[styles.inputText, !selectedValue && { color: "#BFBFBF" }]}>
              {selectedValue ? selectedValue : "Selecione..."}
            </Text>
            {/* Ícone de seta simples para indicar dropdown */}
            <Text style={{ color: "#8c8c8c", fontSize: 12 }}>▼</Text>
          </TouchableOpacity>

          {/* O Picker aparece aqui somente se o usuário clicar */}
          {showPicker && (
            <View style={styles.iosPickerContainer}>
              <Picker
                selectedValue={selectedValue}
                onValueChange={(itemValue) => {
                  onValueChange(itemValue);
                  // Opcional: fechar automaticamente ao selecionar (comente se preferir manter aberto)
                  // setShowPicker(false); 
                }}
                style={{ height: 200 }} // Altura padrão do wheel iOS
              >
                <Picker.Item label="Selecione..." value="" />
                {options.map((val) => (
                  <Picker.Item key={val} label={val} value={val} />
                ))}
              </Picker>
              {/* Botão para fechar o picker explicitamente */}
              <TouchableOpacity 
                onPress={() => setShowPicker(false)}
                style={styles.closeButton}
              >
                <Text style={styles.closeButtonText}>Confirmar</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      );
    }

    // Retorno padrão para ANDROID
    return (
      <View style={styles.pickerBox}>
        <Picker
          selectedValue={selectedValue}
          onValueChange={onValueChange}
          style={styles.picker}
          dropdownIconColor="#8c8c8c"
          mode="dropdown"
        >
          <Picker.Item label="" value="" />
          {options.map((val) => (
            <Picker.Item key={val} label={val} value={val} />
          ))}
        </Picker>
      </View>
    );
  };

  return (
    <ImageBackground
      source={bgImage}
      style={[styles.background, { width, height }]}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.title}>O que fazer após{"\n"}sua graduação?</Text>
          <Image
            source={require("./img/iconGraduation.png")}
            style={styles.icon}
          />
        </View>

        {/* DURAÇÃO */}
        <Text style={styles.label}>Qual sua expectativa quanto a duração?</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: 36 meses"
          placeholderTextColor="#BFBFBF"
          keyboardType="numeric"
          value={duracao}
          onChangeText={setDuracao}
        />

        {/* DIFICULDADE */}
        <Text style={styles.label}>
          O quão preparado a nível de dificuldade você está?
        </Text>
        {renderPicker(
          dificuldade, 
          setDificuldade, 
          showDificuldadePicker, 
          setShowDificuldadePicker
        )}

        {/* RETORNO */}
        <Text style={styles.label}>
          Qual sua expectativa a retorno financeiro para o agora?
        </Text>
        {renderPicker(
          retorno, 
          setRetorno, 
          showRetornoPicker, 
          setShowRetornoPicker
        )}

        {/* DESEJO */}
        <Text style={styles.label}>Qual seu desejo específico?</Text>
        <TextInput
          style={styles.input}
          placeholder=""
          placeholderTextColor="#BFBFBF"
          value={desejo}
          onChangeText={setDesejo}
        />

        {/* BOTÃO */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.button}
            onPress={handleEnviar} // <--- 3. Alterado para chamar a função de validação
          >
            <Text style={styles.buttonText}>Enviar</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40, 
  },
  header: {
    width: "100%",
    marginTop: 70,
    marginBottom: 50,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#000",
    width: "75%",
    lineHeight: 34,
  },
  icon: {
    width: 55,
    height: 55,
    marginRight: 10,
    resizeMode: "contain",
  },
  label: {
    fontSize: 15,
    fontWeight: "500",
    color: "#000",
    marginTop: 18,
    marginBottom: 6,
  },
  input: {
    width: "100%",
    height: 48,
    borderWidth: 1,
    borderColor: "#D3D3D3",
    borderRadius: 10,
    paddingHorizontal: 14,
    backgroundColor: "#FFF",
    color: "#000",
  },
  inputText: {
    color: "#000",
    fontSize: 14,
  },
  
  // ESTILO ANDROID
  pickerBox: {
    width: "100%",
    height: 48,
    borderWidth: 1,
    borderColor: "#D3D3D3",
    borderRadius: 10,
    justifyContent: "center",
    backgroundColor: "#FFF",
    overflow: 'hidden', 
  },
  picker: {
    width: "100%",
    color: "#000",
  },

  // ESTILO IOS
  pickerBoxIOS: {
    width: "100%",
    height: 48,
    borderWidth: 1,
    borderColor: "#D3D3D3",
    borderRadius: 10,
    paddingHorizontal: 14,
    backgroundColor: "#FFF",
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iosPickerContainer: {
    backgroundColor: "#f0f0f0",
    borderRadius: 10,
    marginTop: 5,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: "#e0e0e0"
  },
  closeButton: {
    backgroundColor: "#e0e0e0",
    padding: 10,
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#d0d0d0"
  },
  closeButtonText: {
    color: "#007AFF",
    fontWeight: "600"
  },

  buttonContainer: {
    width: "100%",
    alignItems: "center",
    marginTop: 110,
  },
  button: {
    backgroundColor: "black",
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 30,
    width: 200,
    alignItems: "center",
  },
  buttonText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "600",
  },
});