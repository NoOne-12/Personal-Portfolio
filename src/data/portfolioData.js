export const portfolioData = {
  personalInfo: {
    name: "Naol Gelana",
    role: "Software Engineering Student & Frontend Developer",
    headline:
      "Building Real-World Software Solutions as a Passionate SE Student at ASTU",
    location: "Adama, Ethiopia (Open to Remote)",
    status: "Open to Opportunities & Collaboration",
    bioShort:
      "Software Engineering student at ASTU with hands-on experience building web apps, Java backends, Flutter mobile apps, and AI-powered tools since 2023.",
    bioLong: [
      "Hello! I'm Naol Gelana, a Software Engineering student at Adama Science and Technology University (ASTU) in Adama, Ethiopia. I'm deeply passionate about turning ideas into functional, well-crafted digital products.",
      "Since 2023, I've been actively building real-world projects — from a university-wide clearance management system adopted at ASTU to an AI-powered RAGChat Bot using Java and Spring Boot, a Campus Navigator mobile app with Flutter, and a range of frontend web applications built with HTML, CSS, and JavaScript.",
      "My toolkit spans frontend development (HTML, CSS, JS, React), backend systems (Java, Spring Boot, PHP, MySQL), mobile (Flutter/Dart), and languages like Python and C++. I thrive on solving real problems with clean, maintainable code and continuously learning new technologies.",
    ],
    resumeUrl: "/resume.html",
    socialLinks: {
      github: "https://github.com/NoOne-12",
      linkedin: "https://linkedin.com",
      twitter: "https://www.linkedin.com/in/naol-g-2a0573320/",
      dev: "https://dev.to",
    },
  },

  stats: [
    { number: "2+", label: "Years Learning" },
    { number: "20+", label: "Projects Built" },
    { number: "100%", label: "Passion & Drive" },
    { number: "150+", label: "GitHub Contributions" },
  ],

  projects: [
    {
      id: "project-1",
      title: "PROODOS",
      category: "Full Stack",
      description:
        "A full-stack learning platform built with React and Node.js. Helps users create personalized roadmaps, track skills, set learning goals, and visualize their progress and consistency over time.",
      techStack: [
        "TypeScript",
        "NodeJs",
        "ExpressJs",
        "HTML",
        "TailwindCSS",
        "PosgreSQL",
        "Prisma",
      ],
      liveUrl: "https://proodos-client.vercel.app/",
      githubUrl: "https://github.com/NoOne-12/Proodos",
      featured: true,
      accentColor: "from-emerald-700 to-teal-900",
      imageTag: "Proodos - Learning Tracker",
      imageUrl:
        "https://s0.wp.com/mshots/v1/https%3A%2F%2Fproodos-client.vercel.app?w=800",
    },
    {
      id: "project-2",
      title: "RAGChat Bot",
      category: "Backend",
      description:
        "An intelligent Retrieval-Augmented Generation chatbot built with Java and Spring Boot. Combines a powerful REST backend with a clean HTML/CSS frontend to deliver context-aware, document-grounded AI conversations in real time.",
      techStack: ["Java", "Spring Boot", "RAG", "HTML", "CSS"],
      liveUrl: "#",
      githubUrl: "https://github.com/NoOne-12/RagChatBot",
      featured: true,
      accentColor: "from-emerald-700 to-teal-900",
      imageTag: "AI Chatbot",
      imageUrl:
        "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&q=80",
    },
    {
      id: "project-3",

      title: "Full Stack ToDo List",
      category: "Full Stack",
      description:
        "A fullstack task management application built with React, Node.js, Express, and MySQL. Combines a secure RESTful backend with a dynamic, responsive frontend to deliver seamless CRUD operations, persistent storage, and real‑time task updates. Designed for productivity, it offers an intuitive interface, efficient database integration, and scalable architecture for organizing and tracking daily goals with ease.",
      techStack: [
        "JavaScript",
        "NodeJS",
        "ExpressJs",
        "HTML",
        "CSS",
        "React",
        "MySQL",
      ],
      liveUrl: "https://to-do-list-full-stack-gamma.vercel.app/",
      githubUrl: "https://github.com/NoOne-12/ToDo-List-FullStack",
      featured: true,
      accentColor: "from-emerald-700 to-teal-900",
      imageTag: "ToDo List",
      imageUrl:
        "https://s0.wp.com/mshots/v1/https%3A%2F%2Fto-do-list-full-stack-gamma.vercel.app?w=800",
    },
    {
      id: "project-4",
      title: "Campus Navigator",
      category: "Mobile",
      description:
        "A cross-platform mobile app built with Flutter and Dart that helps students and visitors navigate university campuses with interactive maps, building directories, and turn-by-turn indoor guidance.",
      techStack: ["Flutter", "Dart", "Google Maps API"],
      liveUrl: "#",
      githubUrl: "https://github.com/NoOne-12/campus-navigator",
      featured: true,
      accentColor: "from-violet-700 to-purple-900",
      imageTag: "Mobile Navigation",
      imageUrl:
        "https://navigine.com/assets/web/news_files/2023/campus-navigation-app.png",
    },
    {
      id: "project-5",
      title: "ASTU Clearance & Exit Management System",
      category: "Full Stack",
      description:
        "A comprehensive institutional system for Adama Science & Technology University managing student clearance workflows and exit processes. Features role-based dashboards for students, departments, and admin with a PHP/MySQL backend.",
      techStack: ["HTML", "CSS", "JavaScript", "React", "PHP", "MySQL"],
      liveUrl: "#",
      githubUrl:
        "https://github.com/let-if/web-engineering-ASTU-clearance-management-system",
      featured: false,
      accentColor: "from-amber-600 to-orange-900",
      imageTag: "University System",
      imageUrl:
        "https://tse4.mm.bing.net/th/id/OIP.kX7ZfLV_0JgPCIUmw5GjIwHaD3?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    },
    {
      id: "project-6",
      title: "E-Commerce Store",
      category: "Frontend",
      description:
        "A fully responsive e-commerce storefront built with vanilla HTML, CSS, and JavaScript. Includes product listings, a dynamic shopping cart, category filters, and a checkout flow — no frameworks, pure web fundamentals.",
      techStack: ["HTML", "CSS", "JavaScript"],
      liveUrl: "#",
      githubUrl: "https://github.com/NoOne-12/E-commerce-Front-End",
      featured: false,
      accentColor: "from-rose-700 to-pink-900",
      imageTag: "Online Shop",
      imageUrl:
        "https://i.pinimg.com/736x/c1/c5/a3/c1c5a3537d3a2ed0b448cf64e92df76d.jpg",
    },
    {
      id: "project-7",
      title: "QR Code Generator",
      category: "Frontend",
      description:
        "A lightweight browser-based tool that instantly generates scannable QR codes from any text, URL, or data input. Supports custom colors, sizes, and one-click PNG download — zero backend required.",
      techStack: ["HTML", "CSS", "JavaScript", "QR Library"],
      liveUrl: "#",
      githubUrl: "https://github.com/NoOne-12/QR-Code-Generator",
      featured: false,
      accentColor: "from-slate-600 to-gray-900",
      imageTag: "QR Generator",
      imageUrl:
        "https://images.unsplash.com/photo-1595079676339-1534801ad6cf?w=600&q=80",
    },
    {
      id: "project-8",
      title: "Image Gallery",
      category: "Frontend",
      description:
        "A dynamic and responsive image gallery with smooth masonry layout, lightbox preview, category filtering, and lazy-loading for optimal performance. Built purely with HTML, CSS, and JavaScript.",
      techStack: ["HTML", "CSS", "JavaScript"],
      liveUrl: "#",
      githubUrl: "https://github.com/NoOne-12/Image-Gallery",
      featured: false,
      accentColor: "from-fuchsia-700 to-purple-900",
      imageTag: "Photo Gallery",
      imageUrl:
        "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=600&q=80",
    },
    {
      id: "project-9",
      title: "Music Player",
      category: "Frontend",
      description:
        "A stylish web-based music player featuring playlist management, progress seeking, shuffle & repeat modes, and animated album art. Built with the Web Audio API and smooth CSS animations.",
      techStack: ["HTML", "CSS", "JavaScript", "Web Audio API"],
      liveUrl: "#",
      githubUrl: "https://github.com/NoOne-12/Music-Player",
      featured: false,
      accentColor: "from-green-700 to-emerald-900",
      imageTag: "Music Player",
      imageUrl:
        "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&q=80",
    },
    {
      id: "project-10",
      title: "Weather App",
      category: "Frontend",
      description:
        "A responsive weather forecast web app that fetches live meteorological data from a public API. Displays current conditions, 5-day forecasts, and dynamic backgrounds that change based on weather status.",
      techStack: ["HTML", "CSS", "JavaScript", "Weather API"],
      liveUrl: "#",
      githubUrl: "https://github.com/NoOne-12/Weather-app",
      featured: true,
      accentColor: "from-sky-600 to-blue-900",
      imageTag: "Weather Dashboard",
      imageUrl:
        "https://i.pinimg.com/736x/07/e7/be/07e7be20ac6f2f59c00b1f706918f167.jpg",
    },
    {
      id: "project-11",
      title: "Chat App",
      category: "Backend",
      description:
        "A real-time peer-to-peer chat application built entirely in Java. Features socket-based messaging, multi-user room support, and a clean terminal or GUI interface for seamless communication.",
      techStack: ["Java", "Java Sockets", "Multithreading"],
      liveUrl: "#",
      githubUrl: "https://github.com/NoOne-12/Chat-App-Java-",
      featured: true,
      accentColor: "from-blue-700 to-indigo-900",
      imageTag: "Real-Time Chat",
      imageUrl:
        "https://images.unsplash.com/photo-1611606063065-ee7946f0787a?w=600&q=80",
    },
  ],

  skillCategories: [
    {
      id: "frontend",
      title: "Frontend Engineering",
      icon: "Layout",
      skills: [
        { name: "HTML5 & Semantic Markup", level: 90 },
        { name: "CSS3 & Responsive Design", level: 88 },
        { name: "JavaScript (ES6+)", level: 82 },
        { name: "React.js / JSX", level: 75 },
        { name: "CSS Modules & Vanilla CSS", level: 85 },
        { name: "Mobile-First & Responsive UI", level: 80 },
      ],
    },
    {
      id: "backend",
      title: "Backend & APIs",
      icon: "Server",
      skills: [
        { name: "Java & Spring Boot", level: 62 },
        { name: "PHP & MySQL", level: 60 },
        { name: "RESTful API Design", level: 58 },
        { name: "Python", level: 60 },
        { name: "C++", level: 55 },
        { name: "Database Design (MySQL)", level: 60 },
      ],
    },
    {
      id: "tools",
      title: "Tools & Platforms",
      icon: "Wrench",
      skills: [
        { name: "Git & GitHub", level: 85 },
        { name: "Linux & Command Line", level: 72 },
        { name: "Flutter & Dart", level: 70 },
        { name: "Vite & Build Tools", level: 75 },
        { name: "VS Code & IntelliJ IDEA", level: 88 },
        { name: "Figma (UI Prototyping)", level: 65 },
      ],
    },
    {
      id: "soft",
      title: "Soft Skills & Approach",
      icon: "UserCheck",
      skills: [
        { name: "Problem Solving & Algorithms", level: 85 },
        { name: "Self-Directed Learning", level: 95 },
        { name: "Team Collaboration", level: 88 },
        { name: "Attention to Detail", level: 90 },
        { name: "Adaptability & Growth Mindset", level: 92 },
      ],
    },
  ],

  experiences: [
    {
      id: "exp-1",
      period: "2024 – 2025",
      role: "Capstone Project Lead",
      company: "Adama Science and Technology University",
      location: "Adama, Ethiopia",
      description:
        "Led the design and full-stack development of the ASTU Clearance & Exit Management System — a real institution-wide web platform now used by ASTU administration to digitize student exit workflows.",
      achievements: [
        "Built a role-based access system for students, department heads, and system admins.",
        "Designed and implemented the PHP + MySQL backend and React-powered frontend.",
        "Delivered the system on schedule and it was adopted by the university administration.",
      ],
      techStack: ["HTML", "CSS", "JavaScript", "React", "PHP", "MySQL"],
    },
    {
      id: "exp-2",
      period: "2023 – Present",
      role: "Independent Software Developer",
      company: "Self-Directed / Freelance Projects",
      location: "Adama, Ethiopia (Remote)",
      description:
        "Actively building and shipping real-world software projects covering web, mobile, backend, and AI domains — applying skills learned at ASTU to practical, portfolio-grade solutions.",
      achievements: [
        "Built RAGChat Bot using Java and Spring Boot with retrieval-augmented AI for document Q&A.",
        "Developed Campus Navigator, a Flutter/Dart mobile app with Google Maps integration for ASTU campus.",
        "Shipped 7+ web projects including an E-Commerce store, Music Player, QR Code Generator, and Image Gallery using HTML, CSS, and JavaScript.",
      ],
      techStack: [
        "Java",
        "Spring Boot",
        "Flutter",
        "Dart",
        "React",
        "JavaScript",
        "Python",
      ],
    },
    {
      id: "exp-3",
      period: "2023 – Present",
      role: "Coding Club Member & Participant",
      company: "ASTU Student Tech Community",
      location: "Adama, Ethiopia",
      description:
        "Active member of the university's coding and technology community, collaborating with peers on open-source learning projects and participating in campus hackathons.",
      achievements: [
        "Participated in internal university hackathons and programming competitions.",
        "Shared learning resources and collaborated with peers on study projects.",
      ],
      techStack: ["Algorithms", "Data Structures", "C++", "Python", "Web Dev"],
    },
    {
      id: "exp-4",
      period: "2022 – Present",
      role: "B.Sc. in Software Engineering (Ongoing)",
      company: "Adama Science and Technology University (ASTU)",
      location: "Adama, Ethiopia",
      description:
        "Currently pursuing a Bachelor's degree in Software Engineering, covering core CS fundamentals, OOP, databases, web technologies, mobile development, and software engineering principles.",
      achievements: [
        "Completed major projects: ASTU Clearance System, Campus Navigator, RAGChat Bot.",
        "Active in coding club and university-level tech competitions.",
      ],
      techStack: ["Java", "Python", "C++", "MySQL", "Web Dev", "Flutter"],
    },
  ],

  contactInfo: {
    email: "naolw49@gmail.com",
    phone: "+251 900 000 000",
    location: "Adama, Ethiopia",
    availability: "Open to Internships, Freelance & Entry-Level Roles",
  },
};
