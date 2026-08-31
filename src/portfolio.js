import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation";
import engineeringSkillsImage from "./assets/images/skill.svg";
import apiPerformanceImage from "./assets/images/developerActivity.svg";
import teamLeadershipImage from "./assets/images/programmer.svg";
import rudyLogo from "./assets/images/rudy-logo.svg";

const splashScreen = {
  enabled: true,
  animation: splashAnimation,
  duration: 2000,
};
const illustration = { animated: true };

const greeting = {
  username: "Rupak Giri",
  title: "Senior Full Stack Developer",
  subTitle: emoji(
    "Full Stack Software Engineer with 4+ years of experience designing and shipping scalable, high-performance web applications with Laravel, PHP, React.js, REST APIs, and MySQL."
  ),
  resumeLink: "resume",
  displayGreeting: true,
};

const socialMediaLinks = {
  github: "https://github.com/rupakg441",
  linkedin: "https://www.linkedin.com/in/rupak-giri-48a291198",
  gmail: "rupakg441@gmail.com",
  gitlab: "https://gitlab.com/rupakg441",
  instagram: "https://www.instagram.com/rupak_giri_001/",
  display: true,
};

const skillsSection = {
  title: "Technical Expertise",
  subTitle: "FULL-STACK ENGINEERING FOR SECURE, SCALABLE WEB APPLICATIONS",
  skills: [
    emoji(
      "⚡ Build secure, scalable web applications using Laravel, PHP, React.js, and modern JavaScript"
    ),
    emoji(
      "⚡ Design REST APIs, JWT authentication, caching strategies, and MySQL-backed systems"
    ),
    emoji(
      "⚡ Deliver cloud-ready solutions with AWS EC2, Cron Jobs, Git workflows, and cross-functional teams"
    ),
  ],
  softwareSkills: [
    { skillName: "PHP / Laravel", fontAwesomeClassname: "fab fa-php" },
    { skillName: "React.js", fontAwesomeClassname: "fab fa-react" },
    { skillName: "Next.js", fontAwesomeClassname: "fas fa-layer-group" },
    { skillName: "JavaScript (ES6+)", fontAwesomeClassname: "fab fa-js" },
    { skillName: "Node.js / Express.js", fontAwesomeClassname: "fab fa-node" },
    { skillName: "MySQL / MongoDB", fontAwesomeClassname: "fas fa-database" },
    { skillName: "AWS EC2", fontAwesomeClassname: "fab fa-aws" },
    { skillName: "REST APIs / JWT", fontAwesomeClassname: "fas fa-plug" },
    { skillName: "Git", fontAwesomeClassname: "fab fa-git-alt" },
  ],
  display: true,
};

const educationInfo = {
  display: true,
  schools: [
    {
      schoolName: "Indira Gandhi National Open University (IGNOU), Delhi",
      logo: require("./assets/images/Ignou_All_1692295773.webp"),
      subHeader: "Bachelor of Computer Applications",
      duration: "2017 - 2021",
      desc: "Bachelor of Computer Applications",
      descBullets: [],
    },
  ],
};

const techStack = {
  viewSkillBars: true,
  experience: [
    { Stack: "Laravel / PHP", progressPercentage: "90%" },
    { Stack: "React.js / JavaScript", progressPercentage: "85%" },
    { Stack: "MySQL / REST APIs", progressPercentage: "85%" },
    { Stack: "Node.js / Express.js", progressPercentage: "80%" },
    { Stack: "MongoDB", progressPercentage: "80%" },
  ],
  displayCodersrank: false,
};

const workExperiences = {
  display: true,
  experience: [
    {
      role: "Full Stack Developer",
      company: "Rigic Global Solutions Pvt Ltd",
      companylogo: require("./assets/images/logo-landcape.png"),
      date: "Jan 2025 - Present",
      desc: "Lead a cross-functional team of 5+ developers to design and deliver secure, scalable web applications.",
      descBullets: [
        "Own end-to-end project delivery, balancing performance, scalability, and client deadlines",
        "Partner directly with clients to translate business requirements into robust technical solutions",
        "Drive adoption of Node.js and MongoDB to modernize the technology stack",
      ],
    },
    {
      role: "Full Stack Developer",
      company: "Rigic Global Solutions Pvt Ltd",
      companylogo: require("./assets/images/logo-landcape.png"),
      date: "Jan 2024 - Dec 2024",
      desc: "Built and maintained enterprise-level applications using Laravel and MySQL.",
      descBullets: [
        "Integrated React.js frontends with scalable RESTful APIs for seamless data flow",
        "Boosted API response time by 30% through query optimization and caching strategies",
        "Engineered backend systems capable of efficiently handling high-volume user traffic",
      ],
    },
    {
      role: "PHP Laravel Developer & Team Lead",
      company: "InfyOm Technologies",
      companylogo: require("./assets/images/a93174cb2f2d96ed4fedf53cd2ef1dc3-100.webp"),
      date: "Dec 2022 - Dec 2023",
      desc: "Led a development team, coordinating tasks and workflows through Git and project management tools.",
      descBullets: [
        "Conducted code reviews, debugging, and deployments to maintain high code quality",
        "Improved customer satisfaction by 25% through faster, more effective issue resolution",
        "Aligned with stakeholders on requirements and mentored junior developers on coding best practices",
      ],
    },
    {
      role: "Junior PHP Laravel Developer",
      company: "InfyOm Technologies",
      companylogo: require("./assets/images/a93174cb2f2d96ed4fedf53cd2ef1dc3-100.webp"),
      date: "Sep 2021 - Dec 2022",
      desc: "Developed SaaS applications using PHP and the Laravel framework.",
      descBullets: [
        "Implemented new features and resolved bugs to support stable production releases",
        "Conducted testing and QA to ensure production-ready, reliable deliverables",
        "Collaborated with senior developers across the full project delivery lifecycle",
      ],
    },
  ],
};

