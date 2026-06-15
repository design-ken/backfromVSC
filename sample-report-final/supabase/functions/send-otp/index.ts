import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Generate a 6-digit OTP
function generateOTP(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// Validate email format
function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Validate phone format
function isValidPhone(phone: string): boolean {
  const phoneRegex = /^\+?\d{8,15}$/;
  return phoneRegex.test(phone.replace(/\s/g, ''));
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { email, mobile, countryCode } = await req.json();

    // Input validation
    if (!email || !mobile || !countryCode) {
      console.log('Missing required fields:', { email: !!email, mobile: !!mobile, countryCode: !!countryCode });
      return new Response(
        JSON.stringify({ error: 'Email, mobile number, and country code are required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const trimmedEmail = email.trim().toLowerCase();
    const trimmedMobile = mobile.trim();

    // Validate email format
    if (!isValidEmail(trimmedEmail)) {
      console.log('Invalid email format:', trimmedEmail);
      return new Response(
        JSON.stringify({ error: 'Please enter a valid email address' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Validate phone format
    const fullMobile = `${countryCode}${trimmedMobile}`;
    if (!isValidPhone(fullMobile)) {
      console.log('Invalid phone format:', fullMobile);
      return new Response(
        JSON.stringify({ error: 'Please enter a valid mobile number' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    const ipAddress = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 
                      req.headers.get('x-real-ip') || 
                      'unknown';

    // Check rate limiting - max 3 OTP requests per email in 1 hour
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    const { data: recentOtps, error: checkError } = await supabase
      .from('otp_verifications')
      .select('id')
      .eq('email', trimmedEmail)
      .gte('created_at', oneHourAgo);

    if (checkError) {
      console.error('Error checking rate limit:', checkError);
    }

    if (recentOtps && recentOtps.length >= 3) {
      console.log('Rate limit exceeded for email:', trimmedEmail);
      return new Response(
        JSON.stringify({ 
          error: 'Too many OTP requests. Please try again in an hour.',
          rateLimited: true
        }),
        { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Check for IP-based rate limiting - max 10 requests per IP per hour
    const { data: recentIpOtps, error: ipCheckError } = await supabase
      .from('otp_verifications')
      .select('id')
      .eq('ip_address', ipAddress)
      .gte('created_at', oneHourAgo);

    if (ipCheckError) {
      console.error('Error checking IP rate limit:', ipCheckError);
    }

    if (recentIpOtps && recentIpOtps.length >= 10) {
      console.log('IP rate limit exceeded:', ipAddress);
      return new Response(
        JSON.stringify({ 
          error: 'Too many requests from your network. Please try again later.',
          rateLimited: true
        }),
        { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Check for duplicate verified leads in last 24 hours
    const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
    const { data: recentLeads, error: leadCheckError } = await supabase
      .from('leads')
      .select('id')
      .eq('email', trimmedEmail)
      .gte('created_at', oneDayAgo);

    if (leadCheckError) {
      console.error('Error checking duplicate leads:', leadCheckError);
    }

    if (recentLeads && recentLeads.length > 0) {
      console.log('Duplicate lead detected for email:', trimmedEmail);
      return new Response(
        JSON.stringify({ 
          error: 'A request with this email was already submitted recently. Please check your inbox.',
          duplicate: true
        }),
        { status: 409, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Generate OTP
    const otpCode = generateOTP();

    // Store OTP in database
    const { data: otpRecord, error: insertError } = await supabase
      .from('otp_verifications')
      .insert({
        email: trimmedEmail,
        mobile: fullMobile,
        otp_code: otpCode,
        ip_address: ipAddress
      })
      .select()
      .single();

    if (insertError) {
      console.error('Error storing OTP:', insertError);
      return new Response(
        JSON.stringify({ error: 'Failed to generate OTP. Please try again.' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Log the OTP send event
    console.log(`OTP generated for email: ${trimmedEmail}, mobile: ${fullMobile}, IP: ${ipAddress}`);
    
    // In production, integrate with email/SMS providers
    // Email: Use Resend, SendGrid, etc.
    // SMS: Use Twilio, MessageBird, etc.
    
    console.log(`[SIMULATED] OTP ${otpCode} sent to email: ${trimmedEmail}`);
    console.log(`[SIMULATED] OTP ${otpCode} sent to mobile: ${fullMobile}`);

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: 'OTP sent to your email and mobile',
        verificationId: otpRecord.id,
        expiresAt: otpRecord.expires_at,
        // For demo purposes only - remove in production!
        demoOtp: otpCode
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error: unknown) {
    console.error('Error in send-otp function:', error);
    return new Response(
      JSON.stringify({ error: 'An unexpected error occurred. Please try again.' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});