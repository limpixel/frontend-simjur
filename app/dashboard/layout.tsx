import Header from "../component/dashboard-component/header";
import Sidebar from "../component/dashboard-component/sidebar";
import { Orbitron, Poppins } from "next/font/google";

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  weight: "400",
});

const poppins = Poppins({
  variable : "--font-poppins",
  subsets : ['latin'],  
  weight : ['300','400','500','600','700'],
});

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html>
      <body className={`${poppins.className}`}>
        <div className="min-h-screen bg-gray-100 font-poppins flex">
          {/* SIDEBAR */}
          <Sidebar />

          {/* MAIN CONTENT */}
          <main className="flex-1 p-0 m-0">
            <Header />

            <div className="py-14 px-16">{children}</div>
          </main>
        </div>
      </body>
    </html>
  );
}
