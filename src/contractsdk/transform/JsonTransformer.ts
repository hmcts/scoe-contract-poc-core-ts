import { z } from "zod"

export function validateToJson<TSchema extends z.ZodTypeAny>
            (json: string, schema: TSchema): z.infer<TSchema> {
  const parsed = JSON.parse(json);
  // throws if invalid; returns typed value if valid
  return schema.parse(parsed);
}