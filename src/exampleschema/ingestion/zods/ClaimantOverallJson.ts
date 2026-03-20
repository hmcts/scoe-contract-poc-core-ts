import { z } from "zod";

// Producer-Consumer Contract from a JSON schema
export const ClaimantOverallJsonSchema = z.object({
  version: z.string().nonempty(),
  sourceSystem: z.string().nonempty(),
  claimant: z.string().nonempty(),
  caseSource: z.string().nonempty(),
  claimantFlagsPartyName: z.string().nonempty(),
  currentPosition: z.string().nonempty(),
  claimantTypeOfClaimant: z.string().nonempty(),
  claimantFirstName: z.string().nonempty(),
  claimantLastName: z.string().nonempty(),

  // not in JSON Schema "required" list -> optional
  claimantWorkAddressLine1: z.string().optional(),
  claimantWorkAddressPostcode: z.string().optional(),
}).strict();

export type ClaimantOverallJson = z.infer<typeof ClaimantOverallJsonSchema>;

