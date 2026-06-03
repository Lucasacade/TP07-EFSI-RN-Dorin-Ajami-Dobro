import React, { useState } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Alert,
  Image
} from 'react-native';

export default function App() {
  const [usuario, setUsuario] = useState('');
  const [password, setPassword] = useState('');

  const login = () => {
    const usuarioCorrecto = 'DDA@gmail.com';
    const passwordCorrecta = '777';

    if (
      usuario === usuarioCorrecto &&
      password === passwordCorrecta
    ) {
      Alert.alert('Éxito', 'Login correcto');
    } else {
      Alert.alert(
        'Error',
        'Usuario o contraseña incorrectos, vuelva a intentar'
      );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>
          Login App (Dorin, Dobro, Ajami)
        </Text>
      </View>

      <View style={styles.formulario}>
        <TextInput
          style={styles.input}
          placeholder="Usuario"
          value={usuario}
          onChangeText={setUsuario}
        />

        <TextInput
          style={styles.input}
          placeholder="Contraseña"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity
          style={styles.boton}
          onPress={login}
        >
          <Text style={styles.textoBoton}>
            INGRESAR
          </Text>
        </TouchableOpacity>

        <Text style={styles.link}>
          ¿Olvidaste la clave?
        </Text>

        <Text style={styles.link}>
          Crear Cuenta
        </Text>
      </View>

      <Image
        source={{
          uri: 'https://upload.wikimedia.org/wikipedia/commons/c/ce/Coca-Cola_logo.svg'
        }}
        style={styles.logo}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2'
  },

  header: {
    backgroundColor: '#7d4cff',
    paddingTop: 15,
    paddingBottom: 15,
    alignItems: 'center'
  },

  headerText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16
  },

  formulario: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 30
  },

  input: {
    borderWidth: 1,
    borderColor: '#7d4cff',
    borderRadius: 5,
    backgroundColor: '#fff',
    padding: 12,
    marginBottom: 10
  },

  boton: {
    backgroundColor: '#7d4cff',
    padding: 15,
    borderRadius: 5,
    marginTop: 10
  },

  textoBoton: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold'
  },

  link: {
    textAlign: 'center',
    marginTop: 15,
    color: '#000'
  },

  logo: {
    width: 170,
    height: 80,
    resizeMode: 'contain',
    alignSelf: 'center',
    marginBottom: 20
  }
});