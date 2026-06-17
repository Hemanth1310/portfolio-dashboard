import project1 from "../assets/project1.webp";
import project2 from "../assets/project2.webp";
import project3 from "../assets/project3.webp";
import project4 from "../assets/project4.webp";
import project5 from "../assets/project5.webp";
import project6 from "../assets/project6.webp";
import personImage from "../assets/testimonial.webp";
// import { SiTypescript } from "react-simple-icons";  
import { SiTypescript } from "react-icons/si";
import { SiRedux } from "react-icons/si";
import {
  RiHtml5Line,
  RiCss3Line,
  RiJavascriptLine,
  RiReactjsLine,
  RiNodeTree,
} from "@remixicon/react";
import {
  RiDatabaseLine,
  RiCodeSSlashLine,
  RiGitBranchLine,
} from "@remixicon/react";

export const NAVIGATION_LINKS = [
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Work Experience", href: "#work" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const PROFILE = {
  name: "Hemanth Kumar Halaharavi",
  role: "Web Developer/ FullStack Developer",
  subheading:
    "With 4 years of web development experience, I build efficient, scalable web applications/ web services. Always curious to learn more and contribute more.",
};

export const PROJECTS = [
  {
    id: 1_0,
    title: "Job Potral",
    description:
      "A full-stack job board application where employers can post jobs and manage applications, and candidates can search, apply, and wishlist positions.",
    techStack: ["React", "Typescript","Express","Prisma", "Node"],
    imgSrc: project4,
    link: "https://jobseeker-mern.vercel.app/",
    
  },
  {
    id: 1_1,
    title: "Crypto Explorer",
    description:
      "Explore Current best ranked Crypto Coins and there market trends",
    techStack: ["React","Typescript", "Vite", "Tailwind", "Render"],
    imgSrc: project6,
    link: "https://crypto-crack-react-ts-live.onrender.com",
    
  },
  {
    id: 1,
    title: "Doctor-Patient Management System",
    description:
      "The Doctor-Patient Management System is a web-based application built with React and Tailwind CSS that facilitates efficient scheduling, record-keeping, and communication between doctors and patients. The system helps manage appointments, patient records, and prescriptions seamlessly.",
    techStack: ["React", "Firebase", "Redux"],
    imgSrc: project2,
    link: "https://medico-6h8r.onrender.com/",
    
  },
  {
    id: 2,
    title: "Library management Website",
    description:
      "A full-featured E-commerce management website built with React . It is integrated to google books api and provides search and access functionalities.",
    techStack: ["React","Tailwind","Framer-Motion"],
    imgSrc: project1,
    link: "https://frontend-1-vpg3.onrender.com/",
   
  },
  {
    id: 3,
    title: "Ecommerse Filtering system ",
    description:
      "This Ecommerce Platform demonstrates my React, TypeScript and Tailwind skills by providing a responsive and interactive platform.",
    techStack: ["React","Typescript","Tailwind","HTML","css"],
    imgSrc: project1,
    link: "https://shopping-react-ts-2.onrender.com",

  },
  {
    id: 4,
    title: "Survey Pdf Builder",
    description:
      "A comprehensive platform for designing, distributing, and analyzing offline data collection forms for user research studies.",
    techStack: ["Vite","React", "Redux", "html2canvas","jspdf"],
    imgSrc: project4,
    link: "https://survey-pdf-builder-app.onrender.com/",
  },
  {
    id: 5,
    title: "Restaurant Management App",
    description:
      "This Restaurant App demonstrates my HTML, CSS, and JavaScript skills mainly focusing on css transitions.",
    techStack: ["Angular", "Firebase", "Material UI"],
    imgSrc: project5,
    link: "https://ovenstory-html-js-demo.firebaseapp.com/",
  },
  {
    id: 6,
    title: "Home Decor Platform",
    description:
      "This Ecommerce Platform demonstrates my HTML, CSS, and JavaScript skills by providing a responsive and interactive platform.",
    techStack: ["Javascript","HTML","css"],
    imgSrc: project6,
    link: "https://home-decor-ecommerce.web.app/",
  },
  {
    id: 7,
    title: "E-commerce platform",
    description:
      "React ecommerce platform with essential commerce features. Built with React, modular and fully customizable.",
    techStack: ["React.js", "html"],
    imgSrc: project3,
    link: "https://portfoliohk-ecom-react-demo.web.app/",
  },
];

export const SKILLS = [
  {
    name: "HTML5",
    icon: <RiHtml5Line className="text-orange-600" />,
  },
  {
    name: "CSS3",
    icon: <RiCss3Line className="text-blue-500" />,
  },
  {
    name: "JavaScript",
    icon: <RiJavascriptLine className="text-yellow-500" />,
  },
  {
    name: "TypeScript",
    icon: <SiTypescript size={24} color="#3178C6" />,
  },
  {
    name: "React",
    icon: <RiReactjsLine className="text-blue-400" />,
  },
  {
    name: "Redux",
    icon: <SiRedux size={32} color="#764ABC" />,
  },
  {
    name: "Node.js",
    icon: <RiNodeTree className="text-green-500" />,
  },
  {
    name: "MongoDB",
    icon: <RiDatabaseLine className="text-green-600" />,
  },
  {
    name: "Tailwind CSS",
    icon: <RiCodeSSlashLine className="text-teal-400" />,
  },
  {
    name: "GraphQL",
    icon: <RiGitBranchLine className="text-pink-400" />,
  },
];

