export type SystemDef = {
  id: "voice" | "work" | "agri" | "twin";
  name: string;
  tagline: string;
  hook: [string, string];
  problem: string[];
  change: string;
  flow: string[];
  stack: string[];
};

export const SYSTEMS: SystemDef[] = [
  {
    id: "voice",
    name: "VoiceNav",
    tagline: "The voice operating layer for enterprise software.",
    hook: ["Enterprise software was built for clicks.", "We rebuilt it for conversation."],
    problem: ["Thousands of screens.", "Hundreds of workflows.", "Everything hidden."],
    change: "VoiceNav changes that.",
    flow: ["Speech", "Intent", "Semantic Engine", "Action Graph", "Enterprise APIs", "Execution"],
    stack: ["ASR", "LLMs", "Realtime Engine", "Semantic Search", "RBAC", "WebSocket", "OAuth", "Offline Runtime"],
  },
  {
    id: "work",
    name: "Workspace",
    tagline: "The AI operating system for businesses.",
    hook: ["Your company runs on ten disconnected tools.", "We built the one that runs them all."],
    problem: ["Context scattered.", "Work duplicated.", "Nobody sees the whole picture."],
    change: "Workspace changes that.",
    flow: ["People", "Tasks", "AI", "Automation", "Company"],
    stack: ["Agents", "RAG", "Knowledge Graph", "Vector DB", "Queues", "Postgres"],
  },
  {
    id: "agri",
    name: "SmartAgri",
    tagline: "AI for agriculture.",
    hook: ["Farming decisions are made on instinct.", "We gave them satellites, sensors, and AI."],
    problem: ["Unpredictable weather.", "Invisible soil.", "Guesswork yields."],
    change: "SmartAgri changes that.",
    flow: ["Satellite", "Weather", "Soil", "AI", "Farmer"],
    stack: ["Computer Vision", "IoT", "Time-series ML", "Edge", "Flutter"],
  },
  {
    id: "twin",
    name: "Digital Twin",
    tagline: "Industry 4.0 intelligence platform.",
    hook: ["Factories only learn from failure.", "We taught them to see it coming."],
    problem: ["Black-box machines.", "Reactive maintenance.", "Downtime that costs lakhs an hour."],
    change: "Digital Twin changes that.",
    flow: ["Machine", "Sensors", "Digital Model", "Simulation", "Prediction"],
    stack: ["IoT", "Streaming", "Simulation", "Predictive ML", "Dashboards"],
  },
];
