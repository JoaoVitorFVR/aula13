import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Dimensions } from 'react-native';
import { Accelerometer } from 'expo-sensors';

// Captura as dimensões da tela para criar os limites
const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const BALL_SIZE = 50;
const SPEED_MULTIPLIER = 15; // Ajuste para deixar a bolinha mais rápida ou devagar

export default function App() {
  // Inicializa a bolinha no centro da tela
  const [position, setPosition] = useState({
    x: SCREEN_WIDTH / 2 - BALL_SIZE / 2,
    y: SCREEN_HEIGHT / 2 - BALL_SIZE / 2,
  });

  useEffect(() => {
    // 2. Atualização: Define um intervalo rápido (16ms = ~60fps) para um movimento suave [cite: 15]
    Accelerometer.setUpdateInterval(16);

    // 1. Ativação: Inscreve o listener para receber os dados [cite: 14]
    const subscription = Accelerometer.addListener(({ x, y }) => {
      setPosition((prevPosition) => {
        // Multiplicamos o valor de X e Y pelo fator de velocidade
        // Emulando a gravidade: x positivo vai para a direita, y positivo vai para baixo na tela
        let newX = prevPosition.x - x * SPEED_MULTIPLIER;
        let newY = prevPosition.y + y * SPEED_MULTIPLIER; // Invertido para a física parecer natural

        // Delimitando as bordas da tela para a bolinha não sumir
        const maxX = SCREEN_WIDTH - BALL_SIZE;
        const maxY = SCREEN_HEIGHT - BALL_SIZE;

        // Mantém o valor entre 0 e o tamanho máximo da tela
        newX = Math.max(0, Math.min(newX, maxX));
        newY = Math.max(0, Math.min(newY, maxY));

        return { x: newX, y: newY };
      });
    });

    // 3. Limpeza: Remove o listener quando o componente for desmontado [cite: 16]
    return () => subscription.remove();
  }, []);

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.ball,
          {
            left: position.x,
            top: position.y,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1E1E1E',
  },
  ball: {
    position: 'absolute',
    width: BALL_SIZE,
    height: BALL_SIZE,
    borderRadius: BALL_SIZE / 2,
    backgroundColor: '#00E676', // Cor verde chamativa
    // Adiciona uma leve sombra para dar profundidade
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.8,
    shadowRadius: 2,
    elevation: 5,
  },
});