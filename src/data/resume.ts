export const resumeData = {
  name: "DILEEP RAGHUMAJJI",
  title: "Full Stack Engineer",
  email: "dileepraghumajji88@gmail.com",
  phone: "+91-7036045967",
  location: "India", 
  links: {
    linkedin: "https://www.linkedin.com/in/dileep-raghumajji-519457234/",
    github: "https://github.com/dileepraghumajji",
  },
  summary:
    "I'm a Full Stack Engineer who loves building scalable systems. Over the last 4+ years, I've been deep in the trenches with React, Node.js, and NestJS, mostly building large-scale enterprise applications. I particularly enjoy the heavy lifting on the backend—designing REST APIs, handling background jobs with BullJS, and making things instantly accessible with Redis. I've grown from writing code to owning entire critical modules in complex manufacturing systems, and I'm always looking for the next challenge.",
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
            "Currently leading the development for the Supplier portal,Quality Control,RM Operations modules. It's the core of the operation, and I make sure it runs smoothly.",
            "Designed a generic Process Order module that we use across multiple workflows, saving us a ton of rewritten code.",
            "Set up background job processing with BullJS and Redis because nobody likes a frozen UI while the server thinks.",
            "Ideally, I try to keep heavy synchronous processes off the main thread to keep the app snappy.",
            "I'm also heavily involved in the architecture side of things, tuning performance and crushing production bugs.",
          ],
        },
        {
          name: "Order Management System (OMS)",
          client: "Shahi",
          domain: "Apparel Manufacturing",
          period: "Sep 2022 – Dec 2023",
          techStack: "NestJS, ReactJS, MySQL, MongoDB, Swagger",
          description: [
            "Owned the backend for managing massive volumes of client orders.",
            "Built a system to catch unnotified order changes so the team doesn't miss a beat.",
            "Automated the Bill of Materials generation—what used to be manual is now instant when an order updates.",
            "Created services to track revisions and audit history, because knowing 'who changed what' is crucial.",
            "Worked directly with the client to figure out what they actually needed versus what they thought they needed.",
          ],
        },
        {
          name: "ERPX – Aqua Food Processing ERP",
          client: "Sandhya Aqua",
          period: "Feb 2021 – Aug 2022",
          techStack: "NestJS, ReactJS, MySQL, Redis, Swagger, Ant Design",
          description: [
            "Cut my teeth here implementing Sales, Procurement, and Logistics modules.",
            "Built the REST APIs for tracking orders from creation to delivery.",
            "Created the internal UI components so the operations team could actually manage the workflow efficiently.",
            "Hooked up WhatsApp notifications so people get updates on their phones automatically.",
            "Spent a lot of time improving API stability and error handling to make the system bulletproof.",
          ],
        },
        {
          name: "Web Automation Solutions",
          client: "Side Projects",
          period: "Ongoing",
          techStack: "NodeJS, Puppeteer, Selenium",
          description: [
            "I write scripts to automate boring, repetitive web tasks like form submissions. If a robot can do it, I let the robot do it.",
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
