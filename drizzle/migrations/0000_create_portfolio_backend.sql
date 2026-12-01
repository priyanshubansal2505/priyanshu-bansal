CREATE TABLE public.projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  description text NOT NULL,
  category text NOT NULL,
  external_url text,
  image_path text,
  display_order integer NOT NULL DEFAULT 0,
  is_published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.projects TO anon, authenticated;
GRANT ALL ON public.projects TO service_role;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Published projects are readable" ON public.projects FOR SELECT TO anon, authenticated USING (is_published = true);

CREATE TABLE public.skills (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL UNIQUE,
  category text NOT NULL,
  kind text NOT NULL CHECK (kind IN ('skill', 'technology', 'certification')),
  display_order integer NOT NULL DEFAULT 0,
  is_published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.skills TO anon, authenticated;
GRANT ALL ON public.skills TO service_role;
ALTER TABLE public.skills ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Published skills are readable" ON public.skills FOR SELECT TO anon, authenticated USING (is_published = true);

CREATE TABLE public.project_skills (
  project_id uuid NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  skill_id uuid NOT NULL REFERENCES public.skills(id) ON DELETE CASCADE,
  display_order integer NOT NULL DEFAULT 0,
  PRIMARY KEY (project_id, skill_id)
);
GRANT SELECT ON public.project_skills TO anon, authenticated;
GRANT ALL ON public.project_skills TO service_role;
ALTER TABLE public.project_skills ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Published project tags are readable" ON public.project_skills FOR SELECT TO anon, authenticated USING (
  EXISTS (
    SELECT 1
    FROM public.projects AS p
    JOIN public.skills AS s ON s.id = project_skills.skill_id
    WHERE p.id = project_skills.project_id
      AND p.is_published = true
      AND s.is_published = true
  )
);

CREATE TABLE public.visitor_analytics (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_type text NOT NULL CHECK (event_type IN ('page_view', 'project_click')),
  page_path text NOT NULL,
  referrer_host text,
  device_category text NOT NULL DEFAULT 'unknown' CHECK (device_category IN ('mobile', 'tablet', 'desktop', 'unknown')),
  visit_id uuid NOT NULL,
  occurred_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.visitor_analytics TO service_role;
ALTER TABLE public.visitor_analytics ENABLE ROW LEVEL SECURITY;

CREATE INDEX projects_published_order_idx ON public.projects (is_published, display_order);
CREATE INDEX skills_published_category_order_idx ON public.skills (is_published, category, display_order);
CREATE INDEX project_skills_project_order_idx ON public.project_skills (project_id, display_order);
CREATE INDEX visitor_analytics_occurred_at_idx ON public.visitor_analytics (occurred_at DESC);
CREATE INDEX visitor_analytics_event_path_idx ON public.visitor_analytics (event_type, page_path);

CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public, pg_temp
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;
CREATE TRIGGER projects_set_updated_at BEFORE UPDATE ON public.projects FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER skills_set_updated_at BEFORE UPDATE ON public.skills FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

INSERT INTO public.projects (title, slug, description, category, display_order, is_published) VALUES
  ('Social Media Campaign – Geeta University', 'social-media-campaign-geeta-university', 'Designed and executed a multi-platform social media campaign for university events, increasing engagement by 40% across Instagram and LinkedIn.', 'Digital Marketing', 0, true),
  ('AI-Powered Content Series', 'ai-powered-content-series', 'Developed a series of AI-generated marketing creatives using prompt engineering techniques, reducing content production time by 60%.', 'Generative AI', 1, true),
  ('Brand Identity – Student Club', 'brand-identity-student-club', 'Created a complete brand identity system including logo, colour palette, and social templates for a campus student organization.', 'Graphic Design', 2, true),
  ('Internshala Campus Outreach', 'internshala-campus-outreach', 'Led campus-level outreach campaigns through email and WhatsApp, ranking among the top 4,000 ambassadors out of 21,000+ nationwide.', 'Marketing', 3, true);

INSERT INTO public.skills (name, category, kind, display_order, is_published) VALUES
  ('Digital Marketing', 'Marketing & Strategy', 'skill', 0, true),
  ('Content Strategy', 'Marketing & Strategy', 'skill', 1, true),
  ('Campaign Execution', 'Marketing & Strategy', 'skill', 2, true),
  ('Brand Communication', 'Marketing & Strategy', 'skill', 3, true),
  ('Social Media Marketing', 'Marketing & Strategy', 'skill', 4, true),
  ('Graphic Design', 'Design & Creative', 'skill', 0, true),
  ('Canva', 'Design & Creative', 'technology', 1, true),
  ('Visual Hierarchy', 'Design & Creative', 'skill', 2, true),
  ('Layout Planning', 'Design & Creative', 'skill', 3, true),
  ('Brand Identity', 'Design & Creative', 'skill', 4, true),
  ('Generative AI', 'Technology & AI', 'technology', 0, true),
  ('Prompt Engineering', 'Technology & AI', 'skill', 1, true),
  ('AI Marketing', 'Technology & AI', 'skill', 2, true),
  ('HTML', 'Technology & AI', 'technology', 3, true),
  ('MS Excel', 'Technology & AI', 'technology', 4, true),
  ('Tally Prime', 'Business & Finance', 'technology', 0, true),
  ('GST Compliance', 'Business & Finance', 'skill', 1, true),
  ('ITR Filing', 'Business & Finance', 'skill', 2, true),
  ('Financial Accounting', 'Business & Finance', 'skill', 3, true),
  ('Bookkeeping', 'Business & Finance', 'skill', 4, true),
  ('Fundamentals of Digital Marketing', 'Certifications', 'certification', 0, true),
  ('Advanced Excel', 'Certifications', 'certification', 1, true),
  ('Machine Learning', 'Certifications', 'certification', 2, true),
  ('Growth Hacks for LinkedIn', 'Certifications', 'certification', 3, true),
  ('Android Basics & SDLC', 'Certifications', 'certification', 4, true),
  ('Instagram', 'Project tags', 'technology', 0, true),
  ('ChatGPT', 'Project tags', 'technology', 1, true),
  ('Midjourney', 'Project tags', 'technology', 2, true),
  ('Branding', 'Project tags', 'skill', 3, true),
  ('Visual Identity', 'Project tags', 'skill', 4, true),
  ('Email Marketing', 'Project tags', 'skill', 5, true),
  ('WhatsApp', 'Project tags', 'technology', 6, true),
  ('Analytics', 'Project tags', 'skill', 7, true);

INSERT INTO public.project_skills (project_id, skill_id, display_order)
SELECT p.id, s.id, tag.display_order
FROM (VALUES
  ('social-media-campaign-geeta-university', 'Canva', 0),
  ('social-media-campaign-geeta-university', 'Instagram', 1),
  ('social-media-campaign-geeta-university', 'Content Strategy', 2),
  ('ai-powered-content-series', 'ChatGPT', 0),
  ('ai-powered-content-series', 'Midjourney', 1),
  ('ai-powered-content-series', 'Prompt Engineering', 2),
  ('brand-identity-student-club', 'Canva', 0),
  ('brand-identity-student-club', 'Branding', 1),
  ('brand-identity-student-club', 'Visual Identity', 2),
  ('internshala-campus-outreach', 'Email Marketing', 0),
  ('internshala-campus-outreach', 'WhatsApp', 1),
  ('internshala-campus-outreach', 'Analytics', 2)
) AS tag(project_slug, skill_name, display_order)
JOIN public.projects AS p ON p.slug = tag.project_slug
JOIN public.skills AS s ON s.name = tag.skill_name;