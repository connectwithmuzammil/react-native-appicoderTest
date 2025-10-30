import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Details'>;

const DetailsScreen: React.FC<Props> = ({ route, navigation }) => {
  const { user } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>User Details</Text>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Basic Information</Text>
          <Text style={styles.label}>Name:</Text>
          <Text style={styles.value}>{user.name}</Text>

          <Text style={styles.label}>Username:</Text>
          <Text style={styles.value}>{user.username}</Text>

          <Text style={styles.label}>Email:</Text>
          <Text style={styles.value}>{user.email}</Text>

          <Text style={styles.label}>Phone:</Text>
          <Text style={styles.value}>{user.phone}</Text>

          <Text style={styles.label}>Website:</Text>
          <Text style={styles.value}>{user.website}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Address</Text>
          <Text style={styles.value}>
            {user.address.street}, {user.address.suite}
          </Text>
          <Text style={styles.value}>
            {user.address.city}, {user.address.zipcode}
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Company</Text>
          <Text style={styles.label}>Name:</Text>
          <Text style={styles.value}>{user.company.name}</Text>

          <Text style={styles.label}>Catch Phrase:</Text>
          <Text style={styles.value}>{user.company.catchPhrase}</Text>
        </View>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', paddingHorizontal: 16, paddingTop: 16 },
  title: { fontSize: 26, fontWeight: '700', marginBottom: 10, textAlign: 'center' },
  scrollView: { flex: 1 },
  scrollContainer: { paddingBottom: 30 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    marginBottom: 16,
    elevation: 3,
  },
  sectionTitle: { fontSize: 18, fontWeight: '700', marginBottom: 10, color: '#007aff' },
  label: { fontSize: 15, fontWeight: '600', marginTop: 6 },
  value: { fontSize: 15, color: '#444', marginTop: 2 },
  backButton: {
    backgroundColor: '#007aff',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  backText: { color: '#fff', fontWeight: '600', fontSize: 16 },
});

export default DetailsScreen;
