import mitsuketaPreview from '../assets/projects/mitsuketa-preview.webp';
import omkarPortrait from '../assets/profile/omkar-portrait.webp';

const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons';

export const profile = {
  firstName: 'Omkar',
  lastName: 'Londhe',
  name: 'Omkar Londhe',
  title: 'Full-Stack, Cloud/DevOps & Game Developer',
  location: 'Pune, India (IST)',
  availability: 'B.Tech 2027 · Open to internships & full-time roles',
  tagline:
    'Computer Engineering student building scalable full-stack apps, automated cloud pipelines, and interactive games.',
  photo: omkarPortrait,
  photoAlt: 'Portrait of Omkar Londhe in a navy suit and tie',
  about:
    'I am a Computer Engineering student at MIT Academy of Engineering, Alandi, specializing in scalable full-stack web applications, automated DevOps pipelines, and immersive game development. With hands-on experience using Godot and Unreal Engine, I enjoy bridging robust backend architecture with engaging digital experiences in collaborative teams.',
  resumeUrl: null, // Drop a PDF in public/ and set '/Omkar-Londhe-Resume.pdf' to enable the Resume button
};

export const education = [
  {
    id: 'edu-1',
    degree: 'B.Tech. in Computer Engineering',
    institution: 'MIT Academy of Engineering',
    location: 'Alandi, Pune, Maharashtra',
    duration: '2023 – 2027',
    score: 'CGPA: 8.08 / 10',
    icon: 'graduation',
  },
  {
    id: 'edu-2',
    degree: '12th HSC',
    institution: 'Dnyantirth International School & Junior College',
    location: 'Ahilyanagar, Maharashtra',
    duration: '2023',
    score: '78.67%',
    icon: 'book',
  },
  {
    id: 'edu-3',
    degree: '10th SSC',
    institution: "Rayat Shikshan Sanstha's N.S.K.P. Vidyalay",
    location: 'Satral, Rahuri, Maharashtra',
    duration: '2021',
    score: '86.60%',
    icon: 'book',
  },
];

export const experience = [
  {
    id: 'exp-1',
    role: 'Full-Stack Development Intern – Spring Application (Java)',
    company: 'Campus Credentials',
    duration: 'Jun 2025 – Jul 2025',
    description:
      'Remote, live project-based internship focused on full-stack development using Java and Spring Boot.',
    highlights: [
      'Delivered end-to-end full-stack features inside a live Java and Spring Boot project environment',
      'Followed industry-standard REST API, database, and code-quality practices',
      'Collaborated remotely under agile sprint and review workflows',
    ],
    icon: 'briefcase',
  },
  {
    id: 'exp-2',
    role: 'Super 30 Program — Selected Student',
    company: 'MIT Academy of Engineering',
    duration: '2023 – Present',
    description:
      'Selected for MIT Academy of Engineering’s intensive Super 30 academic cohort for high-performing students.',
    highlights: [
      'Strengthened problem-solving and full-stack engineering fundamentals',
      'Mentored by senior industry veterans with 15+ years of experience',
      'Practiced industry-relevant architecture and development workflows',
    ],
    icon: 'award',
  },
  {
    id: 'exp-3',
    role: 'Game Developer & Collaborator',
    company: 'Vertex GDNA Club, MITAOE',
    duration: '2023 – Present',
    description:
      'Collaborated with a multidisciplinary student team of engineers and technical artists on interactive games.',
    highlights: [
      'Built core gameplay mechanics and interactive player systems',
      'Integrated 3D assets from Blender into Godot and Unreal Engine',
      'Contributed to iterative playtesting and club game-dev workshops',
    ],
    icon: 'gamepad',
  },
];

export const projectCategories = ['All', 'Full-Stack', 'Cloud/DevOps', 'AI/ML', 'Game Dev'];

