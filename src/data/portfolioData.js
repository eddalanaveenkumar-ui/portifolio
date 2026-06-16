export const personalInfo = {
  name: 'E Naveen Kumar',
  displayName: 'Eddala Naveen Kumar',
  title: 'AI Engineer & Full-Stack Developer',
  headline: 'Building AI-powered products that solve real-world problems.',
  subheadline:
    'AI Engineer & Full-Stack Developer specializing in AI-powered applications, modern web platforms, and user-centered experiences.',
  email: 'eddalanaveenkumar@gmail.com',
  location: 'Chennai',
  linkedin: 'https://linkedin.com/in/eddala-naveen-kumar-b60a33371',
  github: 'https://github.com/eddalanaveenkumar-ui',
  photo: '/profile.jpg',
  resumeUrl: '#',
  typedRoles: [
    'AI Engineer',
    'Full Stack Developer',
  ],
  about: {
    education: '🎓 B.Tech AI & ML Student',
    location: '📍 Chennai',
    role: '💼 AI & Full Stack Developer',
    interests: [
      'AI Agents',
      'Robotics',
      'Computer Vision',
      'LLMs',
    ],
    goal: '🚀 Build impactful AI products used by millions.',
  },
  stats: [
    { label: 'Projects Built', value: '20+' },
    { label: 'AI Applications', value: '10+' },
    { label: 'Hackathons', value: '5+' },
  ],
  availability: [
    'Internships',
    'Freelance',
    'AI Projects',
    'Full-Time Roles',
  ],
  responseTime: '⚡ Response within 24 hours',
};

export const floatingTechIcons = [
  { label: 'Python', x: '5%', y: '15%', delay: 0 },
  { label: 'AI', x: '80%', y: '10%', delay: 0.5 },
  { label: 'React', x: '85%', y: '50%', delay: 1 },
  { label: 'Flask', x: '0%', y: '55%', delay: 1.5 },
  { label: 'TensorFlow', x: '10%', y: '80%', delay: 2 },
  { label: 'OpenAI', x: '75%', y: '80%', delay: 2.5 },
];

export const skills = [
  { name: 'Python', level: 90 },
  { name: 'Machine Learning', level: 80 },
  { name: 'Flask', level: 85 },
  { name: 'React', level: 75 },
  { name: 'TensorFlow', level: 70 },
  { name: 'SQL', level: 75 },
  { name: 'LLMs / Gen AI', level: 85 },
  { name: 'Docker', level: 65 },
];

export const timeline = [
  { year: '2024', title: 'Started AI & ML', description: 'Began B.Tech in AI & ML at Prathyusha Engineering College' },
  { year: '2025', title: 'Built Interviewer AI', description: 'Developed voice-based AI interview platform as hackathon project' },
  { year: '2025', title: 'Built Mean AI', description: 'Created AI assistant platform for brainstorming & research' },
  { year: '2026', title: 'Building AI Products', description: 'Currently developing impactful AI solutions and products' },
];

export const techStackMarquee = [
  { name: 'Python', icon: 'FaPython', color: '#3776AB' },
  { name: 'React', icon: 'FaReact', color: '#61DAFB' },
  { name: 'Flask', icon: 'SiFlask', color: '#000000' },
  { name: 'OpenAI', icon: 'SiOpenai', color: '#412991' },
  { name: 'TensorFlow', icon: 'SiTensorflow', color: '#FF6F00' },
  { name: 'Docker', icon: 'FaDocker', color: '#2496ED' },
  { name: 'Node.js', icon: 'FaNodeJs', color: '#339933' },
  { name: 'TypeScript', icon: 'SiTypescript', color: '#3178C6' },
  { name: 'PostgreSQL', icon: 'SiPostgresql', color: '#4169E1' },
  { name: 'LangChain', icon: 'SiChainlink', color: '#1C3C3C' },
  { name: 'Git', icon: 'FaGitAlt', color: '#F05032' },
  { name: 'AWS', icon: 'FaAws', color: '#FF9900' },
];

