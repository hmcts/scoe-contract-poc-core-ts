import { IsNotEmpty, IsOptional, IsString } from "class-validator";
import { ClaimantInfo } from "./ClaimantInfo";
import { ClaimantAdditional } from "./ClaimantAdditional";

export class ClaimantOverall {
  @IsString()
  @IsNotEmpty()
  version!: string

  @IsString()
  @IsNotEmpty()
  sourceSystem!: string

  @IsString()
  @IsNotEmpty()
  claimant!: string

  @IsNotEmpty()
  claimantInfo!: ClaimantInfo
    
  @IsNotEmpty()
  claimantAdditional!: ClaimantAdditional

  constructor(version: string, sourceSystem: string) {
    this.version = version
    this.sourceSystem = sourceSystem
  }
}