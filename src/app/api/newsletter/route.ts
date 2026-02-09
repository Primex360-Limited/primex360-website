import { NextResponse } from "next/server";
import { Resend } from "resend";

const resendKey = process.env.RESEND_API_KEY;
const audienceId = process.env.RESEND_AUDIENCE_ID;

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const email = String(body.email || "").trim();

    // Basic Validation
    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { error: "Valid email is required" },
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

    if (!audienceId) {
       console.error("RESEND_AUDIENCE_ID is not set");
       // Fallback: If no audience ID, we might just email the admin?
       // But usually for newsletter, we want to store the contact.
       // We'll return an error to prompt correct setup.
       return NextResponse.json(
        { error: "Server configuration error: Audience ID not configured." },
        { status: 500 }
      );
    }

    const resend = new Resend(resendKey);

    // Add contact to Resend Audience
    const { data, error } = await resend.contacts.create({
      email: email,
      audienceId: audienceId,
    });

    if (error) {
      console.error("Resend Contact Error:", error);
      // Handle "already exists" gracefully if possible, though Resend might just update or return error
      return NextResponse.json(
        { error: "Failed to subscribe. Please try again later." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { message: "Successfully subscribed!", id: data?.id },
      { status: 200 }
    );
  } catch (error) {
    console.error("Newsletter API Error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
