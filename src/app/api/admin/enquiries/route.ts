import {
  adminResponse,
  isAdminAuthenticated,
  validAdminOrigin,
} from "@/lib/admin-auth";
import {
  enquiryUpdateSchema,
  listEnquiries,
  updateEnquiry,
} from "@/lib/enquiry-store";
import { readBoundedJson } from "@/lib/request-json";
export const runtime = "nodejs";
export async function GET(request: Request) {
  if (!(await isAdminAuthenticated()))
    return adminResponse(401, { message: "Please sign in again." });
  const raw = new URL(request.url).searchParams.get("offset") || "0";
  if (!/^\d{1,7}$/.test(raw))
    return adminResponse(400, { message: "Invalid page." });
  try {
    return adminResponse(200, await listEnquiries(Number(raw)));
  } catch {
    return adminResponse(503, {
      message: "Enquiries could not be loaded. Please try again.",
    });
  }
}
export async function PATCH(request: Request) {
  if (!(await isAdminAuthenticated()))
    return adminResponse(401, { message: "Please sign in again." });
  if (!validAdminOrigin(request))
    return adminResponse(403, { message: "Please reload the page." });
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json")
    return adminResponse(415, { message: "Use the enquiry desk." });
  try {
    let data;
    try {
      data = (await readBoundedJson(request, 24000)) as Record<string, unknown>;
    } catch {
      return adminResponse(400, { message: "Check your enquiry update." });
    }
    if (
      !data ||
      typeof data.id !== "string" ||
      !/^[a-f0-9-]{36}$/i.test(data.id)
    )
      return adminResponse(400, { message: "Invalid enquiry." });
    const { id, ...fields } = data;
    const parsed = enquiryUpdateSchema.safeParse(fields);
    if (!parsed.success)
      return adminResponse(400, {
        message: "Check the status and note (maximum 4,000 characters).",
      });
    const result = await updateEnquiry(id, parsed.data);
    if (result === 0)
      return adminResponse(404, {
        message: "This enquiry has expired or is no longer available.",
      });
    if (result === -1)
      return adminResponse(409, {
        message:
          "Someone updated this enquiry. Keep a copy of your note, then refresh before saving.",
      });
    return adminResponse(200, { record: result });
  } catch {
    return adminResponse(503, {
      message: "Changes were not confirmed. Keep your note and try again.",
    });
  }
}
