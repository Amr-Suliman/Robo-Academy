import { Resend } from "resend";
import { NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    console.log("CONTACT API CALLED");

    console.log("API KEY EXISTS:", !!process.env.RESEND_API_KEY);
    console.log("CONTACT EMAIL:", process.env.CONTACT_EMAIL);

    const { name, email, message } = await request.json();

    console.log("FORM DATA:", {
      name,
      email,
      message,
    });

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "من فضلك املأ كل الحقول" },
        { status: 400 }
      );
    }

    const result = await resend.emails.send({
      from: "Robo Academy <onboarding@resend.dev>",
      to: [process.env.CONTACT_EMAIL as string],
      replyTo: email,
      subject: `رسالة جديدة من ${name} — Robo Academy`,
      html: `
        <div dir="rtl">
          <h2>رسالة جديدة من Robo Academy</h2>

          <p><strong>الاسم:</strong> ${name}</p>

          <p><strong>البريد:</strong> ${email}</p>

          <p><strong>الرسالة:</strong></p>

          <p>${message}</p>
        </div>
      `,
    });

    console.log("RESEND RESULT:", result);

    if (result.error) {
      console.error("RESEND ERROR:", result.error);

      return NextResponse.json(
        {
          error: result.error.message,
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      id: result.data?.id,
    });
  } catch (error) {
    console.error("SERVER ERROR:", error);

    return NextResponse.json(
      {
        error: "Server error",
      },
      { status: 500 }
    );
  }
}