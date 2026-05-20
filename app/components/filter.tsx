"use client";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React from "react";

export default function Filter() {
  const router = useRouter();
  const pathName = usePathname();
  const searchParams = useSearchParams();

  const currentCategory = searchParams.get("category") || "all";

  function handleFilter(filter: string) {
    const params = new URLSearchParams(searchParams);
    params.set("category", filter);
    router.replace(`${pathName}?${params.toString()}`);
  }

  const baseBtnStyle =
    "capitalize text-sm md:text-base font-semibold tracking-wide px-6 py-2.5 rounded-full transition-all duration-300";
  const activeBtnStyle = "bg-[#1a2332] text-white shadow-md scale-105"; 
  const inactiveBtnStyle =
    "text-slate-400 hover:text-[#d84000] hover:bg-slate-800/80"; 

  const categories = ["all", "shooter", "mmorpg", "strategy", "action", "racing", "sports"];

  return (
    <div className="flex flex-wrap items-center justify-center gap-2 bg-[#0f1624]/60 backdrop-blur-xl border border-slate-700/50 shadow-lg rounded-full p-2 mb-8">
      {categories.map((cat) => (
        <button
          key={cat}
          className={`${baseBtnStyle} ${currentCategory === cat ? activeBtnStyle : inactiveBtnStyle}`}
          onClick={() => handleFilter(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
