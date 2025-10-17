import type { Course, Quiz, LeaderboardEntry } from './types';

export const courses: Course[] = [
  {
    courseName: "MBBS",
    languages: ["English", "Hindi"],
    totalDuration: "5.5 years",
    academicDuration: "4.5 years",
    internship: "1 year",
    years: [
      {
        year: "1st Year",
        academicPhase: "Pre-clinical (Anatomy, Physiology, Biochemistry)",
        subjects: [
          {
            name: "Anatomy",
            pdfLink: "https://www.nmc.org.in/information-desk/for-colleges/ug-curriculum",
            reference: "Gray’s Anatomy, BD Chaurasia"
          },
          {
            name: "Physiology",
            pdfLink: "https://www.nmc.org.in/information-desk/for-colleges/ug-curriculum",
            reference: "Guyton & Hall, Ganong"
          },
          {
            name: "Biochemistry",
            pdfLink: "https://www.nmc.org.in/information-desk/for-colleges/ug-curriculum",
            reference: "Harper’s Biochemistry, Vasudevan"
          }
        ]
      },
      {
        year: "2nd Year",
        academicPhase: "Para-clinical (Pathology, Microbiology, Pharmacology, Forensic Medicine)",
        subjects: [
          {
            name: "Pathology",
            pdfLink: "https://www.nmc.org.in/information-desk/for-colleges/ug-curriculum",
            reference: "Robbins Basic Pathology"
          },
          {
            name: "Pharmacology",
            pdfLink: "https://www.nmc.org.in/information-desk/for-colleges/ug-curriculum",
            reference: "KD Tripathi, Rang & Dale"
          },
          {
            name: "Microbiology",
            pdfLink: "https://www.nmc.org.in/information-desk/for-colleges/ug-curriculum",
            reference: "Ananthanarayan & Paniker"
          },
          {
            name: "Forensic Medicine",
            pdfLink: "https://www.nmc.org.in/information-desk/for-colleges/ug-curriculum",
            reference: "Reddy’s Essentials"
          }
        ]
      },
      {
        year: "3rd Year",
        academicPhase: "Clinical Phase I (Community Medicine, ENT, Ophthalmology)",
        subjects: [
          {
            name: "Community Medicine",
            pdfLink: "https://www.nmc.org.in/information-desk/for-colleges/ug-curriculum",
            reference: "Park’s Textbook"
          },
          {
            name: "ENT",
            pdfLink: "https://www.nmc.org.in/information-desk/for-colleges/ug-curriculum",
            reference: "Dhingra ENT"
          },
          {
            name: "Ophthalmology",
            pdfLink: "https://www.nmc.org.in/information-desk/for-colleges/ug-curriculum",
            reference: "Khurana Ophthalmology"
          }
        ]
      },
      {
        year: "4th Year",
        academicPhase: "Clinical Phase II (Medicine, Surgery, Pediatrics, OBG)",
        subjects: [
          {
            name: "General Medicine",
            pdfLink: "https://www.nmc.org.in/information-desk/for-colleges/ug-curriculum",
            reference: "Harrison’s Internal Medicine"
          },
          {
            name: "General Surgery",
            pdfLink: "https://www.nmc.org.in/information-desk/for-colleges/ug-curriculum",
            reference: "SRB’s Manual, Bailey & Love"
          },
          {
            name: "Pediatrics",
            pdfLink: "https://www.nmc.org.in/information-desk/for-colleges/ug-curriculum",
            reference: "Ghai Pediatrics"
          },
          {
            name: "Obstetrics & Gynaecology",
            pdfLink: "https://www.nmc.org.in/information-desk/for-colleges/ug-curriculum",
            reference: "DC Dutta’s Textbook"
          }
        ]
      },
      {
        year: "5th Year",
        academicPhase: "Compulsory Rotatory Internship",
        subjects: []
      }
    ]
  },
  {
    courseName: "BHMS",
    languages: ["English", "Marathi"],
    totalDuration: "5.5 years",
    academicDuration: "4.5 years",
    internship: "1 year",
    years: [
      {
        year: "1st Year",
        academicPhase: "Basic Sciences & Pharmacy",
        subjects: [
          { name: "Homoeopathic Pharmacy", pdfLink: "https://collegedunia.com/courses/bachelor-of-homeopathic-medicine-and-surgery-bhms/syllabus", reference: "Mandal’s Pharmacy" },
          { name: "Anatomy", pdfLink: "https://collegedunia.com/courses/bachelor-of-homeopathic-medicine-and-surgery-bhms/syllabus", reference: "BD Chaurasia" },
          { name: "Physiology & Biochemistry", pdfLink: "https://collegedunia.com/courses/bachelor-of-homeopathic-medicine-and-surgery-bhms/syllabus", reference: "Guyton & Hall, Harper’s" }
        ]
      },
      {
        year: "2nd Year",
        academicPhase: "Pathology, Microbiology, Organon",
        subjects: [
          { name: "Pathology & Microbiology", pdfLink: "https://collegedunia.com/courses/bachelor-of-homeopathic-medicine-and-surgery-bhms/syllabus", reference: "Robbins, Ananthanarayan" },
          { name: "Forensic Medicine & Toxicology", pdfLink: "https://collegedunia.com/courses/bachelor-of-homeopathic-medicine-and-surgery-bhms/syllabus", reference: "Reddy’s Essentials" },
          { name: "Organon of Medicine", pdfLink: "https://archive.org/details/OrganonOfMedicine/page/n1/mode/2up", reference: "Hahnemann’s Organon" }
        ]
      },
      {
        year: "3rd Year",
        academicPhase: "Clinical Subjects (Surgery, Gynaecology, Materia Medica)",
        subjects: [
          { name: "Surgery", pdfLink: "https://collegedunia.com/courses/bachelor-of-homeopathic-medicine-and-surgery-bhms/syllabus", reference: "SRB’s Manual" },
          { name: "Gynaecology & Obstetrics", pdfLink: "https://collegedunia.com/courses/bachelor-of-homeopathic-medicine-and-surgery-bhms/syllabus", reference: "DC Dutta" },
          { name: "Materia Medica", pdfLink: "https://collegedunia.com/courses/bachelor-of-homeopathic-medicine-and-surgery-bhms/syllabus", reference: "Boericke’s Materia Medica" }
        ]
      },
      {
        year: "4th Year",
        academicPhase: "Practice of Medicine, Repertory, Community Medicine",
        subjects: [
          { name: "Practice of Medicine", pdfLink: "https://collegedunia.com/courses/bachelor-of-homeopathic-medicine-and-surgery-bhms/syllabus", reference: "Harrison’s" },
          { name: "Repertory", pdfLink: "https://collegedunia.com/courses/bachelor-of-homeopathic-medicine-and-surgery-bhms/syllabus", reference: "Kent’s Repertory" },
          { name: "Community Medicine", pdfLink: "https://collegedunia.com/courses/bachelor-of-homeopathic-medicine-and-surgery-bhms/syllabus", reference: "Park’s Textbook" }
        ]
      },
      {
        year: "5th Year",
        academicPhase: "Internship",
        subjects: []
      }
    ]
  },
  {
    courseName: "B.Pharm",
    languages: ["English"],
    totalDuration: "4 years",
    academicDuration: "4 years",
    internship: "No Internship Required",
    years: [
      {
        year: "1st Year",
        academicPhase: "Foundation Sciences (Anatomy, Pharmaceutics, Chemistry)",
        subjects: [
          { name: "Anatomy & Physiology", pdfLink: "https://www.pci.nic.in/pdf/Syllabus_B_Pharm.pdf", reference: "Ross & Wilson" },
          { name: "Pharmaceutical Analysis", pdfLink: "https://www.pci.nic.in/pdf/Syllabus_B_Pharm.pdf", reference: "Ashutosh Kar" },
          { name: "Pharmaceutics", pdfLink: "https://www.pci.nic.in/pdf/Syllabus_B_Pharm.pdf", reference: "Remington" },
          { name: "Inorganic Chemistry", pdfLink: "https://www.pci.nic.in/pdf/Syllabus_B_Pharm.pdf", reference: "P. Kaushal" }
        ]
      },
      {
        year: "2nd Year",
        academicPhase: "Core Pharmacy (Microbiology, Engineering, Pathophysiology)",
        subjects: [
          { name: "Physical Pharmaceutics", pdfLink: "https://www.pci.nic.in/pdf/Syllabus_B_Pharm.pdf", reference: "Martin’s Physical Pharmacy" },
          { name: "Microbiology", pdfLink: "https://www.pci.nic.in/pdf/Syllabus_B_Pharm.pdf", reference: "Prescott’s" },
          { name: "Pharmaceutical Engineering", pdfLink: "https://www.pci.nic.in/pdf/Syllabus_B_Pharm.pdf", reference: "CVS Subrahmanyam" },
          { name: "Pathophysiology", pdfLink: "https://www.pci.nic.in/pdf/Syllabus_B_Pharm.pdf", reference: "Harsh Mohan" }
        ]
      },
      {
        year: "3rd Year",
        academicPhase: "Advanced Pharmacy (Medicinal Chemistry, Pharmacology)",
        subjects: [
          { name: "Medicinal Chemistry", pdfLink: "https://www.pci.nic.in/pdf/Syllabus_B_Pharm.pdf", reference: "Foye’s" },
          { name: "Industrial Pharmacy", pdfLink: "https://www.pci.nic.in/pdf/Syllabus_B_Pharm.pdf", reference: "Lachman" },
          { name: "Pharmacology", pdfLink: "https://www.pci.nic.in/pdf/Syllabus_B_Pharm.pdf", reference: "KD Tripathi" },
          { name: "Herbal Drug Technology", pdfLink: "https://www.pci.nic.in/pdf/Syllabus_B_Pharm.pdf", reference: "A.K. Gupta" }
        ]
      },
      {
        year: "4th Year",
        academicPhase: "Applied Pharmacy (NDDS, Biostatistics, Practice)",
        subjects: [
          { name: "Instrumental Analysis", pdfLink: "https://www.pci.nic.in/pdf/Syllabus_B_Pharm.pdf", reference: "Chatwal & Anand" },
          { name: "Pharmacy Practice", pdfLink: "https://www.pci.nic.in/pdf/Syllabus_B_Pharm.pdf", reference: "WHO Guidelines" },
          { name: "NDDS", pdfLink: "https://www.pci.nic.in/pdf/Syllabus_B_Pharm.pdf", reference: "Yadav’s NDDS" },
          { name: "Biostatistics & Research", pdfLink: "https://www.pci.nic.in/pdf/Syllabus_B_Pharm.pdf", reference: "Harris, INC Guidelines" }
        ]
      }
    ]
  },
  {
    courseName: "M.Pharm",
    languages: ["English"],
    totalDuration: "2 years",
    academicDuration: "2 years",
    internship: "Research Component: Dissertation",
    years: [
      {
        year: "1st Year",
        academicPhase: "Advanced Theory (Analytical Techniques, Drug Delivery, Regulatory Affairs)",
        subjects: [
          { name: "Analytical Techniques", pdfLink: "https://www.collegedekho.com/courses/m-pharm-master-of-pharmacy-syllabus-subjects", reference: "Chatwal & Anand" },
          { name: "Drug Delivery System", pdfLink: "https://www.collegedekho.com/courses/m-pharm-master-of-pharmacy-syllabus-subjects", reference: "Yadav’s NDDS" },
          { name: "Modern Pharmaceutics", pdfLink: "https://www.collegedekho.com/courses/m-pharm-master-of-pharmacy-syllabus-subjects", reference: "Banker & Rhodes" },
          { name: "Regulatory Affairs", pdfLink: "https://www.collegedekho.com/courses/m-pharm-master-of-pharmacy-syllabus-subjects", reference: "ICH Guidelines" }
        ]
      },
      {
        year: "2nd Year",
        academicPhase: "Research & Dissertation (Pharmacokinetics, Journal Club, Thesis)",
        subjects: [
          { name: "Biopharmaceutics & Pharmacokinetics", pdfLink: "https://www.collegedekho.com/courses/m-pharm-master-of-pharmacy-syllabus-subjects", reference: "Brahmankar & Jaiswal" },
          { name: "Research Seminar & Journal Club", pdfLink: "https://www.collegedekho.com/courses/m-pharm-master-of-pharmacy-syllabus-subjects", reference: "PubMed, Scopus" },
          { name: "Dissertation Work", pdfLink: "https://www.collegedekho.com/courses/m-pharm-master-of-pharmacy-syllabus-subjects", reference: "Institutional protocols" }
        ]
      }
    ]
  },
  {
    courseName: "B.Sc Nursing",
    languages: ["English", "Kannada"],
    totalDuration: "4 years",
    academicDuration: "4 years",
    internship: "Integrated in final year",
    years: [
      {
        year: "1st Year",
        academicPhase: "Basic Sciences (Anatomy, Physiology, Psychology)",
        subjects: [
          { name: "Anatomy & Physiology", pdfLink: "https://www.indiannursingcouncil.org/pdf/BSc-Nursing.pdf", reference: "Ross & Wilson" },
          { name: "Biochemistry & Nutrition", pdfLink: "https://www.indiannursingcouncil.org/pdf/BSc-Nursing.pdf", reference: "Pankaja Naik" },
          { name: "Microbiology", pdfLink: "https://www.indiannursingcouncil.org/pdf/BSc-Nursing.pdf", reference: "Ananthanarayan" },
          { name: "Psychology", pdfLink: "https://www.indiannursingcouncil.org/pdf/BSc-Nursing.pdf", reference: "R. Sreevani" }
        ]
      },
      {
        year: "2nd Year",
        academicPhase: "Clinical Foundations (Medical-Surgical Nursing, Pharmacology)",
        subjects: [
          { name: "Medical-Surgical Nursing I", pdfLink: "https://www.indiannursingcouncil.org/pdf/BSc-Nursing.pdf", reference: "Brunner & Suddarth" },
          { name: "Pharmacology", pdfLink: "https://www.indiannursingcouncil.org/pdf/BSc-Nursing.pdf", reference: "Padmaja Udaykumar" },
          { name: "Sociology", pdfLink: "https://www.indiannursingcouncil.org/pdf/BSc-Nursing.pdf", reference: "K.P. Neeraja" }
        ]
      },
      {
        year: "3rd Year",
        academicPhase: "Specialized Nursing (Child Health, Mental Health, Community Health)",
        subjects: [
          { name: "Child Health Nursing", pdfLink: "https://www.indiannursingcouncil.org/pdf/BSc-Nursing.pdf", reference: "Parul Datta" },
          { name: "Mental Health Nursing", pdfLink: "https://www.indiannursingcouncil.org/pdf/BSc-Nursing.pdf", reference: "Townsend" },
          { name: "Community Health Nursing I", pdfLink: "https://www.indiannursingcouncil.org/pdf/BSc-Nursing.pdf", reference: "Neeraja" }
        ]
      },
      {
        year: "4th Year",
        academicPhase: "Midwifery, Nursing Research, Internship",
        subjects: [
          { name: "Midwifery & Obstetrical Nursing", pdfLink: "https://www.indiannursingcouncil.org/pdf/BSc-Nursing.pdf", reference: "DC Dutta, Varghese" },
          { name: "Nursing Research & Statistics", pdfLink: "https://www.indiannursingcouncil.org/pdf/BSc-Nursing.pdf", reference: "INC Guidelines, Harris" }
        ]
      }
    ]
  },
  {
    courseName: "BAMS",
    languages: ["English", "Hindi", "Kannada"],
    totalDuration: "5.5 years",
    academicDuration: "4.5 years",
    internship: "1 year",
    years: [
        {
            year: "1st Year",
            academicPhase: "Basic Sciences & Philosophy",
            subjects: [
                { name: "Padartha Vigyan", pdfLink: "https://indis.academy/prepdesk/syllabus/bams-syllabus/", reference: "NCISM Guidelines" },
                { name: "Ayurved Itihas", pdfLink: "https://indis.academy/prepdesk/syllabus/bams-syllabus/", reference: "NCISM Guidelines" },
                { name: "Sharir Rachana", pdfLink: "https://indis.academy/prepdesk/syllabus/bams-syllabus/", reference: "NCISM Guidelines" }
            ]
        },
        {
            year: "2nd Year",
            academicPhase: "Core Ayurvedic Sciences",
            subjects: [
                { name: "Dravyaguna Vigyan", pdfLink: "https://indis.academy/prepdesk/syllabus/bams-syllabus/", reference: "NCISM Guidelines" },
                { name: "Rasashastra", pdfLink: "https://indis.academy/prepdesk/syllabus/bams-syllabus/", reference: "NCISM Guidelines" }
            ]
        }
    ]
  }
];

