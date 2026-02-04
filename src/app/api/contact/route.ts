import { NextResponse } from "next/server";
import { Resend } from "resend";

const resendKey = process.env.RESEND_API_KEY;
const toEmail = process.env.PRIMEX360_CONTACT_TO || "info@primex360.com";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const company = String(body.company || "").trim();
    const message = String(body.message || "").trim();

    // Basic Validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Check configuration
    if (!resendKey) {
      console.error("RESEND_API_KEY is not set");
      return NextResponse.json(
        { error: "Server configuration error: Email service not configured." },
        { status: 500 }
      );
    }

    const resend = new Resend(resendKey);
    
    // Determine sender address based on environment or configuration
    // If domain is not verified yet, use the Resend testing domain
    const senderEmail = process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";
    
    // Send Email
    const { data, error } = await resend.emails.send({
      from: `Primex 360 Website <${senderEmail}>`,
      to: [toEmail],
      replyTo: email,
      subject: `New Inquiry from ${name} - Primex 360 Website`,
      text: `
Name: ${name}
Email: ${email}
Company: ${company}

Message:
${message}
      `,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">New Contact Form Submission</h2>
          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px;">
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
            <p><strong>Company:</strong> ${company || "Not specified"}</p>
          </div>
          <div style="margin-top: 20px;">
            <h3 style="color: #666;">Message:</h3>
            <p style="white-space: pre-wrap; line-height: 1.6; color: #333;">${message}</p>
          </div>
          <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;" />
          <p style="font-size: 12px; color: #999;">Sent from Primex 360 Website Contact Form</p>
        </div>
      `,
    });

    if (error) {
      console.error("Resend Error:", error);
      return NextResponse.json(
        { error: "Failed to send email via provider" },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { message: "Thanks, we’ll be in touch shortly.", id: data?.id },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact API Error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
