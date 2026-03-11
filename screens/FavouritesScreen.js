import { useContext } from "react";
import { Text, View, StyleSheet } from "react-native";
import MealsList from "../components/MealsList/MealsList";
import { FavouritesContext } from "../store/context/favourite-context";
import { MEALS } from "../data/dummy-data";

function FavouriteScreen() {
  const favouriteMealsCtx = useContext(FavouritesContext);

  const favouriteMeals = MEALS.filter((meal) =>
    favouriteMealsCtx.ids.includes(meal.id),
  );
  if (favouriteMeals.length === 0) {
    return (
      <View style={styles.rootcontainer}>
        <Text style={styles.text}>You have no favourite meals yet</Text>
      </View>
    );
  }

  return <MealsList items={favouriteMeals} />;
}

export default FavouriteScreen;

const styles = StyleSheet.create({
  rootcontainer: {
    flex: 1,
    backgroundColor: "#3f2f25", // same as app theme
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
});
