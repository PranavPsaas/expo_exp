
import CustomTextInput from '@/components/customtext';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function About() {
  const [name, setName] = useState('');
  const [role, setRole] = useState('Select Role');
  const [showOptions, setShowOptions] = useState(false);

  const handleSubmit = () => {
    alert(`Name: ${name}\nRole: ${role}`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home Page</Text>

      <CustomTextInput
        label="Name"
        value={name}
        placeholder="Enter your name"
        onChangeText={setName}
      />

      {/* Dropdown */}
      <Pressable
        style={styles.dropdown}
        onPress={() => setShowOptions(!showOptions)}
      >
        <Text>{role}</Text>
      </Pressable>

      {showOptions && (
        <View style={styles.options}>
          {['Student', 'Developer', 'Designer'].map((item) => (
            <Pressable
              key={item}
              style={styles.option}
              onPress={() => {
                setRole(item);
                setShowOptions(false);
              }}
            >
              <Text>{item}</Text>
            </Pressable>
          ))}
        </View>
      )}

      {/* Button */}
      <Pressable style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Submit</Text>
      </Pressable>
      <Pressable style={styles.button} onPress={() => router.push('/(tabs)')}>
        <Text style={styles.buttonText}>Go to Login</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    paddingHorizontal: 12,
    marginBottom: 20,
    backgroundColor: '#fff',
  },
  dropdown: {
    height: 48,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    justifyContent: 'center',
    paddingHorizontal: 12,
    backgroundColor: '#fff',
    marginBottom: 10,
  },
  options: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    marginBottom: 20,
  },
  option: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  button: {
    backgroundColor: '#6200ee',
    paddingVertical: 14,
    borderRadius: 6,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
