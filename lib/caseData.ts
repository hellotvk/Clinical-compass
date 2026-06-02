// نمونه داده‌های حالات بیماران
export const sampleCases = [
  {
    id: '1',
    title: 'مورد 1: درد قفسه سینه',
    description: 'بیمار 55 ساله با درد قفسه سینه',
    patientAge: 55,
    patientGender: 'مرد',
    chief_complaint: 'درد فشاری قفسه سینه برای 2 ساعت',
    history_of_present_illness: 'بیمار بدون هشدار دچار درد فشاری در پشت استرن شد. درد به آرام و شانه انتشار می‌یابد.',
    symptoms: ['درد فشاری', 'تنگی نفس', 'تعریق'],
    vital_signs: {
      temperature: 37.2,
      blood_pressure: '150/95',
      heart_rate: 95,
      respiratory_rate: 18
    },
    physical_examination: 'بیمار بی‌قراری نشان می‌دهد، S1 و S2 طبیعی هستند، بدون کراک یا وز.',
    differential_diagnosis: ['حمله قلبی', 'آنژین', 'تنش عضلی', 'ریفلاکس'],
    correct_diagnosis: 'حمله قلبی',
    difficulty_level: 'hard',
    category: 'Cardiology'
  },
  {
    id: '2',
    title: 'مورد 2: تب و سرفه',
    description: 'بیمار 35 ساله با تب و سرفه',
    patientAge: 35,
    patientGender: 'زن',
    chief_complaint: 'تب و سرفه برای 3 روز',
    history_of_present_illness: 'بیمار 3 روز است که تب دارد و سرفه خشک شروع کرده است. در محل کار افراد مریض وجود دارد.',
    symptoms: ['تب 38.5', 'سرفه خشک', 'خستگی'],
    vital_signs: {
      temperature: 38.5,
      blood_pressure: '120/80',
      heart_rate: 88,
      respiratory_rate: 20
    },
    physical_examination: 'وز بدون کراک، درمان‌شدنی درجه 2، لمفاده‌های تورم‌کرده.',
    differential_diagnosis: ['آنفلوآنزا', 'سرماخوردگی', 'برونشیت', 'ذات‌الریه'],
    correct_diagnosis: 'آنفلوآنزا',
    difficulty_level: 'medium',
    category: 'Respiratory'
  },
  {
    id: '3',
    title: 'مورد 3: درد شکم',
    description: 'کودک 8 ساله با درد شکم',
    patientAge: 8,
    patientGender: 'پسر',
    chief_complaint: 'درد در اطراف ناف',
    history_of_present_illness: 'درد شروع شده است 6 ساعت پیش و کم‌رنگ‌شدن ناپذیر است. تهوع و استفراغ 2 بار.',
    symptoms: ['درد شدید', 'تهوع', 'استفراغ'],
    vital_signs: {
      temperature: 37.8,
      blood_pressure: '110/70',
      heart_rate: 102,
      respiratory_rate: 22
    },
    physical_examination: 'درد فشاری در ربع سفلی راست، علائم حفاظتی مثبت.',
    differential_diagnosis: ['آپاندیسیت', 'گاستروانتریت', 'فتق', 'التهاب لگن'],
    correct_diagnosis: 'آپاندیسیت',
    difficulty_level: 'easy',
    category: 'Pediatrics'
  }
]
