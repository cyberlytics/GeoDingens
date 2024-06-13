import type { Writable } from "svelte/store";
import { writable } from "svelte/store";

export const token = writable(null);

/** Describes, which popup (or subApplication such as the processesView) is currently displayed in the left popup container) */
export const popupView: Writable<string> = writable("processView");

export const currentAnalysisId: Writable<string> = writable("");
