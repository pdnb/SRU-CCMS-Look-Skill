import { appConfig } from "@/config/app";

/** `onPrimary` inverts the mark, which would vanish on the blue title bar. */
export function AppLogo({ onPrimary = false }: { onPrimary?: boolean }) {
  return (
    <span className="flex items-center gap-2.5 whitespace-nowrap text-white">
      <span
        aria-hidden
        className={`flex size-9 shrink-0 items-center justify-center rounded-lg text-sm font-bold ${
          onPrimary ? "text-primary bg-white" : "bg-primary text-white"
        }`}
      >
        IM
      </span>
      <span className="flex flex-col leading-tight">
        <strong className="text-[15px] font-semibold">{appConfig.name}</strong>
        <span className="text-xs text-white/85">{appConfig.unit}</span>
      </span>
    </span>
  );
}
