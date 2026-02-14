import { useState, useEffect } from 'react'
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'

type Snack = {
    snackName: string,
    snackPrice: string
}

export default function Home() {

    const [allSnack, setAllSnack] = useState<Snack[]>([])

    useEffect(() => {
        loadSnack()
    }, [allSnack])

    async function loadSnack() {
        const data = await AsyncStorage.getItem("snack")
        if (data != null)
            setAllSnack(JSON.parse(data)
            )
    }

    async function removeSnack(index: number) {
        const newSnack = allSnack.filter((_, i) => i != index)
        setAllSnack(newSnack)
        await AsyncStorage.setItem("snack", JSON.stringify(newSnack))
    }
    return (
        <View style={homeStyle.container}>
            <Text style={homeStyle.title}> รายการขนม </Text>

            {/* x = [1,2,3,4] x[2] */}

            <FlatList
                data={allSnack}
                keyExtractor={(_, i) => i.toString()}
                renderItem={({ item, index }) => (
                    <View style={homeStyle.card}>
                        <Text style={homeStyle.snackName}>ชื่อ : {item.snackName.toString()}</Text>
                        <Text style={homeStyle.snackPrice}>ราคา : {item.snackPrice.toString()}</Text>
                        <TouchableOpacity style={homeStyle.deleteButton} onPress={() => removeSnack(index)}>
                            <Text style={homeStyle.deleteText}>ลบ</Text>
                        </TouchableOpacity>
                    </View>
                )}
            />
        </View>
    )
}

const homeStyle = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F9FA', // สีพื้นหลังเทาอ่อนๆ สบายตา
        paddingHorizontal: 20,
        paddingTop: 50,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#2D3436',
        marginBottom: 20,
        textAlign: 'center',
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 15,
        padding: 15,
        marginBottom: 15,
        flexDirection: 'row', 
        alignItems: 'center',
        justifyContent: 'space-between',      
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    snackInfo: {
        flex: 1,
    },
    snackName: {
        fontSize: 18,
        fontWeight: '600',
        color: '#2D3436',
    },
    snackPrice: {
        fontSize: 16,
        color: '#00B894', 
        marginTop: 4,
    },
    deleteButton: {
        backgroundColor: '#FF7675', 
        paddingVertical: 8,
        paddingHorizontal: 15,
        borderRadius: 10,
    },
    deleteText: {
        color: '#FFFFFF',
        fontWeight: 'bold',
        fontSize: 14,
    }
})
