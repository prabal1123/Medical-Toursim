
import hospital1 from '../assets/hospital-1.jpg';
import hospital2 from '../assets/hospital-2.jpg';
import hospital3 from '../assets/hospital-3.jpg';
import doctor1 from '../assets/doctor-1.jpg';
import doctor2 from '../assets/doctor-2.jpg';
import doctor3 from '../assets/doctor-3.jpg';
import doctor4 from '../assets/doctor-4.jpg';

const hospitals = [
  {
    slug: 'apex-specialty-hospital',
    image: hospital1,
    accreditation: 'JCI · NABH',
    name: 'Apex Specialty Hospital',
    location: 'Mumbai, India',
    established: '1998',
    beds: '720',
    tagline: 'A 720-bed quaternary care institution renowned for cardiac sciences and oncology.',
    facilities: [
      'JCI International accreditation',
      'Dedicated international patient floor',
      'Private deluxe & suite rooms',
      'On-site PET-CT and 3T MRI',
      'NABH (India) accreditation',
      '24×7 multilingual coordinators',
      'Hybrid OR & robotic surgery suites',
      'ICU with 1:1 nursing ratio',
    ],
    specialties: [
      'Cardiology', 'Oncology', 'Orthopedics',
      'Neurology & Spine', 'Organ Transplant',
      'Fertility & IVF', 'Cosmetic Surgery', 'Bariatric Surgery',
    ],
    doctors: [
      { name: 'Dr. Arun Mehta', role: 'Senior Cardiologist', exp: '22 years' },
      { name: 'Dr. Priya Nair', role: 'Oncology Surgeon', exp: '18 years' },
      { name: 'Dr. Vikram Sinha', role: 'Orthopedic Specialist', exp: '15 years' },
    ],
  },
  {
    slug: 'meridian-medical-city',
    image: hospital2,
    accreditation: 'JCI · NABH',
    name: 'Meridian Medical City',
    location: 'New Delhi, India',
    established: '2002',
    beds: '950',
    tagline: 'A world-class multi-specialty hospital at the heart of the capital.',
    facilities: [
      'JCI International accreditation',
      'Dedicated international patient floor',
      'Private deluxe & suite rooms',
      'Advanced robotic surgery centre',
      'NABH (India) accreditation',
      '24×7 multilingual coordinators',
      'State-of-the-art NICU & PICU',
      'Comprehensive cancer centre',
    ],
    specialties: [
      'Neurology & Spine', 'Cardiology', 'Oncology',
      'Pediatrics', 'Organ Transplant', 'Orthopedics',
      'Urology', 'Gastroenterology',
    ],
    doctors: [
      { name: 'Dr. Suresh Gupta', role: 'Neurosurgeon', exp: '25 years' },
      { name: 'Dr. Anita Sharma', role: 'Pediatric Specialist', exp: '20 years' },
      { name: 'Dr. Rajiv Bose', role: 'Cardiac Surgeon', exp: '19 years' },
    ],
  },
  {
    slug: 'serene-international-hospital',
    image: hospital3,
    accreditation: 'JCI',
    name: 'Serene International Hospital',
    location: 'Bangalore, India',
    established: '2005',
    beds: '500',
    tagline: 'A boutique quaternary hospital known for personalised care and cutting-edge technology.',
    facilities: [
      'JCI International accreditation',
      'Luxury international patient suites',
      'Da Vinci robotic surgery system',
      'On-site stem cell therapy unit',
      '24×7 multilingual coordinators',
      'Dedicated wellness & recovery wing',
      'Advanced genomics & precision medicine',
      'Airport concierge service',
    ],
    specialties: [
      'Fertility & IVF', 'Cosmetic Surgery', 'Oncology',
      'Orthopedics', 'Cardiology', 'Bariatric Surgery',
      'Dermatology', 'Ophthalmology',
    ],
    doctors: [
      { name: 'Dr. Kavitha Reddy', role: 'IVF Specialist', exp: '17 years' },
      { name: 'Dr. Mohan Das', role: 'Plastic Surgeon', exp: '21 years' },
      { name: 'Dr. Sanjay Iyer', role: 'Oncologist', exp: '16 years' },
    ],
  },
];

doctors: [
  {
    name: 'Dr. Arjun Mehta',
    slug: 'dr-arjun-mehta',
    role: 'Cardiothoracic Surgery',
    image: doctor1,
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
    name: 'Dr. Priya Rao',
    slug: 'dr-priya-rao',
    role: 'Medical Oncology',
    image: doctor2,
    hospital: 'Apex Specialty Hospital',
    experience: '18 years',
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
    name: 'Dr. Rohit Shah',
    slug: 'dr-rohit-shah',
    role: 'Orthopedic Surgery',
    image: doctor3,
    hospital: 'Apex Specialty Hospital',
    experience: '15 years',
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
    name: 'Dr. Anita Iyer',
    slug: 'dr-anita-iyer',
    role: 'Neurology',
    image: doctor4,
    hospital: 'Apex Specialty Hospital',
    experience: '20 years',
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
export default hospitals;