import { Entity, PrimaryColumn, Column } from "typeorm";
import { CaseData } from "../zods/CaseData";

@Entity({name: "case_data" })
export class CcdEntity {
    @PrimaryColumn({ name: "id" })
    id!: string;

    // Postgres knows this is JSONB, so make it an object, not a String
    @Column({ name: "data", type: "jsonb", array: false, nullable: false})
    data!:CaseData;
}