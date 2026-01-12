import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import {createNaviteStackNavigator} from '@react-navigation/native-stack';

import loginpage from'./screens/loginpage';
import signuppage from './screens/signuppage';
import homepage from './screens/homepage';

const Stack = createNaviteStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name='Login' component = {loginpage}/>
        <Stack.Screen name = 'Signup' component={signuppage}/>
        <Stack.Screen name ='Home' component = {homepage}/>
      </Stack.Navigator>

    </NavigationContainer>
  );
}