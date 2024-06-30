import type { Writable } from "svelte/store";
import { writable } from "svelte/store";
import type { NotificationType } from "./NotificationType";

export const token = writable(null);

/** Describes, which popup (or subApplication such as the processesView) is currently displayed in the left popup container) */
export const popupView: Writable<string> = writable("processView");

export const currentAnalysisId: Writable<string> = writable("");

// store of all analyses

export let analyses : Writable<{ id: string; name: string; user: {}; geodataId: string}[]> = writable([]);

/** Stores current notifications such as warnings, errors or success messages */
export class INotification {
  notificationType: NotificationType;
  message: string;

  constructor(notificationType: NotificationType, message: string) {
    this.notificationType = notificationType;
    this.message = message;
  }
}
export const notification: Writable<INotification | undefined> = writable();
