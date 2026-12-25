import { IBM_Plex_Mono, IBM_Plex_Sans_Thai, Noto_Serif_Thai, Prompt, Sarabun } from "next/font/google";

const plex = IBM_Plex_Sans_Thai({ subsets: ["thai", "latin"], weight: ["400", "600", "700"], preload: false, variable: "--f-plex" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["500", "700"], preload: false, variable: "--f-mono" });
const serif = Noto_Serif_Thai({ subsets: ["thai", "latin"], weight: ["500", "700"], preload: false, variable: "--f-serif" });
const prompt = Prompt({ subsets: ["thai", "latin"], weight: ["400", "600", "700"], preload: false, variable: "--f-prompt" });
const sarabun = Sarabun({ subsets: ["thai", "latin"], weight: ["400", "600", "700"], preload: false, variable: "--f-sarabun" });

export const fontVariables = [plex, mono, serif, prompt, sarabun].map((x) => x.variable).join(" ");
