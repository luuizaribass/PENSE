// Navigation.js
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";

import WelcomeScreen from "./WelcomeScreen";
import PaginaIntroducao from "./paginaIntroducao";
import PaginaFormulario from "./PaginaFormulario";
import PaginaResultado from "./PaginaResultado";

const Stack = createStackNavigator();

export default function Navigation() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen name="PaginaIntroducao" component={PaginaIntroducao} />
        <Stack.Screen name="PaginaFormulario" component={PaginaFormulario} /> 
        <Stack.Screen name="PaginaResultado" component={PaginaResultado} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
