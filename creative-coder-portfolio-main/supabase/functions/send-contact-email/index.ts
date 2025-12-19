import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface ContactFormRequest {
  name: string;
  email: string;
  message: string;
  language: string;
}

async function sendEmail(to: string[], subject: string, html: string) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${RESEND_API_KEY}`,
    },
    body: JSON.stringify({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to,
      subject,
      html,
    }),
  });

  if (!res.ok) {
    const error = await res.text();
    throw new Error(`Failed to send email: ${error}`);
  }

  return res.json();
}

const handler = async (req: Request): Promise<Response> => {
  console.log("Received contact form submission request");

  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { name, email, message, language }: ContactFormRequest = await req.json();

    console.log(`Processing contact form from: ${name} (${email})`);

    // Validate input
    if (!name || !email || !message) {
      console.error("Missing required fields");
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      console.error("Invalid email format");
      return new Response(
        JSON.stringify({ error: "Invalid email format" }),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    // Length validation
    if (name.length > 100 || email.length > 255 || message.length > 2000) {
      console.error("Input too long");
      return new Response(
        JSON.stringify({ error: "Input exceeds maximum length" }),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    // Sanitize inputs for HTML
    const sanitize = (str: string) => str.replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const safeName = sanitize(name);
    const safeEmail = sanitize(email);
    const safeMessage = sanitize(message);

    // Send notification email to Lisa-Marie
    const notificationResult = await sendEmail(
      ["lisa.gehle@liwest.at"],
      `Neue Kontaktanfrage von ${safeName}`,
      `
        <div style="font-family: 'Inter', sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h1 style="color: #3b82f6; margin-bottom: 20px;">Neue Kontaktanfrage</h1>
          <div style="background: #f8fafc; padding: 20px; border-radius: 10px; margin-bottom: 20px;">
            <p style="margin: 0 0 10px 0;"><strong>Name:</strong> ${safeName}</p>
            <p style="margin: 0 0 10px 0;"><strong>E-Mail:</strong> ${safeEmail}</p>
            <p style="margin: 0;"><strong>Nachricht:</strong></p>
            <p style="margin: 10px 0 0 0; white-space: pre-wrap;">${safeMessage}</p>
          </div>
          <p style="color: #64748b; font-size: 14px;">Diese Nachricht wurde über dein Portfolio-Kontaktformular gesendet.</p>
        </div>
      `
    );

    console.log("Notification email sent:", notificationResult);

    // Send confirmation email to the sender
    const isGerman = language === 'de';
    const confirmationResult = await sendEmail(
      [email],
      isGerman ? "Danke für deine Nachricht!" : "Thank you for your message!",
      `
        <div style="font-family: 'Inter', sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h1 style="color: #3b82f6; margin-bottom: 20px;">${isGerman ? 'Danke für deine Nachricht!' : 'Thank you for your message!'}</h1>
          <p>${isGerman ? `Hallo ${safeName},` : `Hello ${safeName},`}</p>
          <p>${isGerman 
            ? 'Vielen Dank für deine Kontaktaufnahme! Ich habe deine Nachricht erhalten und werde mich so bald wie möglich bei dir melden.' 
            : 'Thank you for reaching out! I have received your message and will get back to you as soon as possible.'
          }</p>
          <div style="background: #f8fafc; padding: 15px; border-radius: 8px; margin: 20px 0;">
            <p style="margin: 0; font-size: 14px; color: #64748b;">${isGerman ? 'Deine Nachricht:' : 'Your message:'}</p>
            <p style="margin: 10px 0 0 0; white-space: pre-wrap;">${safeMessage}</p>
          </div>
          <p style="color: #64748b;">${isGerman ? 'Beste Grüße,' : 'Best regards,'}<br>Lisa-Marie Gehle</p>
        </div>
      `
    );

    console.log("Confirmation email sent:", confirmationResult);

    return new Response(
      JSON.stringify({ success: true, message: "Emails sent successfully" }),
      { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  } catch (error: any) {
    console.error("Error in send-contact-email function:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  }
};

serve(handler);
