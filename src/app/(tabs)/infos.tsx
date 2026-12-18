import { StyleSheet, Text, View } from "react-native";

export default function Infos() {
  return (
    <View style={styles.container}>
      <Text style={styles.titre}>CampusActivités</Text>
      <Text style={styles.texte}>Faculté des Sciences Appliquées - Ouarzazate</Text>
      <Text style={styles.texte}>Module IAIL S5</Text>
      <Text style={styles.texte}>Année universitaire 2026–2027</Text>
      <Text style={styles.note}>
        Les données utilisées dans cette application sont locales.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#ffffff",
  },
  titre: {
    fontSize: 24,
    fontWeight: "800",
    color: "#0b3d91",
    textAlign: "center",
    marginTop: 12,
    marginBottom: 18,
  },
  texte: {
    fontSize: 16,
    color: "#222",
    textAlign: "center",
    marginBottom: 8,
  },
  note: {
    fontSize: 15,
    color: "#555",
    textAlign: "center",
    marginTop: 20,
  },
});