"use client";

import { useForm, SubmitHandler, UseFormRegister } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
    addCustomer,
    addMeasurement,
    Daman,
    // CollarType,
    CollarChorai,
    CollarStyle,
    KafStyle,
    SidePocket,
    FrontPocket,
    PanchaStyle,
    ShalwarStyle,
    ShalwarPocket,
} from "../db";

/* ---------- Select options ---------- */
const DAMAN = ["Gol", "Chakor"] as const;
const COLLAR_TYPE = ["Gol", "Chakor"] as const;
const COLLAR_CHORAI = ["1:1/2", "1:3/4", "2", "2:1/4", "2:1/2", "2:3/4"] as const;
const COLLAR_STYLE = ["Simple", "French"] as const;
const KAF_STYLE = ["Gol", "Chakor"] as const;
const SIDE_POCKET = ["Double", "Single", "None"] as const;
const FRONT_POCKET = [
    "None",
    "Single",
    "Double",
    "single Flop",
    "Double Flop",
    "Pocket Design",
] as const;
const PANCHA_STYLE = [
    "Simple",
    "Karachi Hath",
    "Karahi Machine",
    "Jali Single",
    "Jali Double",
    "Kanta",
] as const;
const SHALWAR_STYLE = ["Simple", "Trouser", "Wal"] as const;
const SHALWAR_POCKET = ["No", "Zip", "Single", "Double"] as const;

/* ---------- Defaults ---------- */
const DEFAULTS = {
    daman: "Gol" as Daman,
    sidePocket: "Double" as SidePocket,
    frontPocket: "None" as FrontPocket,
    panchaStyle: "Simple" as PanchaStyle,
    shalwarStyle: "Simple" as ShalwarStyle,
    shalwarPocket: "No" as ShalwarPocket,
};

/* ---------- Zod schema ---------- */
const Schema = z.object({
    // Personal
    name: z.string().min(2, "Required"),
    cast: z.string().optional(),
    phone: z.string().min(1, "Required"),
    notes: z.string().optional(),
    date: z.string().default(() => new Date().toISOString()),

    // Qameez
    lambai: z.string().min(1, "Required"),
    bazu: z.string().min(1, "Required"),
    tera: z.string().min(1, "Required"),
    kandha: z.string().min(1, "Required"),
    chati: z.string().min(1, "Required"),
    kamar: z.string().optional(),
    ghera: z.string().min(1, "Required"),

    daman: z.enum(DAMAN).default(DEFAULTS.daman),

    collarType: z.enum(COLLAR_TYPE),
    collarSize: z.string().optional(),
    collarChorai: z.enum(COLLAR_CHORAI).optional(),
    collarStyle: z.enum(COLLAR_STYLE).optional(),

    kafSize: z.string().min(1, "Required"),
    kafStyle: z.enum(KAF_STYLE).optional(),
    kafDetail: z.string().optional(),

    sidePocket: z.enum(SIDE_POCKET).default(DEFAULTS.sidePocket),
    frontPocket: z.enum(FRONT_POCKET).default(DEFAULTS.frontPocket),
    qameezNotes: z.string().optional(),

    // Shalwar
    shalwarSize: z.string().min(1, "Required"),
    pancha: z.string().min(1, "Required"),
    gheerShalwar: z.string().optional(),
    panchaStyle: z.enum(PANCHA_STYLE).default(DEFAULTS.panchaStyle),
    shalwarStyle: z.enum(SHALWAR_STYLE).default(DEFAULTS.shalwarStyle),
    shalwarPocket: z.enum(SHALWAR_POCKET).default(DEFAULTS.shalwarPocket),
    shalwarNotes: z.string().optional(),
});

/**
 * 🔑 CRUCIAL: use z.input<typeof Schema>
 * RHF's resolver is typed against the *input* shape (optionals can be undefined).
 * This aligns the resolver type + handleSubmit signature.
 */
type FormValues = z.input<typeof Schema>;

/* Provide concrete default values so fields aren't undefined at runtime */
const DEFAULT_FORM_VALUES: FormValues = {
    name: "",
    cast: "",
    phone: "",
    notes: "",
    date: new Date().toISOString(),

    lambai: "",
    bazu: "",
    tera: "",
    kandha: "",
    chati: "",
    kamar: "",
    ghera: "",

    daman: DEFAULTS.daman,

    collarType: "Gol",
    collarSize: "",
    collarChorai: undefined, // optional
    collarStyle: undefined,  // optional

    kafSize: "",
    kafStyle: undefined,     // optional
    kafDetail: "",

    sidePocket: DEFAULTS.sidePocket,
    frontPocket: DEFAULTS.frontPocket,
    qameezNotes: "",

    shalwarSize: "",
    pancha: "",
    gheerShalwar: "",
    panchaStyle: DEFAULTS.panchaStyle,
    shalwarStyle: DEFAULTS.shalwarStyle,
    shalwarPocket: DEFAULTS.shalwarPocket,
    shalwarNotes: "",
};

