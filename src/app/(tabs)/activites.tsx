import { useLocalSearchParams, useRouter } from "expo-router";
import { FlatList, StyleSheet, Text, View } from "react-native";
import CarteActivite from "../../components/CarteActivite";
import { activites } from "../../data/activites";

export default function Activites() {
  const params = useLocalSearchParams<{
    categorie?: string;
    disponibles?: string;
  }>();
  const router = useRouter();

  const categorie = Array.isArray(params.categorie)
    ? params.categorie[0]
    : params.categorie;

  const disponibles = params.disponibles === "1";

  const liste = activites.filter((a) => {
    const okCategorie = !categorie || a.categorie === categorie;
    const okDisponible = !disponibles || a.capacite - a.inscrits > 0;
    return okCategorie && okDisponible;
  });

  return (
    <View style={styles.container}>
      <Text style={styles.titre}>Activités</Text>
      <Text style={styles.filtre}>
        {categorie ? `Catégorie : ${categorie}` : "Toutes catégories"}
        {disponibles ? " • disponibles" : ""}
      </Text>

      {liste.length === 0 ? (
        <Text style={styles.vide}>Aucune activité pour ce filtre.</Text>
      ) : (
        <FlatList
          data={liste}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <CarteActivite
              activite={item}
              onPress={() => router.push(`/activites/${item.id}`)}
            />
          )}
          contentContainerStyle={styles.liste}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#ffffff",
  },
  titre: {
    fontSize: 24,
    fontWeight: "800",
    color: "#0b3d91",
    textAlign: "center",
    marginTop: 8,
    marginBottom: 6,
  },
  filtre: {
    fontSize: 14,
    color: "#555",
    textAlign: "center",
    marginBottom: 12,
  },
  liste: {
    paddingBottom: 20,
  },
  vide: {
    fontSize: 16,
    color: "#b00020",
    textAlign: "center",
    marginTop: 30,
  },
});