const openSource = { showGithubProfile: "true", display: true };

const bigProjects = {
  title: "Selected Projects",
  subtitle:
    "SCALABLE PRODUCTS BUILT FOR HIGH-VOLUME OPERATIONS AND ROLE-BASED LEARNING",
  projects: [
    {
      image: require("./assets/images/hbr-logo.png"),
      projectName: "HBR: Home Builders Research",
      projectDesc:
        "Background-processing platform for home-builder research, bringing property operations, pricing intelligence, sales analytics, subscriptions, and external data workflows into one system.",
      technologies: ["Laravel", "MySQL", "AWS EC2", "Stripe", "Cron Jobs","React.js", "REST APIs", "RBAC", "Sanctum", ],
      responsibilities:
        "Backend architecture, data pipeline design, pricing automation, Stripe integration, and cloud deployment",
      client: "USA — Las Vegas",
      projectUrl: "https://renodata.homes/",
      modules: [
        "Properties & Real Estate",
        "Pricing Management",
        "Sales Analytics",
        "User & Access Control",
        "Subscription System",
        "Data Import/Export",
        "External Integrations",
      ],
    },
    {
      image: require("./assets/images/elearning.png"),
      projectName: "E-Learning Platform — Laravel, React.js & MySQL",
      projectDesc:
        "Feature-rich online training platform for Efektiv Academie, supporting course creation, multimedia learning, assessments, communication, and performance tracking.",
      technologies: [
        "Laravel",
        "PHP",
        "React.js",
        "JavaScript",
        "MySQL",
        "REST APIs",
        "WebRTC",
        "HTML5",
        "CSS3",
        "Git",
      ],
      responsibilities:
        "Full-stack development, Laravel API design, React.js integration, MySQL optimization, and real-time learning features",
      projectUrl: "https://efektiv-academie.com/",
      modules: [
        "Course, section & lesson management",
        "Drag-and-drop content ordering",
        "Learner, instructor & manager access control",
        "Single- and multiple-choice quizzes",
        "Scores, progress & completion tracking",
        "YouTube, Vimeo, video, PDF & audio lessons",
        "Performance & engagement analytics",
        "Individual and bulk ZIP certificates",
        "Email invitations & enrollment workflows",
        "User chat and WebRTC video meetings",
      ],
    },
    {
      image: rudyLogo,
      projectName: "Rudy — Coaching & Appointment Management Platform",
      projectDesc:
        "Sports coaching platform that helps users discover coaches, schedule appointments, and manage coaching services through a streamlined booking experience.",
      technologies: [
        "Next.js",
        "React.js",
        "Node.js",
        "Firebase",
        "Stripe",
        "JavaScript",
        "REST APIs",
      ],
      responsibilities:
        "Full-stack development, Node.js API integration, Stripe payments, Firebase workflows, and responsive Next.js user interfaces",
      client: "USA",
      projectUrl: "https://www.rudyapp.com/",
      modules: [
        "Coach profiles, expertise & supported games",
        "Availability, schedules & appointment slots",
        "Coach discovery by sport, location & criteria",
        "End-to-end booking and payment flow",
        "Dynamic content-management system",
        "Secure Stripe appointment payments",
        "Firebase data, authentication & real-time features",
        "Node.js APIs for coaches, bookings & payments",
      ],
    },
    {
      image: require("./assets/images/stemz-logo.png"),
      projectName: "Stemz — Music Collaboration & Audio Platform",
      projectDesc:
        "Music collaboration platform where artists manage songs and audio stems, collaborate remotely, exchange feedback, and work together on music projects.",
      technologies: [
        "Laravel",
        "PHP",
        "React.js",
        "MySQL",
        "FFmpeg",
        "JavaScript",
        "REST APIs",
        "Audio Processing",
      ],
      responsibilities:
        "Full-stack development, Laravel APIs, audio-processing workflows, waveform generation, and synchronized React.js audio experiences",
      client: "France",
      projectUrl: "http://ns3144209.ip-51-68-119.eu/",
      modules: [
        "Genres, songs & artist management",
        "Audio-stem upload and organization",
        "Solo and synchronized multi-stem music player",
        "FFmpeg-powered dynamic waveform generation",
        "Artist invitations and collaboration workflows",
        "Project chat and secure audio-file sharing",
        "Artist collaboration payments",
        "Timestamp-based comments and feedback",
      ],
    },
    {
      image: require("./assets/images/restaurant-management-logo.png"),
      projectName: "Multi-Restaurant Management System — SaaS Platform",
      projectDesc:
        "Multi-tenant SaaS platform that gives restaurants isolated environments to manage menus, ingredients, orders, customers, reservations, transactions, and local settings.",
      technologies: [
        "Laravel",
        "PHP",
        "Livewire",
        "MySQL",
        "Stancl Tenancy",
        "Multi-Tenancy",
        "REST APIs",
        "JavaScript",
        "HTML",
        "CSS",
        "Git",
      ],
      responsibilities:
        "Laravel and Livewire development, multi-tenant architecture, MySQL optimization, role-based access, subscriptions, orders, reservations, payments, and dynamic CMS features",
      projectUrl: "https://restaurant-management.infyom.com/",
      modules: [
        "Super-admin restaurant and tenant management",
        "Stancl Tenancy isolated data and configuration",
        "Subscriptions, billing, payments & transactions",
        "Locations, currencies & platform settings",
        "Menus, categories, sizes, add-ons & ingredients",
        "Orders, customers, coupons & order types",
        "Table reservations and cuisine management",
        "Restaurant-specific CMS and settings",
        "Customer dashboard, profiles & order history",
        "Restaurant search, online ordering & responsive UI",
      ],
    },
    {
      image: require("./assets/images/vcard-logo.png"),
      projectName: "Digital vCard SaaS Platform",
      projectDesc:
        "Multi-tenant digital vCard SaaS platform that lets businesses and professionals create branded profiles, share contact details, showcase offerings, receive bookings, and measure engagement.",
      technologies: [
        "Laravel",
        "PHP",
        "Livewire",
        "MySQL",
        "Stancl Tenancy",
        "Multi-Tenancy",
        "REST APIs",
        "JavaScript",
        "HTML",
        "CSS",
        "Git",
      ],
      responsibilities:
        "Laravel and Livewire development, Stancl multi-tenancy, MySQL design, REST APIs, subscriptions, authorization, media management, and configurable CMS features",
      projectUrl: "https://vcards.infyom.com/",
      modules: [
        "Admin dashboard, users, subscriptions & vCards",
        "Plans, enquiries, templates & global settings",
        "CMS, user impersonation and dark-mode administration",
        "Custom vCards with URLs and social-media links",
        "QR codes, password protection & testimonials",
        "Services, products and purchasing",
        "Custom fonts, CSS, JavaScript & themes",
        "Business hours, media gallery & appointments",
        "Enquiries, engagement analytics & multi-language support",
        "Responsive SaaS landing page and template gallery",
      ],
    },
  ],
  display: true,
};

