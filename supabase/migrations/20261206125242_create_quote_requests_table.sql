/*
# Create quote_requests table for the contact form

1. New Tables
- `quote_requests`
  - `id` (uuid, primary key)
  - `name` (text, not null) - visitor's full name
  - `email` (text, not null) - visitor's email
  - `phone` (text) - visitor's phone number
  - `project_type` (text) - type of project (residential, commercial, industrial, RMC, other)
  - `budget` (text) - budget range selected
  - `message` (text) - project details
  - `status` (text, default 'new') - tracking status for the company
  - `created_at` (timestamptz)

2. Security
- Enable RLS on `quote_requests`.
- Grant INSERT to `anon` + `authenticated` so website visitors can submit the form without signing in.
- No SELECT grant to anon/authenticated: submissions are private company leads, only service_role can read.
- Insert policy allows anonymous submissions; no read policy prevents anyone from reading others' submissions.
*/

CREATE TABLE IF NOT EXISTS public.quote_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  project_type text,
  budget text,
  message text,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.quote_requests ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON public.quote_requests TO anon, authenticated;
GRANT SELECT ON public.quote_requests TO service_role;

DROP POLICY IF EXISTS "Anyone can submit quote request" ON public.quote_requests;
CREATE POLICY "Anyone can submit quote request"
ON public.quote_requests FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "Only service role can read quote requests" ON public.quote_requests;
CREATE POLICY "Only service role can read quote requests"
ON public.quote_requests FOR SELECT
TO service_role
USING (true);
