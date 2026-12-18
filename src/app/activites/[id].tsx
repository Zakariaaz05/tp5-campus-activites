import { useLocalSearchParams, useRouter } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { activites } from "../../data/activites";

export default function DetailActivite() {
  const params = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const activite = activites.find((a) => a.id === id);

  const retour = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/activites");
    }
  };

  if (!activite) {
    return (
      <View style={styles.container}>
        <Pressable style={styles.retour} onPress={retour}>
          <Text style={styles.retourTexte}>Retour</Text>
        </Pressable>
        <Text style={styles.titre}>Activité introuvable</Text>
        <Text style={styles.texte}>
          Aucune activité ne correspond à l'identifiant {id}.
        </Text>
      </View>
    );
  }

  const restantes = activite.capacite - activite.inscrits;
  const complet = restantes === 0;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Pressable style={styles.retour} onPress={retour}>
        <Text style={styles.retourTexte}>Retour</Text>
      </Pressable>

      <Text style={styles.titre}>{activite.titre}</Text>
      <Text style={styles.categorie}>{activite.categorie}</Text>

      <Text style={styles.texte}>Lieu : {activite.lieu}</Text>
      <Text style={styles.texte}>{activite.description}</Text>

      <View style={styles.bloc}>
        <Text style={styles.texte}>Capacité : {activite.capacite}</Text>
        <Text style={styles.texte}>Inscrits : {activite.inscrits}</Text>
        <Text style={complet ? styles.complet : styles.dispo}>
          {complet ? "Complet" : `${restantes} places restantes`}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#ffffff",
    flexGrow: 1,
  },
  retour: {
    alignSelf: "flex-start",
    backgroundColor: "#0b3d91",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
    marginBottom: 16,
  },
  retourTexte: {
    color: "#ffffff",
    fontWeight: "700",
  },
  titre: {
    fontSize: 24,
    fontWeight: "800",
    color: "#0b2d5c",
    textAlign: "center",
    marginBottom: 6,
  },
  categorie: {
    fontSize: 15,
    color: "#555",
    textAlign: "center",
    marginBottom: 16,
  },
  texte: {
    fontSize: 16,
    color: "#222",
    marginBottom: 8,
  },
  bloc: {
    backgroundColor: "#eef3fb",
    borderRadius: 12,
    padding: 14,
    marginTop: 12,
  },
  dispo: {
    fontSize: 16,
    color: "#0b6b3a",
    fontWeight: "700",
    marginTop: 6,
  },
  complet: {
    fontSize: 16,
    color: "#b00020",
    fontWeight: "700",
    marginTop: 6,
  },
});