export const projects = [
  {
    id: 'project-1',
    title: 'MediBook',
    subtitle: 'Full-Stack Healthcare Management System',
    category: 'Full-Stack',
    description:
      'Scalable medical booking platform built with Spring Boot and React to streamline doctor–patient scheduling workflows.',
    tech: ['Java', 'Spring Boot', 'React', 'MySQL', 'REST APIs', 'Docker', 'Jenkins'],
    link: 'https://github.com/omkarlondhe2849/MediBook',
    linkLabel: 'View Repository',
    isProfileFallback: false,
    color: '#0369a1',
    rgb: '3, 105, 161',
    gradient: 'linear-gradient(135deg, #0369a1, #0284c7)',
    date: 'Oct 2025 – Jan 2026',
    highlights: [
      'Containerized with Docker and automated CI/CD pipelines via Jenkins',
      'Maintained environment parity across dev and deployment stages',
      'Managed database migrations and persistent storage volumes',
    ],
  },
  {
    id: 'project-2',
    title: 'Mitsuketa',
    subtitle: 'Dual-Mode Media Fingerprinting System',
    category: 'Full-Stack',
    description:
      'Full-stack media identification platform inspired by Shazam and YouTube Content ID, achieving 90%+ accuracy on noisy clips.',
    tech: ['Python', 'FastAPI', 'React', 'Vite', 'PostgreSQL', 'FFmpeg', 'Librosa', 'BK-Trees'],
    link: 'https://github.com/omkarlondhe2849/Mitsuketa',
    linkLabel: 'View Repository',
    isProfileFallback: false,
    image: mitsuketaPreview,
    imageAlt: 'Mitsuketa web application landing page for audio and video fingerprinting',
    color: '#6d28d9',
    rgb: '109, 40, 217',
    gradient: 'linear-gradient(135deg, #6d28d9, #7c3aed)',
    date: 'Academic Project',
    highlights: [
      'Dual-mode matching: Constellation Maps (STFT) for audio and pHash for video',
      '53× query speedup using BK-Tree metric-space indexing',
      'Implemented RBAC and achieved 90%+ accuracy on noisy 10-second clips',
    ],
  },
  {
    id: 'project-3',
    title: 'AI Crop Doctor',
    subtitle: 'Agricultural Diagnostic Platform',
    category: 'AI/ML',
    description:
      'Mobile-friendly web application serving as a decision-support tool for real-time leaf disease detection.',
    tech: ['Python', 'TensorFlow', 'Keras', 'MobileNetV2', 'Flask', 'JavaScript'],
    link: 'https://github.com/omkarlondhe2849',
    linkLabel: 'GitHub Profile',
    isProfileFallback: true,
    color: '#be123c',
    rgb: '190, 18, 60',
    gradient: 'linear-gradient(135deg, #be123c, #e11d48)',
    date: 'Academic Project',
    highlights: [
      'Fine-tuned a MobileNetV2 CNN for multi-class leaf disease classification',
      'Built a lightweight Flask inference backend for quick image predictions',
      'Designed a mobile-friendly interface delivering actionable diagnostic results',
    ],
  },
  {
    id: 'project-4',
    title: 'Vertex',
    subtitle: '2D Wave-Based Arena Survival Game',
    category: 'Game Dev',
    description:
      'Wave-based 2D arena survival game built in Godot 4 featuring finite state machines, dynamic difficulty scaling, and animation-synced combat.',
    tech: ['Godot Engine 4', 'GDScript'],
    link: 'https://github.com/omkarlondhe2849',
    linkLabel: 'GitHub Profile',
    isProfileFallback: true,
    liveUrl: 'https://omkarlondhe2849.github.io/Vertex_Platform/',
    liveLabel: 'Play Vertex',
    color: '#047857',
    rgb: '4, 120, 87',
    gradient: 'linear-gradient(135deg, #047857, #059669)',
    date: 'Academic Project',
    highlights: [
      'Engineered finite state machines for player and enemy behavior transitions',
      'Implemented enemy AI with dynamic scaling as survival waves progress',
      'Synced melee hitboxes directly to sprite animation frames',
    ],
  },
  {
    id: 'project-5',
    title: 'MediBook AWS Cloud Infrastructure',
    subtitle: 'Scalable AWS Architecture & CI/CD',
    category: 'Cloud/DevOps',
    description:
      'Automated AWS network topology and CI/CD pipeline supporting the MediBook healthcare platform.',
    tech: ['AWS', 'CloudFormation', 'Terraform', 'Jenkins', 'Docker', 'EC2', 'S3', 'CloudFront', 'IAM'],
    link: 'https://github.com/omkarlondhe2849/MediBook',
    linkLabel: 'MediBook Repo',
    isProfileFallback: false,
    color: '#b45309',
    rgb: '180, 83, 9',
    gradient: 'linear-gradient(135deg, #b45309, #d97706)',
    date: 'Oct 2025 – Jan 2026',
    highlights: [
      'Provisioned cloud infrastructure as code using AWS CloudFormation and Terraform',
      'Deployed Dockerized containers on EC2 and served static assets from S3 under least-privilege IAM policies',
      'Accelerated content delivery with AWS CloudFront CDN',
    ],
  },
];

