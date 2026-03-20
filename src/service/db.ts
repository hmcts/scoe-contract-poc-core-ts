import "reflect-metadata";

import { DataSource } from "typeorm";
import { BlobEntity } from "../exampleschema/serviceside/model/BlobEntity.js";
import { ClaimantEntity } from "../exampleschema/serviceside/model/ClaimantEntity.js";
import { CcdEntity } from "../exampleschema/serviceside/model/CcdEntity.js";

export const BlobdbDataSource = new DataSource({
    type: "postgres",
    host: "localhost",
    port: 15432,
    username: "postgres",
    password: "password",
    database: "postgres",
    schema: "blob_db",

    entities: [BlobEntity],

    // PoC only. For real systems, use migrations instead.
    synchronize: false,
    logging: false
});

export const DecentralisedDataSource = new DataSource({
    type: "postgres",
    host: "localhost",
    port: 15432,
    username: "postgres",
    password: "password",
    database: "postgres",
    schema: "ccd_decen",

    entities: [ClaimantEntity],

    // PoC only. For real systems, use migrations instead.
    synchronize: false,
    logging: false
});
export const CCDDataSource = new DataSource({
    type: "postgres",
    host: "localhost",
    port: 15432,
    username: "postgres",
    password: "password",
    database: "postgres",
    schema: "ccd_classic",

    entities: [CcdEntity],

    // PoC only. For real systems, use migrations instead.
    synchronize: false,
    logging: false
});
