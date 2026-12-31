import {
  Code2, Globe, Database, Boxes, Heart, GraduationCap, School, BookOpen,
  BrainCircuit, Terminal, Sparkles, Rocket, MapPin, Mail, Github,
  Linkedin, Award, Trophy, Languages, Briefcase,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export const profile = {
  name: 'Vishnupriya K',
  subtitle: 'BCA Student | Aspiring IT Professional | Technology Enthusiast',
  headline: 'Exploring Technology. Building Intelligent Solutions.',
  description:
    "I'm a Computer Applications student specializing in Artificial Intelligence, Big Data and Cyber Security. I enjoy exploring emerging technologies, developing practical solutions and continuously improving my technical skills.",
  location: 'Kasaragod, Kerala, India',
  email: 'vishnupiyaa07@gmail.com',
  github: 'https://github.com/vishnupiyaa07',
  githubUser: 'vishnupiyaa07',
  linkedin: 'https://linkedin.com/in/vishnupriya.k',
  resumePath: '/Vishnupriya_K_Resume.pdf',
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export const aboutText = [
  "I'm Vishnupriya K, a Bachelor of Computer Applications student at Shree Devi College of Information Science, Mangalore, affiliated with Mangalore University.",
  'My academic interests include Artificial Intelligence, Big Data and Cyber Security. I have a foundation in programming, web technologies and database management.',
  "Through academic learning, practical projects and internship experience, I'm developing technical skills and exploring opportunities in the IT industry.",
];

export const aboutCards: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: GraduationCap, title: 'Academic Focus', text: 'BCA at Shree Devi College of Information Science, Mangalore — Mangalore University.' },
  { icon: BrainCircuit, title: 'Specialization', text: 'Artificial Intelligence, Big Data and Cyber Security.' },
  { icon: Code2, title: 'Foundation', text: 'Programming, web technologies and database management.' },
  { icon: Rocket, title: 'Career Interest', text: 'Exploring opportunities in the IT industry through projects and internships.' },
];

export type SkillCategory = 'All' | 'Programming' | 'Web' | 'Database' | 'Frameworks' | 'Soft Skills';

export const skillCategories: { id: SkillCategory; label: string; icon: LucideIcon }[] = [
  { id: 'All', label: 'All', icon: Sparkles },
  { id: 'Programming', label: 'Programming', icon: Code2 },
  { id: 'Web', label: 'Web Technologies', icon: Globe },
  { id: 'Database', label: 'Database', icon: Database },
  { id: 'Frameworks', label: 'Frameworks & APIs', icon: Boxes },
  { id: 'Soft Skills', label: 'Soft Skills', icon: Heart },
];

export interface Skill {
  name: string;
  category: Exclude<SkillCategory, 'All'>;
  relatedProjects?: string[];
}

export const skills: Skill[] = [
  { name: 'C', category: 'Programming' },
  { name: 'C++', category: 'Programming' },
  { name: 'Java', category: 'Programming' },
  { name: 'Python', category: 'Programming', relatedProjects: ['smartassist'] },
  { name: 'R', category: 'Programming' },
  { name: 'HTML', category: 'Web' },
  { name: 'CSS', category: 'Web' },
  { name: 'JavaScript', category: 'Web' },
  { name: 'PHP', category: 'Web' },
  { name: 'SQL', category: 'Database' },
  { name: 'Flask', category: 'Frameworks', relatedProjects: ['smartassist'] },
  { name: 'Google Gemini API', category: 'Frameworks', relatedProjects: ['smartassist'] },
  { name: 'Communication', category: 'Soft Skills' },
  { name: 'Problem-Solving', category: 'Soft Skills' },
  { name: 'Adaptability', category: 'Soft Skills' },
  { name: 'Time Management', category: 'Soft Skills' },
];

export const education = [
  {
    icon: GraduationCap,
    title: 'BCA',
    institution: 'Shree Devi College of Information Science, Mangalore',
    board: 'Mangalore University',
    period: '2024–2027',
    score: 'CGPA: 9.71',
    detail: 'Specialization: AI, Big Data and Cyber Security.',
    current: true,
  },
  {
    icon: School,
    title: 'PUC',
    institution: 'GHSS Kumbla, Kasaragod',
    board: 'Commerce',
    period: '2022–2023',
    score: '98%',
    detail: '',
    current: false,
  },
  {
    icon: BookOpen,
    title: 'SSLC',
    institution: 'St. Monica English Medium School, Kumbla',
    board: '',
    period: '2021',
    score: '87%',
    detail: '',
    current: false,
  },
];

export const experience = {
  role: 'Full Stack Web Development Intern',
  company: 'Zephyr Technologies & Solutions Pvt. Ltd., Mangalore',
  status: 'Ongoing',
  icon: Briefcase,
  responsibilities: [
    'Practical exposure to frontend development using HTML, CSS and JavaScript.',
    'Learning full stack development concepts.',
    'Understanding professional working practices alongside the development team.',
  ],
};

export type ProjectStatus = 'In Progress' | 'Completed' | 'Planned';

export interface Project {
  id: string;
  title: string;
  category: string;
  status: ProjectStatus;
  short: string;
  description: string;
  technologies: string[];
  features?: string[];
  featured?: boolean;
  githubUrl?: string;
  liveUrl?: string;
}

