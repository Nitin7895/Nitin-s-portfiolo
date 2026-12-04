import { T } from "./Todo";
import { todo } from "../../../content/site";

function Screen({ label, withheld, small }: { label: string; withheld?: boolean; small?: boolean }) {
  return (
    <div className="grid h-full w-full place-items-center bg-gradient-to-br from-bg2 to-bg p-3 text-center">
      <div>
        {!small && <p className="label mb-2">{withheld ? "Name withheld" : label}</p>}
        {!small && <T>{todo("add real screenshot")}</T>}
      </div>
    </div>
  );
}

/** Laptop + phone mockup. Screens show a labelled placeholder until real screenshots exist. */
export function DeviceFrame({ label, withheld }: { label: string; withheld?: boolean }) {
  return (
    <div className="relative mx-auto w-full max-w-[40rem] pb-6" role="img" aria-label={`Device mockup placeholder for ${label}`}>
      <div className="rounded-t-xl border border-line bg-bg2 p-2">
        <div className="mb-2 flex gap-1.5 px-1">
          <i className="h-2 w-2 rounded-full bg-line" />
          <i className="h-2 w-2 rounded-full bg-line" />
          <i className="h-2 w-2 rounded-full bg-line" />
        </div>
        <div className="aspect-[16/10] overflow-hidden rounded-md border border-line">
          <Screen label={label} withheld={withheld} />
        </div>
      </div>
      <div className="mx-auto h-2 w-[108%] -translate-x-[3.7%] rounded-b-xl border border-t-0 border-line bg-bg2" />
      <div className="absolute bottom-0 right-3 w-[22%] rounded-2xl border border-line bg-bg p-1 shadow-2xl">
        <div className="aspect-[9/19] overflow-hidden rounded-xl border border-line">
          <Screen label={label} withheld={withheld} small />
        </div>
      </div>
    </div>
  );
}
