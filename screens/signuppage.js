import { Text, View, TextInput, Button, StyleSheet } from 'react-native';
import { useState } from 'react';
import {createUserWithEmailAndPassword} from 'firebase/auth';
import {auth} from '../FirebaseConfig';

export default function SignupPage({ navigation }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
    const handelLogin=async()=>{
      if(!name || !email || !password){
          alert('please enter all fields');
          return;
      }
     try {
    await createUserWithEmailAndPassword(auth, email, password);
    navigation.replace('Home');
  } catch (error) {
    alert(error.message);
  }
};
  

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Signup</Text>

      <TextInput
        placeholder="Name"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />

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

     <Button title="Create Account" onPress={handelLogin} />

      <Text
        onPress={() => navigation.navigate('Login')}
        style={styles.link}
      >
        Already have an account? Login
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
