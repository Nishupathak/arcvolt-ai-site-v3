export type Startup = {
  name: string;
  what: string;
  companyUrl: string;
  city: string;
  role: string;
  level: string;
  deadline?: string;
  seen: string;
  link: string;
};
export const STARTUPS_UPDATED = "2026-12-19";
export const STARTUPS: Startup[] = [
  { name: "Interview Kickstart", what: "Mentor-led technical interview preparation and AI/ML career programs.", companyUrl: "https://interviewkickstart.com", city: "Remote", role: "Intern, Agentic AI", level: "Internship, batch 2026–27", seen: "2026-12-15", link: "https://careersat.tech/jobs" },
  { name: "Isomorph AI", what: "A platform that deploys, secures, and maintains apps built with AI coding tools.", companyUrl: "https://isomorph.ai", city: "Bengaluru (hybrid)", role: "Software Engineering Intern", level: "Internship", seen: "2026-12-02", link: "https://go-careers.github.io/" },
  { name: "Wayground", what: "Education technology platform for interactive learning and classroom insights.", companyUrl: "https://wayground.com", city: "Bengaluru", role: "Software Engineer, Intern", level: "Internship", seen: "2026-12-01", link: "https://careersat.tech/jobs/role/software" },
];