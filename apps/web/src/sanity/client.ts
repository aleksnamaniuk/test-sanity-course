import { createClient } from "next-sanity";

export const client = createClient({
  projectId: "s3m9m2m3",
  dataset: "production",
  apiVersion: "2025-07-09",
  useCdn: false,
});