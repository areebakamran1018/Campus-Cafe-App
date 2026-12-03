
import { useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Button,
} from "react-native";

import MenuCard from "../components/MenuCard";

type MenuItem = {
  id: string;
  name: string;
  price: number;
  details?: string;
};

export default function HomeScreen() {

  const menuItems: MenuItem[] = [
    {
      id: "1",
      name: "Burger",
      price: 120,
      details: "Fresh chicken burger",
    },
    {
      id: "2",
      name: "Pizza",
      price: 250,
      details: "Cheese pizza",
    },
    {
      id: "3",
      name: "Sandwich",
      price: 100,
    },
    {
      id: "4",
      name: "Fries",
      price: 80,
      details: "Crispy potato fries",
    },
    {
      id: "5",
      name: "Zinger Burger",
      price: 180,
    },
  ];

  const [orderCount, setOrderCount] = useState(0);
  const [total, setTotal] = useState(0);

  const handleAddToOrder = (price: number) => {
    setOrderCount((previous) => previous + 1);
    setTotal((previous) => previous + price);
  };

  const handleClear = () => {
    setOrderCount(0);
    setTotal(0);
  };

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
          <MenuCard
            name={item.name}
            price={item.price}
            details={item.details}
            onPress={() => handleAddToOrder(item.price)}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>No items found</Text>
        }
        ListFooterComponent={
          <View style={styles.orderBox}>
            <Text style={styles.orderHeading}>Your Order</Text>

            <Text style={styles.orderText}>
              Items: {orderCount}
            </Text>

            <Text style={styles.orderText}>
              Total: Rs. {total}
            </Text>

            <Button
              title="Clear Order"
              onPress={handleClear}
            />
          </View>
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

  empty: {
    fontSize: 16,
    textAlign: "center",
  },

  orderBox: {
    borderWidth: 1,
    borderColor: "gray",
    padding: 15,
    marginTop: 10,
    marginBottom: 20,
    borderRadius: 8,
  },

  orderHeading: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
  },

  orderText: {
    fontSize: 18,
    marginBottom: 8,
  },
});
