// SDK functionality
import * as JsonTransformer from "./contractsdk/transform/JsonTransformer";
import * as ObjectTransformer from "./contractsdk/transform/ObjectTransformer"

// Services
import { CCDDataSource } from "./service/db.js";
import { postJson } from "./service/ingestor.js";

// Input data from DB
import { ClaimantEntity } from "./exampleschema/serviceside/model/ClaimantEntity"

// Producer-Consumer Contract
import { CcdEntity } from "./exampleschema/serviceside/model/CcdEntity";
import { ClaimantOverallJson, ClaimantOverallJsonSchema } from "./exampleschema/ingestion/zods/ClaimantOverallJson";
import { CaseData, CaseDataSchema } from "./exampleschema/serviceside/zods/CaseData";

/**
 * Build a Composite object from data in the BlobData Service-side Contract
 * @param blobData the instance of data conforming to the Service-Side Contract
 * @returns a Composite object which defnes the Producer-Consumer Contract
 */
function buildOutput(data: CaseData): ClaimantOverallJson {

    const newObject = {
      // literals
      version: "0001",
      sourceSystem: "ccdschema",

      // direct copies      
      claimant: data.claimant,
      caseSource: data.caseSource,
      currentPosition: data.currentPosition,

      // derived
      claimantFlagsPartyName: data.claimantFlags?.partyName,
      claimantTypeOfClaimant: data.claimant_TypeOfClaimant,

      claimantWorkAddressLine1: data.claimantWorkAddress?.claimant_work_address?.AddressLine1,
      claimantWorkAddressPostcode: data.claimantWorkAddress?.claimant_work_address?.PostCode,
      
      claimantFirstName: data.claimantIndType.claimant_first_names,
      claimantLastName: data.claimantIndType.claimant_last_name
    }

    const validObject = JsonTransformer.validateToContract(newObject, ClaimantOverallJsonSchema)

    return validObject  
}

/**
 * Main function - called from the command line
*/
async function main() {
  await CCDDataSource.initialize();

  const repo = CCDDataSource.getRepository(CcdEntity);
  const rows = await repo.find();
  let rowCounter = 0

  rows.map(row => {
    console.log("Row", ++rowCounter)
    try {
    const validated = JsonTransformer.validateToContract(row.data, CaseDataSchema)
    const composite = buildOutput(row.data)
    
    postJson("http://localhost:9081/ingestion/json", composite)
    postJson("http://localhost:9081/ingestion/pojo", composite)
    } catch (err: unknown) {
      console.error("Unknown: ", err)
    }
  })
 

  await CCDDataSource.destroy();
}

main();
