export const resumeData = {
  name: "DILEEP RAGHUMAJJI",
  title: "Full Stack Engineer",
  email: "dileepraghumajji88@gmail.com",
  phone: "+91-7036045967",
  location: "India", 
  avatarUrl: "/profile-pic.jpeg", 
  links: {
    linkedin: "https://www.linkedin.com/in/dileep-raghumajji-519457234/",
    github: "https://github.com/dileepraghumajji",
  },
  summary:
    "Full Stack Engineer with over 4+ years of experience in architecting and building scalable enterprise applications. Specializing in the React, Node.js, and NestJS ecosystem, I have successfully delivered critical modules for complex manufacturing and supply chain systems. My expertise lies in designing robust REST APIs, implementing high-performance background processing with BullJS and Redis, and optimizing application responsiveness. I have transitioned from individual contribution to owning end-to-end module delivery, maintaining a strong focus on code quality, system architecture, and performance optimization.",
  skills: {
    frontend: ["ReactJS", "Redux", "Ant Design", "Material UI", "HTML5", "CSS3"],
    backend: ["Node.js", "NestJS", "Express.js", "REST APIs", "JWT Auth"],
    database: ["MySQL", "PostgreSQL", "MongoDB"],
    tools: ["Docker", "Git", "CI/CD", "Redis", "BullJS"],
    testing: ["Jest", "React Testing Library"],
    languages: ["JavaScript (ES6+)", "TypeScript"],
  },
  experience: [
    {
      company: "Schemax Tech",
      role: "Full Stack Developer",
      period: "Feb 2021 – Present",
      projects: [
        {
          name: "Xpparel – Textile Supply Chain ERP",
          client: "Product",
          period: "Jan 2024 – Present",
          techStack: "NestJS, ReactJS, MySQL, Redis, BullJS, Swagger",
          description: [
            "Leading the development of the Supplier Portal, Quality Control, and RM Operations modules, serving as a core contributor to the operational stability of the platform.",
            "Architected a generic Process Order module utilized across multiple workflows, significantly reducing code redundancy and development time.",
            "Implemented asynchronous background job processing using BullJS and Redis to offload heavy computations, ensuring a responsive user interface.",
            "Optimized system performance by decoupling synchronous processes from the main thread, enhancing overall application speed.",
            "Actively involved in architectural scalability planning, performance tuning, and resolving critical production issues.",
          ],
        },
        {
          name: "Order Management System (OMS)",
          client: "Shahi",
          domain: "Apparel Manufacturing",
          period: "Sep 2022 – Dec 2023",
          techStack: "NestJS, ReactJS, MySQL, MongoDB, Swagger",
          description: [
            "Took ownership of the backend architecture for managing high-volume client orders, ensuring data integrity and scalability.",
            "Developed an automated change detection system to identify unnotified order modifications, improving operational accuracy.",
            "Automated Bill of Materials (BOM) generation, replacing manual processes with instant updates triggered by order modifications.",
            "Engineered comprehensive revision tracking and audit history services to maintain detailed logs of all transactional changes.",
            "Collaborated directly with stakeholders to translate business requirements into technical specifications and scalable solutions.",
          ],
        },
        {
          name: "ERPX – Aqua Food Processing ERP",
          client: "Sandhya Aqua",
          period: "Feb 2021 – Aug 2022",
          techStack: "NestJS, ReactJS, MySQL, Redis, Swagger, Ant Design",
          description: [
            "Played a key role in implementing Sales, Procurement, and Logistics modules, gaining foundational experience in full-stack development.",
            "Designed and built RESTful APIs to track the complete order lifecycle from creation to final delivery.",
            "Developed internal UI components to streamline workflows and improve efficiency for the operations team.",
            "Integrated automated WhatsApp notifications to provide real-time updates to stakeholders.",
            "Focused on enhancing API stability and implementing robust error handling to ensure system reliability.",
          ],
        },
        {
          name: "Web Automation Solutions",
          client: "Side Projects",
          period: "Ongoing",
          techStack: "NodeJS, Puppeteer, Selenium",
          description: [
            "Developing automated scripts using NodeJS, Puppeteer, and Selenium to optimize repetitive web tasks and form submissions.",
          ],
        },
      ],
    },
  ],
  education: [
    {
      degree: "B.Tech – Electronics & Communication",
      institution: "Lendi Institute of Engineering and Technology",
      year: "2020",
    },
  ],
};
