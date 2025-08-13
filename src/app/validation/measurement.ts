// src/validation/measurement.ts
import { z } from "zod";
import {
    DAMAN, COLLAR_TYPE, COLLAR_CHORAI, COLLAR_STYLE,
    KAF_STYLE, SIDE_POCKET, FRONT_POCKET, PANCHA_STYLE,
    SHALWAR_STYLE, SHALWAR_POCKET, MEASUREMENT_DEFAULTS
} from "../constants/forms";

export const MeasurementSchema = z.object({
    customerId: z.number(),
    date: z.string(),

    lambai: z.string().min(1),
    bazu: z.string().min(1),
    tera: z.string().min(1),
    kandha: z.string().min(1),
    chati: z.string().min(1),
    kamar: z.string().optional(),
    ghera: z.string().min(1),

    daman: z.enum(DAMAN).default(MEASUREMENT_DEFAULTS.daman),

    collarType: z.enum(COLLAR_TYPE),
    collarSize: z.string().optional(),
    collarChorai: z.enum(COLLAR_CHORAI).optional(),
    collarStyle: z.enum(COLLAR_STYLE).optional(),

    kafSize: z.string().min(1),
    kafStyle: z.enum(KAF_STYLE).optional(),
    kafDetail: z.string().optional(),

    sidePocket: z.enum(SIDE_POCKET).default(MEASUREMENT_DEFAULTS.sidePocket),
    frontPocket: z.enum(FRONT_POCKET).default(MEASUREMENT_DEFAULTS.frontPocket),
    qameezNotes: z.string().optional(),

    shalwarSize: z.string().min(1),
    pancha: z.string().min(1),
    gheerShalwar: z.string().optional(),
    panchaStyle: z.enum(PANCHA_STYLE).default(MEASUREMENT_DEFAULTS.panchaStyle),
    shalwarStyle: z.enum(SHALWAR_STYLE).default(MEASUREMENT_DEFAULTS.shalwarStyle),
    shalwarPocket: z.enum(SHALWAR_POCKET).default(MEASUREMENT_DEFAULTS.shalwarPocket),
    shalwarNotes: z.string().optional(),
});
export type MeasurementForm = z.infer<typeof MeasurementSchema>;
