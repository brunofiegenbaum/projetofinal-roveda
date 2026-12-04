import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Stack, useLocalSearchParams } from "expo-router";

const API = "https://6aee55c9a677fe0fc14fdd41.mockapi.io/livros/v1/criaturas";

export default function Criatura() {
  const { id } = useLocalSearchParams();
  const [criatura, setCriatura] = useState(null);

  async function carregar() {
    const resposta = await fetch(API + "/" + id);
    const dados = await resposta.json();
    setCriatura(dados);
  }

  useEffect(() => {
    carregar();
  }, [id]);

  if (criatura === null) {
    return (
      <SafeAreaView style={styles.tela} edges={["bottom"]}>
        <Stack.Screen options={{ title: "Criatura" }} />
        <Text style={styles.detalhe}>Carregando...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.tela} edges={["bottom"]}>
      <Stack.Screen options={{ title: criatura.nome }} />

      <View style={styles.cartao}>
        <Text style={styles.nome}>{criatura.nome}</Text>
        <Text style={styles.detalhe}>Id: {criatura.id}</Text>
        <Text style={styles.detalhe}>Habitat: {criatura.habitat}</Text>
        <Text style={styles.detalhe}>Perigo: {criatura.perigo} de 5</Text>
        <Text style={styles.detalhe}>
          Poder: {criatura.poder ? criatura.poder : "não informado"}
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 16,
    paddingTop: 16,
  },

  cartao: {
    backgroundColor: "#F1F3F6",
    borderRadius: 12,
    padding: 16,
    gap: 6,
  },

  nome: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#111827",
  },

  detalhe: {
    fontSize: 15,
    color: "#374151",
  },
});
