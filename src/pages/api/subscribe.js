export default function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  // Stub: in production, integrate with your email service (Mailchimp, ConvertKit, etc.)
  return res.status(200).json({ success: true });
}
