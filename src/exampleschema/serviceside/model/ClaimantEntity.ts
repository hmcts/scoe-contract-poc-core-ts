import { Entity, PrimaryColumn, Column } from "typeorm";


@Entity({name: "case_consolidated" })
export class ClaimantEntity {
    @PrimaryColumn({name: "reference"})
    reference!:number;

    @Column({name: "state"})
    state!: string

    @Column({name: "case_type"})
    caseType!:string

    @Column({name: "claimant"})
    claimant!:string

    @Column({name: "case_source"})
    caseSource!:string

    @Column({name: "party_name"})
    partyName!:string

    @Column({name: "position"})
    position!:string

    @Column({name: "type_of_claim"})
    typeOfClaim!:string

    @Column({name: "address"})
    address!:string

    @Column({name: "postcode"})
    postcode!:string
}