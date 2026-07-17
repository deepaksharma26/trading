import crypto from "node:crypto";

const KEY = () => {
  const raw = process.env.ENCRYPTION_KEY ?? "";
  if (raw.length < 32) throw new Error("ENCRYPTION_KEY must be at least 32 chars");
  return crypto.createHash("sha256").update(raw).digest();
};

export function encrypt(plain) {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", KEY(), iv);
  const enc = Buffer.concat([cipher.update(plain, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `${iv.toString("base64")}.${tag.toString("base64")}.${enc.toString("base64")}`;
}

export function decrypt(token) {
  const [ivB, tagB, encB] = token.split(".");
  const decipher = crypto.createDecipheriv("aes-256-gcm", KEY(), Buffer.from(ivB, "base64"));
  decipher.setAuthTag(Buffer.from(tagB, "base64"));
  const dec = Buffer.concat([decipher.update(Buffer.from(encB, "base64")), decipher.final()]);
  return dec.toString("utf8");
}
