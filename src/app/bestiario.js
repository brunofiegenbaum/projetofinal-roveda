import { useEffect, useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  Button,
  FlatList,
  TextInput,
  Pressable,
  Keyboard,
  ScrollView,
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
    Keyboard.dismiss();

    if (nome === "" || habitat === "" || perigo === "") {
      setErro("Preencha nome, habitat e perigo.");
      return;
    }

    if (perigo % 1 !== 0 || perigo < 1 || perigo > 5) {
      setErro("O perigo precisa ser um número inteiro de 1 a 5.");
      return;
    }

    setErro("");

    if (idEditando === 0) {
      await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome: nome,
          habitat: habitat,
          perigo: perigo,
          poder: poder,
        }),
      });
    } else {
      await fetch(API + "/" + idEditando, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome: nome,
          habitat: habitat,
          perigo: perigo,
          poder: poder,
        }),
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

      <ScrollView>
        <Pressable onPress={Keyboard.dismiss}>
          <Text style={styles.secao}>
            {idEditando === 0 ? "Nova criatura" : "Editar criatura"}
          </Text>
          <TextInput
            style={styles.campo}
            value={nome}
            onChangeText={setNome}
            placeholder="Nome"
            placeholderTextColor="#6B7280"
          />
          <TextInput
            style={styles.campo}
            value={habitat}
            onChangeText={setHabitat}
            placeholder="Habitat"
            placeholderTextColor="#6B7280"
          />
          <TextInput
            style={styles.campo}
            value={perigo}
            onChangeText={setPerigo}
            keyboardType="numeric"
            placeholder="Perigo (1 a 5)"
            placeholderTextColor="#6B7280"
          />
          <TextInput
            style={styles.campo}
            value={poder}
            onChangeText={setPoder}
            placeholder="Poder (opcional)"
            placeholderTextColor="#6B7280"
          />

          {erro !== "" ? <Text style={styles.erro}>{erro}</Text> : null}

          <Button
            title={idEditando === 0 ? "Cadastrar criatura" : "Salvar alteração"}
            color="#E0B65A"
            onPress={salvar}
          />

          <View style={styles.espaco}>
            <Button
              title={idEditando === 0 ? "Limpar campos" : "Cancelar edição"}
              color="#6B7280"
              onPress={cancelar}
            />
          </View>

          <Text style={styles.secao}>Criaturas registradas</Text>
          <FlatList
            style={styles.lista}
            scrollEnabled={false}
            data={criaturas}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.item}>
                <View style={styles.info}>
                  <Text style={styles.nome}>{item.nome}</Text>
                  <Text style={styles.detalhe}>Habitat: {item.habitat}</Text>
                  <Text style={styles.detalhe}>Perigo: {item.perigo}</Text>
                </View>

                <View style={styles.botoes}>
                  <Button
                    title="Detalhes"
                    color="#8A6D3B"
                    onPress={() => router.push("/criatura/" + item.id)}
                  />
                  <Button
                    title="Editar"
                    color="#E0B65A"
                    onPress={() => editar(item)}
                  />
                  <Button
                    title="Excluir"
                    color="#F87171"
                    onPress={() => excluir(item.id)}
                  />
                </View>
              </View>
            )}
          />

          <Link href="/" style={styles.link}>
            ← Voltar para o início
          </Link>
        </Pressable>
      </ScrollView>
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

  secao: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#E0B65A",
    letterSpacing: 1,
    textTransform: "uppercase",
    marginBottom: 8,
  },

  campo: {
    borderWidth: 1,
    borderColor: "#8A6D3B",
    backgroundColor: "#2B2117",
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
    color: "#F0E6D2",
    marginBottom: 12,
  },

  erro: {
    color: "#F87171",
    marginBottom: 12,
  },

  espaco: {
    marginTop: 8,
  },

  lista: {
    marginTop: 8,
  },

  item: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#2B2117",
    borderWidth: 1,
    borderColor: "#8A6D3B",
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
  },

  info: {
    flex: 1,
  },

  nome: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#E0B65A",
  },

  detalhe: {
    fontSize: 14,
    color: "#F0E6D2",
    marginTop: 2,
  },

  botoes: {
    gap: 8,
    width: 90,
  },

  link: {
    fontSize: 15,
    fontWeight: "600",
    color: "#E0B65A",
    paddingVertical: 12,
  },
});
