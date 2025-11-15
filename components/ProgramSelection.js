import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, TextInput, SafeAreaView, KeyboardAvoidingView, Platform } from 'react-native';

const ProgramSelection = ({ onSelectProgram }) => {
  const [selectedProgram, setSelectedProgram] = useState(null);
  const [codeInput, setCodeInput] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const programs = [
    { code: 1, title: 'Toy Story: um marco', accessCode: '111' },
    { code: 2, title: 'O desenho animado', accessCode: '112' },
    { code: 3, title: 'Entra em cena o computador', accessCode: '113' },
    { code: 4, title: 'A hora dos brinquedos', accessCode: '114' },
    { code: 5, title: 'O defensor das galáxias', accessCode: '115' },
    { code: 6, title: 'Programa de Revisão', accessCode: '116' }
  ];

  useEffect(() => {
    const handleKeyPress = (event) => {
      if (event.key === 'Enter' || event.keyCode === 13) {
        event.preventDefault();
        event.stopPropagation();
        handleEnter();
      }
    };

    if (Platform.OS === 'web') {
      window.addEventListener('keydown', handleKeyPress, true);
    }

    return () => {
      if (Platform.OS === 'web') {
        window.removeEventListener('keydown', handleKeyPress, true);
      }
    };
  }, [selectedProgram, codeInput, onSelectProgram]);

  const handleCodeInput = (text) => {
    setCodeInput(text);
    setErrorMessage('');
    if (text.length === 3) {
      const program = programs.find(p => p.accessCode === text);
      if (program) {
        setSelectedProgram(program.code);
      }
    } else {
      setSelectedProgram(null);
    }
  };

  const handleProgramSelect = (code) => {
    setSelectedProgram(code);
    setCodeInput(programs.find(p => p.code === code)?.accessCode || '');
    setErrorMessage('');
  };

  const handleEnter = () => {
    let programToSelect = null;
    
    if (codeInput && codeInput.length === 3) {
      const program = programs.find(p => p.accessCode === codeInput);
      if (program) {
        programToSelect = program.code;
      }
    } else if (selectedProgram) {
      programToSelect = selectedProgram;
    }
    
    if (programToSelect) {
      setErrorMessage('');
      
      if (typeof onSelectProgram === 'function') {
        try {
          onSelectProgram(programToSelect);
        } catch (error) {
          console.error('Erro ao executar onSelectProgram:', error);
        }
      } else {
        setErrorMessage('Erro: onSelectProgram não é uma função');
      }
    } else {
      setErrorMessage('Código inválido!');
      
      setTimeout(() => {
        setErrorMessage('');
      }, 3000);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView contentContainerStyle={styles.container}>
          <View style={styles.header}>
        <Text style={styles.logoText}>TEC TOY</Text>
        <Text style={styles.headerTitle}>PENSE BEM</Text>
        <Text style={styles.headerSubtitle}>Toy Story</Text>
      </View>

      <View style={styles.content}>        
        <Text style={styles.instruction}>
          Para entrar este programa, pressione as teclas{' \n'}na ordem indicada abaixo.
        </Text>

        <Text style={styles.codeInfo}>
          Programa 1 = 111 | Programa 2 = 112 | Programa 3 = 113{'\n'}
          Programa 4 = 114 | Programa 5 = 115 | Programa 6 = 116
        </Text>

        <View style={styles.sequenceContainer}>
          <Text style={styles.sequenceLabel}>
            {selectedProgram ? `Programa ${selectedProgram}` : 'Selecione'}
          </Text>
          
          {/* Título do programa */}
          <View style={styles.keyButton}>
            <Text style={styles.keyText}>
              {selectedProgram 
                ? programs.find(p => p.code === selectedProgram)?.title || 'LIVRO'
                : 'LIVRO'
              }
            </Text>
          </View>

          {/* Números do programa */}
          <View style={styles.numbersGrid}>
            {programs.map((program) => (
              <TouchableOpacity
                key={program.code}
                style={[
                  styles.numberButton,
                  selectedProgram === program.code && styles.numberButtonSelected
                ]}
                onPress={() => handleProgramSelect(program.code)}
              >
                <Text style={[
                  styles.numberText,
                  selectedProgram === program.code && styles.numberTextSelected
                ]}>
                  {program.code}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Ou digite o código */}
          <Text style={styles.orText}>ou digite o código:</Text>
          <TextInput
            style={styles.codeInput}
            value={codeInput}
            onChangeText={handleCodeInput}
            keyboardType="numeric"
            maxLength={3}
            placeholder="111"
            placeholderTextColor="#999"
            onSubmitEditing={handleEnter}
            returnKeyType="go"
          />

          {/* ENTER */}
          <TouchableOpacity 
            style={styles.enterButton}
            onPress={handleEnter}
            activeOpacity={0.7}
          >
            <Text style={styles.enterText}>ENTRAR</Text>
          </TouchableOpacity>

          {/* Mensagem de erro */}
          {errorMessage && (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>{errorMessage}</Text>
            </View>
          )}
        </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#2c3e50',
  },
  keyboardView: {
    flex: 1,
  },
  container: {
    flexGrow: 1,
    backgroundColor: '#87CEEB',
  },
  header: {
    backgroundColor: '#2c3e50',
    padding: 15,
    paddingTop: 25,
    alignItems: 'center',
  },
  logoText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FF0000',
    marginBottom: 5,
    letterSpacing: 2,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 3,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#ecf0f1',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 30,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 10,
    fontFamily: 'serif',
  },
  programTitle: {
    fontSize: 16,
    color: '#000',
    marginBottom: 20,
    textAlign: 'center',
    fontWeight: '600',
  },
  instruction: {
    fontSize: 16,
    color: '#000',
    textAlign: 'center',
    marginBottom: 15,
    fontWeight: '600',
  },
  codeInfo: {
    fontSize: 12,
    color: '#000',
    textAlign: 'center',
    marginBottom: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    padding: 10,
    borderRadius: 8,
    fontWeight: '600',
  },
  sequenceContainer: {
    alignItems: 'center',
    width: '100%',
    maxWidth: 300,
  },
  sequenceLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 15,
  },
  keyButton: {
    backgroundColor: '#fff',
    borderWidth: 3,
    borderColor: '#000',
    paddingVertical: 20,
    paddingHorizontal: 15,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
    marginBottom: 15,
    minHeight: 70,
    justifyContent: 'center',
  },
  keyText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0066CC',
    textAlign: 'center',
  },
  numbersGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 10,
    width: '100%',
    marginBottom: 15,
  },
  numberButton: {
    backgroundColor: '#fff',
    borderWidth: 3,
    borderColor: '#000',
    width: 85,
    height: 75,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
  },
  numberButtonSelected: {
    backgroundColor: '#0066CC',
  },
  numberText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#0066CC',
  },
  numberTextSelected: {
    color: '#fff',
  },
  orText: {
    fontSize: 14,
    color: '#000',
    marginTop: 15,
    marginBottom: 10,
    fontWeight: '600',
    textAlign: 'center',
  },
  codeInput: {
    backgroundColor: '#fff',
    borderWidth: 3,
    borderColor: '#000',
    paddingVertical: 18,
    paddingHorizontal: 20,
    borderRadius: 12,
    fontSize: 28,
    fontWeight: 'bold',
    color: '#0066CC',
    textAlign: 'center',
    width: '100%',
    marginBottom: 15,
  },
  enterButton: {
    backgroundColor: '#4CAF50',
    borderWidth: 3,
    borderColor: '#000',
    paddingVertical: 25,
    paddingHorizontal: 40,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
    marginTop: 5,
  },
  enterButtonDisabled: {
    backgroundColor: '#ccc',
    borderColor: '#999',
  },
  enterText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  errorContainer: {
    backgroundColor: '#FF6B6B',
    borderWidth: 2,
    borderColor: '#C92A2A',
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 8,
    marginTop: 15,
    width: '100%',
  },
  errorText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },
});

export default ProgramSelection;
