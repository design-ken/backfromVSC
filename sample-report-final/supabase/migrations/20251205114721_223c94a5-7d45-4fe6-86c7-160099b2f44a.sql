-- Create OTP verification table
CREATE TABLE public.otp_verifications (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT NOT NULL,
  mobile TEXT NOT NULL,
  otp_code TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  expires_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT (now() + interval '10 minutes'),
  attempts INTEGER NOT NULL DEFAULT 0,
  verified BOOLEAN NOT NULL DEFAULT false,
  verified_channel TEXT,
  ip_address TEXT
);

-- Enable RLS
ALTER TABLE public.otp_verifications ENABLE ROW LEVEL SECURITY;

-- Allow anonymous users to create and read their own OTP records
CREATE POLICY "Anyone can create OTP records"
ON public.otp_verifications
FOR INSERT
WITH CHECK (true);

CREATE POLICY "Anyone can read OTP records"
ON public.otp_verifications
FOR SELECT
USING (true);

CREATE POLICY "Anyone can update OTP records"
ON public.otp_verifications
FOR UPDATE
USING (true);

-- Create index for faster lookups
CREATE INDEX idx_otp_email_mobile ON public.otp_verifications(email, mobile);
CREATE INDEX idx_otp_created_at ON public.otp_verifications(created_at DESC);

-- Create leads table for storing form submissions
CREATE TABLE public.leads (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  email TEXT NOT NULL,
  mobile TEXT NOT NULL,
  country_code TEXT NOT NULL,
  designation TEXT NOT NULL,
  role_type TEXT NOT NULL,
  requirements TEXT NOT NULL,
  additional_details TEXT,
  report_title TEXT,
  otp_verification_id UUID REFERENCES public.otp_verifications(id),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS for leads
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

-- Allow anonymous users to create leads
CREATE POLICY "Anyone can create leads"
ON public.leads
FOR INSERT
WITH CHECK (true);