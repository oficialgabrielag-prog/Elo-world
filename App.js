
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ActivityIndicator,
  BackHandler,
  Alert,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { supabase } from './supabase';
import { C } from './styles/theme';

import LoginScreen from './screens/LoginScreen';
import HomeScreen from './screens/HomeScreen';
import ExploreScreen from './screens/ExploreScreen';
import CreateScreen from './screens/CreateScreen';
import ReelsScreen from './screens/ReelsScreen';
import ChatScreen from './screens/ChatScreen';
import ProfileScreen from './screens/ProfileScreen';
import NotificationsScreen from './screens/NotificationsScreen';

import Header from './components/Header';
import BottomBar from './components/BottomBar';

export default function App() {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('home');
  const [showNotifications, setShowNotifications] = useState(false);

  // Verificar sessão e acompanhar autenticação
  useEffect(() => {
    let mounted = true;
    let authEventReceived = false;

    const { data: authListener } =
      supabase.auth.onAuthStateChange((_event, newSession) => {
        authEventReceived = true;

        if (mounted) {
          setSession(newSession);
          setLoading(false);
        }
      });

    const checkSession = async () => {
      const { data, error } = await supabase.auth.getSession();

      if (!mounted) return;

      if (!authEventReceived) {
        if (error) {
          console.log('Erro ao verificar sessão:', error.message);
        }

        setSession(data?.session || null);
      }

      setLoading(false);
    };

    checkSession();

    return () => {
      mounted = false;
      authListener?.subscription?.unsubscribe();
    };
  }, []);

  // Navegação de voltar no Android
  useEffect(() => {
    const backAction = () => {
      if (showNotifications) {
        setShowNotifications(false);
        return true;
      }

      if (activeTab !== 'home') {
        setActiveTab('home');
        return true;
      }

      return false;
    };

    const subscription = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction
    );

    return () => subscription.remove();
  }, [activeTab, showNotifications]);

  // Terminar sessão
  const signOut = async () => {
    Alert.alert(
      'Terminar sessão',
      'Tens a certeza de que pretendes sair da tua conta?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Sair',
          style: 'destructive',
          onPress: async () => {
            const { error } = await supabase.auth.signOut();

            if (error) {
              Alert.alert('Erro', error.message);
            } else {
              setSession(null);
              setActiveTab('home');
              setShowNotifications(false);
            }
          },
        },
      ]
    );
  };

  const navigate = (tab) => {
    setShowNotifications(false);
    setActiveTab(tab);
  };

  const renderScreen = () => {
    if (showNotifications) {
      return (
        <NotificationsScreen
          session={session}
        />
      );
    }

    switch (activeTab) {
      case 'home':
        return (
          <HomeScreen
            session={session}
            user={session?.user}
          />
        );

      case 'explore':
        return <ExploreScreen />;

      case 'add':
        return (
          <CreateScreen
            session={session}
            onDone={() => setActiveTab('home')}
          />
        );

      case 'play':
        return <ReelsScreen />;

      case 'chat':
        return <ChatScreen session={session} />;

      case 'person':
        return (
          <ProfileScreen
            session={session}
            user={session?.user}
            onSignOut={signOut}
          />
        );

      default:
        return (
          <HomeScreen
            session={session}
            user={session?.user}
          />
        );
    }
  };

  const getTitle = () => {
    if (showNotifications) return 'Notificações';

    const titles = {
      home: 'ELO',
      explore: 'Explorar',
      add: 'Criar publicação',
      play: 'ELO Reels',
      chat: 'Mensagens',
      person: 'Meu perfil',
    };

    return titles[activeTab] || 'ELO';
  };

  // Carregamento inicial
  if (loading) {
    return (
      <View style={styles.loading}>
        <StatusBar
          backgroundColor={C.background}
          barStyle="light-content"
        />

        <Text style={styles.logo}>ELO</Text>

        <ActivityIndicator
          size="large"
          color={C.gold}
          style={{ marginTop: 22 }}
        />

        <Text style={styles.loadingText}>
          A preparar a tua conexão...
        </Text>
      </View>
    );
  }

  // Autenticação
  if (!session) {
    return (
      <>
        <StatusBar
          backgroundColor={C.background}
          barStyle="light-content"
        />
        <LoginScreen />
      </>
    );
  }

  // Aplicação principal
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        backgroundColor={C.background}
        barStyle="light-content"
      />

      <Header
        title={getTitle()}
        onSearch={() => navigate('explore')}
        onNotifications={() => setShowNotifications(true)}
      />

      <View style={styles.content}>
        {renderScreen()}
      </View>

      {!showNotifications && (
        <BottomBar
          active={activeTab}
          onChange={navigate}
        />
      )}

      {showNotifications && (
        <View style={styles.notificationFooter}>
          <Text
            style={styles.backText}
            onPress={() => setShowNotifications(false)}
          >
            <Ionicons name="arrow-back" size={16} color={C.gold} />
            {'  '}Voltar
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: C.background,
  },

  content: {
    flex: 1,
  },

  loading: {
    flex: 1,
    backgroundColor: C.background,
    justifyContent: 'center',
    alignItems: 'center',
  },

  logo: {
    fontSize: 58,
    fontWeight: '900',
    color: C.gold,
    letterSpacing: 9,
  },

  loadingText: {
    color: C.gray,
    marginTop: 15,
    fontSize: 13,
  },

  notificationFooter: {
    padding: 15,
    borderTopWidth: 1,
    borderTopColor: C.border,
    backgroundColor: C.background,
  },

  backText: {
    color: C.gold,
    fontWeight: '700',
    fontSize: 14,
  },
});
