import { NextRequest } from "next/server";

interface TicketBody {
  name: string;
  email: string;
  discord: string;
  service: string;
  message: string;
}

function generateTicketId(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `AX-${num}`;
}

function validate(body: unknown): { valid: boolean; errors: string[]; data?: TicketBody } {
  const errors: string[] = [];
  if (!body || typeof body !== "object") {
    errors.push("Invalid request body");
    return { valid: false, errors };
  }

  const data = body as Record<string, unknown>;

  if (!data.name || typeof data.name !== "string" || !data.name.trim()) {
    errors.push("Full Name is required");
  }
  if (
    !data.email ||
    typeof data.email !== "string" ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())
  ) {
    errors.push("A valid email is required");
  }
  if (!data.service || typeof data.service !== "string" || !data.service.trim()) {
    errors.push("Service selection is required");
  }
  if (!data.message || typeof data.message !== "string" || !data.message.trim()) {
    errors.push("Message is required");
  }

  if (errors.length > 0) return { valid: false, errors };

  return {
    valid: true,
    errors: [],
    data: {
      name: (data.name as string).trim(),
      email: (data.email as string).trim(),
      discord: typeof data.discord === "string" ? data.discord.trim() : "",
      service: (data.service as string).trim(),
      message: (data.message as string).trim(),
    },
  };
}

function getDeviceType(userAgent: string): string {
  if (/mobile|android|iphone|ipad|ipod/i.test(userAgent)) return "Mobile";
  if (/tablet|ipad/i.test(userAgent)) return "Tablet";
  return "Desktop";
}

export async function POST(request: NextRequest) {
  try {
    const webhookUrl = process.env.DISCORD_WEBHOOK_URL;
    if (!webhookUrl) {
      console.error("DISCORD_WEBHOOK_URL is not configured");
      return Response.json(
        { success: false, error: "Server configuration error" },
        { status: 500 }
      );
    }

    const body: unknown = await request.json();
    const { valid, errors, data } = validate(body);

    if (!valid || !data) {
      return Response.json(
        { success: false, error: errors.join(", ") },
        { status: 400 }
      );
    }

    const ticketId = generateTicketId();
    const timestamp = new Date().toISOString();
    const userAgent = request.headers.get("user-agent") || "Unknown";
    const deviceType = getDeviceType(userAgent);

    const embed = {
      title: "🎫 New Support Ticket",
      color: 0xa855f7,
      fields: [
        { name: "🎫 Ticket ID", value: ticketId, inline: true },
        { name: "👤 Full Name", value: data.name, inline: true },
        { name: "📧 Email", value: data.email, inline: true },
        { name: "🎮 Discord Username", value: data.discord || "Not provided", inline: true },
        { name: "⚡ Service", value: data.service, inline: true },
        { name: "\u200B", value: "\u200B", inline: true },
        { name: "📝 Message", value: data.message },
        { name: "🌐 User Agent", value: userAgent.slice(0, 1000), inline: true },
        { name: "📱 Device Type", value: deviceType, inline: true },
        { name: "🕒 Submitted At", value: `<t:${Math.floor(Date.now() / 1000)}:F>`, inline: true },
      ],
      footer: {
        text: "AimXis Services Ticket System",
      },
      timestamp,
    };

    const discordResponse = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        content: "<@&1510736682620686539> <@&1510673282012156006> <@&1510737410332299334>",
        embeds: [embed],
      }),
    });

    if (!discordResponse.ok) {
      const errorText = await discordResponse.text();
      console.error("Discord webhook error:", discordResponse.status, errorText);
      return Response.json(
        { success: false, error: "Failed to send ticket to Discord" },
        { status: 502 }
      );
    }

    return Response.json({
      success: true,
      ticketId,
      message: "Your support ticket has been submitted successfully. Our team will contact you through Discord soon.",
    });
  } catch (error) {
    console.error("Ticket API error:", error);
    return Response.json(
      { success: false, error: "An unexpected error occurred. Please try again." },
      { status: 500 }
    );
  }
}
