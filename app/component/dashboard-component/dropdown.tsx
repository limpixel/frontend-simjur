"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";

type MenuItem = { label: string; href?: string; onClick?: () => void; imageUrl?: string };

export type DropdownProps = {
  name?: string;
  items: MenuItem[];
  triggerLabel?: string;
  align?: "left" | "right";
  avatarUrl?: string; // URL avatar untuk trigger
};


export default function DropdownComponent({
  name = "User",
  items,
  triggerLabel = "Menu",
  align = "right",
  avatarUrl,
}: DropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (!ref.current) return;
      if (!ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);
  return (
    <div ref={ref} className="relative inline-block text-left">
      <button
        onClick={() => setOpen((v) => !v)}
        type="button"
        className="inline-flex items-center justify-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
        aria-haspopup="true"
        aria-expanded={open}
      >
        {avatarUrl && (
          <img
            src={avatarUrl}
            alt="avatar"
            width={20}
            height={20}
            className="mr-2 rounded-full"
          />
        )}
        {name}
        <svg className="ml-2 h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06 0L10 10.92l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.23 8.27a.75.75 0 010-1.06z" clipRule="evenodd" />
        </svg>
      </button>
      {open && (
        <div
          role="menu"
          aria-label="User Menu"
          className={`absolute z-10 mt-2 w-48 rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 ${align === "right" ? "right-0" : "left-0"}`}
        >
          <div className="py-1" role="none">
            {items.map((item, idx) =>
              item.href ? (
                <Link key={idx} href={item.href} className="flex items-center gap-2 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" role="menuitem">
                  {item.imageUrl && (
                    <img src={item.imageUrl} alt="" width={16} height={16} className="rounded" />
                  )}
                  <span>{item.label}</span>
                </Link>
              ) : (
                <button
                  key={idx}
                  onClick={() => {
                    item.onClick?.();
                    setOpen(false);
                  }}
                  className="flex items-center gap-2 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  role="menuitem"
                >
                  {item.imageUrl && (
                    <img src={item.imageUrl} alt="" width={16} height={16} className="rounded" />
                  )}
                  <span className="text-left">{item.label}</span>
                </button>
              )
            )}
          </div>
        </div>
      )}
    </div>
  );
}