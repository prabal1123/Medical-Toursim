import doctor1 from '../assets/doctor-1.jpg';
import doctor2 from '../assets/doctor-2.jpg';
import doctor3 from '../assets/doctor-3.jpg';
import doctor4 from '../assets/doctor-4.jpg';
import hospital1 from '../assets/hospital-1.jpg';
import hospital2 from '../assets/hospital-2.jpg';
import hospital3 from '../assets/hospital-3.jpg';

const specialties = [
  {
    slug: 'cardiology',
    icon: '🫀',
    title: 'Cardiology',
    tagline: 'Bypass, valve & rhythm care from globally trained surgeons.',
    about: 'Our cardiology pathway is delivered through hospitals with dedicated international patient floors, multilingual coordinators, and surgeons fellowship-trained at leading institutions across the US, UK and EU. Each plan begins with an independent second opinion from our medical board.',
    features: [
      'Second medical opinion within 48 hours',
      'Pre-operative tele-consultations',
      'Dedicated case manager on the ground',
      'Itemised, written cost estimate',
      'Airport pickup & accommodation booking',
      'Post-discharge follow-up for 12 months',
    ],
    costs: [
      { procedure: 'Coronary Bypass (CABG)', range: '$6,000 – $8,500' },
      { procedure: 'Heart Valve Replacement', range: '$7,500 – $10,000' },
      { procedure: 'Angioplasty + Stent', range: '$3,500 – $5,200' },
    ],
    hospitals: [
      { image: hospital1, accreditation: 'JCI · NABH', name: 'Apex Specialty Hospital', city: 'Mumbai' },
      { image: hospital2, accreditation: 'JCI · NABH', name: 'Meridian Medical City', city: 'New Delhi' },
      { image: hospital3, accreditation: 'JCI', name: 'Serene International Hospital', city: 'Bangalore' },
    ],
    doctors: [
      { image: doctor1, name: 'Dr. Arjun Mehta', specialty: 'Cardiothoracic Surgery' },
      { image: doctor2, name: 'Dr. Priya Rao', specialty: 'Medical Oncology' },
      { image: doctor3, name: 'Dr. Rohit Shah', specialty: 'Orthopedic Surgery' },
      { image: doctor4, name: 'Dr. Anita Iyer', specialty: 'Neurology' },
    ],
  },
  {
    slug: 'oncology',
    icon: '📈',
    title: 'Oncology',
    tagline: 'Targeted, immuno- and proton therapies in JCI-accredited cancer centres.',
    about: 'Our oncology programme connects patients with India\'s leading cancer specialists, offering targeted therapy, immunotherapy, and proton beam treatment. Every case is reviewed by a multi-disciplinary tumour board before a treatment plan is issued.',
    features: [
      'Multi-disciplinary tumour board review',
      'Proton & immunotherapy access',
      'Dedicated oncology coordinator',
      'Itemised, written cost estimate',
      'Airport pickup & accommodation booking',
      'Post-discharge follow-up for 12 months',
    ],
    costs: [
      { procedure: 'Chemotherapy (per cycle)', range: '$800 – $1,500' },
      { procedure: 'Radiation Therapy (full course)', range: '$4,000 – $7,000' },
      { procedure: 'Proton Beam Therapy', range: '$15,000 – $25,000' },
    ],
    hospitals: [
      { image: hospital1, accreditation: 'JCI · NABH', name: 'Apex Specialty Hospital', city: 'Mumbai' },
      { image: hospital2, accreditation: 'JCI · NABH', name: 'Meridian Medical City', city: 'New Delhi' },
      { image: hospital3, accreditation: 'JCI', name: 'Serene International Hospital', city: 'Bangalore' },
    ],
    doctors: [
      { image: doctor2, name: 'Dr. Priya Rao', specialty: 'Medical Oncology' },
      { image: doctor1, name: 'Dr. Arjun Mehta', specialty: 'Cardiothoracic Surgery' },
      { image: doctor4, name: 'Dr. Anita Iyer', specialty: 'Neurology' },
      { image: doctor3, name: 'Dr. Rohit Shah', specialty: 'Orthopedic Surgery' },
    ],
  },
  {
    slug: 'orthopedics',
    icon: '🦴',
    title: 'Orthopedics',
    tagline: 'Robotic joint replacement and minimally invasive spine surgery.',
    about: 'India\'s orthopedic centres are equipped with robotic-assisted surgical systems and internationally trained joint replacement specialists. We coordinate the full journey from pre-op imaging to physiotherapy and return travel.',
    features: [
      'Robotic-assisted joint replacement',
      'Pre-op imaging & surgical planning',
      'Dedicated physiotherapy programme',
      'Itemised, written cost estimate',
      'Airport pickup & accommodation booking',
      'Post-discharge follow-up for 12 months',
    ],
    costs: [
      { procedure: 'Knee Replacement (per knee)', range: '$4,500 – $6,000' },
      { procedure: 'Hip Replacement', range: '$5,000 – $7,500' },
      { procedure: 'Spinal Fusion', range: '$7,000 – $10,000' },
    ],
    hospitals: [
      { image: hospital2, accreditation: 'JCI · NABH', name: 'Meridian Medical City', city: 'New Delhi' },
      { image: hospital3, accreditation: 'JCI', name: 'Serene International Hospital', city: 'Bangalore' },
      { image: hospital1, accreditation: 'JCI · NABH', name: 'Apex Specialty Hospital', city: 'Mumbai' },
    ],
    doctors: [
      { image: doctor3, name: 'Dr. Rohit Shah', specialty: 'Orthopedic Surgery' },
      { image: doctor1, name: 'Dr. Arjun Mehta', specialty: 'Cardiothoracic Surgery' },
      { image: doctor2, name: 'Dr. Priya Rao', specialty: 'Medical Oncology' },
      { image: doctor4, name: 'Dr. Anita Iyer', specialty: 'Neurology' },
    ],
  },
  {
    slug: 'neurology-spine',
    icon: '🧠',
    title: 'Neurology & Spine',
    tagline: 'Brain tumour, stroke and complex spinal procedures.',
    about: 'Our neurology and spine programme brings together India\'s most accomplished neurosurgeons and neurologists. From brain tumour resection to complex spinal deformity correction, each case is reviewed by a dedicated neurological board.',
    features: [
      'Neurological board case review',
      'Advanced imaging & diagnostics',
      'Dedicated neuro-rehabilitation',
      'Itemised, written cost estimate',
      'Airport pickup & accommodation booking',
      'Post-discharge follow-up for 12 months',
    ],
    costs: [
      { procedure: 'Brain Tumour Surgery', range: '$8,000 – $14,000' },
      { procedure: 'Deep Brain Stimulation', range: '$12,000 – $18,000' },
      { procedure: 'Cervical Disc Replacement', range: '$5,500 – $8,000' },
    ],
    hospitals: [
      { image: hospital1, accreditation: 'JCI · NABH', name: 'Apex Specialty Hospital', city: 'Mumbai' },
      { image: hospital2, accreditation: 'JCI · NABH', name: 'Meridian Medical City', city: 'New Delhi' },
      { image: hospital3, accreditation: 'JCI', name: 'Serene International Hospital', city: 'Bangalore' },
    ],
    doctors: [
      { image: doctor4, name: 'Dr. Anita Iyer', specialty: 'Neurology' },
      { image: doctor1, name: 'Dr. Arjun Mehta', specialty: 'Cardiothoracic Surgery' },
      { image: doctor3, name: 'Dr. Rohit Shah', specialty: 'Orthopedic Surgery' },
      { image: doctor2, name: 'Dr. Priya Rao', specialty: 'Medical Oncology' },
    ],
  },
  {
    slug: 'organ-transplant',
    icon: '🩺',
    title: 'Organ Transplant',
    tagline: 'Liver, kidney and bone marrow transplant programmes.',
    about: 'India\'s transplant centres are globally recognised for their outcomes in liver, kidney and bone marrow transplantation. Our coordinators manage the full legal, medical and logistical pathway from evaluation to post-transplant monitoring.',
    features: [
      'Full legal & donor documentation support',
      'Pre-transplant medical evaluation',
      'Dedicated transplant coordinator',
      'Itemised, written cost estimate',
      'Airport pickup & accommodation booking',
      'Post-discharge follow-up for 12 months',
    ],
    costs: [
      { procedure: 'Liver Transplant', range: '$32,000 – $45,000' },
      { procedure: 'Kidney Transplant', range: '$14,000 – $20,000' },
      { procedure: 'Bone Marrow Transplant', range: '$25,000 – $40,000' },
    ],
    hospitals: [
      { image: hospital1, accreditation: 'JCI · NABH', name: 'Apex Specialty Hospital', city: 'Mumbai' },
      { image: hospital2, accreditation: 'JCI · NABH', name: 'Meridian Medical City', city: 'New Delhi' },
      { image: hospital3, accreditation: 'JCI', name: 'Serene International Hospital', city: 'Bangalore' },
    ],
    doctors: [
      { image: doctor1, name: 'Dr. Arjun Mehta', specialty: 'Cardiothoracic Surgery' },
      { image: doctor2, name: 'Dr. Priya Rao', specialty: 'Medical Oncology' },
      { image: doctor3, name: 'Dr. Rohit Shah', specialty: 'Orthopedic Surgery' },
      { image: doctor4, name: 'Dr. Anita Iyer', specialty: 'Neurology' },
    ],
  },
  {
    slug: 'fertility-ivf',
    icon: '🌿',
    title: 'Fertility & IVF',
    tagline: 'World-class IVF, ICSI and surrogacy support.',
    about: 'Our fertility programme is built around India\'s leading reproductive medicine specialists. We offer IVF, ICSI, egg donation, and surrogacy coordination, with success rates among the highest in Asia. Every couple receives a personalised treatment protocol.',
    features: [
      'Personalised fertility assessment',
      'IVF, ICSI & egg donation support',
      'Legal surrogacy coordination',
      'Itemised, written cost estimate',
      'Airport pickup & accommodation booking',
      'Post-treatment follow-up support',
    ],
    costs: [
      { procedure: 'IVF Cycle', range: '$2,800 – $3,800' },
      { procedure: 'ICSI Cycle', range: '$3,200 – $4,500' },
      { procedure: 'Egg Donation IVF', range: '$4,500 – $6,500' },
    ],
    hospitals: [
      { image: hospital2, accreditation: 'JCI · NABH', name: 'Meridian Medical City', city: 'New Delhi' },
      { image: hospital1, accreditation: 'JCI · NABH', name: 'Apex Specialty Hospital', city: 'Mumbai' },
      { image: hospital3, accreditation: 'JCI', name: 'Serene International Hospital', city: 'Bangalore' },
    ],
    doctors: [
      { image: doctor2, name: 'Dr. Priya Rao', specialty: 'Reproductive Medicine' },
      { image: doctor4, name: 'Dr. Anita Iyer', specialty: 'Neurology' },
      { image: doctor1, name: 'Dr. Arjun Mehta', specialty: 'Cardiothoracic Surgery' },
      { image: doctor3, name: 'Dr. Rohit Shah', specialty: 'Orthopedic Surgery' },
    ],
  },
  {
    slug: 'cosmetic-surgery',
    icon: '✨',
    title: 'Cosmetic Surgery',
    tagline: 'Aesthetic and reconstructive procedures with discreet recovery.',
    about: 'Our cosmetic and reconstructive surgery programme is designed for patients who value discretion, quality and aftercare. Procedures are performed by board-certified plastic surgeons in JCI-accredited facilities with private recovery suites.',
    features: [
      'Board-certified plastic surgeons',
      'Private recovery suite arrangements',
      'Pre & post-op photography protocol',
      'Itemised, written cost estimate',
      'Airport pickup & accommodation booking',
      'Post-discharge follow-up for 12 months',
    ],
    costs: [
      { procedure: 'Rhinoplasty', range: '$2,500 – $4,000' },
      { procedure: 'Facelift', range: '$4,000 – $7,000' },
      { procedure: 'Body Contouring', range: '$3,500 – $6,000' },
    ],
    hospitals: [
      { image: hospital3, accreditation: 'JCI', name: 'Serene International Hospital', city: 'Bangalore' },
      { image: hospital1, accreditation: 'JCI · NABH', name: 'Apex Specialty Hospital', city: 'Mumbai' },
      { image: hospital2, accreditation: 'JCI · NABH', name: 'Meridian Medical City', city: 'New Delhi' },
    ],
    doctors: [
      { image: doctor2, name: 'Dr. Priya Rao', specialty: 'Plastic & Reconstructive Surgery' },
      { image: doctor4, name: 'Dr. Anita Iyer', specialty: 'Neurology' },
      { image: doctor1, name: 'Dr. Arjun Mehta', specialty: 'Cardiothoracic Surgery' },
      { image: doctor3, name: 'Dr. Rohit Shah', specialty: 'Orthopedic Surgery' },
    ],
  },
  {
    slug: 'bariatric-surgery',
    icon: '⚖️',
    title: 'Bariatric Surgery',
    tagline: 'Sleeve and bypass weight-loss procedures with lifestyle care.',
    about: 'India\'s bariatric surgery centres offer sleeve gastrectomy, gastric bypass and revisional procedures with comprehensive pre and post-operative lifestyle and nutrition support. Our coordinators manage travel, recovery stays and long-term follow-up.',
    features: [
      'Pre-op nutrition & psychology assessment',
      'Sleeve, bypass & revisional options',
      'Dedicated bariatric dietitian',
      'Itemised, written cost estimate',
      'Airport pickup & accommodation booking',
      'Post-discharge follow-up for 12 months',
    ],
    costs: [
      { procedure: 'Sleeve Gastrectomy', range: '$4,500 – $6,500' },
      { procedure: 'Gastric Bypass (RYGB)', range: '$5,500 – $8,000' },
      { procedure: 'Revisional Bariatric Surgery', range: '$7,000 – $10,000' },
    ],
    hospitals: [
      { image: hospital1, accreditation: 'JCI · NABH', name: 'Apex Specialty Hospital', city: 'Mumbai' },
      { image: hospital2, accreditation: 'JCI · NABH', name: 'Meridian Medical City', city: 'New Delhi' },
      { image: hospital3, accreditation: 'JCI', name: 'Serene International Hospital', city: 'Bangalore' },
    ],
    doctors: [
      { image: doctor3, name: 'Dr. Rohit Shah', specialty: 'Bariatric Surgery' },
      { image: doctor1, name: 'Dr. Arjun Mehta', specialty: 'Cardiothoracic Surgery' },
      { image: doctor2, name: 'Dr. Priya Rao', specialty: 'Medical Oncology' },
      { image: doctor4, name: 'Dr. Anita Iyer', specialty: 'Neurology' },
    ],
  },
];

export default specialties;