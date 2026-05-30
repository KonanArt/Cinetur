// src/navigation/AppNavigator.tsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { ActivityIndicator, View } from 'react-native';

import { useAuthStore } from '../store/useAuthStore';
import { colors } from '../utils/theme';

// Auth Screens
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';
import ForgotPasswordScreen from '../screens/auth/ForgotPasswordScreen';

// App Screens
import MoviesListScreen from '../screens/movies/MoviesListScreen';
import MovieDetailScreen from '../screens/movies/MovieDetailScreen';
import SessionsScreen from '../screens/sessions/SessionsScreen';
import SeatSelectionScreen from '../screens/sessions/SeatSelectionScreen';
import SnacksScreen from '../screens/checkout/SnacksScreen';
import PaymentScreen from '../screens/checkout/PaymentScreen';
import MyTicketsScreen from '../screens/tickets/MyTicketsScreen';
import TicketDetailScreen from '../screens/tickets/TicketDetailScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';

export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  ForgotPassword: undefined;
  Main: undefined;
  MovieDetail: { movieId: string };
  Sessions: { movieId: string; movieTitle: string };
  SeatSelection: { sessionId: string; sessionInfo: any };
  Snacks: { sessionId: string; sessionInfo: any; selectedSeats: string[] };
  Payment: { ticketId: string; totalAmount: number };
  TicketDetail: { ticketId: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();

const tabBarStyle = {
  backgroundColor: colors.surface,
  borderTopColor: colors.border,
  paddingBottom: 8,
  paddingTop: 4,
  height: 62,
};

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
        tabBarIcon: ({ focused, color, size }) => {
          const icons: Record<string, any> = {
            Movies: focused ? 'film' : 'film-outline',
            Tickets: focused ? 'ticket' : 'ticket-outline',
            Profile: focused ? 'person' : 'person-outline',
          };
          return <Ionicons name={icons[route.name]} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Movies" component={MoviesListScreen} options={{ title: 'Filmes' }} />
      <Tab.Screen name="Tickets" component={MyTicketsScreen} options={{ title: 'Meus Ingressos' }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: 'Perfil' }} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  const { isAuthenticated, isLoading } = useAuthStore();

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background }}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: colors.surface },
          headerTintColor: colors.text,
          headerTitleStyle: { fontWeight: '700' },
          contentStyle: { backgroundColor: colors.background },
          animation: 'slide_from_right',
        }}
      >
        {!isAuthenticated ? (
          <>
            <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Register" component={RegisterScreen} options={{ title: 'Criar conta' }} />
            <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} options={{ title: 'Recuperar senha' }} />
          </>
        ) : (
          <>
            <Stack.Screen name="Main" component={MainTabs} options={{ headerShown: false }} />
            <Stack.Screen name="MovieDetail" component={MovieDetailScreen} options={{ title: '' }} />
            <Stack.Screen name="Sessions" component={SessionsScreen} options={({ route }) => ({ title: route.params.movieTitle })} />
            <Stack.Screen name="SeatSelection" component={SeatSelectionScreen} options={{ title: 'Escolher Assentos' }} />
            <Stack.Screen name="Snacks" component={SnacksScreen} options={{ title: 'Lanches & Combos' }} />
            <Stack.Screen name="Payment" component={PaymentScreen} options={{ title: 'Pagamento' }} />
            <Stack.Screen name="TicketDetail" component={TicketDetailScreen} options={{ title: 'Comprovante' }} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
