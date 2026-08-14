import { ScrollView, View } from "react-native";

type ContainerProps = {
    children: React.ReactNode;
    isScrollable?: boolean;
    className?: string;
    noStyles?: boolean;
}

export default function Container({ children, isScrollable = false, className = "" , noStyles = false}: ContainerProps) {
    return (
        isScrollable ? (
            <ScrollView className={`flex-1 ${noStyles ? "" : "bg-macro pt-16 px-6"} ${className}`}>
                {children}
            </ScrollView>
        ) : (
            <View className={`flex-1 ${noStyles ? "" : "bg-macro pt-16 px-6"} ${className}`}>
                {children}
            </View>
        )
    )
}