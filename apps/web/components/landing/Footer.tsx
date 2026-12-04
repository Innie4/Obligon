import Link from "next/link";
import { DashboardLogo } from "@/components/shared/DashboardLogo";

const footerColumns = [
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/#about-us" },
      { label: "Careers", href: "/careers" },
      { label: "Partners", href: "/#partners" },
      { label: "Contact", href: "/support" }
    ]
  },
  {
    title: "Product",
    links: [
      { label: "FuelVista Card", href: "/solutions/fuelvista" },
      { label: "EnergyVista", href: "/solutions/energyvista" },
      { label: "GenVista", href: "/solutions/genvista" },
      { label: "Pricing Plans", href: "/#pricing" }
    ]
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Service", href: "/terms-of-service" },
      { label: "Cookie Policy", href: "/cookie-policy" }
    ]
  }
];

export function Footer() {
  return (
    <footer id="contact" className="border-t border-obligon-border bg-white py-20 text-obligon-navy" data-node-id="2:228">
      <div className="mx-auto w-full max-w-landing min-w-0 px-5 sm:px-8 lg:px-0">
        <div className="grid gap-12 lg:grid-cols-[2fr_1fr_1fr_1fr] lg:gap-12">
          <div>
            <Link className="inline-flex min-h-11 items-center" href="/" aria-label="Obligon LTD home">
              <DashboardLogo width={148} />
            </Link>
            <p className="mt-6 max-w-sm text-base leading-[26px] text-obligon-text">
              Obligon LTD provides fuel management tools for individuals and businesses, with access to approved
              stations and partner services in Nigeria.
            </p>

          </div>

          {footerColumns.map((column) => (
            <div key={column.title}>
              <h3 className="text-[13px] font-semibold text-obligon-green">{column.title}</h3>
              <ul className="mt-6 space-y-4">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link className="text-sm leading-5 text-obligon-text transition hover:text-obligon-green" href={link.href}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 border-t border-obligon-border pt-8 text-center text-[13px] leading-4 text-obligon-text">
          &copy; {new Date().getFullYear()} Obligon LTD. Registered in the Federal Republic of Nigeria. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
