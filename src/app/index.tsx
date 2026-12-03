
import { View, Text, FlatList, StyleSheet } from "react-native";

export default function HomeScreen() {

  const menuItems = [
    { id: "1", name: "Burger", price: 120 },
    { id: "2", name: "Pizza", price: 250 },
    { id: "3", name: "Sandwich", price: 100 },
    { id: "4", name: "Fries", price: 80 },
    { id: "5", name: "Zinger Burger", price: 180 },
  ];

  return (
    <View style={styles.container}>

      <Text style={styles.heading}>Campus Cafe</Text>

      <Text style={styles.count}>
        {menuItems.length} items on the menu
      </Text>

      <FlatList
        data={menuItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text>{item.name}</Text>
            <Text>Rs. {item.price}</Text>
          </View>
        )}
        ListEmptyComponent={
          <Text>No items found</Text>
        }
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#ffffff",
  },

  heading: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 40,
  },

  count: {
    fontSize: 16,
    marginVertical: 20,
  },

  item: {
    padding: 15,
    borderWidth: 1,
    borderColor: "gray",
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
  },
});
