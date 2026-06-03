import { ErrorHandler } from '@/components/error-handler';
import { login, useAuthStore } from '@/services/auth/auth.service';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false)

  const setUser = useAuthStore((state) => state.setUser)
  const setIsAuthChecked = useAuthStore((state) => state.setIsAuthChecked)

  const handleLogin = async () => {
    setIsLoading(true)
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      setIsLoading(false)
      return;
    }

    try {
        const user = await login({ email, password, device_type: 'mobile' })
        setUser(user)
        setIsAuthChecked(true)
        router.replace('/(drawer)');
    } catch (error: any) {
        ErrorHandler(error)
    } finally {
        setIsLoading(false)
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome Back</Text>
      
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        {isLoading && (
            <ActivityIndicator size="small" color="#0000ff" />
        )}
        {!isLoading && (
            <Text style={styles.buttonText}>Login</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
