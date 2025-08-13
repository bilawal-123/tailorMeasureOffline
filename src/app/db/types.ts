// src/db/types.ts
export type Daman = "Gol" | "Chakor";
export type CollarType = "Gol" | "Chakor";
export type CollarChorai = "1:1/2" | "1:3/4" | "2" | "2:1/4" | "2:1/2" | "2:3/4";
export type CollarStyle = "Simple" | "French";
export type KafStyle = "Gol" | "Chakor";
export type SidePocket = "Double" | "Single" | "None";
export type FrontPocket = "None" | "Single" | "Double" | "single Flop" | "Double Flop" | "Pocket Design";
export type PanchaStyle = "Simple" | "Karachi Hath" | "Karahi Machine" | "Jali Single" | "Jali Double" | "Kanta";
export type ShalwarStyle = "Simple" | "Trouser" | "Wal";
export type ShalwarPocket = "No" | "Zip" | "Single" | "Double";

export interface Customer {
    id?: number;
    name: string;          // *mandatory
    cast?: string;         // "Cash" in your note looked like "Cast" earlier
    phone: string;         // *mandatory
    createdAt: string;     // ISO
}

export interface Measurement {
    id?: number;
    customerId: number;    // *mandatory
    date: string;          // ISO

    // Qameez
    lambai: string;        // keep as string to allow 9 1/2 etc.
    bazu: string;
    tera: string;
    kandha: string;
    chati: string;
    kamar?: string;
    ghera: string;
    daman: Daman;          // default: "Gol"

    // Collar
    collarType: CollarType;
    collarSize?: string;
    collarChorai?: CollarChorai;
    collarStyle?: CollarStyle;

    // Kaf
    kafSize: string;       // *mandatory
    kafStyle?: KafStyle;
    kafDetail?: string;

    sidePocket: SidePocket;      // default: "Double"
    frontPocket: FrontPocket;    // default: "None"
    qameezNotes?: string;

    // Shalwar
    shalwarSize: string;   // *mandatory
    pancha: string;        // *mandatory
    gheerShalwar?: string; // (to avoid name clash with qameez ghera, optional)
    panchaStyle: PanchaStyle;     // default: "Simple"
    shalwarStyle: ShalwarStyle;   // default: "Simple"
    shalwarPocket: ShalwarPocket; // default: "No"
    shalwarNotes?: string;
}
