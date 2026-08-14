import AsyncStorage from "@react-native-async-storage/async-storage";

export type TMeal = {
    id: string;
    name: string;
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    createdAt: string;   
}

const MEALS_KEY = "meals";

export const getMeals = async (): Promise<TMeal[]> => {
    const meals = await AsyncStorage.getItem(MEALS_KEY);
    return meals ? JSON.parse(meals) : [];
}

export const addMeal = async (meal: Omit<TMeal, "id" | "createdAt">): Promise<TMeal> => {
    const meals = await getMeals();
    const newMeals = {...meal, id: new Date().getTime().toString(), createdAt: new Date().toISOString()};
    await AsyncStorage.setItem(MEALS_KEY, JSON.stringify([newMeals, ...meals,]));
    return newMeals;
}

export const deleteMeal = async (id: string): Promise<void> => {
    const meals = await getMeals();

    const filteredMeals = meals.filter(meal => meal.id !== id);
    await AsyncStorage.setItem(MEALS_KEY, JSON.stringify(filteredMeals));
}

export const clearAllMeals = async (): Promise<void> => {
    await AsyncStorage.removeItem(MEALS_KEY);
}