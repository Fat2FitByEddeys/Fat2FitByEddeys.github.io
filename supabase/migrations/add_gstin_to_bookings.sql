-- Optional Customer GSTIN column on bookings table for B2B tax invoices
ALTER TABLE public.bookings
ADD COLUMN IF NOT EXISTS gstin TEXT;
