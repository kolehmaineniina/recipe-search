import { StatusBar } from 'expo-status-bar';
import { useState} from 'react';
import { ActivityIndicator, Button, FlatList, Image, StyleSheet, Text, TextInput, View } from 'react-native';

export default function App() {
  const [keyword, setKeyword] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const fetchData = () => {
    const url = `www.themealdb.com/api/json/v1/1/search.php?s=${keyword}`;
    setError(false);
    setLoading(true);

    fetch(url)
      .then(response => {
        if (!response.ok) {
          throw new Error("XX")
        }
        return response.json()
      })
      .then(data => 
        setRecipes(data?.meals)
      )
      .catch(err => {
        console.error(err);
        setError(true);
        }
      )
      .finally(setLoading(false))
  }

  return (
    <View style={styles.container}>
      <TextInput
        placeholder='Enter keyword'
        value={keyword}
        onChangeText={(text) => setKeyword(text)}
      />
      <Button
        title='Find'
        onPress={fetchData}
      />
      {loading ? (
        <ActivityIndicator size='small' />
      ) : error ? (
        <View><Text>Failed to fetch recipes.</Text></View>
      ) : (
        <FlatList
          data={recipes}
          keyExtractor={item.idMeal}
          renderItem={({ item }) => 
            <View>
              <Text>{item.strMeal}</Text>
              <Image
                style={styles.image}
                source={{ uri: `${item.strMealThumb}` }}
              />
            </View>
          }
        />
      )}
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    height: 100,
    width: 100,
  },
});
