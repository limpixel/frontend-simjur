"use client";

import React from "react";
import DropdownComponent from "./dropdown";

export default function Header() {
    const userName = "M Rangga Fabiano";
    const menuItems = [
       {
         label: "Storefront",
         href: "/storefront",
         imageUrl: "/assets/store.png",
       },
       {
         label: "Warehouse",
         href: "/warehouse",
         imageUrl: "/assets/warehouse.png",
       },
       { label: "Stock", href: "/stock", imageUrl: "/assets/stock.png" },
       {
         label: "Delete",
         onClick: () => alert("Delete"),
         imageUrl: "/assets/delete.png",
       },
    ];
    return (
        <>
            <header className="flex justify-between items-center py-6 px-5 bg-white text-black border-b-[0.5px] border-black">
                <div></div>
                <div>
                    <DropdownComponent name={userName} avatarUrl="https://i.pinimg.com/736x/27/5f/99/275f99923b080b18e7b474ed6155a17f.jpg" items={menuItems}/>
                </div>
            </header>
        </>
    );
}