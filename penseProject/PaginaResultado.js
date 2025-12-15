import React from "react";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    Image,
    ImageBackground, // Importante para o fundo
    Dimensions
} from "react-native";

import { calcularMelhorOpcao } from "./utils/calcular";
import bgImage from "./assets/fundo1.png"; // Importação do seu fundo

const { width, height } = Dimensions.get("window");

export default function PaginaResultado({ route, navigation }) {

    const { duracao, dificuldade, retorno, desejo } = route.params;

    const melhorOpcao = calcularMelhorOpcao({
        duracao,
        dificuldade,
        retorno,
    });

    // Removida a variável 'texto' para permitir a estilização da palavra-chave.
    // O texto será renderizado diretamente no JSX.

    return (
        // Usando o ImageBackground para cobrir toda a tela com o fundo1.png
        <ImageBackground
            source={bgImage}
            style={[styles.background, { width, height }]}
            resizeMode="cover"
        >
            <ScrollView contentContainerStyle={styles.scrollContent}>

                {/* CABEÇALHO: Título na Esquerda, Ícone na Direita */}
                <View style={styles.headerContainer}>
                    <Text style={styles.title}>
                        Resultado da{'\n'}pesquisa:
                    </Text>
                    
                    <Image
                        source={require("./img/iconGraduation.png")}
                        style={styles.icon}
                        resizeMode="contain"
                    />
                </View>

                {/* TEXTO DO RESULTADO (DIVIDIDO PARA ESTILIZAÇÃO) */}
                <View style={styles.textContainer}>
                    <Text style={styles.text}>
                        Com base nas suas respostas, percebemos que você busca algo com duração aproximada de <Text style={styles.highlight}>{duracao}</Text> meses, 
                        um nível de dificuldade em torno de <Text style={styles.highlight}>{dificuldade}</Text>, e um retorno financeiro próximo de <Text style={styles.highlight}>{retorno}</Text>.
                    </Text>

                    <Text style={styles.text}>
                        Seu desejo específico foi: <Text style={styles.highlight}>"{desejo}"</Text>.
                    </Text>

                    <Text style={[styles.text, styles.recomendacaoTitle]}>
                        Considerando tudo isso, a melhor recomendação para você é:
                    </Text>
                    
                    {/* PARTE DESTACADA EM VERMELHO */}
                    <Text style={styles.recomendacaoDestaque}>
                        {melhorOpcao.nome}
                    </Text>

                    <Text style={styles.text}>
                        Essa opção se encaixa melhor no seu perfil atual e tende a oferecer o equilíbrio mais próximo do que você busca.
                    </Text>
                </View>


                {/* BOTÕES */}
                <View style={styles.buttonsContainer}>
                    <TouchableOpacity
                        style={styles.btnBlack}
                        onPress={() => {
                            navigation.navigate('PaginaFormulario'); 
                        }}
                    >
                        <Text style={styles.btnTextWhite}>Outra tentativa</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.btnRed}
                        onPress={() => navigation.popToTop()}
                    >
                        <Text style={styles.btnTextWhite}>Finalizar</Text>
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
        padding: 25,
        paddingTop: 60,
        paddingBottom: 100, 
    },
    headerContainer: {
        flexDirection: 'row', 
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 50,
    },
    title: {
        fontSize: 26,
        fontWeight: "bold",
        color: '#000',
        lineHeight: 32,
        flex: 1, 
    },
    icon: {
        width: 80,
        height: 80,
    },
    
    // Novo container para o texto para gerenciar margens
    textContainer: {
        marginBottom: 90,
    },
    text: {
        fontSize: 16,
        lineHeight: 24,
        color: "#333",
        // Removida a marginBottom para gerenciar o espaçamento entre parágrafos
        textAlign: 'justify', 
        marginBottom: 15, // Espaçamento entre blocos de texto
    },
    highlight: {
        fontWeight: 'bold', // Opcional: para destacar os dados inseridos
    },
    recomendacaoTitle: {
        // Estilo específico para o título "Considerando tudo isso..."
        marginBottom: 5,
    },
    recomendacaoDestaque: {
        fontSize: 17,
        fontWeight: 'bold',
        color: '#b30000', // COR VERMELHA
        textAlign: 'center', // Centraliza a recomendação
        marginVertical: 15,
    },

    // ESTILOS DE BOTÕES E GERAIS MANTIDOS
    buttonsContainer: {
        alignItems: 'center',
        width: '100%',
        marginTop: 10,
    },
    btnBlack: {
        backgroundColor: "#000",
        paddingVertical: 15,
        width: "70%", 
        borderRadius: 30, 
        alignItems: "center",
        marginBottom: 15,
    },
    btnRed: {
        backgroundColor: "#b30000", 
        paddingVertical: 15,
        width: "70%",
        borderRadius: 30,
        alignItems: "center",
    },
    btnTextWhite: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "bold",
    },
});