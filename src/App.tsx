import React from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { AppProvider, useApp } from './context/AppContext';
import { Overlays } from './components/Overlays';
import { OfflineIndicator } from './components/OfflineIndicator';
import { SplashScreen } from './screens/SplashScreen';
import { WelcomeScreen } from './screens/WelcomeScreen';
import { LoginScreen } from './screens/LoginScreen';
import { HomeScreen } from './screens/HomeScreen';
import { ExploreScreen } from './screens/ExploreScreen';
import { EventDetailScreen } from './screens/EventDetailScreen';
import { RegistrationScreen } from './screens/RegistrationScreen';
import { RegistrationSuccessScreen } from './screens/RegistrationSuccessScreen';
import { MyEventsScreen } from './screens/MyEventsScreen';
import { ScheduleScreen } from './screens/ScheduleScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { AdminScreen } from './screens/AdminScreen';

const PAGE_EASE = [0.22, 1, 0.36, 1] as const;

const RouterView: React.FC = () => {
  const { route } = useApp();
  const routeKey = `${route.name}-${route.eventId ?? ''}-${route.loggedOutBanner ? 'out' : 'in'}`;

  let screen: React.ReactNode;
  switch (route.name) {
    case 'splash':
      screen = <SplashScreen />;
      break;
    case 'welcome':
      screen = <WelcomeScreen />;
      break;
    case 'login':
      screen = <LoginScreen />;
      break;
    case 'home':
      screen = <HomeScreen />;
      break;
    case 'explore':
      screen = <ExploreScreen />;
      break;
    case 'event-detail':
      screen = <EventDetailScreen />;
      break;
    case 'register':
      screen = <RegistrationScreen />;
      break;
    case 'registration-success':
      screen = <RegistrationSuccessScreen />;
      break;
    case 'my-events':
      screen = <MyEventsScreen />;
      break;
    case 'schedule':
      screen = <ScheduleScreen />;
      break;
    case 'profile':
      screen = <ProfileScreen />;
      break;
    case 'admin':
      screen = <AdminScreen />;
      break;
    default:
      screen = <HomeScreen />;
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={routeKey}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.24, ease: PAGE_EASE }}
        className="min-h-screen w-full"
      >
        {screen}
      </motion.div>
    </AnimatePresence>
  );
};

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AppProvider>
        <RouterView />
        <Overlays />
        <OfflineIndicator />
      </AppProvider>
    </MotionConfig>
  );
}
