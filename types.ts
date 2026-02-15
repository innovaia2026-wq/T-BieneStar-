
export interface UserData {
  fullName: string;
  age: number;
  gender: string;
  weight: number; // kg
  height: number; // cm
  allergies: string;
  medicalConditions: string;
  physicalImpediments: string;
  lifestyle: 'sedentary' | 'active' | 'very-active';
  sleepHours: number;
  dietaryPreference: string;
}

export interface Recommendation {
  category: 'Alimentación' | 'Ejercicio Físico' | 'Bienestar Mental';
  suggestion: string;
  details: string[];
}

export interface WellnessReport {
  bmi: number;
  bmiClassification: string;
  recommendations: Recommendation[];
}
