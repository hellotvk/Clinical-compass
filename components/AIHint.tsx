'use client'

interface AIHintProps {
  keyword: string
  hint: string
}

export default function AIHint({ keyword, hint }: AIHintProps) {
  return (
    <div style={{
      background: '#e3f2fd',
      border: '2px solid #667eea',
      borderRadius: '8px',
      padding: '15px',
      marginBottom: '15px'
    }}>
      <p style={{ fontSize: '14px', color: '#1976d2', fontWeight: 'bold' }}>🤖 کمک هوشمند برای "{keyword}":</p>
      <p style={{ marginTop: '8px', color: '#333', lineHeight: '1.6' }}>{hint}</p>
    </div>
  )
}
