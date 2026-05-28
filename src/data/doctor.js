import doctor1 from '../assets/doctor-1.jpg';
import doctor2 from '../assets/doctor-2.jpg';
import doctor3 from '../assets/doctor-3.jpg';
import doctor4 from '../assets/doctor-4.jpg';

const doctors = [
  {
    slug: 'dr-arjun-mehta',
    image: doctor1,
    name: 'Dr. Arjun Mehta',
    role: 'Cardiothoracic Surgery',
    hospital: 'Apex Specialty Hospital',
    experience: '28 years',
    tagline: 'Pioneer of beating-heart bypass in South Asia with over 12,000 cardiac procedures.',
    qualifications: [
      'MBBS, All India Institute of Medical Sciences',
      'MD / MS — Cardiothoracic Surgery',
      'Fellowship, Cleveland Clinic / Mayo Clinic',
      'Member, International Society of Cardiothoracic Surgery',
    ],
    recognitions: [
      'Padma Shri nominee for contributions to cardiothoracic surgery',
      'Published 40+ peer-reviewed papers',
      'Invited speaker, World Congress on Cardiothoracic Surgery',
    ],
    languages: 'English, Hindi, Arabic (with interpreter), French (with interpreter)',
  },
  {
    slug: 'dr-priya-rao',
    image: doctor2,
    name: 'Dr. Priya Rao',
    role: 'Medical Oncology',
    hospital: 'Meridian Medical City',
    experience: '19 years',
    tagline: 'Leading oncologist specialising in targeted therapy and immunotherapy protocols.',
    qualifications: [
      'MBBS, Armed Forces Medical College',
      'MD — Medical Oncology',
      'Fellowship, Memorial Sloan Kettering Cancer Center',
      'Member, American Society of Clinical Oncology',
    ],
    recognitions: [
      'Best Oncologist Award, India Health Summit 2021',
      'Published 25+ peer-reviewed papers',
      'Principal investigator on 3 international clinical trials',
    ],
    languages: 'English, Hindi, Telugu',
  },
  {
    slug: 'dr-rohit-shah',
    image: doctor3,
    name: 'Dr. Rohit Shah',
    role: 'Orthopedic Surgery',
    hospital: 'Serene International Hospital',
    experience: '22 years',
    tagline: 'Specialist in minimally invasive joint replacement with over 8,000 successful surgeries.',
    qualifications: [
      'MBBS, Grant Medical College',
      'MS — Orthopedic Surgery',
      'Fellowship, Hospital for Special Surgery, New York',
      'Member, Indian Orthopedic Association',
    ],
    recognitions: [
      'Excellence in Orthopedics Award 2020',
      'Published 15+ peer-reviewed papers',
      'Pioneer of robotic-assisted knee replacement in India',
    ],
    languages: 'English, Hindi, Gujarati',
  },
  {
    slug: 'dr-anita-iyer',
    image: doctor4,
    name: 'Dr. Anita Iyer',
    role: 'Neurology',
    hospital: 'Meridian Medical City',
    experience: '25 years',
    tagline: 'Expert in complex neurological disorders with a focus on stroke and epilepsy management.',
    qualifications: [
      'MBBS, Madras Medical College',
      'DM — Neurology',
      'Fellowship, Johns Hopkins Hospital',
      'Member, Indian Academy of Neurology',
    ],
    recognitions: [
      'National Award for Excellence in Neurology 2019',
      'Published 30+ peer-reviewed papers',
      'Invited faculty at World Stroke Congress',
    ],
    languages: 'English, Hindi, Tamil, Kannada',
  },
];

export default doctors;