import { useEffect, useState } from "react";
import { Button, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Index() {
    const [todo, setTodo] = useState("");
    const [todos, setTodos] = useState<string[]>([]);


    const simpanTodo = async () => {
        if (todo.trim() === "") return;

        const dataBaru = [...todos, todo];
        setTodos(dataBaru);
        setTodo("");

        await AsyncStorage.setItem("todos", JSON.stringify(dataBaru));
    };

    
    const ambilTodo = async () => {
        const data = await AsyncStorage.getItem("todos");
        if (data) {
            setTodos(JSON.parse(data));
        }
    };

    
    const hapusSemuaTodo = async () => {
        await AsyncStorage.removeItem("todos");
        setTodos([]);
    };

    useEffect(() => {
        ambilTodo();
    }, []);

    return (
        <SafeAreaView style={{ padding: 20 }}>
            <Text style={{ fontSize: 22, fontWeight: "bold", marginBottom: 10 }}>
                Todo List
            </Text>

            <TextInput
                placeholder="Masukkan todo"
                value={todo}
                onChangeText={setTodo}
                style={{
                    borderWidth: 1,
                    padding: 10,
                    marginBottom: 10,
                    borderRadius: 5
                }}
            />

            <Button title="Tambah Todo" onPress={simpanTodo} />

            <View style={{ marginTop: 15 }}>
                <Button title="Hapus Semua Todo" onPress={hapusSemuaTodo} />
            </View>

            {todos.map((item, index) => (
                <Text key={index} style={{ marginTop: 10 }}>
                    {index + 1}. {item}
                </Text>
            ))}
        </SafeAreaView>
    );
}
