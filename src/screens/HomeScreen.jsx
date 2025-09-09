import { Pressable, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import AllItems from './AllItems'
import Create from './Create'

const HomeScreen = () => {
    const [view, setView] = useState(0)
    const [data, setData] = useState([
        { id: 1, name: "Apple iPhone 13", stock: 45, unit: "pcs" },
        { id: 2, name: "Samsung Galaxy S21", stock: 32, unit: "pcs" },
        { id: 3, name: "MacBook Pro 16-inch", stock: 18, unit: "pcs" },
        { id: 4, name: "Sony WH-1000XM4 Headphones", stock: 67, unit: "pcs" },
        { id: 5, name: "Dell XPS 13 Laptop", stock: 24, unit: "pcs" },
        { id: 6, name: "Nike Air Max Shoes", stock: 89, unit: "pairs" },
        { id: 7, name: "Coffee Beans", stock: 150, unit: "kg" },
        { id: 8, name: "Bottled Water", stock: 200, unit: "bottles" },
        { id: 9, name: "Office Chair", stock: 12, unit: "pcs" },
        { id: 10, name: "Wireless Mouse", stock: 56, unit: "pcs" },
        { id: 11, name: "Notebooks", stock: 300, unit: "pcs" },
        { id: 12, name: "Desk Lamp", stock: 28, unit: "pcs" },
        { id: 13, name: "Printing Paper", stock: 500, unit: "reams" },
        { id: 14, name: "Stapler", stock: 75, unit: "pcs" },
        { id: 15, name: "Blue Ink Cartridge", stock: 42, unit: "pcs" }
      ])
    return (
        <View>
            <Text style={styles.title}>Dashboard</Text>
            <View style={styles.buttonContainer}>
                <Pressable 
                onPress={() => setView(0)}
                style={[styles.buttons, view === 0 ? {backgroundColor:'lightgreen'} : null]}>
                    <Text style={[styles.buttonText, view === 0 ? {color:'white'} : null]}>All Items</Text>
                </Pressable>
                <Pressable 
                onPress={() => setView(1)}
                style={[styles.buttons, view === 1 ? {backgroundColor: 'lightgreen'} : null ]}>
                    <Text style={[styles.buttonText, view === 1 ? {color:'white'} : null]}>Low Stock</Text>
                </Pressable>
                <Pressable 
                onPress={() => setView(2)}
                style={[styles.buttons, view === 2 ? {backgroundColor: 'lightgreen'} : null]}>
                    <Text style={[styles.buttonText, view === 2 ? {color:'white'}:null]}>Create</Text>
                </Pressable>
            </View>
            {view === 0 && <AllItems data={data}/> }
            {view === 1 && <AllItems data={data.filter((item)=> item.stock < 25)}/> }
            {view === 2 && <Create data={data} setData={setData}/>}
        </View>
    )
}


export default HomeScreen

const styles = StyleSheet.create({
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 10
    },
    buttons:{
        borderWidth: 1,
        borderColor: 'lightgreen',
        borderRadius:25,
        color:'white',
        paddingVertical:5,
        paddingHorizontal:10,
    },
    buttonText:{
        // color:'white'
    },
    buttonContainer:{
        flexDirection: 'row',
        gap:15,
        paddingVertical:10,
        justifyContent:'center',
        alignItems: 'center'

    }
})