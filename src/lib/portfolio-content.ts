// All portfolio text lives here. Values in [square brackets] are placeholders:
// replace them with the owner's real details. Never invent personal details.

export const profile = {
  name: "[Your Name]",
  title: "Student",
  degree: "B.Tech in Artificial Intelligence and Data Science",
  tagline: "Exploring computers and artificial intelligence, one idea at a time.",
  intro:
    "I'm a B.Tech student in Artificial Intelligence and Data Science who is curious about how computers learn, reason and solve problems.",
  email: "[your.email@example.com]",
  // Set to the resume file's URL once the owner provides it.
  resumeUrl: null as string | null,
};

export const about = {
  paragraphs: [
    "I'm interested in computers and artificial intelligence, and I'm currently pursuing a B.Tech in Artificial Intelligence and Data Science.",
    "Artificial intelligence and data science bring together programming, mathematics and data to build systems that can learn from examples and help people make better decisions. That mix of logic and creativity is what draws me to the field.",
    "I'm curious, enthusiastic and sociable, and I'm ready to work while learning.",
  ],
  traits: ["Curious", "Smart", "Enthusiastic", "Sociable", "Kind", "Ready to work while learning"],
  interests: [
    {
      icon: "cpu",
      title: "Computers",
      text: "Understanding how software and hardware work together to turn ideas into working systems.",
    },
    {
      icon: "brain",
      title: "Artificial Intelligence",
      text: "Learning how machines recognise patterns, understand language and make predictions.",
    },
    {
      icon: "chart",
      title: "Data Science",
      text: "Turning raw data into clear insights through analysis and visualisation.",
    },
  ],
  goal: "[Add your career goal]",
} as const;

export const technicalSkills = [
  { group: "Programming languages", items: ["[Language 1]", "[Language 2]", "[Language 3]"] },
  { group: "Tools and software", items: ["[Tool 1]", "[Tool 2]", "[Tool 3]"] },
  { group: "Technologies", items: ["[Technology 1]", "[Technology 2]"] },
] as const;

export const softSkills = [
  { icon: "message", title: "Communication", text: "Sharing ideas clearly and listening well." },
  { icon: "users", title: "Teamwork", text: "Working with others towards a shared goal." },
  { icon: "flag", title: "Leadership", text: "Taking initiative and helping a group move forward." },
  { icon: "puzzle", title: "Problem-solving", text: "Breaking a challenge into steps and finding a way through." },
] as const;

export const projects = [
  {
    name: "[Project name 1]",
    description: "[Short description of what you built and the problem it solves]",
    tech: ["[Technology]", "[Technology]"],
    link: null as string | null,
  },
  {
    name: "[Project name 2]",
    description: "[Short description of what you built and the problem it solves]",
    tech: ["[Technology]", "[Technology]"],
    link: null as string | null,
  },
  {
    name: "[Project name 3]",
    description: "[Short description of what you built and the problem it solves]",
    tech: ["[Technology]", "[Technology]"],
    link: null as string | null,
  },
];

export const education = [
  {
    qualification: "B.Tech in Artificial Intelligence and Data Science",
    institution: "[College or university name]",
    period: "[Start year] – [Graduation year]",
    note: "Currently pursuing",
  },
  {
    qualification: "[Higher secondary qualification]",
    institution: "[School name]",
    period: "[Year of completion]",
    note: null as string | null,
  },
  {
    qualification: "[Secondary school qualification]",
    institution: "[School name]",
    period: "[Year of completion]",
    note: null as string | null,
  },
];

export const certifications = [
  { title: "[Certification or course name]", issuer: "[Issuing organisation]", year: "[Year]" },
  { title: "[Workshop or training program]", issuer: "[Organiser]", year: "[Year]" },
  { title: "[Award or achievement]", issuer: "[Awarded by]", year: "[Year]" },
];

export const socials = [
  { id: "linkedin", label: "LinkedIn", url: null as string | null },
  { id: "github", label: "GitHub", url: null as string | null },
  { id: "instagram", label: "Instagram", url: null as string | null },
];

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#certifications", label: "Certifications" },
  { href: "#contact", label: "Contact" },
] as const;
