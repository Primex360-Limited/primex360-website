 import { NextResponse } from "next/server";
 import { Resend } from "resend";
 
 const resendKey = process.env.RESEND_API_KEY;
 const toEmail = process.env.PRIMEX360_CONTACT_TO;
 
 export async function POST(req: Request) {
   try {
     const body = await req.json();
     const name = String(body.name || "").trim();
     const email = String(body.email || "").trim();
     const company = String(body.company || "").trim();
     const message = String(body.message || "").trim();
 
     if (!name || !email || !message) {
       return NextResponse.json(
         { error: "Missing required fields" },
         { status: 400 }
       );
     }
 
     if (!resendKey || !toEmail) {
       return NextResponse.json(
         { message: "Message received. Email sending not configured." },
         { status: 200 }
       );
     }
 
     const resend = new Resend(resendKey);
     await resend.emails.send({
       from: "Primex360 <noreply@primex360.com>",
       to: [toEmail],
       subject: "New contact form submission",
       text: [
         `Name: ${name}`,
         `Email: ${email}`,
         `Company: ${company}`,
         "",
         message,
       ].join("\n"),
     });
 
     return NextResponse.json(
       { message: "Thanks, we’ll be in touch shortly." },
       { status: 200 }
     );
   } catch {
     return NextResponse.json(
       { error: "Failed to send message" },
       { status: 500 }
     );
   }
 }
