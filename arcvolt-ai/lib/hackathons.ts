export type Hack = { t: string; type: "Hackathon" | "Ideathon"; mode: "Online" | "Offline" | "Hybrid"; d: string; by: string; p?: string; url: string };
// by = apply-by date (YYYY-MM-DD). After this day the card moves down and shows "deadline passed".
export const hackathons: Hack[] = [
  { t: "IITM FedEx SMART Center Hackathon", type: "Hackathon", mode: "Offline", d: "25 Dec, IIT Madras", by: "2026-12-25", url: "https://techsnap.in/hackathons/iitm-fedex-smart-center-hackathon-01b57c3a" },
  { t: "AI Agent Hackathon 2026", type: "Hackathon", mode: "Online", d: "26 Dec · free", by: "2026-12-25", url: "https://techsnap.in/hackathons/ai-agent-hackathon-2026-2921a4c6" },
  { t: "Mackathons Primus 2026", type: "Hackathon", mode: "Online", d: "Apply by 26 Dec · free", by: "2026-12-26", p: "₹70,000 prize pool", url: "https://techsnap.in/hackathons/mackathons-primus-2026-70-000-prize-pool-hackathon-f4298f07" },
  { t: "Baloon National Hackathon 2.0", type: "Hackathon", mode: "Online", d: "Apply by 26 Dec · free", by: "2026-12-26", url: "https://techsnap.in/hackathons/baloon-national-hackathon-2-0-9e1d9943" },
  { t: "Agentic AI Hackathon", type: "Hackathon", mode: "Online", d: "Apply by 27 Dec", by: "2026-12-27", url: "https://techsnap.in/hackathons/agentic-ai-hackathon-f60cc6d0" },
  { t: "BuildWithBold India 2026: National Hackathon", type: "Hackathon", mode: "Online", d: "29 Dec", by: "2026-12-28", url: "https://techsnap.in/hackathons/buildwithbold-india-2026-national-hackathon-d6e2b6f0" },
  { t: "Bharat AI Launchpad 2027: National AI Hackathon", type: "Hackathon", mode: "Hybrid", d: "29 Dec, Mumbai", by: "2026-12-29", p: "₹3.5L prizes", url: "https://techsnap.in/hackathons/bharat-ai-launchpad-2027-national-level-ai-hackathon-a69c6358" },
  { t: "Quackathon: 24-Hour Coding Agent Hackathon", type: "Hackathon", mode: "Online", d: "31 Dec", by: "2026-12-31", url: "https://techsnap.in/hackathons/quackathon-24-hour-coding-agent-hackathon-by-produck-8de034f5" },
  { t: "TechFiesta '27 International Hackathon (PICT Pune)", type: "Hackathon", mode: "Hybrid", d: "Apply by 31 Dec, Pune", by: "2026-12-31", p: "₹3.5L prizes", url: "https://techsnap.in/hackathons/techfiesta-27-international-hackathon-pict-pune-bdbd3377" },
  { t: "Operation Blackout: Doomsday Protocol (CTF)", type: "Hackathon", mode: "Online", d: "Apply by 2 Jan", by: "2027-01-02", url: "https://techsnap.in/hackathons/operation-blackout-doomsday-protocol-ctf-6cc41288" },
  { t: "Twilio Voice AI Hackathon", type: "Hackathon", mode: "Online", d: "Apply by 26 Jan · free", by: "2027-01-26", url: "https://techsnap.in/hackathons/twilio-voice-ai-hackathon-1a09dac1" },
  { t: "Global Appathon 2027", type: "Hackathon", mode: "Online", d: "Apply by 2 Apr · free", by: "2027-04-02", url: "https://techsnap.in/hackathons/global-appathon-2027-962ca466" },
  { t: "IDEATHON FutureX: Innovating for Global Challenges", type: "Ideathon", mode: "Online", d: "Ran 17 Dec", by: "2026-12-17", url: "https://techsnap.in/hackathons/ideathon-futurex-innovating-for-global-challenges-8debca0c" },
  { t: "CodeUnited India: National Hackathon", type: "Hackathon", mode: "Online", d: "Ran 17 Dec", by: "2026-12-16", url: "https://techsnap.in/hackathons/codeunited-india-national-hackathon-ed515e2b" },
  { t: "ChainShift 2026 Web3 Hackathon", type: "Hackathon", mode: "Online", d: "Ran 18 Dec", by: "2026-12-16", url: "https://techsnap.in/hackathons/chainshift-2026-web3-hackathon-d56c0f65" },
];