import React from 'react';
import { View, Text, StyleSheet, FlatList, StatusBar, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useFonts, Poppins_700Bold, Poppins_800ExtraBold } from '@expo-google-fonts/poppins';

interface Curso {
    id: number;
    titulo: string;
    icone: keyof typeof Ionicons.glyphMap;
    resumo: string;
}

const cursos: Curso[] = [
    { id: 1, titulo: 'Desenvolvimento de Software Multiplataforma', icone: 'code-slash-outline', resumo: 'Criação de apps para diferentes dispositivos e sistemas.' },
    { id: 2, titulo: 'Ciência de Dados', icone: 'analytics-outline', resumo: 'Análise de dados para gerar insights e apoiar decisões.' },
    { id: 3, titulo: 'Comércio Exterior', icone: 'globe-outline', resumo: 'Logística internacional e negociações globais.' },
    { id: 4, titulo: 'Design de Produto', icone: 'bulb-outline', resumo: 'Inovação, usabilidade e prototipagem.' },
    { id: 5, titulo: 'Gestão da Produção Industrial', icone: 'settings-outline', resumo: 'Planejamento e otimização de processos produtivos.' },
    { id: 6, titulo: 'Gestão Empresarial', icone: 'business-outline', resumo: 'Administração estratégica de recursos, pessoas e operações.' },
];

const GridItem = ({ item }: { item: Curso }) => (
    <TouchableOpacity style={styles.gridCardWrapper} activeOpacity={0.8}>
        <View style={styles.gridCard}>
            <Ionicons 
                name={item.icone} 
                size={36} 
                color="#004AAD" 
                style={[styles.gridIcon, item.icone === 'bulb-outline' && styles.bulbIconFix]} 
            />
            <Text style={styles.gridTitle}>{item.titulo}</Text>
            <Text style={styles.gridResumo}>{item.resumo}</Text> 
        </View>
    </TouchableOpacity>
);

export default function CursosGrid() {
    const [fontsLoaded] = useFonts({
        Poppins_700Bold,
        Poppins_800ExtraBold,
    });

    if (!fontsLoaded) return <View style={styles.container}><Text>Carregando fontes...</Text></View>;

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />

            <LinearGradient colors={['#004AAD', '#0078D4']} style={styles.header}>
                <TouchableOpacity>
                    <Ionicons name="menu" size={26} color="#fff" />
                </TouchableOpacity>

                <View style={styles.headerTitleContainer}>
                    <Text style={styles.headerTitle}>Cursos Fatec Cotia</Text>
                </View>

                <View style={{ width: 26 }} />
            </LinearGradient>

            <FlatList
                data={cursos}
                renderItem={GridItem}
                keyExtractor={(item) => item.id.toString()}
                numColumns={2}
                contentContainerStyle={styles.gridContainer}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F4F6F8',
    },

    // HEADER
    header: {
        height: 90,
        paddingTop: 32,
        paddingHorizontal: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        elevation: 10,
        shadowColor: '#000',
        shadowOpacity: 0.3,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 6,
    },
    headerTitleContainer: {
        flex: 1,
        alignItems: 'center',
        paddingLeft: 10,
    },
    headerTitle: {
        color: '#fff',
        fontSize: 25,
        fontFamily: 'Poppins_800ExtraBold',
    },
    headerSubtitle: {
        color: '#fff',
        fontSize: 13,
        fontFamily: 'Poppins_700Bold',
        marginTop: -3,
    },

    // GRID
    gridContainer: {
        paddingHorizontal: 8,
        paddingBottom: 20,
        paddingTop: 16,
    },
    gridCardWrapper: {
        flex: 1,
        margin: 8,
        minHeight: 140,
        shadowColor: '#004AAD',
        shadowOpacity: 0.1,
        shadowOffset: { width: 0, height: 3 },
        shadowRadius: 5,
        elevation: 3,
        borderRadius: 12,
        overflow: 'hidden',
    },
    gridCard: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 12,
    },
    gridIcon: {
        marginBottom: 6,
    },
    bulbIconFix: {
        marginLeft: -2,
        marginTop: 2,
    },
    gridTitle: {
        fontFamily: 'Poppins_800ExtraBold',
        fontSize: 13,
        color: '#004AAD',
        marginBottom: 3,
        lineHeight: 16,
    },
    gridResumo: {
        fontFamily: 'Poppins_700Bold',
        fontSize: 10,
        color: '#555',
    },
});
