import { FlatList, StyleSheet, Text, View } from 'react-native'
import React from 'react'

const AllItems = ({ data }) => {
  return (
    <View>
      <View style={styles.subTitle}>
        <Text>Items</Text>
        <Text>Quantity</Text>
      </View>

      <FlatList
        data={data}
        keyExtractor={(item) => String(item.id)}

        renderItem={({ item }) =>
          <View style={[styles.ItemCon, { backgroundColor: item.stock < 25 ? 'red' : 'lightgreen' }]}>
            <Text style={styles.items}>{item.name}</Text>
            <Text style={styles.items}>{item.stock}</Text>
          </View>

        }
        contentContainerStyle={{ gap: 10 }}

      />




    </View>
  )
}

export default AllItems

const styles = StyleSheet.create({



  subTitle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 10
  },
  ItemCon: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: 'lightgreen'
  },
  items: {
    fontSize: 16,
    fontWeight: 'semibold'
  }
})