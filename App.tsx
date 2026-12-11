import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Mi agendita</Text>
      <Text>Mateo Ladino</Text>
      <Button
        title="Clases"
        onPress={() => Alert.alert('Clases', 'Consulta tus próximas clases del día')}
      />
      <Button
        title="Actividades"
        onPress={() => Alert.alert('Actividades', 'Revisa tus tareas pednientes')}
      />
      <Button
        title="Recordatorios"
        onPress={() => Alert.alert('Recordatorios', 'Mira fechas importantes')}
      />
    </View>
  );
}
