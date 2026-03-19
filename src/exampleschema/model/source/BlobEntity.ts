import { Entity, PrimaryColumn, Column } from "typeorm";
import type { BlobData } from "../../zods/BlobData.js";

@Entity({name: "blob_data" })
export class BlobEntity {
    @PrimaryColumn({ name: "id" })
    id!: string;

    // Postgres knows this is JSONB, so make it an object, not a String
    @Column({ name: "data", type: "jsonb", array: false, nullable: false})
    data!:BlobData;
}