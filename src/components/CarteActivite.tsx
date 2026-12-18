import { Pressable, StyleSheet, Text } from "react-native";
import { Activite } from "../data/activites";

type Props = {
  activite: Activite;
  onPress?: () => void;
};

export default function CarteActivite({ activite, onPress }: Props) {
  const restantes = activite.capacite - activite.inscrits;
  const complet = restantes === 0;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.carte, pressed && styles.pressed]}
    >
      <Text style={styles.titre} numberOfLines={2}>
        {activite.titre}
      </Text>
      <Text style={styles.categorie} numberOfLines={1}>
        {activite.categorie}
      </Text>
      <Text style={complet ? styles.complet : styles.dispo}>
        {complet ? "Complet" : `${restantes} places restantes`}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  carte: {
    backgroundColor: "#f4f7fb",
    borderColor: "#c9d6ea",
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
  },
  pressed: {
    opacity: 0.75,
  },
  titre: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0b2d5c",
    textAlign: "center",
  },
  categorie: {
    fontSize: 13,
    color: "#456",
    textAlign: "center",
    marginTop: 4,
  },
  dispo: {
    fontSize: 14,
    color: "#0b6b3a",
    textAlign: "center",
    marginTop: 6,
  },
  complet: {
    fontSize: 14,
    color: "#b00020",
    fontWeight: "700",
    textAlign: "center",
    marginTop: 6,
  },
});