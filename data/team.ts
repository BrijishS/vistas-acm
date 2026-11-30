export interface TeamMember {
  id: number;
  name: string;
  role: string;
  department: string;
  bio?: string;
  linkedin?: string;
  github?: string;
  instagram?: string;
  image?: string;
}

export const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: "Brijish S",
    role: "President",
    department: "Executive Council",
    bio: "I am a B.Tech Computer Science and Engineering student at VISTAS with a strong interest in technology and continuous learning. I have basic knowledge of Python and Java and am passionate about exploring new technologies, particularly Cybersecurity and Ethical Hacking. As an ACM Student Chairperson, I am developing my leadership, teamwork, communication, and coordination skills.",
    linkedin: "https://www.linkedin.com/in/s-brijish-5223b93b7",
    github: "https://github.com/BrijishS/BrijishS",
    instagram: "https://www.instagram.com/_itz_jerr.y_",
  },
  {
    id: 2,
    name: "Keerthana V",
    role: "Vice President",
    department: "Executive Council",
  },
  {
    id: 3,
    name: "Nisha S",
    role: "Student Secretary",
    department: "Executive Council",
  },
  {
    id: 4,
    name: "Jawahar Sam Solomon E J",
    role: "Treasurer",
    department: "Executive Council",
  },
  {
    id: 5,
    name: "Madhumitha R",
    role: "Technical Head",
    department: "Cyber Security",
    bio: "I am a B.Tech Computer Science and Engineering student at VISTAS. I have basic knowledge of Python and Java and am interested in learning new technologies. I am particularly interested in cybersecurity and ethical hacking. I enjoy learning new things, exploring my interests, and improving my skills.",
    linkedin: "https://www.linkedin.com/in/madhumitha-r-24a325397",
    github: "https://github.com/madhumrithika-hub",
    instagram: "https://www.instagram.com/mrithika.shri/",
  },
  {
    id: 6,
    name: "Sri Chahana Snigdha S",
    role: "Research and Innovation Head",
    department: "Research & Innovation",
  },
  {
    id: 7,
    name: "Adiya A R",
    role: "Sponsorship Head",
    department: "Corporate Relations",
  },
  {
    id: 8,
    name: "Samitha N",
    role: "Industrial Relationship Head",
    department: "Corporate Relations",
    bio: "I am Samitha, the Industrial Relations Head of the ACM Student Chapter. I am responsible for building connections with industry professionals and creating opportunities for students to gain industry exposure. My role focuses on strengthening industry–student interaction through professional networking, industry talks, workshops, and other collaborative activities.",
    linkedin: "https://www.linkedin.com/in/samitha-nambirajan-38919b391",
    github: "https://github.com/Samitha-24",
    instagram: "https://www.instagram.com/samitha._.24",
  },
  {
    id: 9,
    name: "Sharan N",
    role: "Training and Development",
    department: "Technical & Development",
  },
  {
    id: 10,
    name: "Jaya Shree D",
    role: "Design Head",
    department: "Media & Creative",
  },
];
