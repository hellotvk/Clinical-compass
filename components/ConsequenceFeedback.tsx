'use client'

import { useEffect, useState } from 'react'

interface ConsequenceFeedbackProps {
  diagnosis: string
  treatment: string
  onRestart: () => void
  setScore: (score: number) => void
}

const evaluateDiagnosis = (diagnosis: string, treatment: string) => {
  let score = 0
  let feedback = []
  let consequences = []

  // تشخیص
  if (diagnosis.includes('نارسایی') && diagnosis.includes('قلبی')) {
    score += 50
    feedback.push('✅ تشخیص صحیح: نارسایی قلبی تشخیص داده‌اید')
  } else {
    score -= 30
    feedback.push('❌ تشخیص نادرست: بیمار نارسایی حاد قلبی دارد')
  }

  // درمان
  if (treatment.includes('دیورتیک') || treatment.includes('مورفین')) {
    score += 30
    feedback.push('✅ درمان مناسب: دیورتیک و مورفین درست انتخاب شده')
  } else if (treatment.includes('مایع')) {
    score -= 50
    feedback.push('❌ اشتباه خطرناک: مایع‌درمانی در نارسایی قلبی منع است!')
    consequences.push('⚠️ عاقبت: بیمار ۲۴ ساعت بعد ادم ریه پیدا کرد و وضعیتش بحرانی شد')
  }

  if (treatment.includes('داروهای') || treatment.includes('ACE')) {
    score += 20
    feedback.push('✅ درمان طولانی‌مدت مناسب: داروهای ACE انتخاب‌شده')
  }

  return { score, feedback, consequences }
}

export default function ConsequenceFeedback({
  diagnosis,
  treatment,
  onRestart,
  setScore
}: ConsequenceFeedbackProps) {
  const [evaluation, setEvaluation] = useState<any>(null)

  useEffect(() => {
    const result = evaluateDiagnosis(diagnosis, treatment)
    setEvaluation(result)
    setScore(result.score)
  }, [diagnosis, treatment, setScore])

  if (!evaluation) return null

  return (
    <div>
      <div className="card">
        <h1>📊 بازخورد و نتایج</h1>

        <div className="score">امتیاز نهایی: {Math.max(0, evaluation.score)}/100</div>

        <h2 style={{ marginTop: '30px', marginBottom: '15px' }}>📋 ارزیابی:</h2>
        {evaluation.feedback.map((item: string, idx: number) => (
          <div
            key={idx}
            className={item.includes('✅') ? 'feedback-positive' : 'feedback-negative'}
          >
            {item}
          </div>
        ))}

        {evaluation.consequences.length > 0 && (
          <>
            <h2 style={{ marginTop: '20px', marginBottom: '15px', color: '#c62828' }}>⚠️ عواقب:</h2>
            {evaluation.consequences.map((consequence: string, idx: number) => (
              <div key={idx} className="feedback-negative">
                {consequence}
              </div>
            ))}
          </>
        )}

        <h2 style={{ marginTop: '30px', marginBottom: '15px' }}>🎓 نکات یادگیری:</h2>
        <div style={{ background: '#fff3e0', padding: '15px', borderRadius: '8px', marginBottom: '20px' }}>
          <p>• در نارسایی قلبی حاد، کاهش بار سیال مهم است</p>
          <p>• مایع‌درمانی اگر بی‌دقت باشد، ادم ریه ایجاد می‌کند</p>
          <p>• دیورتیک‌ها و مورفین درمان اول‌خط هستند</p>
          <p>• BNP و troponin مهم برای تشخیص هستند</p>
        </div>

        <button onClick={onRestart} className="button button-primary" style={{ width: '100%' }}>
          🔄 مورد جدید شروع کنید
        </button>
      </div>
    </div>
  )
}
