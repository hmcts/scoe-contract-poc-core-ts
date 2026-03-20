import { z } from "zod";

export const BlobDataSchema = z.object({
  field_a: z.string(),
  field_b: z.string(),
  field_c: z.string().optional()
});

export type BlobData = z.infer<typeof BlobDataSchema>;
