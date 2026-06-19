export interface Product {
  id: number
  name: string
  genericName: string
  dosage: string
  image: string
  description: string
  shortDescription: string
  price: number
  rxRequired: boolean
  category: string
  activeIngredient: string
  onset: string
  duration: string
  indications: string[]
  contraindications: string[]
  sideEffects: string[]
  color: string
  accentColor: string
}

const products: Array<Product> = [
  {
    id: 1,
    name: 'Sildenafil 50mg',
    genericName: 'Sildenafil Citrate',
    dosage: '50mg',
    image: '/placeholder.png',
    description:
      'Sildenafil Citrate 50mg is an FDA-approved prescription medication indicated for the treatment of erectile dysfunction (ED) in adult men. It works by inhibiting phosphodiesterase type 5 (PDE5), enhancing nitric oxide-mediated relaxation of smooth muscle in the corpus cavernosum, thereby increasing blood flow when combined with sexual stimulation. This is a demonstration product — not for actual purchase or medical use.',
    shortDescription:
      'FDA-approved PDE5 inhibitor for erectile dysfunction. Standard therapeutic dose for most patients. Prescription required.',
    price: 4299,
    rxRequired: true,
    category: 'PDE5 Inhibitor',
    activeIngredient: 'Sildenafil Citrate 50mg',
    onset: '30–60 minutes',
    duration: '4–6 hours',
    indications: ['Erectile Dysfunction (ED)', 'Pulmonary Arterial Hypertension'],
    contraindications: [
      'Concurrent nitrate therapy',
      'Severe cardiovascular disease',
      'Recent stroke or heart attack',
      'Hypersensitivity to sildenafil',
    ],
    sideEffects: ['Headache', 'Flushing', 'Nasal congestion', 'Visual disturbances'],
    color: '#1a56db',
    accentColor: '#3b82f6',
  },
  {
    id: 2,
    name: 'Sildenafil 100mg',
    genericName: 'Sildenafil Citrate',
    dosage: '100mg',
    image: '/placeholder.png',
    description:
      'Sildenafil Citrate 100mg represents the maximum recommended daily dose for erectile dysfunction treatment. This higher concentration is prescribed when the 50mg dose proves insufficient after adequate trials. The same PDE5 inhibitory mechanism applies with enhanced potency. Dosing adjustments may be required for patients with hepatic impairment or concurrent CYP3A4 inhibitor use. This is a demonstration product — not for actual purchase or medical use.',
    shortDescription:
      'Maximum standard dose for erectile dysfunction. Prescribed when 50mg proves insufficient. Consultation required.',
    price: 6499,
    rxRequired: true,
    category: 'PDE5 Inhibitor',
    activeIngredient: 'Sildenafil Citrate 100mg',
    onset: '30–60 minutes',
    duration: '4–8 hours',
    indications: ['Erectile Dysfunction (ED) — insufficient response to 50mg'],
    contraindications: [
      'Concurrent nitrate therapy',
      'Severe cardiovascular disease',
      'Recent stroke or heart attack',
      'Alpha-blocker therapy',
    ],
    sideEffects: ['Headache', 'Flushing', 'Dyspepsia', 'Visual disturbances', 'Hypotension'],
    color: '#7c3aed',
    accentColor: '#a78bfa',
  },
  {
    id: 3,
    name: 'Tadalafil 20mg',
    genericName: 'Tadalafil',
    dosage: '20mg',
    image: '/placeholder.png',
    description:
      'Tadalafil 20mg offers an extended duration of action compared to other PDE5 inhibitors, providing up to 36 hours of therapeutic effect. This pharmacokinetic advantage allows for greater spontaneity, eliminating the need for precise timing relative to sexual activity. Its long half-life of approximately 17.5 hours makes it suitable for as-needed use or daily dosing regimens. This is a demonstration product — not for actual purchase or medical use.',
    shortDescription:
      'Extended-duration PDE5 inhibitor. Up to 36 hours of therapeutic effect. Preferred for spontaneous activity.',
    price: 7899,
    rxRequired: true,
    category: 'PDE5 Inhibitor',
    activeIngredient: 'Tadalafil 20mg',
    onset: '30 minutes – 2 hours',
    duration: 'Up to 36 hours',
    indications: [
      'Erectile Dysfunction (ED)',
      'Benign Prostatic Hyperplasia (BPH)',
      'Pulmonary Arterial Hypertension',
    ],
    contraindications: [
      'Concurrent nitrate therapy',
      'Severe hepatic impairment',
      'Recent cardiovascular event',
    ],
    sideEffects: ['Back pain', 'Myalgia', 'Headache', 'Flushing', 'Nasal congestion'],
    color: '#0d9488',
    accentColor: '#2dd4bf',
  },
]

export default products
