// SDK functionality
import * as JsonTransformer from "./contractsdk/transform/JsonTransformer";
import * as ObjectTransformer from "./contractsdk/transform/ObjectTransformer"

// Services
import { DecentralisedDataSource } from "./service/db.js";
import { postJson } from "./service/ingestor.js";

// Input data from DB
import { ClaimantEntity } from "./exampleschema/serviceside/model/ClaimantEntity"

// Producer-Consumer Contract
import { ClaimantOverall } from "./exampleschema/ingestion/model/ClaimantOverall";
import { ClaimantInfo } from "./exampleschema/ingestion/model/ClaimantInfo";
import { ClaimantAdditional } from "./exampleschema/ingestion/model/ClaimantAdditional";

/**
 * Build a Composite object from data in the BlobData Service-side Contract
 * @param blobData the instance of data conforming to the Service-Side Contract
 * @returns a Composite object which defnes the Producer-Consumer Contract
 */
function buildComposite(blobData: ClaimantEntity): ClaimantOverall {
    const composite = new ClaimantOverall("0001", "decen")
    composite.claimant = blobData.claimant
    
    const info = new ClaimantInfo();
    info.fullName = blobData.partyName
    info.postalAddress = [blobData.address, blobData.postcode].filter(value => value != null).join(", ")

    const additional = new ClaimantAdditional();
    additional.claimantFlagsPartyName = blobData.partyName
    additional.currentPosition = blobData.position
    additional.claimantTypeOfClaim = blobData.typeOfClaim

    composite.claimantInfo = info
    composite.claimantAdditional = additional

    return composite  
}

/**
 * Main function - called from the command line
*/
async function main() {
  await DecentralisedDataSource.initialize();

  const repo = DecentralisedDataSource.getRepository(ClaimantEntity);
  const rows = await repo.find();

  rows.map(row => {
    const composite = buildComposite(row)
    
    if (ObjectTransformer.isObjectValid(composite)) {
      postJson("http://localhost:9081/ingestion/json", composite)
    } else {
      console.error("Object not valid")
    }
  })
 

  await DecentralisedDataSource.destroy();
}

main();
