import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

export default function HomeScreen() {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showpassword, setShowPassword] = useState(false);

    const handleLogin = () => {
        if (!email || !password) {
            alert('Please fill in all fields');
            return;
        }
        router.push('/(tabs)/about');
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Login</Text>

            <TextInput
                style={styles.input}
                placeholder="Username"
                value={username}
                onChangeText={setUsername}
            />
            <TextInput
                style={styles.input}
                placeholder="Email"
                value={email}
                onChangeText={setEmail}
            />
            <TextInput
                style={styles.input}
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showpassword}
            />
            <Pressable onPress={() => setShowPassword(!showpassword)}>
                <Text style={styles.link}>
                    {showpassword ? 'Hide Password' : 'Show Password'}
                </Text>
            </Pressable>
            <Pressable style={styles.loginButton} onPress={handleLogin}>
                <Text style={styles.ButtonText}>Login</Text>
            </Pressable>
        </View>


    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,   
        padding : 20,
        justifyContent: 'center',
        backgroundColor: '#fff',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 5,
        padding: 10,
        marginBottom: 15,
    },
    link: {
        color: '#007BFF',
        marginBottom: 20,
    },  
    loginButton: {
        backgroundColor: '#007BFF',
        padding: 15,        
        borderRadius: 5,
        alignItems: 'center',
    },
    ButtonText: {
        color: '#fff',
        fontWeight: 'bold',
    },
});