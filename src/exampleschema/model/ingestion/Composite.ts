import { IsNotEmpty, IsOptional, IsString } from "class-validator";

export class Composite {
  @IsString()
  @IsNotEmpty()
  version?: string;

  @IsString()
  @IsNotEmpty()
  sourceSystem?: string;

  @IsString()
  @IsNotEmpty()
  fieldA!: string;

  @IsString()
  @IsNotEmpty()
  fieldComposite!: string;

//   constructor();
  constructor(version: string, sourceSystem: string);

  constructor(version?: string, sourceSystem?: string) {
    if (version !== undefined) {
        this.version = version;
    }
    if (sourceSystem !== undefined) {
        this.sourceSystem = sourceSystem;
    }
  }
}