import { deleteMeal } from "@/libs/storage/meals";
import { Alert, Text, TouchableOpacity } from "react-native";

type MealItemProps = {
    id: string;
    name: string;
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    onDelete: () => void;
}

export default function MealItem({ id, name, calories, protein, carbs, fat, onDelete }: MealItemProps) {

    const handleLongPress = () => {
        Alert.alert("Delete Meal", `Are you sure you want to delete ${name}?`, [
            {text: "Cancel", style: 'cancel'},
            {
                text: "Delete",
                style: "destructive",
                onPress: async () => {
                    await deleteMeal(id);
                    onDelete();
                }
            }
        ])
    }
    
    return (
        <TouchableOpacity 
            onLongPress={handleLongPress}
            className="mb-3 rounded-lg p-4 bg-surface"
        >
            <Text className="text-xl font-bold text-white">{name}</Text>
            <Text className="text-sm text-stone-400 mt-2">{calories} cal | {protein}g protein | {carbs}g carbs | {fat}g fat</Text>
        </TouchableOpacity>
    )
}