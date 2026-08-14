import { TMeal } from "@/libs/storage/meals";
import { View } from "react-native";
import MacroCard from "./MacroCard";

interface IMacroGridProps {
    meals: TMeal[];
}

export default function MacroGrid({ meals }: IMacroGridProps) {
    const totals = meals.reduce((acc, meal) => ({
        calories: acc.calories + meal.calories,
        protein: acc.protein + meal.protein,
        carbs: acc.carbs + meal.carbs,
        fat: acc.fat + meal.fat,
    }), {
        calories: 0,
        protein: 0,
        carbs: 0,
        fat: 0,
    })

    return (
        <View className="flex-row flex-wrap gap-3 mt-4">
            <MacroCard label="Calories" value={totals.calories.toString()} goal="2,000" color="red" />
            <MacroCard label="Protein" value={totals.protein.toString()} goal="150g" color="green" />
            <MacroCard label="Carbs" value={totals.carbs.toString()} goal="250g" color="blue" />
            <MacroCard label="Fat" value={totals.fat.toString()} goal="65g" color="yellow" />
        </View>
    )
}