import type { PortfolioData } from '../types/portfolio';

export const INITIAL_PORTFOLIO_DATA: PortfolioData = {
  profile: {
    id: 1,
    name: 'Sanjana Chinta',
    headline: 'Building Ideas Into Intelligent Digital Experiences.',
    tagline: 'Computer Engineering Student | Aspiring Software Engineer | AI & ML Enthusiast',
    intro:
      'I enjoy transforming ideas into practical digital solutions through programming, modern web technologies, and intelligent systems.',
    about_summary:
      'I am a Computer Engineering student (B.Tech expected 2029 at A.G. Patil Institute of Technology, Solapur; Diploma in Computer Engineering completed in 2026 at Government Polytechnic, Solapur with 90.18%) passionate about building reliable software, database-backed web systems, and thoughtful digital experiences. With hands-on internship experience in collaborative frontend web development at Zilla Parishad, Solapur and academic projects spanning Python, Flask, MySQL, IoT, and Machine Learning fundamentals, I focus on creating practical, well-structured solutions to real-world problems.',
    email: 'sanjanachinta127@gmail.com',
    github_url: 'https://github.com/sanj31ch',
    linkedin_url: 'https://linkedin.com/in/sanjana-chinta-b27b7b384',
    phone: '+91 9422530206',
    show_phone: false,
    location: 'Solapur, Maharashtra, India',
    languages: ['Marathi', 'English', 'Hindi', 'Telugu'],
    profile_image_url: '',
    resume_url: '',
    resume_filename: '',
  },
  education: [
    {
      id: 'edu-btech',
      degree: 'B.Tech — Computer Engineering',
      institution: 'A.G. Patil Institute of Technology (AGPIT), Solapur',
      completion_year: 'Expected 2029',
      score_or_status: 'Currently Pursuing',
      display_order: 1,
    },
    {
      id: 'edu-diploma',
      degree: 'Diploma — Computer Engineering',
      institution: 'Government Polytechnic, Solapur',
      completion_year: '2026',
      score_or_status: '90.18%',
      display_order: 2,
    },
  ],
  experiences: [
    {
      id: 'exp-zp-solapur',
      organization: 'Zilla Parishad, Solapur',
      role: 'Website Development Intern',
      duration: '3 Months',
      location: 'Solapur, Maharashtra',
      description:
        'Participated in a collaborative group website-development internship creating responsive websites for administrative departments.',
      highlights: [
        'Built responsive departmental pages using HTML, CSS, and JavaScript',
        'Implemented frontend UI features and resolved layout issues across devices',
        'Assisted with code validation, testing, and deployment support',
        'Collaborated closely with team members on shared departmental deliverables',
      ],
      is_internship: true,
      is_published: true,
      display_order: 1,
    },
  ],
  projects: [
    {
      id: 'proj-smart-home',
      title: 'AI-Powered Smart Home Automation',
      slug: 'ai-powered-smart-home-automation',
      category: 'AI & IoT',
      short_description:
        'Voice-controlled smart-home system managing lighting, ventilation, and security-lock controls with a mobile interface and database backend.',
      full_description:
        'A voice-controlled smart-home automation project focused on lighting, ventilation, and security-lock control. Designed to make everyday home appliance control accessible through spoken commands backed by a lightweight server and hardware integration.',
      features: [
        'Voice command processing for lighting, ventilation, and security-lock control',
        'Mobile-app interface for triggering and checking connected home controls',
        'Python Flask backend handling command routing and device states',
        'MySQL database logging device states and automation entries',
      ],
      working_explanation:
        'Spoken instructions captured on the mobile interface are sent to a Python Flask API, which updates device state records in MySQL and relays switching signals through Arduino IDE-programmed IoT hardware.',
      tech_stack: ['Python', 'Flask', 'MySQL', 'Arduino IDE', 'IoT'],
      images: [],
      video_url: '',
      github_url: '',
      live_url: '',
      is_internship_work: false,
      is_published: true,
      display_order: 1,
    },
    {
      id: 'proj-library',
      title: 'Library Management System',
      slug: 'library-management-system',
      category: 'Software & Database',
      short_description:
        'Database-backed library management application streamlining book inventory, catalog records, and member operations.',
      full_description:
        'A structured library management application built with Python, Flask, and MySQL to organize book catalogs, member records, and issue/return workflows cleanly.',
      features: [
        'Structured catalog management for adding, updating, and searching books',
        'Database-backed CRUD operations for member and lending records',
        'Clean administrative views for tracking book availability',
      ],
      working_explanation:
        'The Flask backend serves structured forms and processes SQL queries against a relational MySQL database so librarians can search titles and update lending records accurately.',
      tech_stack: ['Python', 'Flask', 'MySQL'],
      images: [],
      video_url: '',
      github_url: '',
      live_url: '',
      is_internship_work: false,
      is_published: true,
      display_order: 2,
    },
    {
      id: 'proj-scheme',
      title: 'Scheme Tracking System',
      slug: 'scheme-tracking-system',
      category: 'Web & MIS',
      short_description:
        'Structured information system for organizing and tracking public and student welfare scheme details.',
      full_description:
        'A tracking application built to organize public and student scheme information, eligibility details, and status records for quick lookup and administrative clarity.',
      features: [
        'Centralized listing of public and student scheme records',
        'Structured tracking of scheme categories and status updates',
        'Organized data layout built for fast administrative lookup',
      ],
      working_explanation:
        'Organizes scheme records into normalized categories and searchable tables, reducing manual spreadsheet lookups when checking scheme details and status entries.',
      tech_stack: ['Database Management', 'Data Organization'],
      images: [],
      video_url: '',
      github_url: '',
      live_url: '',
      is_internship_work: false,
      is_published: true,
      display_order: 3,
    },
    {
      id: 'proj-mis',
      title: 'MIS Report System',
      slug: 'mis-report-system',
      category: 'Data & MIS',
      short_description:
        'Management information system focused on preparing, organizing, and maintaining structured operational reports.',
      full_description:
        'A dedicated MIS Report System built to streamline data organization, record validation, and preparation of clear management information summaries.',
      features: [
        'Structured organization of operational records for periodic reporting',
        'Consistent formatting and data cleaning workflow',
        'Clear summary outputs ready for administrative review',
      ],
      working_explanation:
        'Consolidates raw operational entries into clean, validated tabular structures so managers can review consistent MIS summaries without manual re-formatting.',
      tech_stack: ['MIS Reports', 'Data Organization', 'Excel'],
      images: [],
      video_url: '',
      github_url: '',
      live_url: '',
      is_internship_work: false,
      is_published: true,
      display_order: 4,
    },
    {
      id: 'proj-attendance',
      title: 'Attendance Management System',
      slug: 'attendance-management-system',
      category: 'Web & MIS',
      short_description:
        'Multi-level login platform for student tracking, daily attendance recording, and structured MIS reporting.',
      full_description:
        'A comprehensive attendance tracking and Management Information System featuring multi-level authentication, student profile tracking, attendance logs, and structured MIS reporting views backed by MySQL.',
      features: [
        'Multi-level login access separating administrative and student views',
        'Student profile tracking and daily attendance recording',
        'Automated MIS attendance summaries backed by MySQL',
      ],
      working_explanation:
        'Authenticated users record daily attendance through HTML/CSS web interfaces connected to Python server logic, storing entries in MySQL to generate attendance summaries.',
      tech_stack: ['Python', 'HTML', 'CSS', 'MySQL'],
      images: [],
      video_url: '',
      github_url: '',
      live_url: '',
      is_internship_work: false,
      is_published: true,
      display_order: 5,
    },
    {
      id: 'proj-hostel',
      title: 'Hostel Management System',
      slug: 'hostel-management-system',
      category: 'Software & Database',
      short_description:
        'Student-housing management application for organizing resident records, room allocations, and administrative entries.',
      full_description:
        'A student-housing management application designed to organize resident profiles, room assignments, and hostel administrative records clearly.',
      features: [
        'Structured resident profile and room allocation records',
        'Database-organized administrative entries for student housing',
        'Clean lookup workflow for occupancy and resident details',
      ],
      working_explanation:
        'Maintains relational records linking students to rooms and administrative statuses so hostel coordinators can track housing assignments accurately.',
      tech_stack: ['Database Management', 'SQL'],
      images: [],
      video_url: '',
      github_url: '',
      live_url: '',
      is_internship_work: false,
      is_published: true,
      display_order: 6,
    },
    {
      id: 'proj-zp-websites',
      title: 'Departmental Websites — Zilla Parishad Internship',
      slug: 'zilla-parishad-departmental-websites',
      category: 'Web Development',
      short_description:
        'Collaborative internship work developing responsive administrative department websites with HTML, CSS, and JavaScript.',
      full_description:
        'Completed as part of a 3-month group internship at Zilla Parishad, Solapur. Focused on building responsive departmental web pages, fixing UI inconsistencies, validating markup, and supporting team deployment.',
      features: [
        'Responsive departmental layouts built with HTML, CSS, and JavaScript',
        'Frontend UI enhancements and cross-device layout fixes',
        'Code validation and collaborative deployment support',
      ],
      working_explanation:
        'Collaborated within an internship team to structure public-facing administrative pages using semantic HTML, responsive CSS rules, and interactive JavaScript.',
      tech_stack: ['HTML', 'CSS', 'JavaScript'],
      images: [],
      video_url: '',
      github_url: '',
      live_url: '',
      is_internship_work: true,
      is_published: true,
      display_order: 7,
    },
  ],
  skills: [
    // Programming
    { id: 'sk-c', category: 'Programming', group_type: 'technical', name: 'C', display_order: 1 },
    { id: 'sk-cpp', category: 'Programming', group_type: 'technical', name: 'C++', display_order: 2 },
    { id: 'sk-java', category: 'Programming', group_type: 'technical', name: 'Java', display_order: 3 },
    { id: 'sk-py', category: 'Programming', group_type: 'technical', name: 'Python', display_order: 4 },
    { id: 'sk-dsa', category: 'Programming', group_type: 'technical', name: 'Data Structures & Algorithms', display_order: 5 },

    // Web Development
    { id: 'sk-html', category: 'Web Development', group_type: 'technical', name: 'HTML', display_order: 6 },
    { id: 'sk-css', category: 'Web Development', group_type: 'technical', name: 'CSS', display_order: 7 },
    { id: 'sk-js', category: 'Web Development', group_type: 'technical', name: 'JavaScript', display_order: 8 },
    { id: 'sk-rwd', category: 'Web Development', group_type: 'technical', name: 'Responsive Web Design', display_order: 9 },

    // Database
    { id: 'sk-mysql', category: 'Database', group_type: 'technical', name: 'MySQL', display_order: 10 },
    { id: 'sk-sql', category: 'Database', group_type: 'technical', name: 'SQL', display_order: 11 },
    { id: 'sk-crud', category: 'Database', group_type: 'technical', name: 'CRUD & Relational DBs', display_order: 12 },

    // Technologies
    { id: 'sk-flask', category: 'Technologies', group_type: 'technical', name: 'Flask', display_order: 13 },
    { id: 'sk-kivy', category: 'Technologies', group_type: 'technical', name: 'Kivy', display_order: 14 },
    { id: 'sk-ml', category: 'Technologies', group_type: 'technical', name: 'Machine Learning', display_order: 15 },
    { id: 'sk-iot', category: 'Technologies', group_type: 'technical', name: 'IoT & Arduino IDE', display_order: 16 },
    { id: 'sk-android', category: 'Technologies', group_type: 'technical', name: 'Android Fundamentals', display_order: 17 },

    // Tools
    { id: 'sk-git', category: 'Tools', group_type: 'technical', name: 'Git', display_order: 18 },
    { id: 'sk-github', category: 'Tools', group_type: 'technical', name: 'GitHub', display_order: 19 },
    { id: 'sk-excel', category: 'Tools', group_type: 'technical', name: 'Excel', display_order: 20 },
    { id: 'sk-vscode', category: 'Tools', group_type: 'technical', name: 'VS Code', display_order: 21 },
    { id: 'sk-mis', category: 'Tools', group_type: 'technical', name: 'MIS Reports & Office', display_order: 22 },

    // Creative & Digital Skills
    { id: 'sk-canva', category: 'Creative Skills', group_type: 'creative', name: 'Canva Design', display_order: 23 },
    { id: 'sk-gfx', category: 'Creative Skills', group_type: 'creative', name: 'Graphic Design', display_order: 24 },
    { id: 'sk-photo', category: 'Creative Skills', group_type: 'creative', name: 'Photo Editing', display_order: 25 },
    { id: 'sk-video', category: 'Creative Skills', group_type: 'creative', name: 'Video Editing', display_order: 26 },
    { id: 'sk-social', category: 'Creative Skills', group_type: 'creative', name: 'Social Media Content', display_order: 27 },
    { id: 'sk-pres', category: 'Creative Skills', group_type: 'creative', name: 'Presentation Design', display_order: 28 },
  ],
  services: [
    {
      id: 'srv-1',
      title: 'Website Development',
      category: 'technical',
      description:
        'Clean, responsive informational websites built with HTML, CSS, and JavaScript tailored for individuals, students, and small organizations.',
      level_note: 'Entry-level / Practical',
      is_published: true,
      display_order: 1,
    },
    {
      id: 'srv-2',
      title: 'Basic Web Application Development',
      category: 'technical',
      description:
        'Structured web applications with multi-page navigation, forms, and clear layouts.',
      level_note: 'Entry-level / Practical',
      is_published: true,
      display_order: 2,
    },
    {
      id: 'srv-3',
      title: 'Python & Flask Projects',
      category: 'technical',
      description:
        'Custom Python scripts, Flask web backends, and utility software projects.',
      level_note: 'Practical Project Experience',
      is_published: true,
      display_order: 3,
    },
    {
      id: 'srv-4',
      title: 'Database Management',
      category: 'technical',
      description:
        'MySQL schema setup, SQL query writing, CRUD operations, and structured data record organization.',
      level_note: 'Practical Project Experience',
      is_published: true,
      display_order: 4,
    },
    {
      id: 'srv-5',
      title: 'Excel & Data Entry',
      category: 'technical',
      description:
        'Accurate spreadsheet formatting, data entry, cleaning fundamentals, and structured workbook organization.',
      level_note: 'Reliable & Detail-Oriented',
      is_published: true,
      display_order: 5,
    },
    {
      id: 'srv-6',
      title: 'Data Organization & MIS Reports',
      category: 'technical',
      description:
        'Organizing raw records into clear Management Information System (MIS) reports and analytical summaries.',
      level_note: 'Practical Experience',
      is_published: true,
      display_order: 6,
    },
    {
      id: 'srv-7',
      title: 'Canva Graphic Design',
      category: 'creative',
      description:
        'Posters, flyers, event banners, and clean digital layouts designed with Canva.',
      level_note: 'Creative Services',
      is_published: true,
      display_order: 7,
    },
    {
      id: 'srv-8',
      title: 'Photo Editing',
      category: 'creative',
      description:
        'Color correction, background cleanup, retouching, and visual image enhancement.',
      level_note: 'Creative Services',
      is_published: true,
      display_order: 8,
    },
    {
      id: 'srv-9',
      title: 'Video Editing',
      category: 'creative',
      description:
        'Clean cuts, transitions, pacing, captions, and polished short-form or presentation video edits.',
      level_note: 'Creative Services',
      is_published: true,
      display_order: 9,
    },
    {
      id: 'srv-10',
      title: 'Social Media Creative Design',
      category: 'creative',
      description:
        'Consistent visual posts, carousels, and engaging social media content assets.',
      level_note: 'Creative Services',
      is_published: true,
      display_order: 10,
    },
    {
      id: 'srv-11',
      title: 'Presentation Design',
      category: 'creative',
      description:
        'Clear, well-structured PowerPoint and Canva pitch decks for academic, business, or project showcases.',
      level_note: 'Creative Services',
      is_published: true,
      display_order: 11,
    },
  ],
  certifications: [
    {
      id: 'cert-ms',
      title: 'Java, C++ & Data Structures Courses',
      issuer: 'Microsoft',
      details:
        'Completed foundational coursework and certificates covering Java, C++, and Data Structures.',
      date_label: 'Verified Coursework',
      certificate_url: '',
      is_published: true,
      display_order: 1,
    },
    {
      id: 'cert-zp',
      title: '3-Month Website Development Internship Certificate',
      issuer: 'Zilla Parishad, Solapur',
      details:
        'Awarded for participating in responsive departmental website development using HTML, CSS, and JavaScript.',
      date_label: '3-Month Internship',
      certificate_url: '',
      is_published: true,
      display_order: 2,
    },
    {
      id: 'cert-sb',
      title: 'Springboard Learning Certification',
      issuer: 'Infosys Springboard',
      details: 'Completed structured learning modules and certification assessments.',
      date_label: 'Learning Certificate',
      certificate_url: '',
      is_published: true,
      display_order: 3,
    },
    {
      id: 'cert-quiz',
      title: 'Technical Quiz Participation (Passed 2 Rounds at AGPIT)',
      issuer: 'Soni Dhobi College & AGPIT',
      details:
        'Participated in inter-collegiate technical quizzes; successfully cleared two competitive rounds at A.G. Patil Institute of Technology.',
      date_label: 'Achievement',
      certificate_url: '',
      is_published: true,
      display_order: 4,
    },
  ],
};
