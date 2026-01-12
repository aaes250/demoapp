import { Text, View, TextInput, Button, StyleSheet } from 'react-native';
import { useState } from 'react';
import {signInWithEmailAndPassword} from 'firebase/auth';
import {auth} from '../FirebaseConfig';

export default function LoginPage({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const handelLogin=async()=>{
    if(!email || !password){
        alert('please enter both email and password');
        return;
    }
     try {
    await signInWithEmailAndPassword(auth, email, password);
    navigation.replace('Home');
  } catch (error) {
    alert(error.message);
  }
};

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
      />

      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={styles.input}
      />

      <Button title="Login" onPress={handelLogin} />


      <Text
        onPress={() => navigation.navigate('Signup')}
        style={styles.link}
      >
        Don't have an account?
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  title: { fontSize: 20, textAlign: 'center', marginBottom: 20 },
  input: { borderWidth: 1, padding: 10, marginBottom: 10 },
  link: { color: 'blue', textAlign: 'center', marginTop: 20 },
});
