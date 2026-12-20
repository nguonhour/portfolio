export const person = {
  name: "Heng Nguonhour",
  title: "Full-Stack Developer",
  place: "Phnom Penh, Cambodia",
  github: "https://github.com/nguonhour",
  linkedin: "https://www.linkedin.com/in/heng-nguonhour/",
  availability: "Open to full-time software development opportunities.",
  profile:
    "Fifth-year Computer Science student at ITC with practical experience in ERP development and academic software projects. Passionate about full-stack development, with hands-on experience in NestJS, Vue.js, PostgreSQL, deployment and modern web technologies. Eager to apply technical skills, solve real-world problems, and contribute to building reliable and scalable software solutions.",
  cv: "/Heng-Nguonhour-CV.pdf",
};
export const sections = [
  "Home",
  "About",
  "Experience",
  "Projects",
  "Skills",
  "Education",
  "Contact",
];
export const job = {
  title: "Software Development Intern",
  company: "Ancle Hai",
  project: "Ancle Hai & Haila Purchase System",
  summary:
    "A shared workspace for restaurant staff to manage purchasing and inventory.",
  period: "July 2026 – November 2026",
  tasks: [
    "Developed ERP modules for inventory and purchasing management.",
    "Built full-stack features using Vue.js and NestJS.",
    "Contributed to system architecture and database design.",
    "Deployed applications on DigitalOcean using Docker and K3s, with automated deployment through Argo CD.",
    "Performed manual and automated software testing.",
    "Provided technical support and trained end users.",
  ],
  results: [
    "Completed the inventory and purchasing modules.",
    "Implemented automated deployment to the production environment.",
    "Delivered the system to end users for daily business operations.",
  ],
};
export interface Project {
  name: string;
  role: string;
  period: string;
  status: string;
  summary: string;
  problem: string;
  tasks: string[];
  stack: string[];
  architecture: string;
  art: string;
}
export const projects: Project[] = [
  {
    name: "ClassroomCast",
    role: "Product Owner & Backend Developer",
    period: "November 2026 – Present",
    status: "In progress",
    summary:
      "A platform for classroom screen sharing and network access control over a local network.",
    problem:
      "Teachers need to share a screen and manage student access within the classroom network.",
    tasks: [
      "Lead product planning, requirements analysis, and feature prioritization.",
      "Develop authentication, classroom APIs, and real-time student admission.",
      "Contribute to LiveKit/WebRTC integration and automated testing.",
    ],
    stack:
      "React TypeScript NestJS PostgreSQL Prisma Redis Socket.IO LiveKit WebRTC Docker".split(
        " ",
      ),
    architecture:
      "The project uses React and NestJS, with PostgreSQL and Prisma for persistence. LiveKit and WebRTC are part of the media integration work.",
    art: "broadcast",
  },
  {
    name: "Course Enrollment & Classroom Scheduling System",
    role: "Backend Developer",
    period: "February 2026 – April 2026",
    status: "Past project",
    summary:
      "An academic management system for course enrollment, scheduling, and attendance.",
    problem:
      "Course scheduling needs to coordinate classroom assignments and attendance records.",
    tasks: [
      "Developed classroom assignment and scheduling features.",
      "Implemented attendance management using Java and Spring Boot.",
    ],
    stack: ["Java", "Spring Boot", "SQL"],
    architecture:
      "A Java and Spring Boot backend handles scheduling and attendance using a SQL database.",
    art: "schedule",
  },
];
export const skills = {
  "Programming languages": ["TypeScript", "JavaScript", "SQL", "Java"],
  Frontend: ["Vue.js", "React"],
  Backend: ["NestJS", "Spring Boot"],
  "Databases and caching": ["PostgreSQL", "MySQL", "Redis"],
  "Real-time communication": ["Socket.IO", "LiveKit", "WebRTC"],
  DevOps: ["Docker", "K3s", "GitHub Actions", "Argo CD", "Jenkins"],
};
export const education = {
  school: "Institute of Technology of Cambodia (ITC)",
  status: "Fifth-year Computer Science student",
  period: "2022–2027 (Expected)",
  defense: "July 2027",
  languages: "Khmer · Native / English · Intermediate",
};
