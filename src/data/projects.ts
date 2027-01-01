export interface Project {
  name: string;
  kind: string;
  summary: string;
  stack: string[];
  link?: string;
}

export const companion = {
  name: "Desktop AI companion",
  summary:
    "An anime girl who lives on my Windows desktop. She walks along the taskbar, falls asleep when ignored, and chats in Turkish. Everything runs on my own laptop with local models, with no paid API.",
  features: [
    ["Talks and listens", "Hold a button, speak, and she answers out loud in her own voice."],
    ["Reads the screen", "She can describe what is on screen and translate Japanese text."],
    ["Writes her own plugins", "Ask for a new button or shortcut: she writes the code, tests it in a sandbox, and asks before adding it."],
    ["Changes character", "Character cards set her look, voice and personality."],
  ],
  stack: ["Python", "Ollama", "Qwen3", "ChromaDB", "CustomTkinter", "Piper", "faster-whisper"],
  credit: "Built together with Claude.",
};

export const projects: Project[] = [
  {
    name: "Security camera with face recognition",
    kind: "Graduation project",
    summary:
      "Compares the faces it detects with known faces in a database and gives a confidence score. An unknown face triggers an alert and an email.",
    stack: [],
  },
  {
    name: "Car tracking system",
    kind: "Android app",
    summary:
      "If your car is stolen, the app shows you on a map where it is going. Made as a team.",
    stack: ["Android Studio"],
  },
  {
    name: "Register page",
    kind: "Full stack web app",
    summary: "A sign-up site with a Spring Boot backend and a React frontend.",
    stack: ["Spring Boot", "React"],
  },
  {
    name: "This portfolio",
    kind: "Website",
    summary: "The page you are reading. The scenery is drawn with SVG and CSS.",
    stack: ["React", "TypeScript", "Vite"],
    link: "https://github.com/BuraKKuChakmaktashu/BuraKKu-Portfolio-page",
  },
];
