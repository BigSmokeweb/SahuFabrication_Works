import { cookies } from "next/headers";
import {
  adminCookie,
  adminResponse,
  destroyAdminSession,
  validAdminOrigin,
} from "@/lib/admin-auth";
export async function POST(request: Request) {
  if (!validAdminOrigin(request))
    return adminResponse(403, { message: "Please reload the page." });
  try {
    await destroyAdminSession();
    (await cookies()).delete(adminCookie);
    return adminResponse(200, { message: "Signed out." });
  } catch {
    return adminResponse(503, {
      message: "Sign-out could not be confirmed. Please try again.",
    });
  }
}
