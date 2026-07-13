import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation";

const splashScreen = {
  enabled: true,
  animation: splashAnimation,
  duration: 2000,
};
const illustration = { animated: true };

const greeting = {
  username: "Rupak Giri",
  title: "Senior PHP Laravel Full Stack Developer",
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
      image: require("./assets/images/logodasdsadasdas.png"),
      projectName: "HBR Platform - Import & Export System",
      projectDesc:
        "Large-scale import/export platform processing millions of product records, with automated competitor price tracking and integrated payments.",
      technologies: ["Laravel", "MySQL", "AWS EC2", "Stripe", "Cron Jobs"],
      responsibilities:
        "Backend architecture, data pipeline design, and cloud deployment",
    },
    {
      image: require("./assets/images/a93174cb2f2d96ed4fedf53cd2ef1dc3-100.webp"),
      projectName: "E-Learning Platform - Efektiv Academie",
      projectDesc:
        "Multi-role learning platform supporting Learner, Manager, and Trainer roles with secure authentication and course management.",
      technologies: ["Laravel", "REST APIs", "RBAC", "JWT Auth"],
      responsibilities:
        "Full-stack development, API design, and access-control implementation",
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
      image: require("./assets/images/skill.svg"),
      imageAlt: "Engineering skills",
      footerLink: [],
    },
    {
      title: "30% Faster API Response",
      subtitle:
        "Improved API response time through query optimization and caching strategies.",
      image: require("./assets/images/developerActivity.svg"),
      imageAlt: "API performance",
      footerLink: [],
    },
    {
      title: "5+ Developers Led",
      subtitle:
        "Led a cross-functional team to deliver secure, scalable web applications.",
      image: require("./assets/images/programmer.svg"),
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
