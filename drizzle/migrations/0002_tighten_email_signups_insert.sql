DROP POLICY IF EXISTS "Anyone can insert email signups" ON public.email_signups;
CREATE POLICY "Anyone can submit a valid signup" ON public.email_signups
FOR INSERT TO anon, authenticated
WITH CHECK (
  char_length(email) BETWEEN 3 AND 254
  AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND (phone IS NULL OR char_length(phone) <= 32)
  AND (source IS NULL OR char_length(source) <= 100)
  AND (phone IS NULL OR sms_opt_in = true)
);