export const quizzes: Quiz[] = [
  // MBBS - Anatomy
  {
    course: "MBBS",
    subject: "Anatomy",
    question: "Which bone forms the forehead?",
    options: ["Parietal", "Frontal", "Temporal", "Occipital"],
    correctAnswer: 1,
    explanation: "The frontal bone forms the anterior part of the skull.",
    points: 10
  },
  {
    course: "MBBS",
    subject: "Anatomy",
    question: "The longest bone in the human body is:",
    options: ["Tibia", "Femur", "Humerus", "Radius"],
    correctAnswer: 1,
    explanation: "The femur is the longest and strongest bone.",
    points: 10
  },
  {
    course: "MBBS",
    subject: "Anatomy",
    question: "The Circle of Willis is located in:",
    options: ["Heart", "Brain", "Liver", "Kidney"],
    correctAnswer: 1,
    explanation: "It's a circulatory anastomosis in the brain.",
    points: 10
  },
  {
    course: "MBBS",
    subject: "Anatomy",
    question: "The functional unit of the kidney is:",
    options: ["Nephron", "Glomerulus", "Tubule", "Bowman’s capsule"],
    correctAnswer: 0,
    explanation: "Nephron includes all these parts and performs filtration.",
    points: 10
  },
  {
    course: "MBBS",
    subject: "Anatomy",
    question: "The diaphragm is innervated by:",
    options: ["Vagus nerve", "Phrenic nerve", "Intercostal nerve", "Thoracic nerve"],
    correctAnswer: 1,
    explanation: "Phrenic nerve (C3–C5) controls diaphragm movement.",
    points: 10
  },

  // BHMS - Materia Medica
  {
    course: "BHMS",
    subject: "Materia Medica",
    question: "Which remedy is known for its action on burns?",
    options: ["Belladonna", "Cantharis", "Arnica", "Nux Vomica"],
    correctAnswer: 1,
    explanation: "Cantharis is used for blistering burns.",
    points: 10
  },
  {
    course: "BHMS",
    subject: "Materia Medica",
    question: "Which remedy is derived from poison nut?",
    options: ["Nux Vomica", "Pulsatilla", "Bryonia", "Aconite"],
    correctAnswer: 0,
    explanation: "Nux Vomica is made from Strychnos nux-vomica.",
    points: 10
  },
  {
    course: "BHMS",
    subject: "Materia Medica",
    question: "Which remedy suits chilly patients who prefer warmth?",
    options: ["Pulsatilla", "Nux Vomica", "Sulphur", "Lycopodium"],
    correctAnswer: 1,
    explanation: "Nux Vomica patients dislike cold.",
    points: 10
  },
  {
    course: "BHMS",
    subject: "Materia Medica",
    question: "Which remedy is indicated for sudden fear and panic?",
    options: ["Aconite", "Arsenicum", "Belladonna", "Gelsemium"],
    correctAnswer: 0,
    explanation: "Aconite is used for acute fear and shock.",
    points: 10
  },
  {
    course: "BHMS",
    subject: "Materia Medica",
    question: "Which remedy is used for blunt trauma?",
    options: ["Arnica", "Rhus Tox", "Hypericum", "Bryonia"],
    correctAnswer: 0,
    explanation: "Arnica is the go-to for bruises and falls.",
    points: 10
  },

  // B.Pharm - Pharmacology
  {
    course: "B.Pharm",
    subject: "Pharmacology",
    question: "Which drug is a beta-blocker?",
    options: ["Amlodipine", "Atenolol", "Enalapril", "Furosemide"],
    correctAnswer: 1,
    explanation: "Atenolol blocks β1 receptors.",
    points: 10
  },
  {
    course: "B.Pharm",
    subject: "Pharmacology",
    question: "NSAIDs act by inhibiting:",
    options: ["COX enzymes", "ACE", "Beta receptors", "Calcium channels"],
    correctAnswer: 0,
    explanation: "COX inhibition reduces prostaglandin synthesis.",
    points: 10
  },
  {
    course: "B.Pharm",
    subject: "Pharmacology",
    question: "Which drug is used in Parkinson’s disease?",
    options: ["Levodopa", "Diazepam", "Phenytoin", "Atropine"],
    correctAnswer: 0,
    explanation: "Levodopa restores dopamine levels.",
    points: 10
  },
  {
    course: "B.Pharm",
    subject: "Pharmacology",
    question: "Which antibiotic inhibits cell wall synthesis?",
    options: ["Ciprofloxacin", "Erythromycin", "Penicillin", "Tetracycline"],
    correctAnswer: 2,
    explanation: "Penicillin targets peptidoglycan synthesis.",
    points: 10
  },
  {
    course: "B.Pharm",
    subject: "Pharmacology",
    question: "Which drug is a loop diuretic?",
    options: ["Hydrochlorothiazide", "Furosemide", "Spironolactone", "Amiloride"],
    correctAnswer: 1,
    explanation: "Furosemide acts on the loop of Henle.",
    points: 10
  },

  // M.Pharm - Biopharmaceutics & Pharmacokinetics
  {
    course: "M.Pharm",
    subject: "Biopharmaceutics & Pharmacokinetics",
    question: "Bioavailability refers to:",
    options: ["Drug metabolism", "Drug absorption", "Drug excretion", "Drug distribution"],
    correctAnswer: 1,
    explanation: "It’s the fraction of drug reaching systemic circulation.",
    points: 10
  },
  {
    course: "M.Pharm",
    subject: "Biopharmaceutics & Pharmacokinetics",
    question: "First-pass metabolism occurs in:",
    options: ["Kidney", "Liver", "Lungs", "Intestine"],
    correctAnswer: 1,
    explanation: "Liver metabolizes drugs before systemic entry.",
    points: 10
  },
  {
    course: "M.Pharm",
    subject: "Biopharmaceutics & Pharmacokinetics",
    question: "Volume of distribution is:",
    options: ["Dose/Plasma concentration", "Clearance × Time", "Half-life × Dose", "Bioavailability × Dose"],
    correctAnswer: 0,
    explanation: "It estimates drug distribution in body.",
    points: 10
  },
  {
    course: "M.Pharm",
    subject: "Biopharmaceutics & Pharmacokinetics",
    question: "Half-life is the time taken to:",
    options: ["Absorb drug", "Eliminate half the drug", "Reach peak concentration", "Metabolize drug"],
    correctAnswer: 1,
    explanation: "It’s a key pharmacokinetic parameter.",
    points: 10
  },
  {
    course: "M.Pharm",
    subject: "Biopharmaceutics & Pharmacokinetics",
    question: "Clearance is defined as:",
    options: ["Volume of blood cleared per unit time", "Drug excretion rate", "Drug absorption rate", "Drug metabolism rate"],
    correctAnswer: 0,
    explanation: "It reflects elimination efficiency.",
    points: 10
  },

  // B.Sc Nursing - Anatomy & Physiology
  {
    course: "B.Sc Nursing",
    subject: "Anatomy & Physiology",
    question: "The pacemaker of the heart is:",
    options: ["AV node", "SA node", "Bundle of His", "Purkinje fibers"],
    correctAnswer: 1,
    explanation: "SA node initiates cardiac impulses.",
    points: 10
  },
  {
    course: "B.Sc Nursing",
    subject: "Anatomy & Physiology",
    question: "Normal adult respiratory rate is:",
    options: ["10–12", "12–20", "20–30", "30–40"],
    correctAnswer: 1,
    explanation: "12–20 breaths/min is normal.",
    points: 10
  },
  {
    course: "B.Sc Nursing",
    subject: "Anatomy & Physiology",
    question: "Largest organ in the human body:",
    options: ["Liver", "Skin", "Brain", "Heart"],
    correctAnswer: 1,
    explanation: "Skin is the largest by surface area.",
    points: 10
  },
  {
    course: "B.Sc Nursing",
    subject: "Anatomy & Physiology",
    question: "Which hormone regulates blood sugar?",
    options: ["Insulin", "Thyroxine", "Cortisol", "Estrogen"],
    correctAnswer: 0,
    explanation: "Insulin lowers blood glucose.",
    points: 10
  },
  {
    course: "B.Sc Nursing",
    subject: "Anatomy & Physiology",
    question: "Which part of the brain controls balance?",
    options: ["Cerebrum", "Cerebellum", "Medulla", "Pons"],
    correctAnswer: 1,
    explanation: "Cerebellum coordinates movement and posture.",
    points: 10
  },

  // BAMS
  {
    course: "BAMS",
    subject: "Dravyaguna Vigyan",
    question: "Which rasa is predominant in Haritaki?",
    options: ["Madhura", "Tikta", "Kashaya", "Amla"],
    correctAnswer: 2,
    explanation: "Haritaki is known for its Kashaya (astringent) rasa, which contributes to its detoxifying properties.",
    points: 10
  },
  {
    course: "BAMS",
    subject: "Dravyaguna Vigyan",
    question: "Guduchi (Tinospora cordifolia) is primarily known for its ________ property.",
    options: ["Immunomodulatory", "Analgesic", "Anticoagulant", "Diuretic"],
    correctAnswer: 0,
    explanation: "Guduchi is highly revered in Ayurveda for its potent immunomodulatory and adaptogenic effects.",
    points: 10
  },
  {
    course: "BAMS",
    subject: "Sharir Rachana",
    question: "How many 'Marmas' (vital points) are described in Ayurveda?",
    options: ["98", "101", "107", "112"],
    correctAnswer: 2,
    explanation: "According to Sushruta Samhita, there are 107 vital points (Marmas) in the human body.",
    points: 10
  }
];


export const leaderboard: LeaderboardEntry[] = [
  { userId: "user_456", course: "MBBS", totalPoints: 150, rank: 1 },
  { userId: "user_789", course: "BAMS", totalPoints: 130, rank: 2 },
  { userId: "user_123", course: "BHMS", totalPoints: 120, rank: 3 },
  { userId: "user_321", course: "MBBS", totalPoints: 110, rank: 4 },
  { userId: "user_654", course: "B.Pharm", totalPoints: 90, rank: 5 },
  { userId: "user_987", course: "BAMS", totalPoints: 85, rank: 6 },
  { userId: "user_111", course: "B.Sc Nursing", totalPoints: 70, rank: 7 },
];
