/** Portfolio copy and project media. */
export const profile = {
  initials: 'WG',
  firstName: 'Wael',
  lastName: 'Gasri',
  name: 'Wael Gasri',
  location: 'PARIS, FRANCE',
  email: 'gasriwael@gmail.com',
  roles: ['a student at Albert School', 'the sports association treasurer', 'interested in entrepreneurship'],
  introPrefix: 'I’m',
  shortBio: 'I’m in my first year of the joint Business, Data & AI bachelor’s programme at Albert School and Mines Paris – PSL. I explore video search and automation, and I’m looking for an internship of at least six weeks from June 2027.',
  longBio: 'How do you find one quote in hours of footage? That question connects two of my team projects. For Synchrone, we worked with recorded training sessions. At Hack the Feed, we linked emerging news stories to the videos and quotes behind them.',
  philosophy: 'I start with a question and look for a way to check the answer.',
  highlights: ['French · native', 'English · language of instruction', 'Excel · data analysis', 'Obsidian · study notes'],
  socials: { LinkedIn: 'https://www.linkedin.com/in/wael-gasri/' },
}

export const projects = [
  {
    title: 'BRUT en dance', year: 'NOV 2026', category: 'HACK THE FEED · ALBERT SCHOOL',
    description: 'I helped a team of four prototype a newsroom tool that spots emerging topics across TikTok, Instagram and YouTube.',
    detail: 'We used Lovable and Oriane’s video search to group different viewpoints by topic. Journalists can trace quotes back to the original clips and compare them with press coverage.',
    image: '/media/digital-earth-network-small.webp', url: 'https://brut-en-dance.lovable.app/',
  },
  {
    title: 'Synchrone', year: 'OCT 2026', category: 'BUSINESS DEEP DIVE · 2ND OF 34',
    description: 'Over three weeks, our team designed a way to find specific passages in recorded training sessions. We placed second out of 34 teams.',
    detail: 'I helped prepare the Dataiku integration using a Python library. Two output datasets connected the metadata for each video with segments of its transcript.',
    image: '/media/project-knowledge-base-v1.webp',
  },
  {
    title: 'Hermes', year: '2026', category: 'PERSONAL PROJECT · AI AGENTS',
    description: 'I set up assistants on an Ubuntu server with separate profiles for coursework and personal projects. I access them through Telegram.',
    detail: 'With support from AI tools, I test routines for preparing research, managing my calendar and organising notes in Obsidian.',
    image: '/media/project-hermes-v1.webp',
  },
  {
    title: 'Studying with Obsidian', year: '2026', category: 'PERSONAL PROJECT · STUDY TOOLS',
    description: 'I keep lecture materials, revision notes and practice exercises together in Obsidian so I can review them by topic.',
    detail: 'I write questions for each concept. When I get stuck, I can go back to the relevant passage in the course material and practise it again.',
    image: '/media/project-learning-system-v1.webp',
  },
]

export const skills = [
  { name: 'Excel', level: 'Coursework · INDEX, MATCH, COUNTIFS' },
  { name: 'Python and Dataiku', level: 'Beginner · Synchrone project' },
  { name: 'HTML and CSS', level: 'Basic · personal projects' },
  { name: 'Prototyping', level: 'Lovable and Shopify' },
  { name: 'Project tools', level: 'Git, GitHub and Obsidian' },
]

export const ambitions = {
  heading: 'Build useful systems that can run independently and last.',
  description: 'I want to learn to design, build and lead my own projects while working with teams in consulting, AI, finance or startups. From early June 2027, I’m looking for an internship of at least six weeks where I can contribute and gain hands-on experience.',
  items: ['Consulting & Strategy', 'Artificial Intelligence', 'Finance & Entrepreneurship', 'Practical Automation', 'Building in Teams'],
}

export const journey = [
  {
    period: '2026–2029', type: 'EDUCATION', title: 'Bachelor’s in Business, Data & AI',
    organization: 'Albert School × Mines Paris – PSL, Paris',
    description: 'Coursework in databases, mathematics, financial accounting and Excel-based data analysis.',
    tags: ['Business', 'Data', 'AI', 'Finance'],
  },
  {
    period: 'NOV 2026', type: 'HACKATHON', title: 'BRUT en dance',
    organization: 'Hack the Feed · Albert School and Oriane',
    description: 'Our team of four built a newsroom prototype in five hours. I contributed to prototyping with Lovable and exploring video search with Oriane.',
    tags: ['Video search', 'Prototyping', 'Teamwork'],
  },
  {
    period: 'SEPT 2026–PRESENT', type: 'PERSONAL PROJECT', title: 'AI Agents & Workflows',
    organization: 'Independent project',
    description: 'Exploring AI agents, OpenClaw and automation workflows. I set up Hermes on an Ubuntu VPS with Telegram access and separate profiles.',
    tags: ['Hermes', 'Ubuntu VPS', 'Telegram', 'Automation'],
  },
  {
    period: '2026–PRESENT', type: 'PERSONAL PROJECT', title: 'Learning System',
    organization: 'Independent project',
    description: 'Building a system to keep course materials in one place, write study notes, prepare exercises and find information more easily.',
    tags: ['Obsidian', 'Organisation', 'Learning'],
  },
  {
    period: 'OCT 2026', type: 'ACADEMIC PROJECT', title: 'Video Knowledge Base',
    organization: 'Albert School × Synchrone',
    description: 'Contributed to a team project that makes videos and training recordings searchable. I helped prepare the Dataiku integration with Python, video metadata and transcript segments.',
    tags: ['Dataiku', 'Python', 'Knowledge Management'],
  },
  {
    period: '2026–PRESENT', type: 'STUDENT ASSOCIATION', title: 'Treasurer, Sports Association',
    organization: 'Albert School × Mines Paris – PSL',
    description: 'Help manage the association’s finances and support the initiatives organised by the sports committee.',
    tags: ['Budget Management', 'Organisation', 'Responsibility'],
  },
  {
    period: '2026', type: 'STUDENT INVOLVEMENT', title: 'Albert Junior Consulting',
    organization: 'Albert School, Paris',
    description: 'Member interested in contributing to consulting assignments and learning how to approach client problems.',
    tags: ['Consulting', 'Teamwork', 'Business'],
  },
  {
    period: '2026', type: 'QUALIFICATION', title: 'French Baccalaureate with Highest Honours',
    organization: 'Lycée Auguste Renoir, Alpes-Maritimes',
    description: 'Specialised in mathematics and physics–chemistry, with additional coursework in advanced and preparatory mathematics.',
    tags: ['Mathematics', 'Physics–Chemistry', 'Analytical Thinking'],
  },
]
