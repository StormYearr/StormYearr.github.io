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
  git,
  docker,
  meta,
  starbucks,
  tesla,
  shopify,
  carrent,
  jobit,
  tripguide,
  brain,
  risk,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Experience",
  },
  {
    id: "projects",
    title: "Projects",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Machine Learning & Deep Learning",
    icon: web,
  },
  {
    title: "Computer Vision & AI",
    icon: creator,
  },
  {
    title: "Computer Networks & Cybersecurity",
    icon: mobile,
  },
  {
    title: "Backend & Systems Architecture",
    icon: backend,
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
    name: "Git",
    icon: git,
  },
  {
    name: "Docker",
    icon: docker,
  },
];

const experiences = [
  {
    title: "Teaching Assistant — Theory of Languages and Automata",
    company_name: "Isfahan University of Technology (Dr. Deldar)",
    icon: starbucks,
    iconBg: "#151030",
    date: "Spring 2026",
    points: [
      "Answering students' questions and providing academic guidance.",
      "Designing assignments and educational exercises to strengthen students' understanding of course concepts.",
    ],
  },
  {
    title: "Teaching Assistant — Database Systems",
    company_name: "Isfahan University of Technology (Dr. Khalili)",
    icon: tesla,
    iconBg: "#100d25",
    date: "Spring 2026",
    points: [
      "Holding interactive question and answer sessions to consolidate students' learning.",
      "Designing and defining the final course project.",
    ],
  },
  {
    title: "Volunteer Back-End Developer",
    company_name: "Isfahan University of Technology",
    icon: shopify,
    iconBg: "#151030",
    date: "2024",
    points: [
      "Assisted in the development and maintenance of back-end systems for the university website.",
    ],
  },
  {
    title: "3rd Place — University Capture The Flag (CTF)",
    company_name: "Isfahan University of Technology",
    icon: meta,
    iconBg: "#151030",
    date: "2024",
    points: [
      "Achieved 3rd place in the university-wide cybersecurity CTF competition.",
      "Successfully solved advanced challenges in network security, cryptography, and exploitation.",
    ],
  },
  {
    title: "Head Organizer — Freshman Welcome Ceremony",
    company_name: "Isfahan University of Technology",
    icon: meta,
    iconBg: "#100d25",
    date: "2024",
    points: [
      "Led the planning and coordination of the orientation ceremony for the 2024 incoming class.",
      "Managed event operations and entertainment activities, including live music performances, fireworks, and interactive games.",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "Ranked among the top participants in the core AI tech stack phase, successfully advancing to the specialized Computer Vision stage.",
    name: "Top Participant — AI Tech Stack",
    designation: "Competitive AI Program",
    company: "2025",
    image: carrent,
  },
  {
    testimonial:
      "Successfully solved advanced challenges in the Capture The Flag (CTF) cybersecurity event hosted at Isfahan University of Technology.",
    name: "3rd Place — University CTF",
    designation: "Cybersecurity Competition",
    company: "2024",
    image: jobit,
  },
  {
    testimonial:
      "Led the planning, operations, and coordination of the orientation ceremony for the 2024 incoming class at IUT.",
    name: "Head Organizer — Welcome Ceremony",
    designation: "Volunteer Leadership",
    company: "2024",
    image: tripguide,
  },
];

const projects = [
  {
    name: "Image Anomaly Detection (U-Net)",
    description:
      "Built an anomaly detection model using a U-Net backbone with skip connections for feature reconstruction. Trained on the MVTec AD dataset with analysis of training/validation loss and AUC metrics.",
    tags: [
      {
        name: "pytorch",
        color: "blue-text-gradient",
      },
      {
        name: "u-net",
        color: "green-text-gradient",
      },
      {
        name: "computer-vision",
        color: "pink-text-gradient",
      },
    ],
    image: brain,
    source_code_link: "https://github.com/StormYearr",
  },
  {
    name: "Cloud Security Posture Management",
    description:
      "Developed the conceptual system design and Software Requirements Specification (SRS) for a cloud risk management SaaS platform with comprehensive UML diagrams (Use Case, Activity, Class, Sequence).",
    tags: [
      {
        name: "cloud-security",
        color: "blue-text-gradient",
      },
      {
        name: "srs",
        color: "green-text-gradient",
      },
      {
        name: "uml",
        color: "pink-text-gradient",
      },
    ],
    image: jobit,
    source_code_link: "https://github.com/StormYearr",
  },
  {
    name: "Cybersecurity & Ethical Hacking Lab",
    description:
      "Completed sandbox labs using Nmap, Wireshark, Burp Suite, and SQLmap to study OWASP Top 10 vulnerabilities, network scanning, privilege escalation, and network hardening.",
    tags: [
      {
        name: "owasp",
        color: "blue-text-gradient",
      },
      {
        name: "wireshark",
        color: "green-text-gradient",
      },
      {
        name: "burpsuite",
        color: "pink-text-gradient",
      },
    ],
    image: tripguide,
    source_code_link: "https://github.com/StormYearr",
  },
  {
    name: "Ultrasonic Car Parking Assist",
    description:
      "Implemented a real-time parking assistant on an STM32F103C8T6 microcontroller using FreeRTOS tasks and message queues, HC-SR04 sensor, timer interrupts, and Proteus simulation.",
    tags: [
      {
        name: "stm32",
        color: "blue-text-gradient",
      },
      {
        name: "freertos",
        color: "green-text-gradient",
      },
      {
        name: "embedded-c",
        color: "pink-text-gradient",
      },
    ],
    image: carrent,
    source_code_link: "https://github.com/StormYearr",
  },
  {
    name: "RISC-V Computer Simulation",
    description:
      "Co-developed a RISC-V computer simulation platform using C++ and the Qt framework, featuring an assembler to translate code into binary and a GUI showing live register states.",
    tags: [
      {
        name: "c++",
        color: "blue-text-gradient",
      },
      {
        name: "qt",
        color: "green-text-gradient",
      },
      {
        name: "risc-v",
        color: "pink-text-gradient",
      },
    ],
    image: risk,
    source_code_link: "https://github.com/StormYearr",
  },
];

export { services, technologies, experiences, testimonials, projects };