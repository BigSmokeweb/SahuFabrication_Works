import { headers } from "next/headers";
import { serializeJsonLd } from "@/lib/structured-data";

export async function JsonLd({ data }: { data: unknown }) {
  if (!data) return null;
  const nonce = (await headers()).get("x-nonce") || undefined;
  return (
    <script
      type="application/ld+json"
      nonce={nonce}
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
