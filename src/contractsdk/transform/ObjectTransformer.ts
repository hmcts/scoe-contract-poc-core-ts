import { plainToInstance, type ClassConstructor } from "class-transformer";
import { validateSync } from "class-validator";

export function toJsonFromContract<T extends object>
        (input: object, cls: ClassConstructor<T>): string {
  // convert plain JS object -> Contract
  const instance = plainToInstance(cls, input);

  const errors = validateSync(instance, { whitelist: true, forbidNonWhitelisted: true });
  if (errors.length > 0) {
    // keep it simple: throw a readable error
    throw new Error("Forumulated class validation failed: " + JSON.stringify(errors, null, 2));
  }

  return JSON.stringify(instance);
}

export function contractFromValidatedObject<T extends object>
        (inputObject: any, contractClass: ClassConstructor<T>): T {
  // convert plain JS object -> Contract
  const instance = plainToInstance(contractClass, inputObject);

  const errors = validateSync(instance, { whitelist: true, forbidNonWhitelisted: true });
  if (errors.length > 0) {
    // keep it simple: throw a readable error
    throw new Error("Forumulated class validation failed: " + JSON.stringify(errors, null, 2));
  }

  return instance;
}

export function contractFromValidatedJson<T extends object>
        (jsonString: string, cls: ClassConstructor<T>): T {
    const object = JSON.parse(jsonString);

    return contractFromValidatedObject(object, cls);
}

export function validateContractToJson<T extends object>(input: object): string {
    const errors = validateSync(input, {whitelist:true, forbidNonWhitelisted: true})
    
    if (errors.length > 0) {
        throw new Error("Actual class validation failed: " + JSON.stringify(errors, null, 2));
    }
    return JSON.stringify(input);
}

export function isObjectValid<T extends object>(input: object): boolean {
  const errors = validateSync(input, {whitelist:true, forbidNonWhitelisted: true})
    
    return errors.length === 0
}