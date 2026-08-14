import { Container } from "@/components";
import MealItem from "@/components/MealItem";
import { clearAllMeals, getMeals, TMeal } from "@/libs/storage/meals";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";

export default function Meals() {

    const [meals, setMeals] = useState<TMeal[]>([]);

    const loadMeals = useCallback(async () => {
        const data = await getMeals();
        setMeals(data);
    }, [])

    const handleClearAllMeals = useCallback(async () => {
        await clearAllMeals();
        loadMeals();
    }, [loadMeals])

    useFocusEffect(() => {
        loadMeals();
    })

    return (
        <Container isScrollable={true}>
            <View className="flex-row justify-between items-center mb-4">
            <Text className="text-3xl font-bold text-white">All Meals</Text>
            <TouchableOpacity onPress={handleClearAllMeals}>
                <Text className="text-white bg-red-500 rounded-lg p-2">Clear All</Text>
            </TouchableOpacity>
            </View>
            <View>
            {meals.length === 0 ? (
                <Text className="text-white">No meals logged yet.</Text>
            ) : (
                meals.map(meal => (
                    <MealItem key={meal.id} {...meal} onDelete={loadMeals}/>
                ))
            )}
            </View>
        </Container>
    )
}