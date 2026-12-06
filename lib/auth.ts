import { cookies } from "next/headers";
import { createHmac, timingSafeEqual } from "crypto";

const COOKIE_NAME = "admin_session";

function getSecret() {
  const secret = process.env.ADMIN_SESSION_SECRET;

  if (!secret) {
    throw new Error("ADMIN_SESSION_SECRET belum diatur.");
  }

  return secret;
}

export function createAdminSessionToken() {
  const expiresAt = Math.floor(Date.now() / 1000) + 60 * 60 * 8;
  const payload = Buffer.from(
    JSON.stringify({ admin: true, expiresAt })
  ).toString("base64url");

  const signature = createHmac("sha256", getSecret())
    .update(payload)
    .digest("hex");

  return `${payload}.${signature}`;
}

export async function isAdmin() {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;

  if (!token) return false;

  try {
    const parts = token.split(".");

if (parts.length !== 2) return false;

const [payload, signature] = parts;

if (
  !payload ||
  !signature ||
  !/^[a-f0-9]{64}$/.test(signature)
) {
  return false;
}

    const expectedSignature = createHmac("sha256", getSecret())
      .update(payload)
      .digest("hex");

    const actual = Buffer.from(signature, "hex");
    const expected = Buffer.from(expectedSignature, "hex");

    if (
      actual.length !== expected.length ||
      !timingSafeEqual(actual, expected)
    ) {
      return false;
    }

    const data = JSON.parse(
      Buffer.from(payload, "base64url").toString()
    );

    return data.admin === true &&
      data.expiresAt > Math.floor(Date.now() / 1000);
  } catch {
    return false;
  }
}