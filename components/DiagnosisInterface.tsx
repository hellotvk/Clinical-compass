'use client'

import { useState } from 'react'
import AIHint from './AIHint'

interface DiagnosisInterfaceProps {
  onSubmit: (diagnosis: string, treatment: string) => void
}

const hintKeywords = {
  'نارسایی': 'فشل پمپ قلب و عدم توانایی آن در تامین نیاز بافت‌ها به خون است',
  'ادم': 'تجمع سیال در بافت‌های بدن',
  'راله': 'صوتی در ریه‌ها که نشان‌دهنده سیال در داخل ریه است',
  'BNP': 'نشانگر بیولوژیکی که در نارسایی قلب افزایش می‌یابد',
  'troponin': 'پروتئین قلبی که در اینفارکتوس میوکارد افزایش می‌یابد'
}

export default function DiagnosisInterface({ onSubmit }: DiagnosisInterfaceProps) {
  const [diagnosis, setDiagnosis] = useState('')
  const [treatment, setTreatment] = useState('')
  const [selectedWord, setSelectedWord] = useState<string | null>(null)

  const handleWordClick = (word: string) => {
    setSelectedWord(word)
  }

  const handleSubmit = () => {
    if (diagnosis.trim() && treatment.trim()) {
      onSubmit(diagnosis, treatment)
    }
  }

  return (
    <div>
      <div className="card">
        <h1>🎯 تشخیص و درمان</h1>
        
        <h3 style={{ marginTop: '20px', marginBottom: '10px' }}>تشخیص اولیه:</h3>
        <textarea
          value={diagnosis}
          onChange={(e) => setDiagnosis(e.target.value)}
          placeholder="تشخیص خود را بنویسید (مثلاً: نارسایی حاد قلبی)"
          className="input-field"
          style={{ minHeight: '80px', fontFamily: 'monospace' }}
        />

        <h3 style={{ marginTop: '20px', marginBottom: '10px' }}>طرح درمانی:</h3>
        <textarea
          value={treatment}
          onChange={(e) => setTreatment(e.target.value)}
          placeholder="تجویز درمان (مثلاً: داروهای مورفین، دیورتیک، و..)"
          className="input-field"
          style={{ minHeight: '100px', fontFamily: 'monospace' }}
        />

        <p style={{ marginTop: '20px', color: '#888', fontSize: '14px' }}>
          💡 بر روی کلمات زیر کلیک کنید برای کمک:
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '20px' }}>
          {Object.keys(hintKeywords).map(keyword => (
            <button
              key={keyword}
              onClick={() => handleWordClick(keyword)}
              style={{
                padding: '8px 12px',
                background: selectedWord === keyword ? '#667eea' : '#e0e0e0',
                color: selectedWord === keyword ? 'white' : '#333',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '14px',
                transition: 'all 0.3s'
              }}
            >
              {keyword}
            </button>
          ))}
        </div>

        {selectedWord && (
          <AIHint keyword={selectedWord} hint={hintKeywords[selectedWord as keyof typeof hintKeywords]} />
        )}

        <button
          onClick={handleSubmit}
          className="button button-primary"
          style={{ width: '100%', marginTop: '20px' }}
        >
          ارسال تشخیص و درمان
        </button>
      </div>
    </div>
  )
}
