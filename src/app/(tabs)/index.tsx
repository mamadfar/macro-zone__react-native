import { Container, HomeHeader } from "@/components";
import MacroGrid from "@/components/MacroGrid";
import RecentMeals from "@/components/RecentMeals";
import { getMeals, TMeal } from "@/libs/storage/meals";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { Text } from "react-native";

export default function Index() {

  const [meals, setMeals] = useState<TMeal[]>([]);

  const loadMeals = useCallback(async () => {
      const meals = await getMeals();
      setMeals(meals);
  }, []);
  useFocusEffect(() => {
      loadMeals()
  })
  
  return (
    <Container isScrollable={true}>
      <Text className="text-3xl font-bold text-white">MacroZone</Text>
      <HomeHeader />
      <MacroGrid meals={meals}/>
      <RecentMeals meals={meals} onDelete={loadMeals}/>
    </Container>
  )
}