export const EXPERIENCES = [
  {
    yearRange: "2025 - 2026 (Jun)",
    role: "Full Stack Developer (Freelance)",
    company: "Matchtips.no | Remote, Norway",
    description:
      "Architected and deployed a high-performance football match tipping platform for a sports-tech startup using Next.js and Tailwind CSS, delivering a seamless, responsive user experience. By leveraging Supabase real-time subscriptions, PostgreSQL schema optimizations, and edge functions, the system ensured data consistency and minimal latency across thousands of simultaneous interactions for real-time multiplayer functionality and concurrent betting updates. Additionally, the platform automated complex game logic and scoring systems for football outcomes, while a custom-built comprehensive Admin Dashboard streamlined live game management, user monitoring, and pool moderation, successfully eliminating the need for manual database interventions.",
    techStack: ["Javascript", "React.js", "Next", "Supabase", "EMAILJS","Tailwind"],
  },
  {
    yearRange: "2024 - 2025 (Jul)",
    role: "Full Stack Developer",
    company: "Institute of Information Management Bremen (ifib)| Bremen, Germany",
    description:
      "Through strategic front-end development, I significantly enhanced the platform's user experience and functionality. By implementing responsive design with React and Material UI, I broadened accessibility across devices and expanded the user base. I bolstered platform security by creating a robust user management system, effectively mitigating bot activity. A comprehensive UI revamp, including the admin dashboard, ensured consistent design and improved usability. My rapid implementation of new designs for a platform overhaul drastically reduced development time. Furthermore, a revmap strategy improved code maintainability, and the creation of user management APIs enhanced administrative efficiency, collectively driving significant improvements in the platform's performance and security.",
    techStack: ["Javascript", "React.js", "Ruby", "Rails", "PostgresSQL","MaterialUI"],
  },
  {
    yearRange: "2023 - 2023",
    role: "Software Developer",
    company: "Emotion Warenhandels GmbH | Bremen, Germany",
    description:
      "My work on the inventory management system significantly boosted operational efficiency. By redesigning the admin dashboard with Angular, I provided a clearer display of inventory data, directly streamlining order processing and enhancing administrative workflows. On the back-end, I optimized PHP and PostgreSQL APIs, resulting in faster response times and superior system performance. Additionally, my contributions to the overall system development focused on refining data flow, leading to measurable improvements in inventory accuracy and order fulfillment speed, ultimately driving tangible gains in operational effectiveness.",
    techStack: ["React","HTML", "CSS", "Angular.js", "PostgresSQL","PhP"],
  },
  {
    yearRange: "2020 - 2022",
    role: "Application Development Associate",
    company: "Accenture Solutions Pvt Ltd. | Bangalore ,IND",
    description:
      "In industrial automation projects, I played a key role in accelerating development cycles by delivering efficient React and Next applications within an agile framework. I substantially improved deployment frequency and reliability by automating CI/CD pipelines with Azure DevOps and Git, ensuring consistent and timely software releases. Furthermore, by streamlining project dependencies, Git repository configurations, and automating infrastructure within Azure DevOps, I optimized project workflows, resulting in a notable increase in team productivity.",
    techStack: ["React.js", "Angular.js","NextJS","Node/Express JS", "Azure DevOps", "CI/CD"],
  },
  {
    yearRange: "2020 - 2020",
    role: "Front-end Developer and UI/UX designer Intern",
    company: "Transil technologies Ltd. | Hubli ,IND",
    description:
     "During my EdTech internship, I contributed significantly to the platform's development by delivering a high-performance, offline-capable Progressive Web Application using React and Redux, which enhanced user accessibility and engagement. I streamlined the design process with Figma, enabling rapid prototyping and iterative improvements, accelerating product development cycles. Furthermore, I bolstered application functionality and data flow by contributing to Node.js and Express.js API development, directly enhancing the PWA's user experience. My active participation in agile development, including sprint planning and execution, improved team collaboration and significantly increased project velocity."
,
    techStack: ["React.js", "UI/UX", "SQLite"],
  },
];

export const EDUCATION = [
  {
    id: 1,
    degree: "Bachelor of Engineering in Computer Science",
    institution: "KLE Technological University ",
    duration: "2016 - 2020",
    description:
      "Graduated with honors in Computer Science, focusing on algorithms, data structures, and web development. Completed an Internship as a FrontEnd Developer.",
  },
  {
    id: 2,
    degree: "Master of Science ( M.Sc. ) in Digital Media(Media Informatices)",
    institution: "University of Bremen",
    duration: "2022 - 2025",
    description:
      "Focused on advanced software engineering concepts, interface design, and AI technologies and their implications. Completed a thesis on Exploring a Responsible Alternative to Deceptive Designs.",
  },
];

export const TESTIMONIAL = {
  name: "Sarah Doe",
  title: "CEO, TechCorp",
  quote:
    "Working with David was a game-changer. His expertise in full-stack development helped us scale our product with ease. His attention to detail and passion for quality are unmatched.",
  image: personImage,
};