const achievementSection = {
  title: "Impact Highlights",
  subtitle:
    "OUTCOMES DELIVERED THROUGH FULL-STACK ENGINEERING AND TEAM LEADERSHIP",
  achievementsCards: [
    {
      title: "4+ Years of Full-Stack Engineering",
      subtitle:
        "Experience designing and shipping scalable, high-performance web applications.",
      image: engineeringSkillsImage,
      imageAlt: "Engineering skills",
      footerLink: [],
    },
    {
      title: "30% Faster API Response",
      subtitle:
        "Improved API response time through query optimization and caching strategies.",
      image: apiPerformanceImage,
      imageAlt: "API performance",
      footerLink: [],
    },
    {
      title: "5+ Developers Led",
      subtitle:
        "Led a cross-functional team to deliver secure, scalable web applications.",
      image: teamLeadershipImage,
      imageAlt: "Team leadership",
      footerLink: [],
    },
  ],
  display: true,
};

const blogSection = {
  title: "Blogs",
  subtitle: "",
  displayMediumBlogs: "false",
  blogs: [],
  display: false,
};
const talkSection = { title: "Talks", subtitle: "", talks: [], display: false };
const podcastSection = {
  title: "Podcast",
  subtitle: "",
  podcast: [],
  display: false,
};
const resumeSection = {
  title: "Resume",
  subtitle: "Download my latest resume",
  display: true,
};
const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle: "Discuss a project or role opportunity.",
  number: "+91-7217600465",
  email_address: "rupakg441@gmail.com",
};
const twitterDetails = { userName: "", display: false };
const isHireable = false;

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection,
};
