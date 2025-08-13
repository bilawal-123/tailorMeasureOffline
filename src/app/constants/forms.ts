// src/constants/forms.ts
export const DAMAN = ["Gol", "Chakor"] as const;
export const COLLAR_TYPE = ["Gol", "Chakor"] as const;
export const COLLAR_CHORAI = ["1:1/2", "1:3/4", "2", "2:1/4", "2:1/2", "2:3/4"] as const;
export const COLLAR_STYLE = ["Simple", "French"] as const;
export const KAF_STYLE = ["Gol", "Chakor"] as const;
export const SIDE_POCKET = ["Double", "Single", "None"] as const;
export const FRONT_POCKET = ["None", "Single", "Double", "single Flop", "Double Flop", "Pocket Design"] as const;
export const PANCHA_STYLE = ["Simple", "Karachi Hath", "Karahi Machine", "Jali Single", "Jali Double", "Kanta"] as const;
export const SHALWAR_STYLE = ["Simple", "Trouser", "Wal"] as const;
export const SHALWAR_POCKET = ["No", "Zip", "Single", "Double"] as const;

export const MEASUREMENT_DEFAULTS = {
    daman: "Gol",
    sidePocket: "Double",
    frontPocket: "None",
    panchaStyle: "Simple",
    shalwarStyle: "Simple",
    shalwarPocket: "No",
} as const;
