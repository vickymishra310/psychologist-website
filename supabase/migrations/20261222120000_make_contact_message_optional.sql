-- Keep the enquiry note optional, as shown on the public contact form.
ALTER TABLE public.contact_messages
  ALTER COLUMN message DROP NOT NULL;

ALTER TABLE public.contact_messages
  DROP CONSTRAINT IF EXISTS contact_messages_message_check;

ALTER TABLE public.contact_messages
  ADD CONSTRAINT contact_messages_message_length_check
  CHECK (message IS NULL OR char_length(message) <= 5000);
