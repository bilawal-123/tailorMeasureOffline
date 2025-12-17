"use client";

import { useForm, SubmitHandler, UseFormRegister } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
    addCustomer,
    addMeasurement,
    Daman,
    CollarChorai,
    CollarStyle,
    KafStyle,
    SidePocket,
    FrontPocket,
    PanchaStyle,
    ShalwarStyle,
    ShalwarPocket,
} from "../db";
import { MdOutlineSave } from "react-icons/md";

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
    name: z.string().min(2, "Required"),
    cast: z.string().optional(),
    phone: z.string().min(1, "Required"),
    notes: z.string().optional(),
    date: z.string().default(() => new Date().toISOString()),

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

    shalwarSize: z.string().min(1, "Required"),
    pancha: z.string().min(1, "Required"),
    gheerShalwar: z.string().optional(),
    panchaStyle: z.enum(PANCHA_STYLE).default(DEFAULTS.panchaStyle),
    shalwarStyle: z.enum(SHALWAR_STYLE).default(DEFAULTS.shalwarStyle),
    shalwarPocket: z.enum(SHALWAR_POCKET).default(DEFAULTS.shalwarPocket),
    shalwarNotes: z.string().optional(),
});

type FormValues = z.input<typeof Schema>;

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
    collarChorai: undefined,
    collarStyle: undefined,

    kafSize: "",
    kafStyle: undefined,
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
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" dir="rtl">
            {/* Personal Details */}
            <section className="border rounded p-4 space-y-3">
                <h2 className="font-semibold text-lg nastaliq-text" >گاہک کی تفصیل</h2>
                <div className="grid md:grid-cols-2 gap-3">
                    <Field name="name" label="گاہک کا نام" required register={register} error={errors.name?.message} />
                    <Field name="phone" label="فون نمبر" required register={register} error={errors.phone?.message} />
                    <Field name="cast" label="زات" register={register} />
                </div>
                <textarea className="textarea w-full" placeholder="Notes" {...register("notes")} />
            </section>

            {/* Qameez + Shalwar in 2-column layout */}
            <div className="grid md:grid-cols-2 gap-4">
                {/* Qameez */}
                <section className="border rounded p-4 space-y-3">
                    <h2 className="font-semibold text-lg">قمیض کی تفصیل</h2>
                    <div className="grid gap-3">
                        <Field name="lambai" label="لمبائی" required register={register} error={errors.lambai?.message} />
                        <Field name="bazu" label="بازو" required register={register} error={errors.bazu?.message} />
                        <Field name="tera" label="تیرا" required register={register} error={errors.tera?.message} />
                        <Field name="kandha" label="کاندھا" required register={register} error={errors.kandha?.message} />
                        <Field name="chati" label="چھاتی" required register={register} error={errors.chati?.message} />
                        <Field name="kamar" label="کمر" register={register} />
                        <Field name="ghera" label="گھیرا" required register={register} error={errors.ghera?.message} />
                        <RadioButtonGroup name="daman" label="دامن" required register={register} options={DAMAN} />
                        <RadioButtonGroup name="collarType" label="کالر کی قسم" required register={register} options={COLLAR_TYPE} />
                        <Field name="collarSize" label="کالر کا سائز" register={register} />
                        <RadioButtonGroup name="collarChorai" label="کالر چورائی" register={register} options={COLLAR_CHORAI} />
                        <RadioButtonGroup name="collarStyle" label="کالر سیٹائل" register={register} options={COLLAR_STYLE} />
                        <Field name="kafSize" label="کف سائز" required register={register} error={errors.kafSize?.message} />
                        <RadioButtonGroup name="kafStyle" label=" کف سیٹائل " register={register} options={KAF_STYLE} />
                        <Field name="kafDetail" label="کف تفصیل" register={register} />
                        <RadioButtonGroup name="sidePocket" label=" سائیڈ جیب" required register={register} options={SIDE_POCKET} />
                        <RadioButtonGroup name="frontPocket" label=" فرنٹ جیب" required register={register} options={FRONT_POCKET} />
                    </div>
                    <textarea className="textarea w-full" placeholder="قمیض نوٹ" {...register("qameezNotes")} />
                </section>

                {/* Shalwar */}
                <section className="border rounded p-4 space-y-3">
                    <h2 className="font-semibold text-lg">شلوار کی تفصیل</h2>
                    <div className="grid gap-3">
                        <Field name="shalwarSize" label="شلوار سائز" required register={register} error={errors.shalwarSize?.message} />
                        <Field name="pancha" label="پانچا" required register={register} error={errors.pancha?.message} />
                        <Field name="gheerShalwar" label="گھیر" register={register} />
                        <RadioButtonGroup name="panchaStyle" label="سیٹائل پانچا" required register={register} options={PANCHA_STYLE} />
                        <RadioButtonGroup name="shalwarStyle" label="شلوار سیٹائل" required register={register} options={SHALWAR_STYLE} />
                        <RadioButtonGroup name="shalwarPocket" label="شلوار جیب" required register={register} options={SHALWAR_POCKET} />
                    </div>
                    <textarea className="textarea w-full" placeholder="شلوار نوٹ" {...register("shalwarNotes")} />
                </section>
            </div>

            <button className="btn btn-add" disabled={isSubmitting}>
                <MdOutlineSave /> {isSubmitting ? "Saving..." : "Save Customer & Measurement"}
            </button>
        </form>
    );
}

/* ---------- Field component ---------- */
function Field({
    name,
    label,
    register,
    error,
    required,
}: {
    name: keyof FormValues;
    label: string;
    register: UseFormRegister<FormValues>;
    error?: string;
    required?: boolean;
}) {
    return (
        <div>
            <label className={`block text-sm mb-1 ${required ? "after:content-['*'] after:text-red-500" : ""}`}>
                {label}
            </label>
            <input className="input w-full" {...register(name)} />
            {error && <p className="text-red-500 text-sm">{error}</p>}
        </div>
    );
}

/* ---------- Radio button group ---------- */
function RadioButtonGroup({
    name,
    label,
    register,
    options,
    required,
}: {
    name: keyof FormValues;
    label: string;
    register: UseFormRegister<FormValues>;
    options: readonly string[];
    required?: boolean;
}) {
    return (
        <div className="flex items-center gap-3">
            <label className={`min-w-[100px] block text-sm mb-1 ${required ? "after:content-['*'] after:text-red-500" : ""}`}>
                {label}
            </label>
            <div className="flex flex-wrap gap-x-2">
                {options.map((o) => (
                    <label
                        key={o}
                        className="cursor-pointer inline-flex"
                    >
                        <input
                            type="radio"
                            value={o}
                            {...register(name)}
                            className="hidden peer"
                        />
                        <span
                            className="radio-style"
                        > {o}</span>
                    </label>
                ))}
            </div>
        </div>
    );
}
