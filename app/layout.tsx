import type { Metadata } from "next";
import { Bebas_Neue, Poppins } from "next/font/google";
import "./globals.css";

const bebasNue = Bebas_Neue({
  variable: "--font-bebas-nue",
  subsets: ["latin"],
  weight: "400",
});

const poppins = Poppins({
  variable : "--font-poppins",
  subsets : ['latin'],  
  weight : ['300','400','500','600','700'],
});

export const metadata: Metadata = {
  title: "Aplikasi SIMJUR",
  description: "Portal Pengajuan & Laporan Kegiatan Jurusan",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html>
      <body className={`${bebasNue.className}  ${poppins.className} ${bebasNue.variable}`}>
        {children}
      </body>
    </html>
  );
}
