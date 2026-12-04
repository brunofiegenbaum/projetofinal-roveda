import { useEffect, useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  Button,
  FlatList,
  TextInput,
  Pressable,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Link, Stack, router } from "expo-router";

const API = "https://6aee55c9a677fe0fc14fdd41.mockapi.io/livros/v1/criaturas";

export default function Bestiario() {
  const [criaturas, setCriaturas] = useState([]);
  const [nome, setNome] = useState("");
  const [habitat, setHabitat] = useState("");
  const [perigo, setPerigo] = useState("");
  const [poder, setPoder] = useState("");
  const [idEditando, setIdEditando] = useState(0);
  const [erro, setErro] = useState("");

  async function carregar() {
    const resposta = await fetch(API);
    const dados = await resposta.json();
    setCriaturas(dados);
  }

  async function salvar() {
    if (nome.trim() === "" || habitat.trim() === "" || perigo === "") {
      setErro("Preencha nome, habitat e perigo.");
      return;
    }

    const nivel = Number(perigo);
    if (!Number.isInteger(nivel) || nivel < 1 || nivel > 5) {
      setErro("O perigo precisa ser um número inteiro de 1 a 5.");
      return;
    }

    setErro("");

    const criatura = {
      nome: nome,
      habitat: habitat,
      perigo: nivel,
      poder: poder,
    };

    if (idEditando === 0) {
      await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(criatura),
      });
    } else {
      await fetch(API + "/" + idEditando, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(criatura),
      });
      setIdEditando(0);
    }

    limparCampos();
    carregar();
  }

  async function excluir(id) {
    await fetch(API + "/" + id, {
      method: "DELETE",
    });
    carregar();
  }

  function editar(item) {
    setIdEditando(item.id);
    setNome(item.nome);
    setHabitat(item.habitat);
    setPerigo(String(item.perigo));
    setPoder(item.poder ? item.poder : "");
    setErro("");
  }

  function limparCampos() {
    setNome("");
    setHabitat("");
    setPerigo("");
    setPoder("");
  }

  function cancelar() {
    setIdEditando(0);
    limparCampos();
    setErro("");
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

      {erro !== "" ? <Text style={styles.erro}>{erro}</Text> : null}

      <Button
        title={idEditando === 0 ? "Cadastrar criatura" : "Salvar alteração"}
        onPress={salvar}
      />

      <View style={styles.espaco}>
        <Button
          title={idEditando === 0 ? "Limpar campos" : "Cancelar edição"}
          color="#6B7280"
          onPress={cancelar}
        />
      </View>

      <FlatList
        style={styles.lista}
        data={criaturas}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Pressable
              style={styles.info}
              onPress={() => router.push("/criatura/" + item.id)}
            >
              <Text style={styles.nome}>{item.nome}</Text>
              <Text style={styles.detalhe}>Habitat: {item.habitat}</Text>
              <Text style={styles.detalhe}>Perigo: {item.perigo}</Text>
            </Pressable>

            <View style={styles.botoes}>
              <Button title="Editar" onPress={() => editar(item)} />
              <Button
                title="Excluir"
                color="#DC2626"
                onPress={() => excluir(item.id)}
              />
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

  erro: {
    color: "#DC2626",
    marginBottom: 12,
  },

  espaco: {
    marginTop: 8,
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

  botoes: {
    gap: 8,
    width: 90,
  },

  link: {
    fontSize: 15,
    fontWeight: "600",
    color: "#2354D6",
    paddingVertical: 12,
  },
});
