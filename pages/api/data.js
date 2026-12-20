import { getServerSession } from "next-auth/next";
import { authOptions } from "./auth/[...nextauth]";

// The Apps Script address and its secret key live in Vercel environment
// variables (Project → Settings → Environment Variables), never in code:
//   APPS_SCRIPT_URL  e.g. https://script.google.com/macros/s/XXXX/exec
//   APPS_SCRIPT_KEY  the (rotated) secret key the script checks
const APPS_SCRIPT_URL = process.env.APPS_SCRIPT_URL;
const APPS_SCRIPT_KEY = process.env.APPS_SCRIPT_KEY;

export default async function handler(req, res) {
  // Only logged-in users may read revenue data. The signIn callback in
  // [...nextauth].js already restricts login to the allowed email list,
  // so a valid session here means an approved user.
  const session = await getServerSession(req, res, authOptions);
  if (!session) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  if (!APPS_SCRIPT_URL || !APPS_SCRIPT_KEY) {
    console.error("APPS_SCRIPT_URL / APPS_SCRIPT_KEY env vars are not set");
    return res.status(500).json({ error: "Server misconfigured" });
  }

  try {
    const url = new URL(APPS_SCRIPT_URL);
    url.searchParams.set("key", APPS_SCRIPT_KEY);
    const month = req.query.month;
    if (month) {
      url.searchParams.set("month", month);
    }
    const upstream = await fetch(url.toString(), { redirect: "follow" });
    if (!upstream.ok) {
      return res.status(502).json({ error: "Upstream data source error" });
    }
    const data = await upstream.json();
    res.setHeader("Cache-Control", "no-store");
    return res.status(200).json(data);
  } catch (err) {
    console.error("Failed to fetch dashboard data:", err);
    return res.status(502).json({ error: "Failed to fetch data" });
  }
}
