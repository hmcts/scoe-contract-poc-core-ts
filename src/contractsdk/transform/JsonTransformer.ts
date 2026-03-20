import { z } from "zod"

export function validateToContract<TSchema extends z.ZodTypeAny>
            (obj: any, schema: TSchema): z.infer<TSchema> {
  if (typeof obj === "string") {
    return validateJsonToContract(obj, schema);
  } else {
    return validateObjectToContract(obj, schema);
  }
}

/**
 * Given a JSON String, parse it to an object and use a Contract to validate the object 
 * @param json the JSON string
 * @param schema the schema we are using to validate
 * @returns an object that conforms to the schema
 */
function validateJsonToContract<TSchema extends z.ZodTypeAny>
            (json: string, schema: TSchema): z.infer<TSchema> {
  const parsed = JSON.parse(json);
  // throws if invalid; returns typed value if valid
  return schema.parse(parsed);
}

function validateObjectToContract<TSchema extends z.ZodTypeAny>
            (obj: object, schema: TSchema): z.infer<TSchema> {
  // throws if invalid; returns typed value if valid
  return schema.parse(obj);
}