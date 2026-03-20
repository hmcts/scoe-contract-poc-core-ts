import { z } from "zod";


const CaseFlagsDetailsValuePathItemSchema = z.object({
  id: z.string(),
  value: z.string(),
});

const CaseFlagsDetailsValueSchema = z.object({
  name: z.string(),
  path: z.array(CaseFlagsDetailsValuePathItemSchema),
  status: z.string(),
  name_cy: z.string(),
  flagCode: z.string(),
  subTypeKey: z.string().nullish(),
  flagComment: z.string(),
  subTypeValue: z.string().nullish(),
  flagComment_cy: z.string().nullish(),
  dateTimeCreated: z.string(),
  hearingRelevant: z.string(),
  subTypeValue_cy: z.string().nullish(),
  otherDescription: z.string().nullish(),
  availableExternally: z.string(),
  otherDescription_cy: z.string().nullish(),
});

const CaseFlagsDetailsItemSchema = z.object({
  id: z.string(),
  value: CaseFlagsDetailsValueSchema,
});

const CaseFlagsSchema = z.object({
  details: z.array(CaseFlagsDetailsItemSchema).optional(),
});

const ClaimantTypeSchema = z.object({
  claimant_addressUK: z.object({
    AddressLine1: z.string(),
  }),
});

const ClaimantFlagsSchema = z.object({
  groupId: z.string().nullish(),
  partyName: z.string(),
  roleOnCase: z.string(),
  visibility: z.string().nullish(),
});

const ClaimantIndTypeSchema = z.object({
  claimant_last_name: z.string(),
  claimant_first_names: z.string(),
});

const ClaimantWorkAddressSchema = z.object({
  claimant_work_address: z.object({
    PostCode: z.string(),
    AddressLine1: z.string(),
  }),
});

export const CaseDataSchema = z.object({
  caseType: z.string(),
  claimant: z.string(),
  caseFlags: CaseFlagsSchema,
  caseSource: z.string(),
  respondent: z.string(),
  receiptDate: z.string(),
  claimantType: ClaimantTypeSchema,
  multipleFlag: z.string(),
  positionType: z.string(),
  claimantIndType: ClaimantIndTypeSchema,
  currentPosition: z.string(),

  // not required in your JSON Schema `required` list -> optional
  claimantFlags: ClaimantFlagsSchema.optional(),
  claimantWorkAddress: ClaimantWorkAddressSchema.optional(),
  claimant_TypeOfClaimant: z.string().optional(),
});

export type CaseData = z.infer<typeof CaseDataSchema>;