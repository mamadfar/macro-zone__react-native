import { ScrollView, Text } from "react-native"

export default function HomeHeader() {
    const currentDate = new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
    })

    return (
        <ScrollView>
            <Text className="text-secondary">{currentDate}</Text>
        </ScrollView>
    )
}