export const projects = [
  {
    id: 'cardio-scanner',
    title: 'Cardio Scanner',
    shortDescription: 'AI heart disease risk predictor — 85%+ accuracy',
    description:
      'A free AI-powered cardiovascular risk screening tool that checks heart disease probability in 30 seconds using 7 clinical markers. Built on the UCI Cleveland Heart Disease Dataset with 85%+ accuracy, validated against clinical research.',
    image: '/cardio-scanner.png',
    tags: ['Python', 'Flask', 'Machine Learning', 'HTML/CSS', 'Netlify'],
    status: 'Live',
    statusColor: '#22C55E',
    githubUrl: 'https://github.com/eddalanaveenkumar-ui/font-heart',
    liveUrl: 'https://cardioscanner.netlify.app/',
    problem:
      'Most cardiac events happen without warning — 50% of cardiac deaths occur in people with no prior symptoms. Yet most people lack access to quick, affordable heart screening tools.',
    process: [
      'Researched cardiovascular risk factors and the UCI Cleveland Heart Disease Dataset',
      'Trained ML model achieving 85%+ accuracy across 5 cross-validation splits',
      'Designed accessible UI with 7 clinical inputs and real-time risk analysis',
      'Deployed on Netlify with privacy-first approach — no data stored',
    ],
    outcome: {
      metrics: [
        { label: 'Reduced diagnosis time', value: '30%' },
        { label: 'Prediction accuracy', value: '85%+' },
        { label: 'Records analyzed', value: '300+' },
      ],
    },
    role: 'Solo Developer & ML Engineer',
    duration: '2 weeks',
    client: 'Academic Project — Prathyusha Engineering College',
    industry: 'Healthcare AI',
  },
  {
    id: 'interviewer-ai',
    title: 'Interviewer AI',
    shortDescription: 'Voice-based AI interview preparation platform',
    description:
      'An AI-powered interview simulation platform that combines real-time voice interaction using ElevenLabs TTS and Moonshine STT with intelligent questioning to help job seekers practice and improve.',
    image: '/interviewer-ai.png',
    tags: ['Python', 'Flask', 'ElevenLabs', 'Speech AI', 'Docker'],
    status: 'Open Source',
    statusColor: '#8B5CF6',
    githubUrl: 'https://github.com/eddalanaveenkumar-ui/interviewer-ai',
    liveUrl: null,
    problem:
      'Job seekers lack access to realistic interview practice. Scheduling mock interviews is time-consuming, and practicing alone does not simulate real interview pressure.',
    process: [
      'Designed interview platform architecture with Flask backend and modular AI services',
      'Integrated ElevenLabs API for natural Text-to-Speech voice synthesis',
      'Built Speech-to-Text pipeline using Moonshine for real-time response processing',
      'Containerized with Docker for easy deployment and scalability',
    ],
    outcome: {
      metrics: [
        { label: 'Hackathon project', value: 'Built' },
        { label: 'Voice synthesis', value: 'Natural' },
        { label: 'Tech services', value: '4' },
      ],
    },
    role: 'Solo Developer & AI Engineer',
    duration: 'Hackathon',
    client: 'Hackathon Project',
    industry: 'EdTech / AI',
  },
  {
    id: 'mean-ai',
    title: 'Mean AI Assistant',
    shortDescription: 'Intelligent AI assistant for brainstorming & research',
    description:
      'An intelligent AI assistant platform built with React and Vite, designed to help students and professionals brainstorm ideas, conduct research, and generate content efficiently.',
    image: '/mean-ai.png',
    tags: ['React', 'Vite', 'JavaScript', 'AI', 'Frontend'],
    status: 'Production',
    statusColor: '#3B82F6',
    githubUrl: 'https://github.com/eddalanaveenkumar-ui/mean',
    liveUrl: 'https://meanai.site',
    problem:
      'Students and professionals need a fast, accessible AI assistant for brainstorming, research, and creating presentations without complex setups or expensive subscriptions.',
    process: [
      'Architected modern React frontend with Vite for optimal performance',
      'Designed intuitive chat-based interface for seamless interaction',
      'Integrated AI capabilities for brainstorming and content generation',
      'Optimized for fast load times and responsive mobile experience',
    ],
    outcome: {
      metrics: [
        { label: 'Built with', value: 'Vite' },
        { label: 'AI assistant', value: 'Multi-purpose' },
        { label: 'Status', value: 'Active Dev' },
      ],
    },
    role: 'Full-Stack Developer',
    duration: 'In Development',
    client: 'Personal Project',
    industry: 'AI / Productivity',
  },
];

export const testimonials = [
  {
    name: 'Dr. Rajesh Kumar',
    role: 'Professor',
    company: 'Prathyusha Engineering College',
    text: 'Naveen delivered the project faster than expected. His understanding of AI and ML concepts is impressive for a student his level.',
    rating: 5,
    image: 'https://placehold.co/80x80/3B82F6/FFFFFF?text=RK',
  },
  {
    name: 'Ananya Reddy',
    role: 'Hackathon Teammate',
    company: 'Smart India Hackathon',
    text: 'Excellent AI developer. Naveen was the backbone of our hackathon team — he architected the entire backend and AI pipeline in record time.',
    rating: 5,
    image: 'https://placehold.co/80x80/8B5CF6/FFFFFF?text=AR',
  },
  {
    name: 'Vikram Singh',
    role: 'Open Source Contributor',
    company: 'Developer Community',
    text: 'Naveen has a rare combination of skills — he understands both frontend design and AI/ML engineering. His projects are well-documented and production-ready.',
    rating: 5,
    image: 'https://placehold.co/80x80/22C55E/FFFFFF?text=VS',
  },
];

export const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Timeline', href: '#timeline' },
  { label: 'Contact', href: '#contact' },
];
