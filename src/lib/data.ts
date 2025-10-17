import type { Course, Quiz, LeaderboardEntry } from './types';

export const courses: Course[] = [
  {
    courseName: "MBBS",
    languages: ["English", "Hindi"],
    years: [
      {
        year: "1st Year",
        subjects: [
          {
            name: "Anatomy",
            pdfLink: "https://www.nmc.org.in/wp-content/uploads/2021/11/AETCOM_book.pdf",
            reference: "Gray's Anatomy, AIIMS Curriculum"
          },
          {
            name: "Physiology",
            pdfLink: "https://www.nmc.org.in/wp-content/uploads/2021/11/AETCOM_book.pdf",
            reference: "Guyton & Hall, NMC Guidelines"
          },
          {
            name: "Biochemistry",
            pdfLink: "https://www.nmc.org.in/wp-content/uploads/2021/11/AETCOM_book.pdf",
            reference: "Harper's, NMC Guidelines"
          }
        ]
      },
      {
        year: "2nd Year",
        subjects: [
          {
            name: "Pathology",
            pdfLink: "https://www.nmc.org.in/wp-content/uploads/2021/11/AETCOM_book.pdf",
            reference: "Robbins & Cotran"
          },
          {
            name: "Pharmacology",
            pdfLink: "https://www.nmc.org.in/wp-content/uploads/2021/11/AETCOM_book.pdf",
            reference: "KD Tripathi"
          },
          {
            name: "Microbiology",
            pdfLink: "https://www.nmc.org.in/wp-content/uploads/2021/11/AETCOM_book.pdf",
            reference: "Ananthnarayan and Paniker"
          }
        ]
      }
    ]
  },
  {
    courseName: "BAMS",
    languages: ["English", "Hindi", "Kannada"],
    years: [
      {
        year: "1st Year",
        subjects: [
          { name: "Padartha Vigyan", pdfLink: "https://indis.academy/prepdesk/syllabus/bams-syllabus/", reference: "NCISM Guidelines" },
          { name: "Ayurved Itihas", pdfLink: "https://indis.academy/prepdesk/syllabus/bams-syllabus/", reference: "NCISM Guidelines" },
          { name: "Sharir Rachana", pdfLink: "https://indis.academy/prepdesk/syllabus/bams-syllabus/", reference: "NCISM Guidelines" }
        ]
      },
      {
        year: "2nd Year",
        subjects: [
          { name: "Dravyaguna Vigyan", pdfLink: "https://indis.academy/prepdesk/syllabus/bams-syllabus/", reference: "NCISM Guidelines" },
          { name: "Rasashastra", pdfLink: "https://indis.academy/prepdesk/syllabus/bams-syllabus/", reference: "NCISM Guidelines" }
        ]
      }
    ]
  },
  {
    courseName: "BHMS",
    languages: ["English", "Marathi"],
    years: [
      {
        year: "1st Year",
        subjects: [
          { name: "Homoeopathic Pharmacy", pdfLink: "https://collegedunia.com/courses/bachelor-of-homeopathic-medicine-and-surgery-bhms/syllabus", reference: "NCH Syllabus" },
          { name: "Anatomy", pdfLink: "https://collegedunia.com/courses/bachelor-of-homeopathic-medicine-and-surgery-bhms/syllabus", reference: "NCH Syllabus" }
        ]
      }
    ]
  },
    {
    courseName: "B.Pharm",
    languages: ["English"],
    years: [
      {
        year: "1st Semester",
        subjects: [
          { name: "Human Anatomy and Physiology I", pdfLink: "https://www.pci.nic.in/pdf/Syllabus_B_Pharm.pdf", reference: "PCI Guidelines" },
          { name: "Pharmaceutical Analysis I", pdfLink: "https://www.pci.nic.in/pdf/Syllabus_B_Pharm.pdf", reference: "PCI Guidelines" }
        ]
      }
    ]
  },
  {
    courseName: "M.Pharm",
    languages: ["English"],
    years: [
      {
        year: "1st Semester",
        subjects: [
          { name: "Modern Pharmaceutical Analytical Techniques", pdfLink: "https://www.pci.nic.in/pdf/Syllabus_B_Pharm.pdf", reference: "PCI Guidelines" },
          { name: "Drug Delivery System", pdfLink: "https://www.pci.nic.in/pdf/Syllabus_B_Pharm.pdf", reference: "PCI Guidelines" }
        ]
      }
    ]
  },
  {
    courseName: "B.Sc Nursing",
    languages: ["English", "Kannada"],
    years: [
      {
        year: "1st Year",
        subjects: [
          { name: "Anatomy & Physiology", pdfLink: "https://www.indiannursingcouncil.org/uploads/pdf/B.Sc-nursing-syllabus.pdf", reference: "INC Syllabus" },
          { name: "Nutrition & Biochemistry", pdfLink: "https://www.indiannursingcouncil.org/uploads/pdf/B.Sc-nursing-syllabus.pdf", reference: "INC Syllabus" }
        ]
      }
    ]
  },
];

export const quizzes: Quiz[] = [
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
    course: "MBBS",
    subject: "Pharmacology",
    question: "What is the primary mechanism of action for paracetamol?",
    options: ["COX-1 inhibition", "COX-2 inhibition", "Inhibition of prostaglandin synthesis in the CNS", "Opioid receptor agonist"],
    correctAnswer: 2,
    explanation: "Paracetamol's primary mechanism is believed to be the inhibition of prostaglandin synthesis, primarily within the central nervous system (CNS).",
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
    course: "MBBS",
    subject: "Anatomy",
    question: "Which of the following is NOT a carpal bone?",
    options: ["Scaphoid", "Lunate", "Talus", "Trapezium"],
    correctAnswer: 2,
    explanation: "The Talus is a tarsal bone found in the ankle, not a carpal bone in the wrist.",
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
