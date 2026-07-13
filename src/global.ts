import { StyleSheet } from "react-native";

export const colors = {
    background: "#1a1a2e",
    header: "#242444",
    
}

export const globalStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
        padding: 20,
        alignItems: "center",
        justifyContent: "center",
    },
    title: {
        fontSize: 20,
        fontWeight: "bold",
        color: "#000",
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: "bold",
        color: "#000",
        marginBottom: 10,
    },
    empty: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#fff",
        padding: 20,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: "#000",
        marginBottom: 10,
    },
    header: {
        backgroundColor: "#000",
        padding: 20,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: "#000",
        marginBottom: 10,
    }
})