import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Toca el botón para ver el mensaje de bienvenida</Text>
      <Button
        title="ENTRAR"
        onPress={() => Alert.alert('¡Qué tal!', 'Listo para practicar React Native')}
      />
    </View>
  );
}
