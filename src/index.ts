//import "reflect-metadata";

import { PersonSchema } from "./exampleschema/zods/Person.js";
import { Claimant } from "./exampleschema/classes/Claimant.js"

import * as JsonTransformer from "./contractsdk/transform/JsonTransformer.js";
import * as ObjectTransformer from "./contractsdk/transform/ObjectTransformer.js"


function main() {
  // Example input JSON string for Part 1
  const jsonIn = `{"id":"123","fullName":"Ada Lovelace","email":"ada@example.com"}`;

  console.log("1) Validate JSON string against schema...");
  const person = JsonTransformer.validateToJson(jsonIn, PersonSchema);
  console.log("   Valid. Parsed as typed object:", person);

  console.log("\n2) Validate object conforms to specific contract and return JSON string...");
  const outJson = ObjectTransformer.validateObjectToJson({
    id: "123",
    fullName: "Ada Lovelace",
    email: "ada@examle.com"
  }, Claimant);
  console.log("   Output JSON:", outJson);

  console.log("\n3) Validate class (decorators) and convert to JSON string...");

  const claimant = new Claimant("1", "Ada Lovelace" );
  const outJsonFromObject = ObjectTransformer.validateToJson(claimant);
  console.log("   Output JSON:", outJsonFromObject);


  console.log("\n4) Validate object conforms to specific contract and return contract object ...");
  const outObject: Claimant = ObjectTransformer.validateObjectToContract({
    id: "123",
    fullName: "Ada Lovelace"
  }, Claimant);

  console.log("   Output Object is of type Claimant :", outObject);

  console.log("\n5) Validate contract conforms to specific contract and return contract object ...");
  
  const outClaimant: Claimant = ObjectTransformer.validateObjectToContract(claimant, Claimant);

  console.log("   Output Object is of type Claimant :", outClaimant);
}

main();