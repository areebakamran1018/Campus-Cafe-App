
import { View, Text, StyleSheet, Pressable } from "react-native";

type MenuCardProps = {
  name: string;
  price: number;
  details?: string;
  onPress: () => void;
};

export default function MenuCard({
  name,
  price,
  details,
  onPress,
}: MenuCardProps) {
  return (
    <Pressable onPress={onPress}>
      <View style={styles.card}>
        <Text style={styles.name}>{name}</Text>

        <Text style={styles.price}>Rs. {price}</Text>

        <Text style={styles.details}>
          {details ? details : "No details yet"}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: "gray",
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
  },

  name: {
    fontSize: 20,
    fontWeight: "bold",
  },

  price: {
    fontSize: 16,
    marginTop: 5,
  },

  details: {
    fontSize: 14,
    marginTop: 5,
    color: "gray",
  },
});
