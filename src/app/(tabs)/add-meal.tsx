import { Container } from "@/components";
import { addMeal } from "@/libs/storage/meals";
import { notificationAsync, NotificationFeedbackType } from "expo-haptics";
import { router } from "expo-router";
import { useState } from "react";
import { Alert, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function addMealScreen() {

    const [name, setName] = useState("");
    const [calories, setCalories] = useState("");
    const [protein, setProtein] = useState("");
    const [carbs, setCarbs] = useState("");
    const [fat, setFat] = useState("");
    
    const handleAddMeal = async () => {
        if (!name || !calories) {
            Alert.alert("Error", "Please enter a name and calories.");
            return;
        }

        await addMeal({
            name,
            calories: Number(calories),
            protein: Number(protein) || 0,
            carbs: Number(carbs) || 0,
            fat: Number(fat) || 0,
        })

        resetForm();

        Alert.alert("Success", "Meal added successfully.");
        notificationAsync(NotificationFeedbackType.Success)

        router.push("/");
    }

    const resetForm = () => {
        setName("");
        setCalories("");
        setProtein("");
        setCarbs("");
        setFat("");
    }
    
    return (
        <Container>
            <Text className="text-3xl font-bold text-white mb-6">Add Meal</Text>
            <TextInput placeholder="Meal name" value={name} onChangeText={setName} className="bg-surface mb-5 rounded-lg p-5 text-white placeholder:text-stone-400"/>
            <TextInput placeholder="Calories" value={calories} onChangeText={setCalories} className="bg-surface mb-5 rounded-lg p-5 text-white placeholder:text-stone-400"/>
            <View className="flex-row gap-3 mb-2">
                <TextInput placeholder="Protein (g)" value={protein} onChangeText={setProtein} className="flex-1 bg-surface mb-5 rounded-lg p-5 text-white placeholder:text-stone-400"/>
                <TextInput placeholder="Carbs (g)" value={carbs} onChangeText={setCarbs} className="flex-1 bg-surface mb-5 rounded-lg p-5 text-white placeholder:text-stone-400"/>
                <TextInput placeholder="Fat (g)" value={fat} onChangeText={setFat} className="flex-1 bg-surface mb-5 rounded-lg p-5 text-white placeholder:text-stone-400"/>
            </View>
            <TouchableOpacity onPress={handleAddMeal} className="bg-cyan-500 rounded-lg p-5">
                <Text className="text-white text-center">Add Meal</Text>
                </TouchableOpacity>
        </Container>
    );
}