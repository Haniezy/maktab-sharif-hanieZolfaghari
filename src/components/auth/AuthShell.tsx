import type { ReactNode } from "react";
import Link from "next/link";

type AuthShellProps = {
  title: string;
  subtitle: string;
  badge: string;
  children: ReactNode;
  footerText: string;
  footerLinkText: string;
  footerHref: string;
  sideTitle: string;
  sideDescription: string;
  sideButtonText: string;
  sideButtonHref: string;
};

export default function AuthShell({
  title,
  subtitle,
  badge,
  children,
  footerText,
  footerLinkText,
  footerHref,
  sideTitle,
  sideDescription,
  sideButtonText,
  sideButtonHref,
}: AuthShellProps) {
  return (
    <main className="page-shell flex min-h-screen items-center justify-center">
      <div className="section-shell py-8">
        <div
          className="mx-auto grid max-w-6xl overflow-hidden rounded-[40px] border border-border bg-card shadow-[0_24px_80px_rgba(16,24,40,0.10)] lg:grid-cols-[0.95fr_1.05fr]"
          dir="rtl"
        >
          <div className="relative hidden min-h-[720px] overflow-hidden lg:flex">
            <div className="absolute inset-0 bg-[linear-gradient(145deg,#65bf88_0%,#4ea674_40%,#377e57_100%)]" />
            <div className="absolute right-[-60px] top-[-20px] h-64 w-64 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute bottom-[-60px] left-[-20px] h-72 w-72 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute inset-x-0 top-0 h-px bg-white/40" />

            <div className="relative z-10 flex w-full flex-col justify-between p-10 text-white">
              <div>
                <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium backdrop-blur-md">
                  <span className="inline-block h-2 w-2 rounded-full bg-white" />
                  Costumi
                </div>

                <h2 className="mb-5 max-w-md text-4xl font-bold leading-[1.25]">
                  {sideTitle}
                </h2>

                <p className="max-w-md text-sm leading-8 text-white/85">
                  {sideDescription}
                </p>
              </div>

              <div className="space-y-5">
                <div className="rounded-[32px] border border-white/15 bg-white/10 p-6 backdrop-blur-md">
                  <p className="mb-4 text-sm leading-7 text-white/90">
                    یک تجربه خرید مدرن، یکدست و شیک؛ از جستجو تا انتخاب و پرداخت.
                  </p>

                  <div className="grid grid-cols-3 gap-3">
                    <div className="rounded-2xl bg-white/10 px-3 py-3 text-center text-xs">
                      سریع
                    </div>
                    <div className="rounded-2xl bg-white/10 px-3 py-3 text-center text-xs">
                      امن
                    </div>
                    <div className="rounded-2xl bg-white/10 px-3 py-3 text-center text-xs">
                      راحت
                    </div>
                  </div>
                </div>

                <Link
                  href={sideButtonHref}
                  className="inline-flex items-center justify-center rounded-2xl bg-white px-6 py-3 text-sm font-semibold text-[#2f6f49] transition hover:opacity-90"
                >
                  {sideButtonText}
                </Link>
              </div>
            </div>
          </div>

          <div className="relative bg-card p-6 md:p-8 lg:p-12">
            <div className="absolute inset-x-0 top-0 h-24 bg-[linear-gradient(180deg,rgba(78,166,116,0.07)_0%,rgba(255,255,255,0)_100%)]" />

            <div className="relative mx-auto max-w-xl">
              <div className="mb-8 text-center lg:text-right">
                <div className="mb-4 inline-flex rounded-full bg-primary/10 px-4 py-2 text-xs font-medium text-primary">
                  {badge}
                </div>

                <h1 className="mb-3 text-3xl font-bold text-foreground md:text-4xl">
                  {title}
                </h1>

                <p className="section-subtitle max-w-lg lg:max-w-none">
                  {subtitle}
                </p>
              </div>

              <div className="rounded-[28px] border border-border/80 bg-white p-5 shadow-[0_10px_30px_rgba(16,24,40,0.04)] md:p-6">
                {children}
              </div>

              <div className="mt-6 text-center lg:text-right">
                <p className="mb-2 text-sm text-muted-foreground">
                  {footerText}
                </p>

                <Link
                  href={footerHref}
                  className="text-sm font-semibold text-primary transition hover:opacity-80"
                >
                  {footerLinkText}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}