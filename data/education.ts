export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  period: string;
  startDate: string;
  endDate: string;
  description?: string;
  tags?: string[];
}

export const education: Education[] = [
  {
    id: "1",
    institution: "Manipal University",
    degree: "MBA",
    field: "Information Technology",
    period: "Completed: Dec 2025",
    startDate: "2024-01",
    endDate: "2025-12",
    description:
      "Postgraduate program combining business strategy with technology management. Studied how organisations plan, deliver and scale IT initiatives, with a focus on digital transformation, data-informed decision-making and leading technical teams.",
    tags: [
      "IT Strategy",
      "Digital Transformation",
      "Project Management",
      "Business Analytics",
      "Information Systems",
      "Leadership",
    ],
  },
  {
    id: "2",
    institution: "Mumbai University",
    degree: "BSc",
    field: "Information Technology",
    period: "Graduated: May 2021",
    startDate: "2018-06",
    endDate: "2021-05",
    description:
      "Undergraduate degree building a foundation in programming, databases, networking and software engineering. Complemented it with online courses in React.js, JavaScript and UI/UX design through Udemy, Coursera and freeCodeCamp.",
    tags: [
      "JavaScript",
      "React.js",
      "HTML & CSS",
      "SQL",
      "Data Structures",
      "UI/UX Design",
    ],
  },
];
