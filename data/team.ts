export interface TeamMember {
  id: number;
  name: string;
  role: string;
  department: string;
  category?: string;
  bio?: string;
  responsibilities?: string;
  email?: string;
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

const existingMembersById = new Map(
  teamMembers.map((member) => [member.id, member]),
);

function withSourceDetails(
  existingId: number,
  details: Omit<TeamMember, "id">,
): TeamMember {
  const existingMember = existingMembersById.get(existingId);

  if (!existingMember) {
    throw new Error(`Missing existing team member with id ${existingId}`);
  }

  return { ...existingMember, ...details, id: existingId };
}

export const teamDirectoryMembers: TeamMember[] = [
  {
    id: 11,
    name: "Mr. N. Udayakumar",
    role: "Faculty Advisor",
    department: "Faculty Advisory",
    category: "Faculty Advisory",
    bio: "Assistant Professor, Department of Computer Science and Engineering, School of Engineering, Vels Institute of Science, Technology and Advanced Studies (VISTAS).",
    responsibilities:
      "Provides overall guidance and mentoring, coordinates with the department and ACM, reviews chapter activities, and monitors documentation and progress.",
    image:
      "https://zwxjuhologbhmicfzrvx.supabase.co/storage/v1/object/public/vistas-media/team/761d319f-f2a2-4856-9199-e562014c8524.png",
    linkedin:
      "https://www.linkedin.com/in/nudayakumar?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
  withSourceDetails(1, {
    name: "Mr. Brijish S",
    role: "Student Chairperson",
    department: "Executive Council",
    category: "Executive Council",
    bio: "I am a B.Tech Computer Science and Engineering student at VISTAS with a strong interest in technology and continuous learning. I have basic knowledge of Python and Java and am passionate about exploring new technologies, particularly Cybersecurity and Ethical Hacking.\n\nAs an ACM Student Chairperson, I am developing my leadership, teamwork, communication, and coordination skills. I enjoy learning new concepts, exploring technical challenges, and continuously improving my abilities.\n\nMy goal is to strengthen my technical knowledge, gain practical experience, work on innovative projects, and build a successful career in the technology industry.",
    responsibilities:
      "Leads the student chapter, coordinates the leadership team, and oversees the planning and execution of chapter activities.",
    image:
      "https://zwxjuhologbhmicfzrvx.supabase.co/storage/v1/object/public/vistas-media/team/d9e9e807-e97e-45b6-aac7-b105069b64f8.png",
    linkedin: "https://www.linkedin.com/in/s-brijish-5223b93b7",
    github: "https://github.com/BrijishS/BrijishS",
    instagram: "https://www.instagram.com/_itz_jerr.y_?mdxt=Z2psbXNuZTF0MXlq",
  }),
  withSourceDetails(2, {
    name: "Ms. Keerthana V",
    role: "Student Vice Chairperson",
    department: "Executive Council",
    category: "Executive Council",
    bio: "Student Vice Chairperson assisting in chapter leadership and committee coordination.",
    responsibilities:
      "Supports the Chairperson, assists in committee coordination, and takes responsibility for assigned activities.",
    image:
      "https://zwxjuhologbhmicfzrvx.supabase.co/storage/v1/object/public/vistas-media/team/93e261f2-55b2-4f68-acf7-e667f2584912.png",
  }),
  withSourceDetails(3, {
    name: "Ms. Nisha S",
    role: "Student Secretary",
    department: "Executive Council",
    category: "Executive Council",
    bio: "Student Secretary managing documentation, correspondence, and activity records.",
    responsibilities:
      "Maintains meeting minutes, official communication, activity reports, attendance records, and chapter documentation.",
    image:
      "https://zwxjuhologbhmicfzrvx.supabase.co/storage/v1/object/public/vistas-media/team/f051ed27-22a2-45ad-8ad9-5a7ab1eec07d.png",
  }),
  withSourceDetails(4, {
    name: "Mr. Jawahar Sam Solomon E J",
    role: "Student Treasurer",
    department: "Executive Council",
    category: "Executive Council",
    bio: "Student Treasurer overseeing chapter finances and expenditure records.",
    responsibilities:
      "Maintains financial records, monitors expenditure, and prepares financial statements for review.",
    image:
      "https://zwxjuhologbhmicfzrvx.supabase.co/storage/v1/object/public/vistas-media/team/0de5b8bc-3c3e-46fe-b5be-1fc4b0640ee5.png",
  }),
  {
    id: 12,
    name: "Ms. Priyadharshini R",
    role: "Webmaster",
    department: "Digital & Platforms",
    category: "Executive Council",
    bio: "Webmaster managing digital platforms and chapter online communication.",
    responsibilities:
      "Manages chapter-related digital platforms, website updates, and online communication.",
    image:
      "https://zwxjuhologbhmicfzrvx.supabase.co/storage/v1/object/public/vistas-media/team/9d8e8f61-783e-4cd9-b828-2b86f6156ed6.png",
  },
  {
    id: 13,
    name: "Ms. Vinayakalakshmi T",
    role: "Membership Chair",
    department: "Membership & Outreach",
    category: "Executive Council",
    bio: "Membership Chair coordinating student membership and engagement initiatives.",
    responsibilities:
      "Promotes student membership, coordinates membership-related activities, and maintains membership records.",
    image:
      "https://zwxjuhologbhmicfzrvx.supabase.co/storage/v1/object/public/vistas-media/team/ae5c1f6e-7323-4240-8761-03d5d86c3ec4.png",
  },
  withSourceDetails(5, {
    name: "Ms. Madhumita R",
    role: "Technical Head",
    department: "Technical & Sessions",
    category: "Technical & Projects",
    bio: "I am a B.Tech Computer Science and Engineering student at VISTAS. I have basic knowledge of Python and Java and am interested in learning new technologies. I am particularly interested in cybersecurity and ethical hacking. I enjoy learning new things, exploring my interests, and improving my skills. My goal is to gain knowledge, develop my abilities, and build a successful career in the field of technology.",
    responsibilities:
      "Plans and coordinates technical sessions, coding activities, workshops, technical competitions, and technology-focused events.",
    image:
      "https://zwxjuhologbhmicfzrvx.supabase.co/storage/v1/object/public/vistas-media/team/e35aebe5-d487-4846-a03c-1aa6b81219b9.png",
    linkedin:
      "https://www.linkedin.com/in/madhumitha-r-24a325397?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    github: "https://github.com/madhumrithika-hub",
    instagram: "https://www.instagram.com/mrithika.shri/?hl=en",
  }),
  withSourceDetails(8, {
    name: "Ms. Samitha N",
    role: "Industrial Relations Head",
    department: "Corporate & Industry",
    category: "PR, Media & Industry",
    bio: "I am Samitha, the Industrial Relations Head of the ACM Student Chapter. I am responsible for building connections with industry professionals and creating opportunities for students to gain industry exposure. My role focuses on strengthening industry–student interaction through professional networking, industry talks, workshops, and other collaborative activities.",
    responsibilities:
      "Coordinates industry interactions, industry expert sessions, professional networking, and industry-oriented activities.",
    image:
      "https://zwxjuhologbhmicfzrvx.supabase.co/storage/v1/object/public/vistas-media/team/0054015a-c683-4f5e-8236-3778064033ff.png",
    linkedin:
      "https://www.linkedin.com/in/samitha-nambirajan-38919b391?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    github: "https://github.com/Samitha-24",
    instagram:
      "https://www.instagram.com/samitha._.24?psln=MXFrdWV0MHZlZmI1Nw==",
  }),
  {
    id: 14,
    name: "Ms. Sharviny P",
    role: "Event Head",
    department: "Events & Operations",
    category: "PR, Media & Industry",
    bio: "Event Head scheduling and coordinating chapter technical and co-curricular events.",
    responsibilities:
      "Plans, schedules, and coordinates chapter events, ensuring effective organization and execution.",
  },
  withSourceDetails(6, {
    name: "Ms. Sri Chahana Snigdha S",
    role: "Research and Innovation Head",
    department: "Research & Innovation",
    category: "PR, Media & Industry",
    bio: "Research and Innovation Head fostering student paper presentations and project research.",
    responsibilities:
      "Encourages research activities, innovation, paper presentations, project ideas, and research-oriented student participation.",
    image:
      "https://zwxjuhologbhmicfzrvx.supabase.co/storage/v1/object/public/vistas-media/team/19e8fece-a319-40ab-9b88-75bbcb9cd625.png",
  }),
  {
    id: 15,
    name: "Mr. Shantanav K",
    role: "PR and Media Head",
    department: "Publicity & Media",
    category: "PR, Media & Industry",
    bio: "A Computer Science student passionate about technology, creativity, and digital innovation. As the Public Relations & Media Head of the VISTAS ACM Student Chapter, I lead communication, branding, and media initiatives, focusing on strengthening the chapter's digital presence and connecting the student community. I enjoy combining technology and creativity to bring ideas to life.",
    responsibilities:
      "Handles publicity, event announcements, media communication, social media updates, and dissemination of chapter achievements.",
    image:
      "https://zwxjuhologbhmicfzrvx.supabase.co/storage/v1/object/public/vistas-media/team/25c4d898-7847-4251-9d67-4aa2399c686f.png",
    linkedin: "https://www.linkedin.com/in/shaun-shantanav-78ab303aa/",
    github: "https://github.com/idcshaun",
    instagram: "https://www.instagram.com/_.5haun._/",
  },
  withSourceDetails(10, {
    name: "Ms. Jaya Shree D",
    role: "Design Head",
    department: "Creative & Design",
    category: "Creative & Design",
    bio: "Design Head creating visual materials, posters, and digital creatives for chapter activities.",
    responsibilities:
      "Prepares posters, banners, certificates, digital creatives, and other visual materials for chapter activities.",
    image:
      "https://zwxjuhologbhmicfzrvx.supabase.co/storage/v1/object/public/vistas-media/team/f5c822cd-88e5-4621-b34d-fd173cbe1a0f.png",
  }),
  withSourceDetails(7, {
    name: "Ms. Adiya AR",
    role: "Sponsorship Head",
    department: "Sponsorship & Resource",
    category: "PR, Media & Industry",
    bio: "Sponsorship Head managing proposals and resource mobilization for chapter initiatives.",
    responsibilities:
      "Coordinates sponsorship proposals, communicates with potential sponsors, and supports resource mobilization for chapter events.",
    image:
      "https://zwxjuhologbhmicfzrvx.supabase.co/storage/v1/object/public/vistas-media/team/eaa606ed-95b5-45d8-9d10-eb116ead201a.png",
  }),
  withSourceDetails(9, {
    name: "Mr. Sharan N",
    role: "Training and Development Head",
    department: "Training & Development",
    category: "Technical & Projects",
    bio: "Training and Development Head organizing student technical learning sessions.",
    responsibilities:
      "Identifies student skill-development needs and coordinates training sessions, technical learning programmes, and professional development activities.",
    image:
      "https://zwxjuhologbhmicfzrvx.supabase.co/storage/v1/object/public/vistas-media/team/dbb05d5f-df9c-44a9-9d0e-28cdfb01dee5.png",
  }),
  {
    id: 16,
    name: "Mr. Kaviarasan K",
    role: "Project Development Head",
    department: "Projects & Development",
    category: "Technical & Projects",
    bio: "Project Development Head supporting innovative solutions and student demonstrations.",
    responsibilities:
      "Encourages student project development, coordinates project-based activities, and supports the development and demonstration of innovative solutions.",
    image:
      "https://zwxjuhologbhmicfzrvx.supabase.co/storage/v1/object/public/vistas-media/team/45817397-53e7-4e82-8b2a-44ace046bc8d.png",
  },
];
