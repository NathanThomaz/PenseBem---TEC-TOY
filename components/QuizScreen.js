import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from 'react-native';

// Importar todos os programas
import programa1 from '../data/programa1.json';
import programa2 from '../data/programa2.json';
import programa3 from '../data/programa3.json';
import programa4 from '../data/programa4.json';
import programa5 from '../data/programa5.json';
import programa6 from '../data/programa6.json';

const QuizScreen = ({ programCode, onBackToMenu }) => {
  const [questionsData, setQuestionsData] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [attempts, setAttempts] = useState(0);
  const [totalScore, setTotalScore] = useState(0);
  const [isQuizFinished, setIsQuizFinished] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [showFeedback, setShowFeedback] = useState(false);

  // Carregar as questões do programa selecionado
  useEffect(() => {
    const programas = {
      1: programa1,
      2: programa2,
      3: programa3,
      4: programa4,
      5: programa5,
      6: programa6,
    };
    
    setQuestionsData(programas[programCode] || []);
  }, [programCode]);

  if (questionsData.length === 0) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Carregando questões...</Text>
      </View>
    );
  }

  const currentQuestion = questionsData[currentQuestionIndex];
  const optionLetters = ['A', 'B', 'C', 'D'];
  const optionColors = ['#FF0000', '#FFFF00', '#0000FF', '#008000'];

  const handleAnswerSelect = (letter) => {
    setSelectedAnswer(letter);
    
    if (letter === currentQuestion.answer) {
      // Resposta correta
      let points = 0;
      if (attempts === 0) points = 3;
      else if (attempts === 1) points = 2;
      else if (attempts === 2) points = 1;

      setTotalScore(totalScore + points);
      setFeedback(`CORRETO`);
      setShowFeedback(true);

      setTimeout(() => {
        moveToNextQuestion();
      }, 2000);
    } else {
      // Resposta incorreta
      if (attempts < 2) {
        setAttempts(attempts + 1);
        setFeedback(`INCORRETO`);
        setShowFeedback(true);
        setSelectedAnswer(null);
        
        setTimeout(() => {
          setShowFeedback(false);
        }, 3000);
      } else {
        // Última tentativa errada
        const correctOption = currentQuestion.options[optionLetters.indexOf(currentQuestion.answer)];
        setFeedback(`INCORRETO`);
        setShowFeedback(true);
        
        setTimeout(() => {
          moveToNextQuestion();
        }, 3000);
      }
    }
  };

  const moveToNextQuestion = () => {
    setSelectedAnswer(null);
    setAttempts(0);
    setFeedback('');
    setShowFeedback(false);

    if (currentQuestionIndex < questionsData.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setIsQuizFinished(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setAttempts(0);
    setTotalScore(0);
    setIsQuizFinished(false);
    setFeedback('');
    setShowFeedback(false);
  };

  const handleBackToMenu = () => {
    if (onBackToMenu) {
      onBackToMenu();
    }
  };

  if (isQuizFinished) {
    const maxScore = questionsData.length * 3;
    const percentage = ((totalScore / maxScore) * 100).toFixed(1);

    return (
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.resultContainer}>
          <Text style={styles.resultTitle}>🎉 Quiz Finalizado! 🎉</Text>
          <View style={styles.scoreBox}>
            <Text style={styles.scoreText}>Pontuação Final</Text>
            <Text style={styles.scoreNumber}>{totalScore}</Text>
            <Text style={styles.scoreMax}>de {maxScore} pontos possíveis</Text>
            <Text style={styles.percentage}>{percentage}%</Text>
          </View>

          <View style={styles.statsContainer}>
            <Text style={styles.statsText}>
              Total de perguntas: {questionsData.length}
            </Text>
            <Text style={styles.statsText}>
              Média por pergunta: {(totalScore / questionsData.length).toFixed(1)} pontos
            </Text>
          </View>

          <TouchableOpacity style={styles.restartButton} onPress={restartQuiz}>
            <Text style={styles.buttonText}>Reiniciar Programa</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.restartButton, { backgroundColor: '#2c3e50', marginTop: 15 }]} 
            onPress={handleBackToMenu}
          >
            <Text style={styles.buttonText}>Voltar ao Menu</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Botão Voltar */}
        <TouchableOpacity style={styles.backButton} onPress={handleBackToMenu}>
          <Text style={styles.backButtonText}>← Voltar ao Menu</Text>
        </TouchableOpacity>

        {/* Header com logo */}
        <View style={styles.logoContainer}>
          <Text style={styles.logoText}>TEC TOY</Text>
          <Text style={styles.programCodeText}>Programa {programCode}</Text>
        </View>

      {/* Número da pergunta */}
      <View style={styles.questionNumberContainer}>
        <Text style={styles.questionNumberText}>
          {String(currentQuestionIndex + 1).padStart(3, '0')}→{currentQuestionIndex + 1 === questionsData.length ? 'FIM' : String(currentQuestionIndex + 2).padStart(1, '0')}:
        </Text>
      </View>

      {/* Tentativa */}
      <View style={styles.attemptsContainer}>
        <Text style={styles.attemptsText}>
          Tentativa {attempts + 1} de 3
        </Text>
      </View>

      {/* Pergunta */}
      <View style={styles.questionContainer}>
        <Text style={styles.questionText}>{currentQuestion.question}</Text>
      </View>

      {/* Botões de resposta */}
      <View style={styles.optionsContainer}>
        <View style={styles.optionsRow}>
          <TouchableOpacity
            style={[styles.optionButton, { backgroundColor: optionColors[0] }]}
            onPress={() => handleAnswerSelect('A')}
          >
            <Text style={styles.optionLetter}>A</Text>
            <Text style={styles.optionText}>{currentQuestion.options[0]}</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.optionButton, { backgroundColor: optionColors[1] }]}
            onPress={() => handleAnswerSelect('B')}
          >
            <Text style={styles.optionLetter}>B</Text>
            <Text style={styles.optionText}>{currentQuestion.options[1]}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.optionsRow}>
          <TouchableOpacity
            style={[styles.optionButton, { backgroundColor: optionColors[2] }]}
            onPress={() => handleAnswerSelect('C')}
          >
            <Text style={styles.optionLetter}>C</Text>
            <Text style={styles.optionText}>{currentQuestion.options[2]}</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.optionButton, { backgroundColor: optionColors[3] }]}
            onPress={() => handleAnswerSelect('D')}
          >
            <Text style={styles.optionLetter}>D</Text>
            <Text style={styles.optionText}>{currentQuestion.options[3]}</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Feedback */}
      {showFeedback && (
        <View style={styles.feedbackContainer}>
          <Text style={[
            styles.feedbackText,
            feedback === 'CORRETO' ? styles.feedbackCorrect : styles.feedbackIncorrect
          ]}>
            {feedback}
          </Text>
        </View>
      )}

      {/* Botão reiniciar */}
      <TouchableOpacity style={styles.resetButton} onPress={restartQuiz}>
        <Text style={styles.resetButtonText}>Reiniciar Jogo</Text>
      </TouchableOpacity>

      {/* Pontuação */}
        <View style={styles.scoreFooter}>
          <Text style={styles.scoreFooterText}>
            Pontos: {totalScore} | Pergunta {currentQuestionIndex + 1}/{questionsData.length}
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  loadingText: {
    fontSize: 18,
    color: '#2c3e50',
    fontWeight: '600',
  },
  backButton: {
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginLeft: 15,
    marginTop: 10,
    marginBottom: 8,
    minHeight: 50,
    justifyContent: 'center',
  },
  backButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  programCodeText: {
    fontSize: 18,
    color: '#fff',
    marginTop: 5,
    fontWeight: '600',
  },
  container: {
    flex: 1,
    backgroundColor: '#E8E4C0',
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 20,
  },
  logoContainer: {
    backgroundColor: '#E8E4C0',
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 5,
  },
  logoText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FF0000',
    textShadowColor: '#FFD700',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 1,
    letterSpacing: 4,
  },
  questionNumberContainer: {
    backgroundColor: '#000000',
    paddingVertical: 12,
    paddingHorizontal: 20,
    marginHorizontal: 15,
    marginTop: 8,
    maxWidth: 600,
    alignSelf: 'center',
    width: '90%',
    alignItems: 'center',
  },
  questionNumberText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FF0000',
    fontFamily: 'monospace',
  },
  feedbackContainer: {
    backgroundColor: '#A9A9A9',
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 15,
    marginTop: 10,
    marginBottom: 5,
    maxWidth: 500,
    alignSelf: 'center',
    width: '90%',
    minHeight: 45,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#000',
  },
  feedbackText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  feedbackCorrect: {
    color: '#006400',
  },
  feedbackIncorrect: {
    color: '#FF0000',
  },
  attemptsContainer: {
    backgroundColor: '#000000',
    paddingVertical: 8,
    alignItems: 'center',
    marginHorizontal: 15,
    marginTop: 6,
    maxWidth: 600,
    alignSelf: 'center',
    width: '90%',
  },
  attemptsText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  questionContainer: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 15,
    marginTop: 6,
    marginBottom: 6,
    padding: 12,
    borderRadius: 8,
    minHeight: 60,
    maxWidth: 600,
    alignSelf: 'center',
    width: '90%',
    justifyContent: 'center',
  },
  questionText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    textAlign: 'center',
    lineHeight: 22,
  },
  feedbackContainer: {
    marginHorizontal: 2,
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
  },
  feedbackSuccess: {
    backgroundColor: '#C8E6C9',
  },
  feedbackError: {
    backgroundColor: '#FFCDD2',
  },
  feedbackText: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
    color: '#000',
  },
  optionsContainer: {
    paddingHorizontal: 15,
    paddingTop: 5,
    maxWidth: 500,
    alignSelf: 'center',
    width: '90%',
  },
  optionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  optionButton: {
    width: '48%',
    minHeight: 95,
    paddingVertical: 8,
    paddingHorizontal: 6,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    borderWidth: 3,
    borderColor: '#000',
  },
  optionLetter: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textShadowColor: '#000',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 1,
    marginBottom: 5,
  },
  optionText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#000',
    textAlign: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 4,
    maxWidth: '100%',
  },
  resetButton: {
    backgroundColor: '#C0C0C0',
    marginHorizontal: 15,
    marginTop: 2,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#000',
    maxWidth: 500,
    alignSelf: 'center',
    width: '90%',
  },
  resetButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
  },
  scoreFooter: {
    paddingVertical: 10,
    alignItems: 'center',
  },
  scoreFooterText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  resultContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  resultTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#4CAF50',
  },
  scoreBox: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
    marginBottom: 30,
    borderWidth: 3,
    borderColor: '#000',
  },
  scoreText: {
    fontSize: 18,
    color: '#666',
    marginBottom: 10,
  },
  scoreNumber: {
    fontSize: 72,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  scoreMax: {
    fontSize: 16,
    color: '#999',
    marginTop: 5,
  },
  percentage: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FF9800',
    marginTop: 15,
  },
  statsContainer: {
    backgroundColor: '#E8F5E9',
    borderRadius: 10,
    padding: 20,
    marginBottom: 30,
    borderWidth: 2,
    borderColor: '#000',
  },
  statsText: {
    fontSize: 16,
    color: '#333',
    marginVertical: 5,
    textAlign: 'center',
    fontWeight: '600',
  },
  restartButton: {
    backgroundColor: '#4CAF50',
    padding: 18,
    borderRadius: 10,
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#000',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default QuizScreen;
