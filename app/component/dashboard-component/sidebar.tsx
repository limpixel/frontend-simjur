"use client";

import React from "react";
import Image from "next/image";
import Logo from "./assets/LogoName.svg";
import LogoWhite from "../../assets/LogoWhite.svg";
import Illustration from "./assets/Illustration.svg";
import ButtonSidebar from "./buttonSidebar";

import "../../globals.css";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-sidebar shadow-md p-6">
      <div className="text-3xl orbitron flex items-center orbitron tracking-widest text-white mb-8">
        <Image src={LogoWhite} width={50} height={50} alt="logo"/>
        SIMJUR
      </div>

      <nav className="space-y-4">
        <ButtonSidebar name="Dashboard" url="/dashboard" />
        
        <ButtonSidebar name="Pengajuan TOR" url="/dashboard/pengajuan_tor" />
        <ButtonSidebar name="Pengajuan LPJ" url="/dashboard/pengajuan_lpj" />
        <ButtonSidebar name="Template Dashboard" url="/dashboard/template_document" />
      </nav>
    </aside>
  );
}
