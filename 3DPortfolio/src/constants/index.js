import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  tailwind,
  nodejs,
  mongodb,
  git,
  python,
  jet,
  bdu,
  sunmax,
  threejs,
  c,
  flet,
  sign,
  grossery,
  billing,
  foodcart,
  income,
  moviehunt,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Web Developer",
    icon: web,
  },
  {
    title: "React Native Developer",
    icon: mobile,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "Frontend Developer",
    icon: creator,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "python",
    icon: python,
  },
  {
    name:"c",
    icon:c,
  },
  {
    name:"flet",
    icon:flet,
  }
];

const experiences = [
  {
    title: "Guest Lecturer",
    company_name: "Bharathidasan University",
    icon: bdu,
    iconBg: "#E6DEDD",
    date: "Sept 2025 - Present",
    points: [
      "Delivered guest lectures on BCA subjects including programming, web technologies, and software engineering to the  students",
      "Guided students in developing full-stack web applications using HTML/CSS, JavaScript, React, and Node.js",
      "Mentored hands-on software application projects in Python, Java, and MySQL, focusing on agile methods and testing.",
      "Enhanced student skills via code reviews and workshops",
    ],
  },
  {
    title: "Application Trainer",
    company_name: "Jeyram Educational Trust",
    icon: jet,
    iconBg: "#E6DEDD",
    date: "Dec 2024 - Aug 2025",
    points: [
      "Worked as Application Trainer at Jeyram Educational Trust under PMKVY scheme, teaching Application Developer course to 3 batches over 6 months",
      "Trained 135 students (45 per batch) in software development basics, coding, and building real apps.",
      "Led separate programming classes on Python, React Js, Node Js, and key tools for app creation.",
      "Built student skills with hands-on projects, tests, and job prep, readying them for developer roles.",
    ],
  },
  {
    title: "Data Entry Operator",
    company_name: "Sunmax Services",
    icon: sunmax,
    iconBg: "#E6DEDD",
    date: "Oct 2023 - May 2024",
    points: [
      "Employed as Data Entry Operator at Sunmax (service-based firm partnered with ICICI Bank) while pursuing MCA studies, working part-time night shifts (8 PM to 6 AM).",
      "Processed client-submitted documents for personal and home loans, ensuring accuracy and completeness before system upload.",
      "Verified document details meticulously to support loan approvals, handling high-volume uploads in a fast-paced environment.",
      "Balanced academic commitments with reliable night-shift performance, gaining practical experience in data management and banking operations.",
    ],
  },
];

const educations = [
  {
    description:
      "This postgraduate program provided me with a strong foundation in advanced computing concepts, software development. I gained hands-on experience web technologies, and project development.",
    name: "bdu",
    designation: "Master of Computer Application",
    year:"2023 - 2025",
    company: "Bharathidasan University",
  },
  {
    description:
      "During my undergraduate studies, I developed a strong foundation in languages such as C, C++, Java, Python, Vb.net, Operating System, Data Structure and Algorithms, and web technologies.",
    name: "jmc",
    designation: "Bachelor of Computer Application",
    year:"2020 - 2023",
    company: "Jamal Mohamed College",
  },
  {
    description:
      "I gained hands-on experience in languages like C++/Python (depending on my syllabus), along with a basic understanding of computer hardware and software.",
    name: "sthss",
    designation: "Computer Science",
    year:"2018 - 2020",
    company: "St Antony's Higher Secondary School",
  },
];

const projects = [
  {
    name: "E-Sign Dictionary",
    description:
      "Web Application",
    tags: [
      {
        name: "React Js",
        color: "blue-text-gradient",
      },
      {
        name: "MongoDB",
        color: "green-text-gradient",
      },
      {
        name: "Node Js",
        color: "pink-text-gradient",
      },
    ],
    image: sign,
    source_code_link: "https://github.com/Sowrikrishna/E-Sign",
  },
  {
    name: "Green Cart",
    description:
      "Web Application",
    tags: [
      {
        name: "React Js",
        color: "blue-text-gradient",
      },
      {
        name: "Express Js",
        color: "green-text-gradient",
      },
      {
        name: "MongoDB",
        color: "pink-text-gradient",
      },
    ],
    image: grossery,
    source_code_link: "https://github.com/Sowrikrishna/Grossery-Store",
  },
  {
    name: "Billing Software",
    description:
      "System Software",
    tags: [
      {
        name: "Python",
        color: "blue-text-gradient",
      },
      {
        name: "Tkinter",
        color: "green-text-gradient",
      },
      {
        name: "Mysql",
        color: "pink-text-gradient",
      },
    ],
    image: billing,
    source_code_link: "https://github.com/Sowrikrishna/Billing-system",
  },
  {
    name: "Food Cart",
    description:
      "Web Application",
    tags: [
      {
        name: "Html",
        color: "blue-text-gradient",
      },
      {
        name: "Bootstrap",
        color: "green-text-gradient",
      },
      {
        name: "JavaScript",
        color: "pink-text-gradient",
      },
    ],
    image: foodcart,
    source_code_link: "https://github.com/",
  },
  {
    name: "Movie Hunt",
    description:
      "Web Application",
    tags: [
      {
        name: "Bootstrap",
        color: "blue-text-gradient",
      },
      {
        name: "Rest API",
        color: "green-text-gradient",
      },
      {
        name: "React Js",
        color: "pink-text-gradient",
      },
    ],
    image: moviehunt,
    source_code_link: "https://github.com/",
  },
  {
    name: "Income Expenses Tracker",
    description:
      "Mobile Application",
    tags: [
      {
        name: "Python",
        color: "blue-text-gradient",
      },
      {
        name: "Flet",
        color: "green-text-gradient",
      },
      {
        name: "Mysql",
        color: "pink-text-gradient",
      },
    ],
    image: income,
    source_code_link: "https://github.com/",
  },
];

export { services, technologies, experiences, educations, projects };