import { supabase } from "@/integrations/supabase/client";

export type PortfolioProject = {
  title: string;
  category: string;
  description: string;
  tags: string[];
};

export const fallbackProjects: PortfolioProject[] = [
  {
    title: "Social Media Campaign – Geeta University",
    category: "Digital Marketing",
    description:
      "Designed and executed a multi-platform social media campaign for university events, increasing engagement by 40% across Instagram and LinkedIn.",
    tags: ["Canva", "Instagram", "Content Strategy"],
  },
  {
    title: "AI-Powered Content Series",
    category: "Generative AI",
    description:
      "Developed a series of AI-generated marketing creatives using prompt engineering techniques, reducing content production time by 60%.",
    tags: ["ChatGPT", "Midjourney", "Prompt Engineering"],
  },
  {
    title: "Brand Identity – Student Club",
    category: "Graphic Design",
    description:
      "Created a complete brand identity system including logo, colour palette, and social templates for a campus student organization.",
    tags: ["Canva", "Branding", "Visual Identity"],
  },
  {
    title: "Internshala Campus Outreach",
    category: "Marketing",
    description:
      "Led campus-level outreach campaigns through email and WhatsApp, ranking among the top 4,000 ambassadors out of 21,000+ nationwide.",
    tags: ["Email Marketing", "WhatsApp", "Analytics"],
  },
];

export async function fetchPortfolioProjects(): Promise<PortfolioProject[]> {
  const { data, error } = await supabase
    .from("projects")
    .select(
      "title, category, description, display_order, project_skills(display_order, skills(name))",
    )
    .eq("is_published", true)
    .order("display_order", { ascending: true });

  if (error) throw error;

  return (data ?? []).map((project) => ({
    title: project.title,
    category: project.category,
    description: project.description,
    tags: [...project.project_skills]
      .sort((left, right) => left.display_order - right.display_order)
      .flatMap((link) => (link.skills?.name ? [link.skills.name] : [])),
  }));
}

export const skillCategoryOrder = [
  "Marketing & Strategy",
  "Design & Creative",
  "Technology & AI",
  "Business & Finance",
] as const;

export type SkillCategory = {
  title: string;
  skills: string[];
};

export type PortfolioSkills = {
  skillCategories: SkillCategory[];
  certifications: string[];
};

export const fallbackSkills: PortfolioSkills = {
  skillCategories: [
    {
      title: "Marketing & Strategy",
      skills: [
        "Digital Marketing",
        "Content Strategy",
        "Campaign Execution",
        "Brand Communication",
        "Social Media Marketing",
      ],
    },
    {
      title: "Design & Creative",
      skills: [
        "Graphic Design",
        "Canva",
        "Visual Hierarchy",
        "Layout Planning",
        "Brand Identity",
      ],
    },
    {
      title: "Technology & AI",
      skills: ["Generative AI", "Prompt Engineering", "AI Marketing", "HTML", "MS Excel"],
    },
    {
      title: "Business & Finance",
      skills: ["Tally Prime", "GST Compliance", "ITR Filing", "Financial Accounting", "Bookkeeping"],
    },
  ],
  certifications: [
    "Fundamentals of Digital Marketing",
    "Advanced Excel",
    "Machine Learning",
    "Growth Hacks for LinkedIn",
    "Android Basics & SDLC",
  ],
};

export async function fetchPortfolioSkills(): Promise<PortfolioSkills> {
  const { data, error } = await supabase
    .from("skills")
    .select("name, category, kind, display_order")
    .eq("is_published", true)
    .order("display_order", { ascending: true });

  if (error) throw error;

  const rows = data ?? [];
  const skillCategories = skillCategoryOrder.map((category) => ({
    title: category,
    skills: rows
      .filter((row) => row.category === category && row.kind !== "certification")
      .map((row) => row.name),
  }));

  const certifications = rows
    .filter((row) => row.kind === "certification")
    .map((row) => row.name);

  return { skillCategories, certifications };
}

function getVisitId(): string {
  const key = "portfolio-visit-id";
  try {
    const stored = window.sessionStorage.getItem(key);
    if (stored) return stored;
    const created = window.crypto.randomUUID();
    window.sessionStorage.setItem(key, created);
    return created;
  } catch {
    return window.crypto.randomUUID();
  }
}

function getDeviceCategory(): "mobile" | "tablet" | "desktop" {
  if (window.innerWidth < 640) return "mobile";
  if (window.innerWidth < 1024) return "tablet";
  return "desktop";
}

export async function recordPortfolioPageView(): Promise<void> {
  let referrerHost: string | null = null;
  if (document.referrer) {
    try {
      referrerHost = new URL(document.referrer).hostname || null;
    } catch {
      referrerHost = null;
    }
  }

  try {
    await supabase.functions.invoke("track-visitor-event", {
      body: {
        event_type: "page_view",
        page_path: window.location.pathname,
        referrer_host: referrerHost,
        device_category: getDeviceCategory(),
        visit_id: getVisitId(),
      },
    });
  } catch {
    // Analytics must not interrupt the portfolio if the tracking service is unavailable.
  }
}