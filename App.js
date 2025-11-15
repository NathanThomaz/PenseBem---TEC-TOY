import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { useState } from 'react';
import ProgramSelection from './components/ProgramSelection';
import QuizScreen from './components/QuizScreen';

export default function App() {
  const [selectedProgram, setSelectedProgram] = useState(null);

  const handleProgramSelect = (programCode) => {
    setSelectedProgram(programCode);
  };

  const handleBackToMenu = () => {
    setSelectedProgram(null);
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      {selectedProgram === null ? (
        <ProgramSelection onSelectProgram={handleProgramSelect} />
      ) : (
        <QuizScreen 
          programCode={selectedProgram} 
          onBackToMenu={handleBackToMenu}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
});