export const projectCategories = ['All', 'AI / Machine Learning', 'Web Development'];

export const projects: Project[] = [
  {
    id: 'smartassist',
    title: 'SmartAssist – AI-Powered Student Academic Assistant',
    category: 'AI / Machine Learning',
    status: 'In Progress',
    short: 'An AI-powered academic assistant designed to support student learning and examination preparation.',
    description:
      'SmartAssist is an AI-powered academic assistant designed to support student learning and examination preparation. It combines a Python and Flask backend with the Google Gemini API to provide study support tailored to students.',
    technologies: ['Python', 'Flask', 'Google Gemini API'],
    features: [
      'Academic Information',
      'Topic Explanations',
      'Summaries',
      'Study Support',
      'Practice Questions',
    ],
    featured: true,
  },
];

export const achievements = [
  {
    icon: Trophy,
    title: 'Academic Excellence Award',
    description:
      'Recognized for academic performance with Academic Excellence Awards in both the first and second years of BCA.',
  },
];

export const languages = [
  { name: 'English', icon: Languages },
  { name: 'Malayalam', icon: Languages },
  { name: 'Kannada', icon: Languages },
];

export type MilestoneStatus = 'completed' | 'ongoing' | 'future';

export const learningJourney: {
  title: string;
  detail: string;
  status: MilestoneStatus;
  period: string;
}[] = [
  { title: 'BCA academic journey', detail: 'Bachelor of Computer Applications at Shree Devi College of Information Science, Mangalore.', status: 'ongoing', period: '2024 – 2027' },
  { title: 'Programming language learning', detail: 'Building foundations in C, C++, Java, Python and R.', status: 'ongoing', period: 'Ongoing' },
  { title: 'Web development learning', detail: 'HTML, CSS, JavaScript and backend concepts with Flask.', status: 'ongoing', period: 'Ongoing' },
  { title: 'Internship experience', detail: 'Full Stack Web Development Intern at Zephyr Technologies & Solutions Pvt. Ltd., Mangalore.', status: 'ongoing', period: 'Ongoing' },
  { title: 'SmartAssist development', detail: 'Developing an AI-powered student academic assistant with Python, Flask and the Google Gemini API.', status: 'ongoing', period: 'In Progress' },
  { title: 'Future technical learning', detail: 'Continuing to explore AI, Big Data and Cyber Security.', status: 'future', period: 'Ahead' },
];

export const terminalResponses: Record<string, string[]> = {
  help: [
    'Available commands:',
    '  about        Short introduction',
    '  skills       Technical skills',
    '  education    Academic background',
    '  projects     Project showcase',
    '  experience   Internship experience',
    '  contact      How to reach me',
    '  clear        Clear the terminal',
  ],
  about: [
    "Vishnupriya K — BCA student at Shree Devi College of",
    'Information Science, Mangalore (Mangalore University),',
    'specializing in AI, Big Data and Cyber Security.',
  ],
  skills: [
    'Programming : C, C++, Java, Python, R',
    'Web         : HTML, CSS, JavaScript, PHP',
    'Database    : SQL',
    'Frameworks  : Flask, Google Gemini API',
    'Soft skills : Communication, Problem-Solving,',
    '              Adaptability, Time Management',
  ],
  education: [
    'BCA  - Shree Devi College of Information Science,',
    '       Mangalore (2024-2027) - CGPA 9.71',
    'PUC  - GHSS Kumbla, Kasaragod (2022-2023) - 98%',
    'SSLC - St. Monica English Medium School (2021) - 87%',
  ],
  projects: [
    'SmartAssist - AI-Powered Student Academic Assistant',
    '  Python, Flask, Google Gemini API (In Progress)',
    '  Supports topic explanations, summaries, study',
    '  support and practice questions.',
  ],
  experience: [
    'Full Stack Web Development Intern (Ongoing)',
    'Zephyr Technologies & Solutions Pvt. Ltd., Mangalore',
    '- Frontend development with HTML, CSS and JavaScript',
    '- Learning full stack development concepts',
  ],
  contact: [
    'Email    : vishnupiyaa07@gmail.com',
    'GitHub   : github.com/vishnupiyaa07',
    'LinkedIn : linkedin.com/in/vishnupriya.k',
    'Location : Kasaragod, Kerala, India',
  ],
};

export const contactInfo = [
  { icon: MapPin, label: 'Location', value: 'Kasaragod, Kerala, India' },
  { icon: Mail, label: 'Email', value: 'vishnupiyaa07@gmail.com', href: 'mailto:vishnupiyaa07@gmail.com' },
  { icon: Github, label: 'GitHub', value: 'github.com/vishnupiyaa07', href: 'https://github.com/vishnupiyaa07' },
  { icon: Linkedin, label: 'LinkedIn', value: 'linkedin.com/in/vishnupriya.k', href: 'https://linkedin.com/in/vishnupriya.k' },
];

export const suggestedQuestions = [
  'What is your educational background?',
  'What technical skills do you have?',
  'Tell me about your internship.',
  'What is SmartAssist?',
  'What awards have you received?',
  'How can I contact you?',
];

export const chatGreeting =
  "Hello! I'm the portfolio assistant for Vishnupriya K. Ask me about her education, skills, internship, projects, achievements or contact details. (Rule-based assistant using verified portfolio information.)";

export const icons = { Award, Terminal, Languages };
