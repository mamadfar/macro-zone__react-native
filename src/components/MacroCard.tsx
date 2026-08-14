import { Text, View } from "react-native";

type MacroCardProps = {
    label: string;
    value: string;
    goal: string;
    color: string;
}

const colors = {
    red: "border-l-red-400",
    green: "border-l-green-400",
    blue: "border-l-blue-400",
    yellow: "border-l-yellow-400",
}

export default function MacroCard({ label, value, goal, color }: MacroCardProps) {
    return (
        <View className={`bg-surface rounded-lg p-4 w-7/15 border-l-4 ${colors[color as keyof typeof colors]}`}>
            <Text className="text-stone-400 text-sm">{label}</Text>
            <Text className="text-white text-2xl font-bold mt-2">{value}</Text>
            <Text className="text-stone-400 text-sm mt-1">{goal}</Text>
        </View>
    )
}