import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    console.log("📞 Retell Webhook Received");
    console.log(JSON.stringify(body, null, 2));

    return NextResponse.json({
      success: true,
      message: "Webhook received successfully.",
    });
  } catch (error) {
    console.error("Webhook Error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Invalid request",
      },
      { status: 400 }
    );
  }
}