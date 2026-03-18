import { plainToInstance, type ClassConstructor } from "class-transformer";
import { validateSync } from "class-validator";

export function validateObjectToJson<T extends object>
        (input: object, cls: ClassConstructor<T>): string {
  // convert plain JS object -> class instance
  const instance = plainToInstance(cls, input);

  const errors = validateSync(instance, { whitelist: true, forbidNonWhitelisted: true });
  if (errors.length > 0) {
    // keep it simple: throw a readable error
    throw new Error("Forumulated class validation failed: " + JSON.stringify(errors, null, 2));
  }

  return JSON.stringify(instance);
}

export function validateObjectToContract<T extends object>
        (input: object, cls: ClassConstructor<T>): T {
  // convert plain JS object -> class instance
  const instance = plainToInstance(cls, input);

  const errors = validateSync(instance, { whitelist: true, forbidNonWhitelisted: true });
  if (errors.length > 0) {
    // keep it simple: throw a readable error
    throw new Error("Forumulated class validation failed: " + JSON.stringify(errors, null, 2));
  }

  return instance;
}

export function validateToJson<T extends object>(input: object): string {
    const errors = validateSync(input, {whitelist:true, forbidNonWhitelisted: true})
    
    if (errors.length > 0) {
        throw new Error("Actual class validation failed: " + JSON.stringify(errors, null, 2));
    }
    return JSON.stringify(input);
}