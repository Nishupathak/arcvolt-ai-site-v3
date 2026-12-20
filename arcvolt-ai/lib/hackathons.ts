export type Hack = { t: string; type: "Hackathon" | "Ideathon"; mode: "Online" | "Offline" | "Hybrid"; d: string; by: string; p?: string; url: string };
// by = apply-by date (YYYY-MM-DD). After this day the card moves down and shows "deadline passed".
export const hackathons: Hack[] = [
  { t: "India AI Open 2026 (AccioJob)", type: "Hackathon", mode: "Online", d: "Register by 11 Dec", by: "2026-12-11", p: "₹1.2L prizes", url: "https://www.insiderone.in/hackathons/online" },
  { t: "Pitch 2026: pitching competition for student innovators", type: "Ideathon", mode: "Online", d: "Register by 13 Dec", by: "2026-12-13", p: "₹3.5L prizes + funding chance", url: "https://hack4hack.com/hackathons/pitch-2026-lqp5" },
  { t: "CodeUnited India: National Hackathon", type: "Hackathon", mode: "Online", d: "Starts 17 Dec", by: "2026-12-16", url: "https://techsnap.in/hackathons/codeunited-india-national-hackathon-ed515e2b" },
  { t: "ChainShift 2026: Web3 Hackathon", type: "Hackathon", mode: "Online", d: "Register by 16 Dec", by: "2026-12-16", p: "$1,500 prizes", url: "https://hack4hack.com/hackathons/chainshift-2026-web3-hackathon-dbx6" },
  { t: "IDEATHON FutureX: Innovating for Global Challenges", type: "Ideathon", mode: "Online", d: "17 Dec", by: "2026-12-17", url: "https://techsnap.in/hackathons/ideathon-futurex-innovating-for-global-challenges-8debca0c" },
  { t: "Adaptics: Open Innovation Hackathon", type: "Hackathon", mode: "Online", d: "Register by 20 Dec", by: "2026-12-20", p: "₹5K prizes", url: "https://techsnap.in/hackathons/adaptics-open-innovation-hackathon-4f10c4c9" },
  { t: "Claude Build Challenge 2026 (SAGE University Bhopal)", type: "Hackathon", mode: "Online", d: "Register by 25 Dec", by: "2026-12-25", url: "https://www.insiderone.in/hackathons/online" },
  { t: "Tech4Bharat 2026 (finale at Bangalore Palace)", type: "Hackathon", mode: "Offline", d: "25–27 Dec, Bengaluru", by: "2026-12-25", p: "₹15L prizes", url: "https://eventnews.in/upcoming-hackathons-in-india-2026/" },
  { t: "Build Setu 2026: National Prototype & AI Hackathon", type: "Hackathon", mode: "Online", d: "27 Dec", by: "2026-12-27", p: "₹2L prizes", url: "https://techsnap.in/hackathons/build-setu-2026-national-prototype-ai-hackathon-7aa37e42" },
  { t: "BuildWithBold India 2026: National Hackathon", type: "Hackathon", mode: "Online", d: "Register by 28 Dec", by: "2026-12-28", url: "https://techsnap.in/hackathons/buildwithbold-india-2026-national-hackathon-d6e2b6f0" },
  { t: "TechFiesta '27 International Hackathon (PICT Pune)", type: "Hackathon", mode: "Hybrid", d: "Apply by 31 Dec, Pune", by: "2026-12-31", p: "₹3.5L prizes", url: "https://techsnap.in/hackathons/techfiesta-27-international-hackathon-pict-pune-bdbd3377" },
  { t: "CodeAstra India 2026: National Hackathon", type: "Hackathon", mode: "Online", d: "Ran 3–14 Dec", by: "2026-12-02", url: "https://techsnap.in/hackathons/codeastra-india-2026-national-hackathon-d75a30f7" },
  { t: "CodeCrafters India 2026: National Hackathon", type: "Hackathon", mode: "Online", d: "Ran 3 Dec", by: "2026-12-02", url: "https://techsnap.in/hackathons/codecrafters-india-2026-national-hackathon-4666b86a" },
  { t: "Hack Era 2.0", type: "Hackathon", mode: "Online", d: "Ran 2 Dec", by: "2026-12-02", url: "https://techsnap.in/hackathons/hack-era-2-0-401b8c9e" },
];