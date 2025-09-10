import { Entypo, MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import {
  Alert,
  Image,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function App() {
  const handlePress = (label: string) => {
    // This function will now correctly use the native Alert dialog
    Alert.alert('Action', `${label} pressed`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#3a8dde" />

      <View style={styles.card}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => handlePress('Menu')} style={styles.iconBtn}>
            <MaterialIcons name="menu" size={26} color="#fff" />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Profile</Text>

          <TouchableOpacity onPress={() => handlePress('Share')} style={styles.iconBtn}>
            <Entypo name="share" size={22} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Body */}
        <View style={styles.body}>
          {/* Correct way to load a local image */}
          <Image source={require('./assets/avatar.png')} style={styles.avatar} />

          <Text style={styles.name}>Jimz A-dreyll Saldon</Text>

          <View style={styles.statsRow}>
            <TouchableOpacity
              onPress={() => handlePress('Followers')}
              style={styles.stat}
              activeOpacity={0.7}
            >
              <Text style={styles.statNumber}>10m</Text>
              <Text style={styles.statLabel}>Followers</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => handlePress('Following')}
              style={styles.stat}
              activeOpacity={0.7}
            >
              <Text style={styles.statNumber}>2</Text>
              <Text style={styles.statLabel}>Following</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => handlePress('Posts')}
              style={styles.stat}
              activeOpacity={0.7}
            >
              <Text style={styles.statNumber}>23</Text>
              <Text style={styles.statLabel}>Posts</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.editBtn}
            onPress={() => handlePress('Edit Profile')}
            activeOpacity={0.85}
          >
            <Text style={styles.editBtnText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#efefef',
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    width: 340,
    backgroundColor: '#fff',
    borderRadius: 18,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 6,
  },
  header: {
    backgroundColor: '#3a8dde',
    height: 70,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
  },
  iconBtn: {
    padding: 6,
  },
  body: {
    alignItems: 'center',
    paddingVertical: 26,
    paddingHorizontal: 16,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#e6e6e6',
  },
  name: {
    marginTop: 12,
    fontSize: 24,
    fontWeight: '700',
    color: '#111',
  },
  statsRow: {
    flexDirection: 'row',
    marginTop: 18,
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 6,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111',
  },
  statLabel: {
    color: '#7e7e7e',
    marginTop: 6,
  },
  editBtn: {
    marginTop: 22,
    width: '85%',
    height: 48,
    borderRadius: 12,
    backgroundColor: '#3a8dde',
    alignItems: 'center',
    justifyContent: 'center',
  },
  editBtnText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
});
