import { Container, CopyButton, HomeHeader, MacroGrid, RecentMeals, ReminderToggle, ShareButton } from "@/components";
import { getMeals, type TMeal } from "@/libs/storage/meals";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { Text, View } from "react-native";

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
      <View className="flex-row items-center justify-between">
        <Text className="text-3xl font-bold text-white">MacroZone</Text>
        <ShareButton meals={meals} />
      </View>
      <HomeHeader />
      <MacroGrid meals={meals}/>
      <CopyButton meals={meals} />
      <ReminderToggle />
      <RecentMeals meals={meals} onDelete={loadMeals}/>
    </Container>
  )
}
