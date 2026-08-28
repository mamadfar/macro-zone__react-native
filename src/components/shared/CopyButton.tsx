import { TMeal } from "@/libs/storage/meals";
import { Ionicons } from "@expo/vector-icons";
import { Clipboard } from 'expo-clipboard';
import { notificationAsync, NotificationFeedbackType } from 'expo-haptics';
import { Alert, Text, TouchableOpacity } from "react-native";

type CopyButtonProps = {
    meals: TMeal[];
}

export default function CopyButton({ meals }: CopyButtonProps) {

    const handleCopy = async () => {
        const totals = meals.reduce((acc, meal) => ({
            calories: acc.calories + meal.calories,
            protein: acc.protein + meal.protein,
            carbs: acc.carbs + meal.carbs,
            fat: acc.fat + meal.fat,
        }), { calories: 0, protein: 0, carbs: 0, fat: 0 });
        const summary = `MacroZone Daily Summary\n\nCalories: ${totals.calories}\nProtein: ${totals.protein}\nCarbs: ${totals.carbs}\nFat: ${totals.fat}\n\nMeals: ${meals.length} logged today`;

        await Clipboard.setStringAsync(summary)
        notificationAsync(NotificationFeedbackType.Success);
        Alert.alert("Copied!", "Macro summary copied to clipboard");

    }

    return (
        <TouchableOpacity onPress={handleCopy} className="flex-row items-center gap-2 mt-4">
            <Ionicons name="copy-outline" size={20} color="white" />
            <Text className="text-sm text-stone-400">Copy Summary</Text>
        </TouchableOpacity>
    )
}