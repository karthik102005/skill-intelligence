import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider, initialWindowMetrics } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { COLORS } from './theme/tokens';
import type { RootStackParamList } from './navigation/types';
import { MobileAuthProvider } from './context/AuthContext';
import { WelcomeScreen } from './screens/WelcomeScreen';
import { AuthScreen } from './screens/AuthScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { SettingsScreen } from './screens/SettingsScreen';
import {
  AssessmentResultScreen,
  AssessmentRunScreen,
  AssessmentsScreen,
  CompetencyOverviewScreen,
  CourseDetailScreen,
  CourseRecommendationsScreen,
  LearnerDashboardScreen,
  QuizAttemptScreen,
  QuizResultScreen,
  QuizzesScreen,
  SkillGapsScreen,
} from './screens/LearnerScreens';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
      <MobileAuthProvider>
        <StatusBar style="dark" />
        <NavigationContainer>
          <Stack.Navigator
            initialRouteName="Welcome"
            screenOptions={{
              headerStyle: { backgroundColor: COLORS.surface },
              headerTintColor: COLORS.navy,
              headerTitleStyle: { fontWeight: '700' },
              contentStyle: { backgroundColor: COLORS.background },
            }}
          >
            <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Auth" component={AuthScreen} options={{ title: 'Sign In & Register' }} />
            <Stack.Screen name="Profile" component={ProfileScreen} options={{ title: 'Employee Profile' }} />
            <Stack.Screen name="Settings" component={SettingsScreen} options={{ title: 'Settings' }} />
            <Stack.Screen name="Dashboard" component={LearnerDashboardScreen} options={{ title: 'Learner Dashboard' }} />
            <Stack.Screen name="Competencies" component={CompetencyOverviewScreen} options={{ title: 'Competencies' }} />
            <Stack.Screen name="Assessments" component={AssessmentsScreen} options={{ title: 'Assessments' }} />
            <Stack.Screen name="AssessmentRun" component={AssessmentRunScreen} options={{ title: 'Assessment' }} />
            <Stack.Screen name="AssessmentResult" component={AssessmentResultScreen} options={{ title: 'Assessment Result' }} />
            <Stack.Screen name="SkillGaps" component={SkillGapsScreen} options={{ title: 'Skill Gaps' }} />
            <Stack.Screen name="Courses" component={CourseRecommendationsScreen} options={{ title: 'Recommendations' }} />
            <Stack.Screen name="CourseDetail" component={CourseDetailScreen} options={{ title: 'Course Detail' }} />
            <Stack.Screen name="Quizzes" component={QuizzesScreen} options={{ title: 'Published Quizzes' }} />
            <Stack.Screen name="QuizAttempt" component={QuizAttemptScreen} options={{ title: 'Quiz Attempt' }} />
            <Stack.Screen name="QuizResult" component={QuizResultScreen} options={{ title: 'Quiz Result' }} />
          </Stack.Navigator>
        </NavigationContainer>
      </MobileAuthProvider>
    </SafeAreaProvider>
  );
}
