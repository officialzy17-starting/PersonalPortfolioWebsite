export type Project = {
  slug: string;
  title: string;
  kicker: string;
  description: string;
  longDescription: string;
  year: string;
  tags: string[];
  tone: "blue" | "peach" | "mint" | "lilac";
  highlights: string[];
  role: string;
};

export const projects: Project[] = [
  {
    slug: "toothpeak-dental-clinic",
    title: "ToothPeak Dental Clinic",
    kicker: "Capstone system",
    description:
      "A web-based clinic system that helps a real dental practice manage records, forms, and day-to-day workflows.",
    longDescription:
      "ToothPeak is a capstone project built for a real client. As project lead and front-end developer, Zyrel coordinated a four-person team while translating clinic workflows into clear, dependable digital experiences.",
    year: "2026 — Present",
    tags: ["Next.js", "React", "Tailwind CSS", "Supabase", "Three.js"],
    tone: "blue",
    role: "Project Lead & Front-End Developer",
    highlights: [
      "Led research, documentation, team coordination, and defense presentations.",
      "Built diagnostic test and patient consent forms with signature pads and validation.",
      "Designed printable layouts and early versions of Settings and Medical Records.",
    ],
  },
  {
    slug: "aws-cloud-labs",
    title: "AWS Cloud Labs",
    kicker: "Cloud training",
    description:
      "A collection of guided cloud exercises covering compute, storage, networking, identity, and serverless basics.",
    longDescription:
      "A practical introduction to core AWS services completed through AWS Training and Certification. The exercises focused on understanding how common cloud building blocks work together in a modern application environment.",
    year: "Oct — Nov 2026",
    tags: ["Amazon EC2", "S3", "VPC", "IAM", "Lambda"],
    tone: "peach",
    role: "Cloud Learner",
    highlights: [
      "Completed focused training modules across five foundational AWS services.",
      "Explored compute, object storage, virtual networking, and access management.",
      "Built a working foundation for future cloud application development.",
    ],
  },
  {
    slug: "cybersecurity-simulations",
    title: "Security Simulation Labs",
    kicker: "Cybersecurity practice",
    description:
      "Simulation-based labs focused on recognizing threats, assessing vulnerabilities, and applying security controls.",
    longDescription:
      "Coursework in Information Assurance and Security provided hands-on practice with EC-Council simulation tools. The work built a practical understanding of foundational security concepts and defensive thinking.",
    year: "Academic work",
    tags: ["EC-Council", "Threat Analysis", "Security Controls"],
    tone: "mint",
    role: "Student Practitioner",
    highlights: [
      "Practiced structured threat identification in simulated environments.",
      "Worked through vulnerability assessment exercises.",
      "Applied foundational security controls to realistic scenarios.",
    ],
  },
  {
    slug: "academic-app-prototypes",
    title: "Academic App Prototypes",
    kicker: "Development studies",
    description:
      "Small web, mobile, and game development builds created while exploring interaction design and programming.",
    longDescription:
      "A growing body of academic prototypes spanning event-driven programming, mobile systems, game development, and human-computer interaction. These projects are where Zyrel tests new tools and sharpens fundamentals.",
    year: "2024 — Present",
    tags: ["JavaScript", "Java", "C#", "Figma"],
    tone: "lilac",
    role: "Designer & Developer",
    highlights: [
      "Applied object-oriented and event-driven programming fundamentals.",
      "Explored mobile and game development through focused academic builds.",
      "Used interface design principles to make technical ideas easier to use.",
    ],
  },
];

export const experience = [
  {
    date: "2026 — Present",
    role: "Project Lead & Front-End Developer",
    company: "ToothPeak Dental Clinic System",
    description:
      "Leading a four-person capstone team building a web-based system for a real clinic client, from research and documentation through front-end delivery.",
  },
  {
    date: "Oct — Nov 2026",
    role: "AWS Training & Certification",
    company: "Amazon Web Services",
    description:
      "Completed introductory training in EC2, S3, VPC, IAM, and Lambda to build a practical foundation in cloud infrastructure.",
  },
  {
    date: "2023 — 2027",
    role: "BS Information Technology",
    company: "STI College Tagaytay",
    description:
      "Studying software development, information systems, enterprise architecture, databases, networks, security, and human-computer interaction.",
  },
  {
    date: "June 2024",
    role: "Java Fundamentals",
    company: "Oracle Academy",
    description:
      "Earned an Award of Course Completion while developing a foundation in Java and object-oriented programming.",
  },
];

export const skills = [
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Three.js",
  "Java",
  "Python",
  "C#",
  "SQL",
  "PostgreSQL",
  "Supabase",
  "AWS",
  "SAP S/4HANA",
  "Git & GitHub",
  "Figma",
];
