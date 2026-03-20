// SDK functionality
import * as JsonTransformer from "./contractsdk/transform/JsonTransformer";
import * as ObjectTransformer from "./contractsdk/transform/ObjectTransformer"

// Services
import { BlobdbDataSource } from "./service/db.js";
import { postJson } from "./service/ingestor.js";

// Input data from DB
import { BlobEntity } from "./exampleschema/serviceside/model/BlobEntity.js";

// Service-side contract
import { BlobDataSchema, type BlobData } from "./exampleschema/serviceside/zods/BlobData.js";

// Producer-Consumer Contract
import { Composite } from "./exampleschema/ingestion/model/Composite.js";

// Used for test bed
import { PersonSchema } from "./exampleschema/serviceside/zods/Person.js";
import { Claimant } from "./exampleschema/classes/Claimant.js"

/**
 * Build a Composite object from data in the BlobData Service-side Contract
 * @param blobData the instance of data conforming to the Service-Side Contract
 * @returns a Composite object which defnes the Producer-Consumer Contract
 */
function buildComposite(blobData: BlobData): Composite {
    const composite = new Composite("0001", "blobdb")
    composite.fieldA = blobData.field_a
    composite.fieldComposite = [blobData.field_b, blobData.field_c].filter(value => value != null).join("+")
    return composite  
}

/**
 * Main function - called from the command line
*/
async function main() {
  await BlobdbDataSource.initialize();

  const repo = BlobdbDataSource.getRepository(BlobEntity);
  const rows = await repo.find();

  rows.map(row => {
    const blobData: BlobData = JsonTransformer.validateToContract(row.data, BlobDataSchema)
    const composite = buildComposite(blobData)

    postJson("http://localhost:9081/ingestion/json", composite)
  })
 

  await BlobdbDataSource.destroy();
}

main();


/**
 * Sandpit area - testing things out
 */
function testBed() {
  // // Example input JSON string for Part 1
  // const jsonIn = `{"id":"123","fullName":"Ada Lovelace","email":"ada@example.com"}`;

  // console.log("1) Validate JSON string against schema...");
  // const person = JsonTransformer.validateToJson(jsonIn, PersonSchema);
  // console.log("   Valid. Parsed as typed object:", person);

  // console.log("\n2) Validate object conforms to specific contract and return JSON string...");
  // const outJson = ObjectTransformer.toJsonFromContract({
  //   id: "123",
  //   fullName: "Ada Lovelace",
  //   email: "ada@examle.com"
  // }, Claimant);
  // console.log("   Output JSON:", outJson);

  // console.log("\n3) Validate class (decorators) and convert to JSON string...");

  // const claimant = new Claimant("1", "Ada Lovelace" );
  // const outJsonFromObject = ObjectTransformer.validateContractToJson(claimant);
  // console.log("   Output JSON:", outJsonFromObject);


  // console.log("\n4) Validate object conforms to specific contract and return contract object ...");
  // const outObject: Claimant = ObjectTransformer.contractFromValidatedObject({
  //   id: "123",
  //   fullName: "Ada Lovelace"
  // }, Claimant);

  // console.log("   Output Object is of type Claimant :", outObject);

  // console.log("\n5) Validate contract conforms to specific contract and return contract object ...");
  
  // const outClaimant: Claimant = ObjectTransformer.contractFromValidatedObject(claimant, Claimant);

  // console.log("   Output Object is of type Claimant :", outClaimant);  
}