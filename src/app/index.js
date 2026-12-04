import { Link, Stack } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Inicio() {
  return (
    <SafeAreaView style={styles.tela} edges={["bottom"]}>
      <Stack.Screen options={{ title: "Início" }} />

      <View style={styles.cartao}>
        <Text style={styles.titulo}>✦ BESTIÁRIO ✦</Text>
        <Text style={styles.detalhe}>
          Registre as criaturas que vivem pelo reino
        </Text>
        <Link href="/bestiario" style={styles.link}>
          Abrir o Bestiário →
        </Link>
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
    justifyContent: "center",
  },

  cartao: {
    backgroundColor: "#2B2117",
    borderWidth: 1,
    borderColor: "#8A6D3B",
    borderRadius: 12,
    padding: 24,
    gap: 12,
  },

  titulo: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#E0B65A",
    textAlign: "center",
    letterSpacing: 2,
  },

  detalhe: {
    fontSize: 15,
    color: "#F0E6D2",
    textAlign: "center",
  },

  link: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#1C1510",
    backgroundColor: "#E0B65A",
    borderRadius: 8,
    padding: 12,
    marginTop: 8,
    textAlign: "center",
    overflow: "hidden",
  },
});