export const skillCategories = [
  {
    category: 'Languages',
    icon: 'code',
    color: '#0369a1',
    rgb: '3, 105, 161',
    skills: [
      { name: 'C++', icon: `${DEVICON}/cplusplus/cplusplus-original.svg`, fallback: 'C+' },
      { name: 'Java', icon: `${DEVICON}/java/java-original.svg`, fallback: 'Jv' },
      { name: 'Python', icon: `${DEVICON}/python/python-original.svg`, fallback: 'Py' },
      { name: 'JavaScript', icon: `${DEVICON}/javascript/javascript-original.svg`, fallback: 'JS' },
      { name: 'HTML/CSS', icon: `${DEVICON}/html5/html5-original.svg`, fallback: 'H5' },
      { name: 'SQL', icon: null, fallback: 'DB' },
      { name: 'GDScript', icon: `${DEVICON}/godot/godot-original.svg`, fallback: 'GD' },
    ],
  },
  {
    category: 'Frameworks & Data',
    icon: 'layers',
    color: '#6d28d9',
    rgb: '109, 40, 217',
    skills: [
      { name: 'Spring Boot', icon: `${DEVICON}/spring/spring-original.svg`, fallback: 'SB' },
      { name: 'React', icon: `${DEVICON}/react/react-original.svg`, fallback: 'Re' },
      { name: 'FastAPI', icon: `${DEVICON}/fastapi/fastapi-original.svg`, fallback: 'FA' },
      { name: 'Flask', icon: `${DEVICON}/flask/flask-original.svg`, fallback: 'Fl' },
      { name: 'TensorFlow', icon: `${DEVICON}/tensorflow/tensorflow-original.svg`, fallback: 'TF' },
      { name: 'MySQL', icon: `${DEVICON}/mysql/mysql-original.svg`, fallback: 'MY' },
      { name: 'PostgreSQL', icon: `${DEVICON}/postgresql/postgresql-original.svg`, fallback: 'PG' },
    ],
  },
  {
    category: 'DevOps & Cloud',
    icon: 'cloud',
    color: '#047857',
    rgb: '4, 120, 87',
    skills: [
      { name: 'Docker', icon: `${DEVICON}/docker/docker-original.svg`, fallback: 'Dk' },
      { name: 'Kubernetes', icon: `${DEVICON}/kubernetes/kubernetes-plain.svg`, fallback: 'K8' },
      { name: 'Jenkins', icon: `${DEVICON}/jenkins/jenkins-original.svg`, fallback: 'Jk' },
      { name: 'AWS', icon: `${DEVICON}/amazonwebservices/amazonwebservices-original-wordmark.svg`, fallback: 'AW' },
      { name: 'Terraform', icon: `${DEVICON}/terraform/terraform-original.svg`, fallback: 'Tf' },
      { name: 'CloudFormation', icon: null, fallback: 'CF' },
    ],
  },
  {
    category: 'Core Competencies',
    icon: 'cpu',
    color: '#be123c',
    rgb: '190, 18, 60',
    skills: [
      { name: 'DSA', icon: null, fallback: 'DS' },
      { name: 'System Design', icon: null, fallback: 'SD' },
      { name: 'REST APIs', icon: null, fallback: 'AP' },
    ],
  },
  {
    category: 'Tools & Platforms',
    icon: 'wrench',
    color: '#b45309',
    rgb: '180, 83, 9',
    skills: [
      { name: 'Git', icon: `${DEVICON}/git/git-original.svg`, fallback: 'Gt' },
      { name: 'GitHub', icon: `${DEVICON}/github/github-original.svg`, fallback: 'GH' },
      { name: 'Postman', icon: `${DEVICON}/postman/postman-original.svg`, fallback: 'Pm' },
      { name: 'Linux', icon: `${DEVICON}/linux/linux-original.svg`, fallback: 'Lx' },
      { name: 'FFmpeg', icon: null, fallback: 'FF' },
    ],
  },
  {
    category: 'Game Engines',
    icon: 'gamepad',
    color: '#0f766e',
    rgb: '15, 118, 110',
    skills: [
      { name: 'Godot Engine', icon: `${DEVICON}/godot/godot-original.svg`, fallback: 'Gd' },
      { name: 'Unreal Engine', icon: `${DEVICON}/unrealengine/unrealengine-original.svg`, fallback: 'UE' },
    ],
  },
];

export const achievements = [
  {
    id: 'ach-1',
    metric: 'Super 30',
    label: 'Cohort Selection',
    description: "Selected for MITAOE's intensive engineering training cohort for top-performing students.",
    color: '#b45309',
  },
  {
    id: 'ach-2',
    metric: '8.08',
    label: 'CGPA (out of 10)',
    description: 'B.Tech. in Computer Engineering at MIT Academy of Engineering, Alandi, Pune.',
    color: '#0369a1',
  },
];

export const certifications = [
  {
    id: 'cert-1',
    title: 'Spring Application Development (Java)',
    issuer: 'Campus Credentials',
    note: 'Internship & training certificate',
    date: 'Jul 2025',
    link: null,
    color: '#047857',
  },
  {
    id: 'cert-2',
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services (AWS)',
    note: 'Cloud fundamentals certification',
    date: 'Sep 2026',
    link: null,
    color: '#b45309',
  },
  {
    id: 'cert-3',
    title: 'Red Hat System Administration II (RH134)',
    issuer: 'Red Hat',
    note: 'RHCSA exam-track course',
    date: '2026',
    link: null,
    color: '#be123c',
  },
];

export const contact = {
  email: 'omkarlondhe2849@gmail.com',
  collegeEmail: '202301040027@mitaoe.ac.in',
  github: 'https://github.com/omkarlondhe2849',
  linkedin: 'https://www.linkedin.com/in/omkar-londhe-4619aa324',
  phone: '+91 80554 39422',
};
