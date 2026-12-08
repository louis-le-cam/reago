import { on, type Patch, patch, prop } from "./element.ts";
import type { WriteSignal } from "./reactivity.ts";

export function bindTextInput(value: WriteSignal<string>): Patch {
  return patch(
    prop("value", value),
    on("input", (event) =>
      value.set((event.currentTarget as HTMLInputElement).value),
    ),
  );
}

export function bindNumberInput(value: WriteSignal<number>): Patch {
  return patch(
    prop("valueAsNumber", value),
    on("input", (event) =>
      value.set((event.currentTarget as HTMLInputElement).valueAsNumber),
    ),
  );
}

export function bindDateInput(value: WriteSignal<Date | null>): Patch {
  return patch(
    prop("valueAsDate", value),
    on("input", (event) =>
      value.set((event.currentTarget as HTMLInputElement).valueAsDate),
    ),
  );
}

export function bindCheckboxInput(value: WriteSignal<boolean>): Patch {
  return patch(
    prop("checked", value),
    on("input", (event) =>
      value.set((event.currentTarget as HTMLInputElement).checked),
    ),
  );
}
