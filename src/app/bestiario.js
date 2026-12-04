import { useEffect, useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  Button,
  FlatList,
  TextInput,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Link, Stack } from "expo-router";

const API = "https://6aee55c9a677fe0fc14fdd41.mockapi.io/livros/v1/criaturas";

export default function Bestiario() {
  const [criaturas, setCriaturas] = useState([]);
  const [nome, setNome] = useState("");
  const [habitat, setHabitat] = useState("");
  const [perigo, setPerigo] = useState("");
  const [poder, setPoder] = useState("");

  async function carregar() {
    const resposta = await fetch(API);
    const dados = await resposta.json();
    setCriaturas(dados);
  }

  async function salvar() {
    const criatura = {
      nome: nome,
      habitat: habitat,
      perigo: Number(perigo),
      poder: poder,
    };

    await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(criatura),
    });

    limparCampos();
    carregar();
  }

  function limparCampos() {
    setNome("");
    setHabitat("");
    setPerigo("");
    setPoder("");
  }

  useEffect(() => {
    carregar();
  }, []);

  return (
    <SafeAreaView style={styles.tela} edges={["bottom"]}>
      <Stack.Screen options={{ title: "Bestiário" }} />

      <TextInput
        style={styles.campo}
        value={nome}
        onChangeText={setNome}
        placeholder="Nome"
      />
      <TextInput
        style={styles.campo}
        value={habitat}
        onChangeText={setHabitat}
        placeholder="Habitat"
      />
      <TextInput
        style={styles.campo}
        value={perigo}
        onChangeText={setPerigo}
        keyboardType="numeric"
        placeholder="Perigo (1 a 5)"
      />
      <TextInput
        style={styles.campo}
        value={poder}
        onChangeText={setPoder}
        placeholder="Poder (opcional)"
      />

      <Button title="Cadastrar criatura" onPress={salvar} />

      <FlatList
        style={styles.lista}
        data={criaturas}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <View style={styles.info}>
              <Text style={styles.nome}>{item.nome}</Text>
              <Text style={styles.detalhe}>Habitat: {item.habitat}</Text>
              <Text style={styles.detalhe}>Perigo: {item.perigo}</Text>
            </View>
          </View>
        )}
      />

      <Link href="/" style={styles.link}>
        ← Voltar para o início
      </Link>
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

  campo: {
    borderWidth: 1,
    borderColor: "#D9DDE3",
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
    color: "#111827",
    marginBottom: 12,
  },

  lista: {
    flex: 1,
    marginTop: 16,
  },

  item: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F1F3F6",
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
  },

  info: {
    flex: 1,
  },

  nome: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#111827",
  },

  detalhe: {
    fontSize: 14,
    color: "#374151",
    marginTop: 2,
  },

  link: {
    fontSize: 15,
    fontWeight: "600",
    color: "#2354D6",
    paddingVertical: 12,
  },
});
