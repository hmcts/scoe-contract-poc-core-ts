import { z } from "zod";

/**
 * Part 1:
 * Validate a JSON string against a "TypeScript interface/class".
 *
 * Important: TS interfaces do not exist at runtime, so you need a runtime schema.
 * zod provides that; you also get a TS type from it.
 */
export const PersonSchema = z.object({
  id: z.string().min(1),
  fullName: z.string().min(1),
  email: z.string().email().optional()
});

export type Person = z.infer<typeof PersonSchema>;
