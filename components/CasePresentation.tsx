'use client'

interface CasePresentationProps {
  onStart: () => void
}

const mockCase = {
  title: "نارسایی حاد قلبی",
  description: "مرد ۶۵ ساله با نفس کوتاه شدید، درد قفسه سینه، و ضعف عمومی به اورژانس مراجعه کرده است.",
  vitals: {
    heartRate: "125 bpm",
    bloodPressure: "95/60 mmHg",
    oxygenSaturation: "88% (با اکسیژن)",
    temperature: "37.2°C",
    respiratoryRate: "28 breaths/min"
  },
  physicalExam: {
    lungs: "راله‌های ریل‌های نم در قاعده‌های ریه",
    heart: "تپش سریع، صوت سوم قلب شنیده می‌شود",
    extremities: "تورم ملخ‌ها",
    jugularVein: "دیستانسیون ورید گردن"
  },
  labs: {
    troponin: "0.08 ng/mL (elevated)",
    bnp: "450 pg/mL (elevated)",
    hemoglobin: "13.5 g/dL"
  }
}

export default function CasePresentation({ onStart }: CasePresentationProps) {
  return (
    <div className="card">
      <h1>📋 {mockCase.title}</h1>
      <p style={{ marginBottom: '20px', fontSize: '18px', color: '#555' }}>
        {mockCase.description}
      </p>

      <h2 style={{ marginTop: '30px', marginBottom: '15px' }}>🩺 علائم حیاتی:</h2>
      <div style={{ background: '#f5f5f5', padding: '15px', borderRadius: '8px', marginBottom: '20px' }}>
        <p>💓 ضربان قلب: <strong>{mockCase.vitals.heartRate}</strong></p>
        <p>🩸 فشار خون: <strong>{mockCase.vitals.bloodPressure}</strong></p>
        <p>🫁 اکسیژن: <strong>{mockCase.vitals.oxygenSaturation}</strong></p>
        <p>🌡️ دما: <strong>{mockCase.vitals.temperature}</strong></p>
        <p>🫁 تنفس: <strong>{mockCase.vitals.respiratoryRate}</strong></p>
      </div>

      <h2 style={{ marginTop: '20px', marginBottom: '15px' }}>🔍 معاینه فیزیکی:</h2>
      <div style={{ background: '#f5f5f5', padding: '15px', borderRadius: '8px', marginBottom: '20px' }}>
        <p>🫁 <strong>ریه:</strong> {mockCase.physicalExam.lungs}</p>
        <p>❤️ <strong>قلب:</strong> {mockCase.physicalExam.heart}</p>
        <p>🦵 <strong>اطراف:</strong> {mockCase.physicalExam.extremities}</p>
        <p>👤 <strong>ورید گردن:</strong> {mockCase.physicalExam.jugularVein}</p>
      </div>

      <h2 style={{ marginTop: '20px', marginBottom: '15px' }}>🔬 نتایج آزمایشات:</h2>
      <div style={{ background: '#f5f5f5', padding: '15px', borderRadius: '8px', marginBottom: '20px' }}>
        <p>🫀 <strong>Troponin:</strong> {mockCase.labs.troponin}</p>
        <p>💓 <strong>BNP:</strong> {mockCase.labs.bnp}</p>
        <p>🩸 <strong>Hemoglobin:</strong> {mockCase.labs.hemoglobin}</p>
      </div>

      <button onClick={onStart} className="button button-primary" style={{ width: '100%' }}>
        شروع تشخیص و درمان
      </button>
    </div>
  )
}
