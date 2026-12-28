import Link from "next/link";
import type { ReactNode } from "react";

interface PageHeaderProps {
  title: string;
  description?: string | undefined;
  actions?: ReactNode;
  /** The page this one belongs to. */
  parent?: { href: string; label: string } | undefined;
}

export function PageHeader({ title, description, actions, parent }: PageHeaderProps) {
  return (
    <>
      <nav aria-label="ตำแหน่งในระบบ" className="mb-4 text-sm text-neutral-600">
        {[{ href: "/", label: "หน้าแรก" }, ...(parent ? [parent] : [])].map(({ href, label }) => (
          <span key={href}>
            <Link href={href} className="hover:text-primary text-neutral-600 hover:underline">
              {label}
            </Link>
            <span className="mx-2" aria-hidden>
              /
            </span>
          </span>
        ))}
        <span aria-current="page" className="text-black/88">
          {title}
        </span>
      </nav>
      <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-[19px] leading-snug font-semibold md:text-[22px]">{title}</h1>
          {description && <p className="mt-1 text-sm text-neutral-600">{description}</p>}
        </div>
        {actions}
      </div>
    </>
  );
}
