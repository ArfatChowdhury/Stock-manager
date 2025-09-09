import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'

const Create = ({ data, setData }) => {
    const [item, setItem] = useState('')
    const [stockAmt, setStockAmt] = useState('')




    const addItemHandler = () => {
        const newData = {
            id: Date.now(),
            name: item,
            stock: stockAmt

        }
        setData([...data, newData])
        setItem('')
        setStockAmt('')
    }

    const itemDelete =(id)=>{
        setData(data.filter((item) => item.id !== id))
    }
    return (
        <View>
            <TextInput
                placeholder='Enter an item name'
                style={styles.input}
                value={item}
                onChangeText={(item) => setItem(item)}
            />
            <TextInput
                placeholder='Enter amount'
                style={styles.input}
                value={stockAmt}
                onChangeText={(item) => setStockAmt(item)}
            />
            <Pressable onPress={() => addItemHandler()} style={styles.button}>
                <Text style={styles.text}>Add item to the stock</Text>
            </Pressable>
            <View>
                <View style={styles.subTitle}>
                    <Text>Items</Text>
                    <Text>Quantity</Text>
                </View>
            </View>
            <View>
                <FlatList
                    data={data}
                    keyExtractor={(item) => String(item.id)}
                    renderItem={({ item }) =>
                        <View style={styles.ItemCon}>
                            <Text style={styles.items}>{item.name}</Text>
                            <View style={{ flexDirection: 'row', gap: 10 }}>
                                <Text style={styles.items}>{item.stock}</Text>
                                <Pressable onPress={() => editHandler(item)}><Text>Edit</Text></Pressable>
                                <Pressable onPress={() => itemDelete(item.id)}><Text>Delete</Text></Pressable>
                            </View>
                        </View>
                    }
                    contentContainerStyle={{ gap: 10 }}
                />
            </View>
        </View>
    )
}

export default Create

const styles = StyleSheet.create({

    input: {
        borderWidth: 1,
        borderRadius: 15,
        marginVertical: 10,
        padding: 10
    },
    button: {
        paddingHorizontal: 10,
        paddingVertical: 15,
        backgroundColor: 'steelblue',
        borderRadius: 15,
        marginVertical: 10
    },
    text: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
        textAlign: 'center'
    },
    ItemCon: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        backgroundColor: 'lightgreen'
    },
    items: {
        fontSize: 16,
        fontWeight: 'semibold'
    },
    subTitle: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginVertical: 10
    },
})