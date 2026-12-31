import { NextResponse } from "next/server";
const projectTypes = [
  "Business Website",
  "Landing Page",
  "React / Next.js Development",
  "Web Application / Dashboard",
  "Website Fixes / Maintenance",
  "Other / Not Sure",
];
const budgets = [
  "Below INR 10,000",
  "INR 10,000-25,000",
  "INR 25,000-50,000",
  "INR 50,000+",
  "Not sure yet",
];
function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Please check the form and try again." },
      { status: 400 },
    );
  }
  if (clean(body.website, 200)) return NextResponse.json({ ok: true });
  const name = clean(body.name, 100),
    email = clean(body.email, 200),
    company = clean(body.company, 160),
    projectType = clean(body.projectType, 100),
    budget = clean(body.budget, 100),
    budgetCurrency = clean(body.budgetCurrency, 100),
    timeline = clean(body.timeline, 120),
    description = clean(body.description, 4000),
    reference = clean(body.reference, 500);
  if (
    name.length < 2 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !projectTypes.includes(projectType) ||
    description.length < 10
  )
    return NextResponse.json(
      {
        error:
          "Please provide a valid name, email, project type and a short project description.",
      },
      { status: 400 },
    );
  if (budget && !budgets.includes(budget))
    return NextResponse.json(
      { error: "Please select a valid budget range." },
      { status: 400 },
    );
  if (reference) {
    try {
      const url = new URL(reference);
      if (!["http:", "https:"].includes(url.protocol)) throw new Error();
    } catch {
      return NextResponse.json(
        {
          error:
            "Please enter a complete reference URL beginning with https://.",
        },
        { status: 400 },
      );
    }
  }
  const apiKey = process.env.RESEND_API_KEY,
    to = process.env.INQUIRY_TO_EMAIL,
    from = process.env.INQUIRY_FROM_EMAIL;
  if (!apiKey || !to || !from)
    return NextResponse.json(
      {
        error: "The inquiry form is not connected yet. Please try again later.",
      },
      { status: 503 },
    );
  const text = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Business: ${company || "Not provided"}`,
    `Project type: ${projectType}`,
    `Budget: ${[budget, budgetCurrency].filter(Boolean).join(" · ") || "Not provided"}`,
    `Desired timeline: ${timeline || "Not provided"}`,
    `Reference: ${reference || "Not provided"}`,
    "",
    "Project description:",
    description,
  ].join("\n");
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to,
        reply_to: email,
        subject: `New project inquiry: ${projectType}`,
        text,
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok)
      return NextResponse.json(
        {
          error:
            "The email service could not accept your inquiry. Please try again later.",
        },
        { status: 502 },
      );
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      {
        error:
          "The email service is temporarily unavailable. Please try again later.",
      },
      { status: 502 },
    );
  }
}
