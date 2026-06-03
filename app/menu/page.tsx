import { getFoods } from "@/actions/food";
import FoodClient from "./FoodClient";

export default async function MenuPage() {
  const foods = await getFoods();

  return <FoodClient foods={foods} />;
}