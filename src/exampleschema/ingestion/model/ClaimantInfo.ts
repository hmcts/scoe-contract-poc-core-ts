import { IsNotEmpty, IsOptional, IsString } from "class-validator";

export class ClaimantInfo {
  @IsString()
  @IsOptional()
  fullName!: string;

  @IsString()
  @IsNotEmpty()
  postalAddress!: string;
}