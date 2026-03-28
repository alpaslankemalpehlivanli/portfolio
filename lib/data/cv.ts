export interface Badge {
  label: string;
  message: string;
  color: string;
  logoColor?: string;
  logo?: string;
}

export interface WorkExperience {
  company: string;
  role: string;
  location: string;
  period: { start: string; end: string };
  bullets: string[];
}

export interface Achievement {
  title: string;
  period: { start: string; end: string };
  badges: Badge[];
  bullets: string[];
}

export interface GameLink {
  label: string;
  href: string;
}

export interface GameProject {
  title: string;
  subtitle: string;
  description: string;
  links: GameLink[];
}

export interface Skill {
  label: string;
  color: string;
  logo?: string;
  logoColor?: string;
}

export interface Language {
  name: string;
  level: string;
  color: string;
}

export interface CVData {
  name: string;
  subtitle: string;
  contact: {
    location: string;
    email: string;
    linkedin: string;
    website: string;
  };
  workExperience: WorkExperience[];
  achievements: Achievement[];
  gameProjects: GameProject[];
  education: {
    institution: string;
    location: string;
    period: { start: string; end: string };
    degree: string;
    year: string;
  };
  skills: {
    professional: Skill[];
    languages: Language[];
    interests: string[];
  };
}

export const cv: CVData = {
  name: "ALPASLAN KEMAL PEHLİVANLI",
  subtitle: "Game Designer · Co-Founder @ TigerOne Studios",
  contact: {
    location: "Ankara, Turkey",
    email: "kemal.pehlivanli@tigerone.studio",
    linkedin: "linkedin.com/in/alpaslankemal",
    website: "https://www.tigerone.studio/",
  },

  workExperience: [
    {
      company: "TigerOne Studios",
      role: "Co-Founder / Game Designer",
      location: "Ankara, Turkey",
      period: { start: "07/2025", end: "Present" },
      bullets: [
        "Delivered 6 playable prototypes within 6 months under strict sprint and game jam timelines, including 4 PC game prototypes and 2 mobile game prototypes focused on clear core mechanics.",
        "Designed mechanic-first gameplay systems with strong core loops, fast onboarding, and scalable progression, translating complex concepts into simple rule-based interactions adaptable to both PC and mobile formats.",
        "Structured design documentation around interaction clarity, player feedback, and friction analysis, ensuring mechanics remain intuitive and easy to understand across different platforms.",
        "Iterated mechanics through structured playtests and behavioral observation, refining engagement flow, session pacing, and replay value, with a focus on mechanics suitable for short-session mobile gameplay.",
      ],
    },
  ],

  achievements: [
    {
      title: "Global Game Jam GGConvention First Place",
      period: { start: "01/2026", end: "02/2026" },
      badges: [
        { label: "1st Place", message: "1st Place", color: "FFD700", logoColor: "000000" },
        { label: "60 Teams", message: "60 Teams", color: "555555", logoColor: "white" },
        { label: "48h Build", message: "48h Build", color: "333333", logoColor: "white" },
      ],
      bullets: [
        "Led design of Trick or Admit, an asymmetric psychological deduction game built on evidence-driven dialogue systems.",
        "Developed a structured bluffing mechanic and delivered a complete playable build within 48 hours, ranking 1st locally among 60 teams.",
      ],
    },
    {
      title: "AyazJam 2025 Third Place",
      period: { start: "12/2025", end: "12/2025" },
      badges: [
        { label: "3rd Place", message: "3rd Place", color: "CD7F32", logoColor: "white" },
        { label: "50 Teams", message: "50 Teams", color: "555555", logoColor: "white" },
      ],
      bullets: [
        "Placed 3rd among 50 teams at AyazJam Game Jam with a narrative-driven courtroom game (TUTSAK).",
        "Designed core game and level mechanics focused on evidence manipulation and player choice.",
      ],
    },
    {
      title: "L'Oréal Brandstorm 2025 Second Place",
      period: { start: "11/2024", end: "05/2025" },
      badges: [
        { label: "2nd Place", message: "2nd Place", color: "C0C0C0", logoColor: "000000" },
        { label: "200 Teams", message: "200 Teams", color: "555555", logoColor: "white" },
        { label: "Istanbul Finals", message: "Istanbul Finals", color: "E8003D", logoColor: "white" },
      ],
      bullets: [
        "Developed an innovative VR-based beauty and care solution.",
        "Placed 2nd among 200 teams in the Istanbul finals, selected as one of the top 4 finalist teams.",
      ],
    },
  ],

  gameProjects: [
    {
      title: "TUTSAK",
      subtitle: "Narrative Courtroom Puzzle",
      description:
        "TUTSAK is a narrative puzzle game about changing the outcome of a court case. The player examines different pieces of evidence and tries to reveal the truth. Photos, audio recordings, and written statements can be edited, cut, or rearranged. Small changes in the evidence can lead to very different results in the story. The game focuses on investigation, player choices, and how information can shape the final verdict.",
      links: [
        { label: "GAMEPLAY", href: "https://drive.google.com/file/d/19v6xlY8YQ_Qs3_BSc5y-lPItE4TtaV6J/view" },
        { label: "PLAY DEMO", href: "https://fiuby.com/games/tutsak" },
        { label: "TRAILER", href: "https://drive.google.com/file/d/1fyNzq8WzzS_4O_7iytkbRZSmbBNRMkZG/view" },
      ],
    },
    {
      title: "TRICK OR ADMIT",
      subtitle: "Identity & Deception System Game",
      description:
        "Trick or Admit is a Halloween-themed questioning and deduction game. The player works as a security guard at the entrance of a party and must decide who can enter. Each character answers questions and may either tell the truth or try to trick the player. By observing answers, behavior, and possible contradictions, the player must decide who is a real guest and who is suspicious. Correct decisions keep the party safe, while wrong ones create chaos inside.",
      links: [
        { label: "PLAY DEMO", href: "https://globalgamejam.org/games/2026/trick-or-admit-2" },
      ],
    },
    {
      title: "MAGTWIN",
      subtitle: "Asymmetric Co-op Magnetic Puzzle Shooter",
      description:
        "MAGTWIN is a co-op puzzle game built around magnetic powers. Two players control characters with opposite magnetic forces. By using attraction and repulsion, they move objects, activate mechanisms, and solve puzzles together. Many challenges require communication and perfect timing between the players. The game focuses on teamwork and creative use of simple physics mechanics.",
      links: [
        { label: "TRAILER", href: "https://youtu.be/3yoQEc8ZdeA?si=O5TWTHybbUXiA5l1" },
      ],
    },
    {
      title: "ILUNIA",
      subtitle: "Co-op Psychological Puzzle Experience",
      description:
        "ILUNIA is a co-op psychological puzzle experience where two players see the world in different ways. Each player receives different pieces of information, so communication becomes essential. Players must describe what they see and work together to understand symbols, messages, and environmental clues. The game creates a mysterious atmosphere and focuses on cooperation, perception, and shared problem solving.",
      links: [
        { label: "GAMEPLAY", href: "https://drive.google.com/file/d/1Q3pJTGQmIhLe-6M33GN-pFGF_WGWgrOr/view?usp=sharing" },
      ],
    },
  ],

  education: {
    institution: "Middle East Technical University",
    location: "Ankara, Turkey",
    period: { start: "10/2021", end: "Present" },
    degree: "Bachelor's in Industrial Engineering",
    year: "3rd Year",
  },

  skills: {
    professional: [
      { label: "Unreal Engine 5", color: "0E1128", logo: "unrealengine", logoColor: "white" },
      { label: "Game Design",     color: "FF6B35", logoColor: "white" },
      { label: "Level Design",    color: "4CAF50", logoColor: "white" },
      { label: "Systems Design",  color: "2196F3", logoColor: "white" },
      { label: "KPI",             color: "9C27B0", logoColor: "white" },
      { label: "A/B Testing",     color: "FF9800", logoColor: "white" },
      { label: "Retention",       color: "F44336", logoColor: "white" },
    ],
    languages: [
      { name: "Turkish", level: "Native", color: "DC143C" },
      { name: "English", level: "C1",     color: "1565C0" },
      { name: "Chinese", level: "HSK2 · A2", color: "DAA520" },
    ],
    interests: [
      "Mobile Games",
      "Computer Games",
      "Drums",
      "Chess",
      "Fencing",
      "Travelling",
      "Football",
      "Volleyball",
      "Orienteering",
    ],
  },
};
