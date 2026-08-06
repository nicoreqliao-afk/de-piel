// Autenticación simple del panel /admin (server-only).
// La contraseña vive en ADMIN_PASSWORD (.env.local). La cookie guarda
// un hash derivado, httpOnly, para no exponer la contraseña.
import { createHash } from "crypto";

const password = process.env.ADMIN_PASSWORD ?? "depiel-admin";

export const COOKIE_NAME = "depi_admin";

export function adminToken(): string {
  return createHash("sha256")
    .update(`depi-el-admin-v1:${password}`)
    .digest("hex");
}

export function checkPassword(input: string): boolean {
  return typeof input === "string" && input.length > 0 && input === password;
}

export function isAuthed(req: Request): boolean {
  const cookie = req.headers.get("cookie") ?? "";
  const m = cookie.match(new RegExp(`(?:^|;\\s*)${COOKIE_NAME}=([^;]+)`));
  return !!m && m[1] === adminToken();
}
