// Data models
export interface PatientCase {
  id: string
  title: string
  description: string
  patientAge: number
  patientGender: string
  chief_complaint: string
  history_of_present_illness: string
  symptoms: string[]
  vital_signs: {
    temperature: number
    blood_pressure: string
    heart_rate: number
    respiratory_rate: number
  }
  physical_examination: string
  differential_diagnosis: string[]
  correct_diagnosis: string
  difficulty_level: 'easy' | 'medium' | 'hard'
  category: string
}

export interface UserResponse {
  case_id: string
  diagnosis: string
  reasoning: string
  timestamp: Date
  score: number
}

export interface FeedbackResponse {
  is_correct: boolean
  score: number
  explanation: string
  hints: string[]
  correct_diagnosis: string
}

export interface CaseSession {
  session_id: string
  user_id: string
  case_id: string
  start_time: Date
  end_time?: Date
  responses: UserResponse[]
  final_score: number
  completed: boolean
}
