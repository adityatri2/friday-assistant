export const SERVER_URL = "wss://ai-assistant-friday-nim26xeb.livekit.cloud";
export const API_BASE   = "http://localhost:8000";

export const NAV_LINKS = [
  { label: "Status",       href: "#" },
  { label: "Capabilities", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
];

export const FEATURES = [
  {
    icon: "⚡",
    title: "Sub-second latency",
    body: "LiveKit WebRTC delivers audio with end-to-end latency under 200ms — imperceptible to human perception.",
    size: "sm",
    accent: false,
  },
  {
    icon: "🧠",
    title: "LLaMA 3.1 Neural Core",
    body: "Groq-accelerated inference runs LLaMA 3.1 8B Instant at 750+ tokens/sec — thinking faster than you can blink.",
    size: "sm",
    accent: false,
  },
  {
    icon: "🎙️",
    title: "Pro-grade transcription",
    body: "Deepgram Nova-2 recognises natural speech, accents, and domain-specific vocabulary with >98% accuracy.",
    size: "sm",
    accent: false,
  },
  {
    icon: "🌐",
    title: "Real-time web access",
    body: "F.R.I.D.A.Y. can search the web, fetch weather, and open any site on command — fully tool-augmented.",
    size: "md",
    accent: true,
  },
  {
    icon: "🔒",
    title: "End-to-end encrypted",
    body: "Every session runs over encrypted LiveKit WebRTC — your voice never touches a third-party server in cleartext.",
    size: "md",
    accent: false,
  },
];

export const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Establish the Link",
    body: "Click 'Establish Link'. A token is minted on your local backend and a WebRTC room is created on LiveKit Cloud.",
  },
  {
    step: "02",
    title: "Deepgram captures your voice",
    body: "Your microphone audio streams to Deepgram Nova-2, which transcribes speech in real-time with minimal latency.",
  },
  {
    step: "03",
    title: "LLaMA 3.1 reasons & responds",
    body: "Your transcribed words hit Groq's inference engine running LLaMA 3.1. It decides whether to call a tool or reply directly.",
  },
  {
    step: "04",
    title: "F.R.I.D.A.Y. speaks",
    body: "The response is synthesised by Deepgram TTS and streamed back over WebRTC — you hear the reply within milliseconds.",
  },
];
