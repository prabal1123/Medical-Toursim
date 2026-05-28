import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { load } from "https://deno.land/std@0.168.0/dotenv/mod.ts";

const env = await load({
  envPath: "/Users/prabalsingh/Documents/Projects/Medical Tourism/medico/.env",
});

const RESEND_API_KEY = env["RESEND_API_KEY"] ?? Deno.env.get("RESEND_API_KEY")!;
const ADMIN_EMAIL = env["ADMIN_EMAIL"] ?? Deno.env.get("ADMIN_EMAIL")!;

serve(async (req: Request) => {
  try {
    const payload = await req.json();
    const record = payload.record;

    const { full_name, country, phone, medical_condition, report_url, created_at } = record;

    const emailBody = `
      <h2>New Medical Quote Request</h2>
      <table style="border-collapse:collapse;width:100%;font-family:sans-serif;">
        <tr style="background:#f4f4f4"><td style="padding:8px"><b>Name</b></td><td style="padding:8px">${full_name}</td></tr>
        <tr><td style="padding:8px"><b>Country</b></td><td style="padding:8px">${country}</td></tr>
        <tr style="background:#f4f4f4"><td style="padding:8px"><b>Phone</b></td><td style="padding:8px">${phone}</td></tr>
        <tr><td style="padding:8px"><b>Medical Condition</b></td><td style="padding:8px">${medical_condition}</td></tr>
        <tr style="background:#f4f4f4"><td style="padding:8px"><b>Report</b></td><td style="padding:8px">${report_url ? `<a href="${report_url}" style="color:#0070f3">View Report</a>` : "Not uploaded"}</td></tr>
        <tr><td style="padding:8px"><b>Submitted At</b></td><td style="padding:8px">${new Date(created_at).toLocaleString()}</td></tr>
      </table>
    `;

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Medical Quotes <onboarding@resend.dev>",
        to: ADMIN_EMAIL,
        subject: `New Quote Request from ${full_name}`,
        html: emailBody,
      }),
    });

    const data = await res.json();
    console.log("Resend response:", data);

    if (!res.ok) {
      throw new Error(`Resend error: ${JSON.stringify(data)}`);
    }

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Function error:", error);
    return new Response(JSON.stringify({ success: false, error: String(error) }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
});
