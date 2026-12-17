/*
# Create ecosystem_projects table

1. New Tables
- `ecosystem_projects`
  - `id` (uuid, primary key, auto-generated)
  - `slug` (text, unique, not null) — URL identifier for the project's detail page
  - `name` (text, not null) — display name
  - `category` (text, not null) — one of 'exchanges', 'defi', 'payments'
  - `summary` (text, not null) — one-line description shown on the ecosystem list
  - `description` (text, nullable) — longer detail for the project page
  - `image_url` (text, nullable) — photo shown on the card and detail page
  - `website` (text, nullable) — external link
  - `focus` (text[], nullable) — tags such as integration type
  - `sort_order` (integer, not null, default 0) — display order within a category
  - `created_at` (timestamptz, default now())

2. Security
- Enable RLS on `ecosystem_projects`.
- Grant SELECT to `anon` and `authenticated`: the catalogue is public marketing content.
- No INSERT/UPDATE/DELETE policies: content is managed through the Supabase dashboard,
  so the website can read but never modify it.

3. Notes
- Public read is intentional: this is the same content currently hard-coded in the
  site data, now editable from the database.
*/

CREATE TABLE IF NOT EXISTS ecosystem_projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  name text NOT NULL,
  category text NOT NULL CHECK (category IN ('exchanges', 'defi', 'payments')),
  summary text NOT NULL,
  description text,
  image_url text,
  website text,
  focus text[],
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE ecosystem_projects ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON ecosystem_projects TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can view ecosystem projects" ON ecosystem_projects;
CREATE POLICY "Anyone can view ecosystem projects"
ON ecosystem_projects FOR SELECT
TO anon, authenticated
USING (true);
