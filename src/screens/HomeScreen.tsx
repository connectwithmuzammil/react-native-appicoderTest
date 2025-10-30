import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../store/authSlice';
import { fetchUsers, clearUsers, User } from '../store/usersSlice';
import { RootState, AppDispatch } from '../store/store';

import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';


const HomeScreen: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const user = useSelector((state: RootState) => state.auth.user);
  const { data: users, loading, error } = useSelector((state: RootState) => state.users);

  useEffect(() => {
    dispatch(fetchUsers());
    return () => {
      dispatch(clearUsers()); 
    };
  }, [dispatch]);

  const handleLogout = () => {
    dispatch(logout());
  };
const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

const renderUser = ({ item }: { item: User }) => (
  <TouchableOpacity
    style={styles.userCard}
    onPress={() => navigation.navigate('Details', { user: item })}>
    <Text style={styles.userName}>{item.name}</Text>
    <Text style={styles.userEmail}>{item.email}</Text>
  </TouchableOpacity>
);


  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home</Text>
      <Text style={styles.welcome}>Hello{user ? `, ${user.email}` : ''}!</Text>

      {loading && <ActivityIndicator size="large" color="#007aff" style={{ marginVertical: 20 }} />}
      {error && <Text style={styles.errorText}>{error}</Text>}

      {!loading && !error && (
        <FlatList
          data={users}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderUser}
          contentContainerStyle={styles.listContainer}
        />
      )}

      <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f5f5f5' },
  title: { fontSize: 28, fontWeight: '700', marginBottom: 8, textAlign: 'center' },
  welcome: { fontSize: 18, marginBottom: 16, textAlign: 'center' },
  listContainer: { paddingBottom: 20 },
  userCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 2,
  },
  userName: { fontSize: 16, fontWeight: '600', marginBottom: 4 },
  userEmail: { fontSize: 14, color: '#555' },
  logoutButton: {
    marginTop: 20,
    backgroundColor: '#ff3b30',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  logoutText: { color: '#fff', fontWeight: '600' },
  errorText: { color: 'red', textAlign: 'center', marginVertical: 10 },
});

export default HomeScreen;