export default function CustomerWithMeasurementForm({
    onCreated,
}: {
    onCreated?: () => void;
}) {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<FormValues>({
        resolver: zodResolver(Schema),
        defaultValues: DEFAULT_FORM_VALUES,
    });

    const onSubmit: SubmitHandler<FormValues> = async (v) => {
        const customerId = await addCustomer({
            name: v.name,
            phone: v.phone,
            cast: v.cast ?? "",
            notes: v.notes ?? "",
        });

        await addMeasurement({
            customerId: Number(customerId),
            date: v.date ?? new Date().toISOString(),

            lambai: v.lambai,
            bazu: v.bazu,
            tera: v.tera,
            kandha: v.kandha,
            chati: v.chati,
            kamar: v.kamar ?? "",
            ghera: v.ghera,
            daman: v.daman ?? DEFAULTS.daman,

            collarType: v.collarType,
            collarSize: v.collarSize ?? "",
            collarChorai: (v.collarChorai ?? "") as "" | CollarChorai,
            collarStyle: (v.collarStyle ?? "") as "" | CollarStyle,

            kafSize: v.kafSize,
            kafStyle: (v.kafStyle ?? "") as "" | KafStyle,
            kafDetail: v.kafDetail ?? "",

            sidePocket: v.sidePocket ?? DEFAULTS.sidePocket,
            frontPocket: v.frontPocket ?? DEFAULTS.frontPocket,
            qameezNotes: v.qameezNotes ?? "",

            shalwarSize: v.shalwarSize,
            pancha: v.pancha,
            gheerShalwar: v.gheerShalwar ?? "",
            panchaStyle: v.panchaStyle ?? DEFAULTS.panchaStyle,
            shalwarStyle: v.shalwarStyle ?? DEFAULTS.shalwarStyle,
            shalwarPocket: v.shalwarPocket ?? DEFAULTS.shalwarPocket,
            shalwarNotes: v.shalwarNotes ?? "",
        });

        reset(DEFAULT_FORM_VALUES);
        onCreated?.();
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Customer Personal Details */}
            <section className="border rounded p-4 space-y-3">
                <h2 className="font-semibold text-lg">Customer Personal Details</h2>
                <div className="grid md:grid-cols-2 gap-3">
                    <Field name="name" label="Customer Name *" register={register} error={errors.name?.message} />
                    <Field name="phone" label="Customer Phone *" register={register} error={errors.phone?.message} />
                    <Field name="cast" label="Cast" register={register} />
                </div>
                <textarea className="textarea w-full" placeholder="Notes" {...register("notes")} />
            </section>

            {/* Qameez Details */}
            <section className="border rounded p-4 space-y-3">
                <h2 className="font-semibold text-lg">Qameez Details</h2>
                <div className="grid md:grid-cols-3 gap-3">
                    <Field name="lambai" label="Lambai *" register={register} error={errors.lambai?.message} />
                    <Field name="bazu" label="Bazu *" register={register} error={errors.bazu?.message} />
                    <Field name="tera" label="Tera *" register={register} error={errors.tera?.message} />
                    <Field name="kandha" label="Kandha *" register={register} error={errors.kandha?.message} />
                    <Field name="chati" label="Chati *" register={register} error={errors.chati?.message} />
                    <Field name="kamar" label="Kamar" register={register} />
                    <Field name="ghera" label="Ghera *" register={register} error={errors.ghera?.message} />

                    <Select name="daman" label="Daman *" register={register} options={DAMAN} />
                    <Select name="collarType" label="Collar Type" register={register} options={COLLAR_TYPE} />
                    <Field name="collarSize" label="Collar Size" register={register} />
                    <Select name="collarChorai" label="Collar Chorai" register={register} options={["", ...COLLAR_CHORAI]} />
                    <Select name="collarStyle" label="Collar Style" register={register} options={["", ...COLLAR_STYLE]} />

                    <Field name="kafSize" label="Kaf Size *" register={register} error={errors.kafSize?.message} />
                    <Select name="kafStyle" label="Kaf Style" register={register} options={["", ...KAF_STYLE]} />
                    <Field name="kafDetail" label="Kaf Detail" register={register} />

                    <Select name="sidePocket" label="Side Pocket *" register={register} options={SIDE_POCKET} />
                    <Select name="frontPocket" label="Front Pocket *" register={register} options={FRONT_POCKET} />
                </div>
                <textarea className="textarea w-full" placeholder="Qameez Notes" {...register("qameezNotes")} />
            </section>

            {/* Shalwar Details */}
            <section className="border rounded p-4 space-y-3">
                <h2 className="font-semibold text-lg">Shalwar Details</h2>
                <div className="grid md:grid-cols-3 gap-3">
                    <Field name="shalwarSize" label="Shalwar Size *" register={register} error={errors.shalwarSize?.message} />
                    <Field name="pancha" label="Pancha *" register={register} error={errors.pancha?.message} />
                    <Field name="gheerShalwar" label="Gheer" register={register} />
                    <Select name="panchaStyle" label="Pancha Style *" register={register} options={PANCHA_STYLE} />
                    <Select name="shalwarStyle" label="Shalwar Style *" register={register} options={SHALWAR_STYLE} />
                    <Select name="shalwarPocket" label="Shalwar Pocket *" register={register} options={SHALWAR_POCKET} />
                </div>
                <textarea className="textarea w-full" placeholder="Shalwar Notes" {...register("shalwarNotes")} />
            </section>

            <button className="btn" disabled={isSubmitting}>
                {isSubmitting ? "Saving..." : "Save Customer + Measurement"}
            </button>
        </form>
    );
}

/* ---------- Helpers (typed, no any) ---------- */
function Field({
    name,
    label,
    register,
    error,
}: {
    name: keyof FormValues;
    label: string;
    register: UseFormRegister<FormValues>;
    error?: string;
}) {
    return (
        <div>
            <label className="block text-sm mb-1">{label}</label>
            <input className="input w-full" {...register(name)} />
            {error && <p className="text-red-500 text-sm">{error}</p>}
        </div>
    );
}

function Select({
    name,
    label,
    register,
    options,
}: {
    name: keyof FormValues;
    label: string;
    register: UseFormRegister<FormValues>;
    options: readonly string[];
}) {
    return (
        <div>
            <label className="block text-sm mb-1">{label}</label>
            <select className="input w-full" {...register(name)}>
                {options.map((o) => (
                    <option key={o} value={o}>
                        {o === "" ? "—" : o}
                    </option>
                ))}
            </select>
        </div>
    );
}
