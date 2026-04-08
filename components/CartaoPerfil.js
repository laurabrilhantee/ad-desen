//Ana Julia e Rafael B.

import React from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function CartaoPerfil({ nome, profissao, cidade, email }) {
  function handleEnviarEmail() {
    Alert.alert('Aviso', `E-mail enviado para: ${email}`);
  }

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.nome}>{nome.toUpperCase()}</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>PERFIL</Text>
        </View>
      </View>

      <Text style={styles.profissao}>{profissao}</Text>
      <Text style={styles.cidade}>{cidade}</Text>
      <Text style={styles.email}>{email}</Text>

      <TouchableOpacity style={styles.botao} onPress={handleEnviarEmail}>
        <Text style={styles.botaoTexto}>Enviar E-mail</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '86%',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 22,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.18,
    shadowRadius: 8,
    elevation: 6,
    borderWidth: 1,
    borderColor: '#EEE7FF',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  nome: {
    fontSize: 24,
    fontWeight: '800',
    color: '#2E1065',
  },
  badge: {
    backgroundColor: '#EDE9FE',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#5B21B6',
  },
  profissao: {
    fontSize: 18,
    color: '#4C1D95',
    marginBottom: 4,
  },
  cidade: {
    fontSize: 16,
    color: '#6D28D9',
    marginBottom: 4,
  },
  email: {
    fontSize: 15,
    color: '#7C3AED',
    marginBottom: 18,
  },
  botao: {
    backgroundColor: '#6D28D9',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  botaoTexto: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
});
