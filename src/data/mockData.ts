import { QuizQuestion } from '@/types';

export const sampleQuizQuestions: QuizQuestion[] = [
  { id: 'quiz-1', question: 'What is the powerhouse of the cell?', options: ['Nucleus', 'Mitochondria', 'Ribosome', 'Golgi body'], correctIndex: 1, explanation: 'Mitochondria are organelles that generate ATP, the cell\'s energy currency.' },
  { id: 'quiz-2', question: 'What does DNA stand for?', options: ['Deoxyribonucleic Acid', 'Dynamic Nuclear Assembly', 'Dual Nitrogen Arrangement', 'Direct Nucleotide Acid'], correctIndex: 0, explanation: 'DNA stands for Deoxyribonucleic Acid - it carries genetic instructions.' },
  { id: 'quiz-3', question: 'Newton\'s Second Law states:', options: ['F = mv', 'F = ma', 'E = mc²', 'v = at'], correctIndex: 1, explanation: 'Force equals mass times acceleration (F = ma).' },
];

