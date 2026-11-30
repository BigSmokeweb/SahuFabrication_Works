import type { Metadata } from "next";
import { AdminDesk } from "@/components/admin-desk";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { isAdminConfigured } from "@/lib/admin-config";
export const metadata: Metadata = {
  title: "Private enquiry desk",
  robots: { index: false, follow: false, noarchive: true },
};
export const dynamic = "force-dynamic";
export default async function Admin() {
  return (
    <AdminDesk
      configured={isAdminConfigured()}
      authenticated={await isAdminAuthenticated()}
    />
  );
}
