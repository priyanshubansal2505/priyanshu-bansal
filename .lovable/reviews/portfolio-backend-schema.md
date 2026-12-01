# Portfolio backend schema proposal

## What I found

- The site is a React portfolio. Projects, skills, certifications, experience, and education are currently rendered from in-file content; there are no existing database reads or writes.
- The Lovable Cloud client is present, but the public database currently has no application tables or row-access policies.
- The Chatbase embed is active in the page document. This proposal does not change it, the page layout, or current behavior.

## Proposed tables

### `public.projects` — portfolio work

- `id` — UUID primary key.
- `title`, `slug`, `description` — project title, stable URL key, and summary; `slug` is unique.
- `category` — the project category currently shown on each project.
- `external_url`, `image_path` — optional project link and optional image location.
- `display_order` — controls the existing card order.
- `is_published` — lets public visitors see only approved portfolio entries.
- `created_at`, `updated_at` — record timestamps.

### `public.skills` — skills, tools, and certifications

- `id` — UUID primary key.
- `name` — displayed skill, tool, technology, or certification name.
- `category` — grouping such as Marketing & Strategy or Technology & AI.
- `kind` — distinguishes `skill`, `technology`, and `certification` so the current sections can stay separate.
- `display_order`, `is_published` — controls ordering and public visibility.
- `created_at`, `updated_at` — record timestamps.

### `public.project_skills` — project tags

- `project_id`, `skill_id` — links a project to its tags, with each pair unique.
- `display_order` — keeps tags in the intended order on each project.

This link table avoids copying tag names into every project and allows a skill or tool to be reused across projects.

### `public.visitor_analytics` — minimal event records

- `id` — UUID primary key.
- `event_type` — an allowlisted event such as `page_view` or `project_click`.
- `page_path` — the page or section involved.
- `referrer_host` — referring site hostname only, not the full URL.
- `device_category` — broad category such as mobile, tablet, desktop, or unknown.
- `visit_id` — random, short-lived visit identifier, not an account or person identifier.
- `occurred_at` — event timestamp.

Do not store IP addresses, email addresses, full user-agent strings, or other identifying details. Analytics access should be private; the browser should not be able to read analytics rows.

## How the APIs would use the tables

- Public portfolio reads: the site fetches published projects in `display_order`, including their linked skills; it fetches published skills and certifications grouped by `kind` and `category`.
- Portfolio editing: create, update, publish, reorder, and delete operations use protected owner-only endpoints. The current site has no admin sign-in or editing screen, so that authorization must be agreed and added before enabling write access; public browser access stays read-only.
- Event collection: a small backend function accepts only approved analytics event fields, validates them, and writes them to `visitor_analytics`. The browser receives no permission to read the table or write arbitrary rows.
- Analytics reporting: a protected owner-only endpoint returns totals grouped by date, page, or event type without exposing raw visitor records.

## Access and compatibility

Public visitors can read published portfolio content only. Analytics remain private, and project/skill changes require owner authorization. The current sections can be populated from these records without changing their design or removing the existing resume, navigation, contact links, or Chatbase embed. No tables or APIs have been created.