import { IsNotEmpty, IsString } from "class-validator";

export class ClaimantAdditional {
  @IsString()
  @IsNotEmpty()
  caseType!: string;

  @IsString()
  @IsNotEmpty()
  caseSource!: string;

  @IsString()
  @IsNotEmpty()
  claimantFlagsPartyName!: string;

  @IsString()
  @IsNotEmpty()
  currentPosition!: string;

  @IsString()
  @IsNotEmpty()
  claimantTypeOfClaim!: string;
}