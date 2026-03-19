import "reflect-metadata";

import { DataSource } from "typeorm";
import { BlobEntity } from "../exampleschema/model/source/BlobEntity.js";

export const AppDataSource = new DataSource({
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
