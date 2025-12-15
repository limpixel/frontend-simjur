"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

import Logo from "../../assets/Slack.svg";
export default function ButtonSidebar({
  name,
  url,
}: {
  name: string;
  url: string;
}) {
  const pathname = usePathname();
  const isActive = pathname === url;

  return (
    <Link
      href={url}
      className={`flex items-center gap-3 py-3 rounded-md transition-all font-poppins
        ${isActive ? " text-white" : "text-white/50 hover:text-white"}
      `}
    >
      {/* ICON FIXED DAN AUTO FIT */}
      <Image
        src={Logo}
        alt="sidebar icon"
        width={20}
        height={20}
        className={`object-contain`}
      />

      <span className="text-md font-medium">{name}</span>
    </Link>
  );
}
