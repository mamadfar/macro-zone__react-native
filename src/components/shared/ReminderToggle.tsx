import { cancelMealReminders, requestPermissions, scheduleMealReminders } from "@/libs/notification/notifications";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { Switch, Text, View } from "react-native";

const REMINDERS_KEY = 'remindersEnabled'

export default function ReminderToggle() {

    const [isEnabled, setIsEnabled] = useState<boolean>(false);

    useEffect(() => {
        const load = async () => {
            const val = await AsyncStorage.getItem(REMINDERS_KEY);
            setIsEnabled(val === 'true');
        }
        load();
    },[])

    const toggle = async (value: boolean) => {
        if (value) {
            const granted = await requestPermissions();
            if (!granted) return;
            await scheduleMealReminders();
        } else {
            await cancelMealReminders();
        }
        setIsEnabled(value);
        await AsyncStorage.setItem(REMINDERS_KEY, value.toString());
    }

    return (
        <View className="flex-row items-center justify-end">
            <Text className="text-white">Meal Reminders</Text>
            <Switch
            value={isEnabled}
            onValueChange={toggle}
            trackColor={{false: '#374151', true: '#059669'}}
            />
        </View>
    )
}