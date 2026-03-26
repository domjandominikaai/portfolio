export interface Project {
  id: number;
  title: string;
  slug: string;
  description: string;
  content: string;
  type: 'web' | 'design';
  thumbnail: string; // Pl: "page_projects/mentormeet.jpg"
  github_url?: string;
  live_url?: string;
  figma_url?: string;
  technologies: string[]; // A PHP-ból tömbként kapjuk meg
}