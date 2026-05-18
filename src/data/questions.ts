
export interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswer: number; // 0 for A, 1 for B, 2 for C, 3 for D
  type?: 'numerical' | 'conceptual';
}

export const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "¿Cuál mecanismo de transferencia de calor ocurre principalmente en sólidos por contacto directo?",
    options: ["Conducción", "Convección", "Radiación", "Evaporación"],
    correctAnswer: 0,
    type: 'conceptual'
  },
  {
    id: 2,
    text: "¿Cuál mecanismo de transferencia de calor puede ocurrir en el vacío?",
    options: ["Conducción", "Convección", "Radiación", "Condensación"],
    correctAnswer: 2,
    type: 'conceptual'
  },
  {
    id: 3,
    text: "¿Cuál mecanismo ocurre por movimiento de líquidos o gases?",
    options: ["Conducción", "Convección", "Radiación", "Fusión"],
    correctAnswer: 1,
    type: 'conceptual'
  },
  {
    id: 4,
    text: "Una cuchara metálica se calienta dentro de una taza de café. ¿Qué mecanismo predomina?",
    options: ["Radiación", "Conducción", "Convección", "Sublimación"],
    correctAnswer: 1,
    type: 'conceptual'
  },
  {
    id: 5,
    text: "El Sol calienta la Tierra principalmente por:",
    options: ["Conducción", "Convección", "Radiación", "Contacto directo"],
    correctAnswer: 2,
    type: 'conceptual'
  },
  {
    id: 6,
    text: "Fórmula del calor sensible:",
    options: ["Q = m·L", "Q = m·c·ΔT", "Q = F·d", "Q = P·t"],
    correctAnswer: 1,
    type: 'conceptual'
  },
  {
    id: 7,
    text: "Fórmula del calor latente:",
    options: ["Q = m·L", "Q = m·c·ΔT", "Q = V·I", "Q = ρ·V"],
    correctAnswer: 0,
    type: 'conceptual'
  },
  {
    id: 8,
    text: "Si 100 g de agua aumentan su temperatura de 20 °C a 30 °C, usando c = 4.18 J/g°C, ¿cuánto calor absorbe?",
    options: ["418 J", "4180 J", "41.8 J", "8360 J"],
    correctAnswer: 1,
    type: 'numerical'
  },
  {
    id: 9,
    text: "Si 50 g de aluminio cambian de 25 °C a 75 °C, usando c = 0.90 J/g°C, ¿cuánto calor absorben?",
    options: ["2250 J", "450 J", "1250 J", "9000 J"],
    correctAnswer: 0,
    type: 'numerical'
  },
  {
    id: 10,
    text: "Si 200 g de agua bajan de 80 °C a 60 °C, c = 4.18 J/g°C, ¿cuánto calor pierden?",
    options: ["16720 J", "836 J", "4180 J", "20000 J"],
    correctAnswer: 0,
    type: 'numerical'
  },
  {
    id: 11,
    text: "¿Qué representa ΔT?",
    options: ["La masa", "El calor latente", "El cambio de temperatura", "La presión"],
    correctAnswer: 2,
    type: 'conceptual'
  },
  {
    id: 12,
    text: "¿Qué material suele tener mayor conductividad térmica?",
    options: ["Plástico", "Madera", "Cobre", "Aire"],
    correctAnswer: 2,
    type: 'conceptual'
  },
  {
    id: 13,
    text: "¿Por qué el metal se siente más frío que el plástico?",
    options: ["Porque siempre está congelado", "Porque absorbe calor de la mano más rápido", "Porque no conduce calor", "Porque tiene menos masa"],
    correctAnswer: 1,
    type: 'conceptual'
  },
  {
    id: 14,
    text: "En equilibrio térmico, dos cuerpos tienen:",
    options: ["Diferente masa", "Igual temperatura", "Diferente energía siempre", "Cero calor total"],
    correctAnswer: 1,
    type: 'conceptual'
  },
  {
    id: 15,
    text: "En un equilibrio térmico ideal:",
    options: ["Calor ganado = calor perdido", "Masa ganada = masa perdida", "Temperatura ganada = masa perdida", "Presión ganada = volumen perdido"],
    correctAnswer: 0,
    type: 'conceptual'
  },
  {
    id: 16,
    text: "Si 20 g de hielo se funden y Lf = 334 J/g, ¿cuánto calor absorbe?",
    options: ["6680 J", "334 J", "3140 J", "16700 J"],
    correctAnswer: 0,
    type: 'numerical'
  },
  {
    id: 17,
    text: "Si 10 g de agua se evaporan y Lv = 2260 J/g, ¿cuánto calor absorben?",
    options: ["226 J", "2260 J", "22600 J", "45200 J"],
    correctAnswer: 2,
    type: 'numerical'
  },
  {
    id: 18,
    text: "¿Qué ocurre durante un cambio de estado?",
    options: ["Siempre aumenta la temperatura", "La temperatura permanece constante mientras cambia de estado", "La masa desaparece", "No se transfiere energía"],
    correctAnswer: 1,
    type: 'conceptual'
  },
  {
    id: 19,
    text: "Un ventilador moviendo aire caliente es ejemplo de:",
    options: ["Conducción", "Convección forzada", "Radiación solar", "Fusión"],
    correctAnswer: 1,
    type: 'conceptual'
  },
  {
    id: 20,
    text: "¿Por qué un termo puede conservar la temperatura?",
    options: ["Porque evita completamente la energía", "Porque reduce conducción, convección y radiación", "Porque siempre enfría los líquidos", "Porque aumenta la conductividad"],
    correctAnswer: 1,
    type: 'conceptual'
  }
];
