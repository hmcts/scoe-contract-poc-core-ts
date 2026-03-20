// SDK functionality
import * as JsonTransformer from "./contractsdk/transform/JsonTransformer";
import * as ObjectTransformer from "./contractsdk/transform/ObjectTransformer"

// Services
import { CCDDataSource } from "./service/db.js";
import { postJson } from "./service/ingestor.js";

// Input data from file
import { Readable } from "stream"
import { createReadStream } from "node:fs";
import es from "event-stream"

// Producer-Consumer Contract
import { CcdEntity } from "./exampleschema/serviceside/model/CcdEntity";
import { ClaimantOverallJson, ClaimantOverallJsonSchema } from "./exampleschema/ingestion/zods/ClaimantOverallJson";
import { CaseData, CaseDataSchema } from "./exampleschema/serviceside/zods/CaseData";

/**
 * Build a Composite object from data in the Service-side Contract
 * @param data the instance of data conforming to the Service-Side Contract
 * @returns a ClaimantOverallJson object which defnes the Producer-Consumer Contract
 */
function buildProducerConsumerContractOutput(data: CaseData): ClaimantOverallJson {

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
function main() {
  let rowCount = 0

  const readStream: Readable = createReadStream("./data/sampleinput.ndjson", { encoding: "utf-8" })
  
  readStream
    .pipe(es.split())
    .pipe(es.filterSync((line: string) => line.trim() !== ""))
    .on("data", (data: string) => {
      //const json = JSON.parse(chunk);
      try {
        console.log("Row: ", ++rowCount)

        // Get the object conforming to the Service-side Contract
        const caseData: CaseData = JsonTransformer.validateToContract(data, CaseDataSchema)
        
        // Do the converson as required
        const overall = buildProducerConsumerContractOutput(caseData)

        postJson("http://localhost:9081/ingestion/json", overall)
        postJson("http://localhost:9081/ingestion/pojo", overall)
      } catch (err: unknown) {
        console.error("Error: ", err)
      }
    })
    .on("end", () => {
      console.log("Complete")
    })
    .on("error", (err: Error) => {
      console.error("Error: " , err.message)
    })
}

main();
