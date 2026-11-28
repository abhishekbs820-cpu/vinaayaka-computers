/*
# Create callback_requests table (single-tenant, no auth)

1. New Tables
- `callback_requests`
  - `id` (uuid, primary key)
  - `name` (text, not null) — customer's name
  - `phone` (text, not null) — customer's phone number
  - `service_needed` (text, not null) — which service they're interested in
  - `message` (text, nullable) — optional details
  - `status` (text, default 'pending') — tracking status for the shop owner
  - `created_at` (timestamptz, default now())
2. Security
- Enable RLS on `callback_requests`.
- Grant INSERT to anon + authenticated so visitors can submit requests.
- Allow anon + authenticated inserts (public form). No SELECT/UPDATE/DELETE for anon.
*/

CREATE TABLE IF NOT EXISTS callback_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  service_needed text NOT NULL,
  message text,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE callback_requests ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON callback_requests TO anon, authenticated;

DROP POLICY IF EXISTS "anon_insert_callback" ON callback_requests;
CREATE POLICY "anon_insert_callback"
ON callback_requests FOR INSERT
TO anon, authenticated WITH CHECK (true);
