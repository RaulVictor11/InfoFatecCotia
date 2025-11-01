import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView, StatusBar, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useFonts, Poppins_400Regular, Poppins_600SemiBold, Poppins_700Bold, Poppins_800ExtraBold } from '@expo-google-fonts/poppins';
import AppLoading from 'expo-app-loading';

export default function Seguranca() {
  const [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_600SemiBold,
    Poppins_700Bold,
    Poppins_800ExtraBold,
  });

  if (!fontsLoaded) return <AppLoading />;

  const noticias = [
    {
      titulo: 'Moto furtada é encontrada em matagal em Cotia',
      resumo: 'Polícia investiga o caso e reforça o patrulhamento na região.',
      imagem: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQS1TF11yHvcpxaZOIhP58SSJ-qtYEir0Sobw&s',
      destaque: true,
    },
    {
      titulo: 'PM realiza operação contra furtos em bairros vizinhos',
      resumo: 'Ação preventiva intensifica abordagens e uso de câmeras inteligentes.',
      imagem: 'https://cotia.sp.gov.br/wp-content/uploads/2024/05/batch_operacao-impacto_guarda-civil-de-cotia_policias-civil-e-militar-32.jpg',
    },
    {
      titulo: 'Delegacia de Cotia investiga quadrilha especializada em motos',
      resumo: 'Criminosos agiam em diferentes regiões da Grande São Paulo.',
      imagem: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXLxGAtcFagRL7TsEAWzHeziO_DA-8J5ArqQ&s',
    },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Header com gradiente */}
      <LinearGradient colors={['#004AAD', '#0078D4']} style={styles.header}>
        <TouchableOpacity>
          <Ionicons name="menu" size={28} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Segurança</Text>
        <View style={{ width: 28 }} />
      </LinearGradient>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Notícia principal */}
        {noticias.filter(n => n.destaque).map((item, index) => (
          <View key={index} style={styles.mainCard}>
            <Image source={{ uri: item.imagem }} style={styles.mainImage} />
            <LinearGradient 
              colors={['rgba(0,0,0,0)', 'rgba(0,0,0,0.65)', 'rgba(0,0,0,0.9)']}
              style={styles.mainOverlay}>
              <Text style={styles.mainTitle}>{item.titulo}</Text>
              <Text style={styles.mainResumo}>{item.resumo}</Text>
            </LinearGradient>
          </View>
        ))}

        {/* Notícias secundárias */}
        <View style={styles.listContainer}>
          {noticias.filter(n => !n.destaque).map((item, index) => (
            <TouchableOpacity key={index} activeOpacity={0.9} style={styles.cardWrapper}>
              <LinearGradient
                colors={['#FFFFFF', '#F3F8FF']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.card}>
                <Image source={{ uri: item.imagem }} style={styles.cardImage} />
                <View style={styles.cardContent}>
                  <Text style={styles.cardTitle}>{item.titulo}</Text>
                  <Text style={styles.cardResumo}>{item.resumo}</Text>
                </View>
              </LinearGradient>
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ height: 80 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6F8',
  },
  header: {
    height: 80,
    paddingTop: 40,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 10,
    shadowColor: '#000',
    shadowOpacity: 0.4,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 8,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 30,
    fontFamily: 'Poppins_800ExtraBold',
    letterSpacing: 0.8,
  },

  // Notícia principal
  mainCard: {
    position: 'relative',
    height: 260,
  },
  mainImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
    position: 'absolute',
  },
  mainOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    justifyContent: 'flex-end',
  },
  mainTitle: {
    color: '#fff',
    fontSize: 23,
    fontFamily: 'Poppins_700Bold',
    lineHeight: 30,
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 4,
  },
  mainResumo: {
    color: '#E0E8FF',
    fontSize: 15,
    fontFamily: 'Poppins_400Regular',
    marginTop: 4,
  },

  // Cards secundários
  listContainer: {
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  cardWrapper: {
    borderRadius: 14,
    marginBottom: 16,
    shadowColor: '#004AAD',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 5,
    elevation: 3,
  },
  card: {
    flexDirection: 'row',
    borderRadius: 14,
    overflow: 'hidden',
    alignItems: 'center',
    minHeight: 95,
  },
  cardImage: {
    width: 95,
    height: 95,
    resizeMode: 'cover',
    borderTopLeftRadius: 14,
    borderBottomLeftRadius: 14,
  },
  cardContent: {
    flex: 1,
    paddingHorizontal: 10,
    justifyContent: 'center',
  },
  cardTitle: {
    fontSize: 15,
    fontFamily: 'Poppins_700Bold',
    color: '#004AAD',
    marginBottom: 2,
  },
  cardResumo: {
    fontSize: 12.5,
    fontFamily: 'Poppins_400Regular',
    color: '#555',
    lineHeight: 17,
  },
});
