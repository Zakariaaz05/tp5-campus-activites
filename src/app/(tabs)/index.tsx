import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { activites } from "../../data/activites";

export default function Accueil() {
  const router = useRouter();

  const total = activites.length;
  const completes = activites.filter((a) => a.capacite - a.inscrits === 0).length;
  const disponibles = activites.filter((a) => a.capacite - a.inscrits > 0).length;
  const placesRestantes = activites.reduce(
    (somme, a) => somme + (a.capacite - a.inscrits),
    0
  );

  return (
    <View style={styles.container}>
      <Text style={styles.titre}>CampusActivités</Text>
      <Text style={styles.sousTitre}>Programme du campus</Text>

      <View style={styles.stats}>
        <Text style={styles.statTexte}>{total} activités</Text>
        <Text style={styles.statTexte}>{completes} complète(s)</Text>
        <Text style={styles.statTexte}>{disponibles} avec des places</Text>
        <Text style={styles.statTexte}>{placesRestantes} places restantes</Text>
      </View>

      <Pressable style={styles.bouton} onPress={() => router.push("/activites")}>
        <Text style={styles.boutonTexte}>Toutes les activités</Text>
      </Pressable>

      <Pressable
        style={styles.bouton}
        onPress={() =>
          router.push({
            pathname: "/activites",
            params: { categorie: "atelier", disponibles: "1" },
          })
        }
      >
        <Text style={styles.boutonTexte}>Ateliers disponibles</Text>
      </Pressable>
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
    fontSize: 26,
    fontWeight: "800",
    color: "#0b3d91",
    textAlign: "center",
    marginTop: 10,
  },
  sousTitre: {
    fontSize: 17,
    color: "#333",
    textAlign: "center",
    marginBottom: 18,
  },
  stats: {
    backgroundColor: "#eef3fb",
    borderRadius: 12,
    padding: 16,
    marginBottom: 18,
  },
  statTexte: {
    fontSize: 16,
    color: "#0b2d5c",
    marginBottom: 4,
  },
  bouton: {
    backgroundColor: "#0b3d91",
    padding: 14,
    borderRadius: 10,
    marginBottom: 10,
  },
  boutonTexte: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "700",
    textAlign: "center",
  },
});