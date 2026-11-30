import { notFound } from "next/navigation";
import { AdminDesk } from "@/components/admin-desk";
import type { EnquiryRecord } from "@/lib/enquiry-store";
export { metadata } from "../page";
export default function Preview() {
  if (process.env.NODE_ENV !== "development") notFound();
  const samples = [
    [
      "Aarav Shah",
      "Motorised rolling shutter",
      "New",
      "Need a motorised shutter for a shop entrance in Thane West. Approximate opening is 12 × 10 ft. Can you arrange a site visit and quotation?",
    ],
    [
      "Meera Joshi",
      "Aluminium sliding windows",
      "New",
      "Looking for aluminium sliding windows for two rooms. Please discuss measurements and finish options.",
    ],
    [
      "Rohan Patil",
      "MS safety door",
      "Contacted",
      "Need a safety door for a flat entrance. Please explain available designs and finishes.",
    ],
    [
      "Neha Desai",
      "Parking shed",
      "Quoted",
      "Please quote for a metal parking shed for two cars.",
    ],
    [
      "Vikram More",
      "Sliding entrance gate",
      "New",
      "Need a sliding gate for a society entrance.",
    ],
    [
      "Priya Kulkarni",
      "Shopfront awning",
      "Completed",
      "Awning for our shopfront entrance.",
    ],
  ];
  const records = samples.map(([name, service, status, message], index) => ({
    id: `00000000-0000-4000-8000-00000000000${index}`,
    name,
    service,
    status,
    message,
    phone: "",
    email: "",
    createdAt: new Date(
      Date.UTC(2026, 11, 1, 5, 12) - index * 3600000,
    ).toISOString(),
    updatedAt: new Date().toISOString(),
    expiresAt: new Date().toISOString(),
    note: "",
    version: 0,
  })) as EnquiryRecord[];
  return (
    <AdminDesk authenticated={false} configured={false} demoRecords={records} />
  );
}
