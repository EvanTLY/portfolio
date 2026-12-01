export const skills = {
  frontend: [
    { name: "JavaScript", category: "language" },
    { name: "TypeScript", category: "language" },
    { name: "HTML5/CSS3", category: "language" },
    { name: "React", category: "framework" },
    {
      name: "Responsive Design",
      category: "tool",
    },
    { name: "Fetch API", category: "tool" },
    { name: "Form Validation", category: "tool" },
    { name: "Java Swing", category: "framework" },
  ],
  backend: [
    { name: "Python", category: "language" },
    { name: "Java", category: "language" },
    { name: "SQL", category: "language" },
    { name: "Node.js", category: "runtime" },
    { name: "Express.js", category: "framework" },
    { name: "MongoDB", category: "database" },
    { name: "MySQL", category: "database" },
    { name: "JDBC", category: "tool" },
    { name: "REST APIs", category: "tool" },
  ],
  machineLearning: [
    { name: "Python", category: "language" },
    {
      name: "TensorFlow",
      category: "framework",
    },
    { name: "Scikit-learn", category: "framework" },
    { name: "Pandas/NumPy", category: "tool" },
    { name: "Jupyter Notebooks", category: "tool" },
  ],
  itSupport: [
    { name: "Shell/Bash", category: "language" },
    {
      name: "Network Troubleshooting",
      category: "tool",
    },
    { name: "Hardware Repair", category: "tool" },
    { name: "Help Desk Support", category: "tool" },
    {
      name: "Remote Desktop Tools",
      category: "tool",
    },
    { name: "Documentation", category: "tool" },
    {
      name: "Software Installation & Configuration",
      category: "tool",
    },
  ],
  tools: [
    { name: "Git/GitHub", category: "tool" },
    { name: "VS Code", category: "tool" },
    { name: "Agile/Scrum", category: "tool" },
    { name: "UX Design", category: "tool" },
    { name: "Form Validation", category: "tool" },
  ],
};

export const skillCategories = [
  { key: "frontend", label: "Frontend", color: "#61DAFB" },
  { key: "backend", label: "Backend", color: "#339933" },
  { key: "machineLearning", label: "Machine Learning", color: "#FF6F00" },
  { key: "itSupport", label: "IT Support", color: "#0078D4" },
  { key: "tools", label: "Tools & Practices", color: "#A855F7" },
];
