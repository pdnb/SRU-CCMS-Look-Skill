import { AppLogo } from "@/components/layout/AppLogo";
import { appConfig } from "@/config/app";

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="grid min-h-dvh place-items-center bg-[radial-gradient(circle_at_15%_20%,rgba(22,119,255,0.08),transparent_45%),radial-gradient(circle_at_85%_80%,rgba(22,119,255,0.08),transparent_45%)] px-4 py-8">
      <div className="border-line grid w-full max-w-[480px] overflow-hidden rounded-[14px] border bg-white shadow-[0_18px_48px_rgba(0,0,0,0.12)] md:min-h-[620px] md:max-w-[1040px] md:grid-cols-[1.05fr_1fr]">
        <div className="bg-navy flex flex-col justify-between gap-6 px-6 py-5 text-white md:p-8">
          <AppLogo />
          <div className="hidden md:block">
            <div className="max-w-96 text-3xl leading-tight font-bold">{appConfig.nameTh}</div>
            <p className="mt-4 text-[15px] leading-relaxed text-white/85">
              {appConfig.organization}
              <br />
              {appConfig.nameEn}
            </p>
          </div>
          <p className="hidden border-t border-white/15 pt-4 text-[13px] leading-relaxed text-white/65 md:block">
            เข้าระบบเพื่อดูแลเครื่องแม่ข่าย เครือข่าย และบริการไอทีของหน่วยงาน
          </p>
        </div>
        <div className="flex flex-col justify-center px-6 pt-7 pb-6 md:px-11 md:py-10">
          <main className="mx-auto w-full max-w-[380px]">{children}</main>
          <footer className="mt-8 text-center text-xs text-neutral-600">
            {appConfig.name} · {appConfig.organization}
          </footer>
        </div>
      </div>
    </div>
  );
}
