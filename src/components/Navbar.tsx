"use client";

import Link from "next/link";
import { SITE, NAV_LINKS } from "../constants/site";

export default function Navbar() {
  return (
    <nav className="bg-gray-950 text-white px-8 py-6 flex justify-between items-center">
      <h1 className="text-2xl font-bold tracking-wide">
        {SITE.name}
      </h1>

      <div className="space-x-8 text-lg">
        {NAV_LINKS.map((link) => (
          <Link key={link.name} href={link.href}>
            {link.name}
          </Link>
        ))}
      </div>
    </nav>
  );
}