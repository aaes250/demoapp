import { Text, View, StyleSheet, Button } from 'react-native';
import { signOut } from 'firebase/auth';
import { auth } from '../FirebaseConfig';

export default function HomePage({ navigation }) {

  const handleLogout = async () => {
  try {
    await signOut(auth);
    navigation.replace('Login');
  } catch (error) {
    console.log(error.code);
  }
};


  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to Home page</Text>
      <Text>Logged in successfully!</Text>

      <View style={{ margin: 20 }}>
        <Button title="Logout" onPress={handleLogout} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20
  },
  title: {
    fontSize: 20,
    textAlign: 'center',
    marginBottom: 10
  }
});
