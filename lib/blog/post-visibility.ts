import type { Where } from "payload";

export function publicPostConditions(): Where[] {
  return [
    { _status: { equals: "published" } },
    { publishedAt: { less_than_equal: new Date().toISOString() } },
  ];
}

export function listedPostConditions(): Where[] {
  return [
    ...publicPostConditions(),
    { noIndex: { not_equals: true } },
    {
      or: [
        { canonicalURL: { exists: false } },
        { canonicalURL: { equals: "" } },
      ],
    },
  ];
}
