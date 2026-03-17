import fs from "fs";
import path from "path";
import matter from "gray-matter";

const contentDir = path.join(process.cwd(), "src/content");

export interface PracticeArea {
  slug: string;
  title: string;
  description: string;
  icon: string;
  order: number;
  faqs: { question: string; answer: string }[];
  content: string;
}

export interface TeamMember {
  slug: string;
  name: string;
  title: string;
  photo: string;
  education: string[];
  barAdmissions: string[];
  practiceAreas: string[];
  email: string;
  phone?: string;
  order: number;
  content: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  author: string;
  category: string;
  tags: string[];
  excerpt: string;
  coverImage: string;
  published: boolean;
  content: string;
}

function getFiles(dir: string): string[] {
  const fullPath = path.join(contentDir, dir);
  if (!fs.existsSync(fullPath)) return [];
  return fs.readdirSync(fullPath).filter((f) => f.endsWith(".mdx"));
}

function readFile(dir: string, filename: string) {
  const filePath = path.join(contentDir, dir, filename);
  const raw = fs.readFileSync(filePath, "utf-8");
  return matter(raw);
}

export function getPracticeAreas(): PracticeArea[] {
  return getFiles("practice-areas")
    .map((file) => {
      const { data, content } = readFile("practice-areas", file);
      return {
        slug: file.replace(".mdx", ""),
        title: data.title,
        description: data.description,
        icon: data.icon || "",
        order: data.order || 0,
        faqs: data.faqs || [],
        content,
      } as PracticeArea;
    })
    .sort((a, b) => a.order - b.order);
}

export function getPracticeArea(slug: string): PracticeArea | undefined {
  return getPracticeAreas().find((p) => p.slug === slug);
}

export function getTeamMembers(): TeamMember[] {
  return getFiles("team")
    .map((file) => {
      const { data, content } = readFile("team", file);
      return {
        slug: file.replace(".mdx", ""),
        name: data.name,
        title: data.title,
        photo: data.photo || "/images/placeholder.jpg",
        education: data.education || [],
        barAdmissions: data.barAdmissions || [],
        practiceAreas: data.practiceAreas || [],
        email: data.email || "",
        phone: data.phone,
        order: data.order || 0,
        content,
      } as TeamMember;
    })
    .sort((a, b) => a.order - b.order);
}

export function getTeamMember(slug: string): TeamMember | undefined {
  return getTeamMembers().find((m) => m.slug === slug);
}

export function getBlogPosts(): BlogPost[] {
  return getFiles("blog")
    .map((file) => {
      const { data, content } = readFile("blog", file);
      return {
        slug: file.replace(".mdx", ""),
        title: data.title,
        date: data.date,
        author: data.author,
        category: data.category || "",
        tags: data.tags || [],
        excerpt: data.excerpt || "",
        coverImage: data.coverImage || "",
        published: data.published !== false,
        content,
      } as BlogPost;
    })
    .filter((p) => p.published)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getBlogPost(slug: string): BlogPost | undefined {
  return getBlogPosts().find((p) => p.slug === slug);
}
