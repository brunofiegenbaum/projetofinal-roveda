import { useEffect, useState } from "react";
import { StyleSheet, Text, View, Button } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Stack, useLocalSearchParams, router } from "expo-router";

const API = "https://6aee55c9a677fe0fc14fdd41.mockapi.io/livros/v1/criaturas";

export default function Criatura() {
  const { id } = useLocalSearchParams();
  const [criatura, setCriatura] = useState({});

  async function carregar() {
    const resposta = await fetch(API + "/" + id);
    const dados = await resposta.json();
    setCriatura(dados);
  }

  useEffect(() => {
    carregar();
  }, []);

  return (
    <SafeAreaView style={styles.tela} edges={["bottom"]}>
      <Stack.Screen options={{ title: "Criatura" }} />

      <View style={styles.cartao}>
        <Text style={styles.nome}>{criatura.nome}</Text>
        <Text style={styles.detalhe}>Id: {criatura.id}</Text>
        <Text style={styles.detalhe}>Habitat: {criatura.habitat}</Text>
        <Text style={styles.detalhe}>Perigo: {criatura.perigo} de 5</Text>
        <Text style={styles.detalhe}>
          Poder: {criatura.poder ? criatura.poder : "não informado"}
        </Text>
      </View>

      <View style={styles.espaco}>
        <Button title="VOLTAR" color="#E0B65A" onPress={() => router.back()} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: "#1C1510",
    paddingHorizontal: 16,
    paddingTop: 16,
  },

  cartao: {
    backgroundColor: "#2B2117",
    borderWidth: 1,
    borderColor: "#8A6D3B",
    borderRadius: 12,
    padding: 16,
    gap: 6,
  },

  espaco: {
    marginTop: 16,
  },

  nome: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#E0B65A",
  },

  detalhe: {
    fontSize: 16,
    color: "#F0E6D2",
  },
});
