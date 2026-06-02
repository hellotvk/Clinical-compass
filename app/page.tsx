'use client'

import { useState } from 'react'
import CasePresentation from '@/components/CasePresentation'
import DiagnosisInterface from '@/components/DiagnosisInterface'
import ConsequenceFeedback from '@/components/ConsequenceFeedback'
import './page.css'

export default function Home() {
  const [stage, setStage] = useState<'login' | 'case' | 'diagnosis' | 'feedback'>('login')
  const [userEmail, setUserEmail] = useState('')
  const [score, setScore] = useState(0)
  const [diagnosis, setDiagnosis] = useState('')
  const [treatment, setTreatment] = useState('')

  const handleLogin = () => {
    if (userEmail.trim()) {
      setStage('case')
    }
  }

  const handleCaseStart = () => {
    setStage('diagnosis')
  }

  const handleDiagnosisSubmit = (diag: string, treat: string) => {
    setDiagnosis(diag)
    setTreatment(treat)
    setStage('feedback')
  }

  const handleRestartCase = () => {
    setScore(0)
    setDiagnosis('')
    setTreatment('')
    setStage('case')
  }

  return (
    <div className="container">
      {stage === 'login' && (
        <div className="card login-card">
          <div className="logo">🏥 Clinical Compass</div>
          <h1>به پلتفرم آموزش پزشکی خوش آمدید</h1>
          <p className="tagline">پایانِ عصرِ حفظ کردن — آغازِ عصرِ استدلالِ بالینی</p>
          
          <input
            type="email"
            placeholder="ایمیل خود را وارد کنید"
            value={userEmail}
            onChange={(e) => setUserEmail(e.target.value)}
            className="input-field"
          />
          
          <button onClick={handleLogin} className="button button-primary">
            شروع کنید
          </button>
        </div>
      )}

      {stage === 'case' && (
        <>
          <CasePresentation onStart={handleCaseStart} />
        </>
      )}

      {stage === 'diagnosis' && (
        <>
          <DiagnosisInterface onSubmit={handleDiagnosisSubmit} />
        </>
      )}

      {stage === 'feedback' && (
        <>
          <ConsequenceFeedback
            diagnosis={diagnosis}
            treatment={treatment}
            onRestart={handleRestartCase}
            setScore={setScore}
          />
        </>
      )}
    </div>
  )
}
