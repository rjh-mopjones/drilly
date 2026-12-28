import { requireOptionalNativeModule } from "expo";

interface DrillyWidgetModule {
  setPayload(json: string): Promise<boolean>;
}

/** Null on iOS, which has no widget. */
const native = requireOptionalNativeModule<DrillyWidgetModule>("DrillyWidget");

/**
 * Store a payload (`WidgetPayload` in lib/daily.ts, as JSON) and redraw every
 * widget. Resolves to false if the payload was not valid and was ignored.
 */
export async function setWidgetPayload(json: string): Promise<boolean> {
  return (await native?.setPayload(json)) ?? false;
}
