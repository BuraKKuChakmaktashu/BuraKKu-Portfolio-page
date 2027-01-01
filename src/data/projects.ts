import companionShot from "../assets/shot-companion.jpg";
import eyecellShot from "../assets/shot-eyecell.jpg";
import portfolioShot from "../assets/shot-portfolio.jpg";

export interface Shot {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}

export interface Project {
  name: string;
  kind: string;
  summary: string;
  /** Extra facts, or the steps of how it works when `steps` is true. */
  details: string[];
  steps?: boolean;
  stack: string[];
  link?: string;
  shot?: Shot;
}

export const companion = {
  name: "Desktop AI companion",
  summary:
    "An anime girl who lives on my Windows desktop. She walks along the taskbar, falls asleep when ignored, and chats in Turkish. Everything runs on my own laptop with local models, with no paid API.",
  shot: {
    src: companionShot,
    width: 1376,
    height: 832,
    alt: "Chat window in Turkish: the user switches to another character, asks the time and lists the installed plugins",
    caption: "The app's main window: switching character, asking the time, listing plugins",
  } satisfies Shot,
  features: [
    ["Talks and listens", "Hold a button, speak, and she answers out loud in her own voice."],
    ["Reads the screen", "She can describe what is on screen and translate Japanese text."],
    ["Writes her own plugins", "Ask for a new button or shortcut: she writes the code, tests it in a sandbox, and asks before adding it."],
    ["Changes character", "Character cards set her look, voice and personality."],
    ["Recovers from mistakes", "Every code change is backed up first. If the new version crashes at start, the old one comes back."],
  ],
  stack: ["Python", "Ollama", "Qwen3", "ChromaDB", "CustomTkinter", "Piper", "faster-whisper"],
  credit: "Built together with Claude.",
};

export const projects: Project[] = [
  {
    name: "EyeCell",
    kind: "Internship team project at i2i Systems, 2022",
    summary:
      "A telecom app where customers register, log in and see how much data, SMS and call time is left in their package. Behind it runs an online charging system (OCS).",
    details: [
      "Team of 17 interns. I was the designer and one of two analysts.",
      "Web, Android and iOS apps on top of one REST API.",
      "Kafka carries usage messages, VoltDB and Hazelcast serve fast data, Oracle stores the records.",
    ],
    stack: ["React", "Spring Boot", "Kafka", "VoltDB", "Hazelcast", "Oracle"],
    link: "https://github.com/yigitdelikanli/i2i.Intern.2022Project",
    shot: {
      src: eyecellShot,
      width: 1400,
      height: 678,
      alt: "EyeCell login page with the eye-shaped logo, phone number and password fields, and a moonlit lake photo",
      caption: "The web app's login page",
    },
  },
  {
    name: "This portfolio",
    kind: "Website, 2027",
    summary:
      "The page you are reading: a black and red take on the 80s synthwave look, with the Istanbul skyline in front of the sun.",
    details: [
      "The sun, skyline and moving grid are drawn with SVG and CSS, not images.",
      "Animations can be paused, and stay off if your system asks for less motion.",
      "Every change on the main branch is published automatically with GitHub Actions.",
    ],
    stack: ["React", "TypeScript", "Vite", "GitHub Actions"],
    link: "https://github.com/BuraKKuChakmaktashu/BuraKKu-Portfolio-page",
    shot: {
      src: portfolioShot,
      width: 1280,
      height: 800,
      alt: "The opening screen of this site: Burak's name over a red sun and the Istanbul skyline",
      caption: "The opening screen",
    },
  },
  {
    name: "Security camera with face recognition",
    kind: "Graduation project",
    summary:
      "A security camera system that knows who it is looking at, and warns you when it doesn't.",
    steps: true,
    details: [
      "Detect the faces in the camera image.",
      "Compare each one with the known faces in the database.",
      "Show who it is, with a confidence score.",
      "If the face is unknown, raise an alert and email the chosen user.",
    ],
    stack: ["Face recognition", "Database", "Email alerts"],
  },
  {
    name: "Car tracking system",
    kind: "Android app, team project",
    summary:
      "An app for finding a stolen car: it follows the car and shows on a map where it is going.",
    details: [],
    stack: ["Android Studio", "Maps"],
  },
  {
    name: "Register page",
    kind: "Full stack web app",
    summary:
      "A sign-up website with both halves of a web app: the frontend in React and the backend in Spring Boot.",
    details: [],
    stack: ["Java", "Spring Boot", "React"],
  },
];
