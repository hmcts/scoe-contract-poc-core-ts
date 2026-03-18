import { IsNotEmpty, IsOptional, IsString } from "class-validator";

export class Claimant {
  @IsString()
  @IsNotEmpty()
  id!: string;

  @IsString()
  @IsNotEmpty()
  fullName!: string;

  @IsOptional()
  email?: string;

  constructor();
  constructor(id: string, fullName: string);

  constructor(id?: string, fullName?: string) {
    if (id !== undefined) {
        this.id = id;
    }
    if (fullName !== undefined) {
        this.fullName = fullName;
    }
  }
}