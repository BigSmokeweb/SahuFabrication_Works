import { Redis } from "@upstash/redis";
import { createHash } from "node:crypto";
import { z } from "zod";
import type { Enquiry } from "./enquiry-schema";
import { retentionDays } from "./admin-config";

export const enquiryStatuses = [
  "New",
  "Contacted",
  "Quoted",
  "Completed",
] as const;
export type EnquiryRecord = {
  id: string;
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
  createdAt: string;
  expiresAt: string;
  updatedAt: string;
  status: (typeof enquiryStatuses)[number];
  note: string;
  version: number;
};
export const enquiryUpdateSchema = z
  .object({
    status: z.enum(enquiryStatuses),
    note: z.string().trim().max(4000),
    version: z.number().int().nonnegative(),
  })
  .strict();
const indexKey = "sahu:enquiry:index";
const expiryKey = "sahu:enquiry:expiry";
const recordKey = (id: string) => `sahu:enquiry:record:${id}`;

// One atomic operation records both the enquiry and its inbox entry. Retries
// cannot create duplicates or overwrite an enquiry that staff have updated.
export async function saveEnquiry(data: Enquiry, id: string) {
  const days = retentionDays();
  if (!days) throw new Error("Retention is not configured");
  const now = Date.now();
  const record: EnquiryRecord = {
    id,
    name: data.name,
    phone: data.phone,
    email: data.email,
    service: data.service,
    message: data.message,
    createdAt: new Date(now).toISOString(),
    updatedAt: new Date(now).toISOString(),
    expiresAt: new Date(now + days * 86400000).toISOString(),
    status: "New",
    note: "",
    version: 0,
  };
  const fingerprint = createHash("sha256")
    .update(
      JSON.stringify({
        name: data.name,
        phone: data.phone,
        email: data.email,
        service: data.service,
        message: data.message,
      }),
    )
    .digest("hex");
  const result = await Redis.fromEnv().eval(
    `
    local old = redis.call('GET', KEYS[3])
    if old then
      if old ~= ARGV[4] then return -1 end
      if redis.call('EXISTS', KEYS[1]) == 1 then return 1 end
    end
    redis.call('SET', KEYS[1], ARGV[1], 'EX', ARGV[2])
    redis.call('SET', KEYS[3], ARGV[4], 'EX', ARGV[2])
    redis.call('ZADD', KEYS[2], ARGV[6], ARGV[5])
    redis.call('ZADD', KEYS[4], ARGV[3], ARGV[5])
    return 1
  `,
    [recordKey(id), indexKey, `sahu:enquiry:identity:${id}`, expiryKey],
    [
      JSON.stringify(record),
      days * 86400,
      now + days * 86400000,
      fingerprint,
      id,
      now,
    ],
  );
  return result === 1;
}

export async function listEnquiries(offset = 0) {
  const redis = Redis.fromEnv();
  // Separate chronological and expiry indexes keep pagination in date order,
  // even when future enquiries have a different retention period.
  await redis.eval(
    `
    local expired = redis.call('ZRANGEBYSCORE', KEYS[2], '-inf', ARGV[1], 'LIMIT', 0, 1000)
    for _, id in ipairs(expired) do
      redis.call('ZREM', KEYS[1], id)
      redis.call('ZREM', KEYS[2], id)
    end
    return #expired
  `,
    [indexKey, expiryKey],
    [Date.now()],
  );
  const ids = await redis.zrange<string[]>(indexKey, offset, offset + 49, {
    rev: true,
  });
  const values = ids.length
    ? await redis.mget<EnquiryRecord[]>(...ids.map(recordKey))
    : [];
  return {
    records: values.filter((value): value is EnquiryRecord => !!value),
    nextOffset: ids.length === 50 ? offset + 50 : null,
  };
}

export async function updateEnquiry(
  id: string,
  update: z.infer<typeof enquiryUpdateSchema>,
) {
  // Optimistic concurrency prevents one staff member overwriting another's notes.
  const result = await Redis.fromEnv().eval(
    `
    local raw = redis.call('GET', KEYS[1])
    if not raw then return 0 end
    local item = cjson.decode(raw)
    if item.version ~= tonumber(ARGV[1]) then return -1 end
    item.status = ARGV[2]
    item.note = ARGV[3]
    item.updatedAt = ARGV[4]
    item.version = item.version + 1
    local encoded = cjson.encode(item)
    redis.call('SET', KEYS[1], encoded, 'KEEPTTL')
    return encoded
  `,
    [recordKey(id)],
    [update.version, update.status, update.note, new Date().toISOString()],
  );
  return typeof result === "string"
    ? (JSON.parse(result) as EnquiryRecord)
    : result;
}
