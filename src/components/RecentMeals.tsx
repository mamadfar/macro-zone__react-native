import { TMeal } from "@/libs/storage/meals";
import { Text, View } from "react-native";
import MealItem from "./MealItem";

interface IRecentMealsProps {
    meals: TMeal[];
    onDelete: () => void;
}

export default function RecentMeals({ meals, onDelete }: IRecentMealsProps) {

    return (
        <View className="mt-6">
            <Text className="text-xl font-bold text-white">Recent Meals</Text>
            {meals.length ? (
                meals.slice(0, 5).map(meal => (
                    <MealItem key={meal.id} {...meal} onDelete={onDelete}/>
                ))
            ) : (
                <Text className="text-white">No meals logged yet.</Text>
            )}
        </View>
    )
}