import { Redis } from "@upstash/redis";
import type { VercelRequest, VercelResponse } from "@vercel/node";

interface CodeEntry {
  code: string;
  recipient_name: string;
  message: string;
  type: "private" | "community";
}

// Initialize Redis using Vercel KV env vars (with storage_ prefix from integration)
const redis = new Redis({
  url: process.env.storage_KV_REST_API_URL || process.env.KV_REST_API_URL!,
  token: process.env.storage_KV_REST_API_TOKEN || process.env.KV_REST_API_TOKEN!,
});

const CODES_KEY = "heart-key:codes";

// Initialize with default codes if empty
async function initializeDefaultCodes() {
  const exists = await redis.exists(CODES_KEY);
  if (!exists) {
    const defaultCodes: CodeEntry[] = [
      {
        code: "MAGNUS123",
        recipient_name: "Sarah",
        message: "You are the calm in my chaos, the light in my quiet spaces, and the reason I believe in beautiful things again.",
        type: "private"
      },
      {
        code: "COMMUNITYLOVE",
        recipient_name: "Beautiful Builder",
        message: "You are part of something bigger than yourself. Your presence, your ideas, your courage — they matter more than you know. Keep building. Keep loving. Keep becoming.",
        type: "community"
      },
      {
        code: "DREAMERS",
        recipient_name: "Dreamer",
        message: "Hey you,\n\nYeah… you.\n\nI just wanted to say something simple. I'm really proud of you.\n\nI know we joke a lot. We talk about big ideas like it's normal. We say things like \"when we build this\" and \"when we launch that.\"\n\nBut if we're being honest?\nIt takes guts to dream the way you do.\n\nMost people shrink their ideas to fit the room.\nYou don't.\n\nEven when you're tired.\nEven when money is funny.\nEven when nobody fully understands what you're trying to build.\n\nYou still try.\n\nAnd that's not small.\n\nI hope you know you're not crazy for wanting more. You're not \"doing too much.\" You're not late. You're not behind.\n\nYou're just… becoming.\n\nAnd I'm genuinely grateful to be building in the same lifetime as you.\n\nKeep going.\nEven quietly.\nEven slowly.\n\nI see you. And I rate you heavy.\n\nHappy Valentine's Day, Dreamer ❤️",
        type: "community"
      },
      {
        code: "STRANGER",
        recipient_name: "Dear Stranger",
        message: "Hey,\n\nWe may not know each other.\nYou might have found this randomly.\nOr maybe someone thought you should see it.\n\nEither way — I'm glad you're here.\n\nI don't know what kind of day you're having.\nI don't know what you're carrying.\nBut I do know this:\nthe fact that you're still here, still trying, still moving forward — that counts.\n\nSometimes we walk through life feeling unnoticed.\nLike we're just another face in the crowd.\n\nBut you're not background.\nYou're someone's answer to a prayer.\nYou're someone's future blessing.\nYou're someone who matters more than you probably realize.\n\nIf today feels heavy, breathe.\nIf today feels light, enjoy it fully.\n\nAnd if no one has told you recently —\nyou're doing better than you think.\n\nHappy Valentine's Day.\nNot just because of romance…\nbut because you deserve kindness too. ❤️",
        type: "community"
      }
    ];
    
    for (const entry of defaultCodes) {
      await redis.hset(CODES_KEY, { [entry.code]: JSON.stringify(entry) });
    }
  }
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Set CORS headers
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  try {
    // Initialize default codes on first request
    await initializeDefaultCodes();

    if (req.method === "GET") {
      // Get all codes
      const allCodes = await redis.hgetall(CODES_KEY);
      
      if (!allCodes || Object.keys(allCodes).length === 0) {
        return res.status(200).json([]);
      }

      const codes: CodeEntry[] = Object.values(allCodes).map((val) => 
        typeof val === "string" ? JSON.parse(val) : val
      );
      
      return res.status(200).json(codes);
    }

    if (req.method === "POST") {
      const newCode: CodeEntry = req.body;

      if (!newCode.code || !newCode.recipient_name || !newCode.message) {
        return res.status(400).json({ error: "Missing required fields" });
      }

      // Check if code already exists
      const existing = await redis.hget(CODES_KEY, newCode.code.toUpperCase());
      if (existing) {
        return res.status(400).json({ error: "Code already exists" });
      }

      // Save new code
      const entry: CodeEntry = {
        code: newCode.code.toUpperCase(),
        recipient_name: newCode.recipient_name,
        message: newCode.message,
        type: newCode.type || "private",
      };

      await redis.hset(CODES_KEY, { [entry.code]: JSON.stringify(entry) });
      
      return res.status(201).json({ success: true, code: entry });
    }

    if (req.method === "DELETE") {
      const { code } = req.body;
      
      if (!code) {
        return res.status(400).json({ error: "Code is required" });
      }

      await redis.hdel(CODES_KEY, code.toUpperCase());
      
      return res.status(200).json({ success: true });
    }

    return res.status(405).json({ error: "Method not allowed" });
  } catch (error) {
    console.error("API Error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}
