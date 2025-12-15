import Image from "next/image";

import Logo from "./assets/LogoName.svg";
import Illustration from "./assets/Illustration.svg";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <div className="w-full h-screen bg-white overflow-hidden shadow-2xl flex">
        
        {/* LEFT AREA */}
        <div className="w-1/2 p-2 flex flex-col">
          {/* Logo + Text */}
          <div className="flex items-center space-x-[-0.5rem] mb-16">
            <Image alt="ini logo" src={Logo} width={80} height={90} />
            <h1 className="text-2xl text-[#285B49] font-orbitron font-black tracking-[0.5rem] leading-tight">
              SIMJUR
            </h1>
          </div>

          {/* Illustration */}
          <div className="flex items-center justify-center mt-8">
            <Image alt="ini logo" src={Illustration} width={400} height={500} />
          </div>
        </div>


        {/* RIGHT AREA */}
        <div className="w-1/2 pt-4 relative flex items-center justify-center">
          {/* Wave Background */}
          <div className="absolute inset-0 bg-gradient clip-wave"></div>

          <div className="relative z-10 text-white px-2 py-14 w-full flex flex-col h-full">
            <div className="pl-40">
              <h1 className="text-7xl pt-20 leading-tight bebas-neue">
                SELAMAT DATANG DI —
                <br /> PORTAL SIMJUR
              </h1>

              <p className="text-xl text-gray-200 tracking-wider font-light">
                Pengajuan & Laporan Kegiatan{" "}
                <span className="font-semibold">Jurusan</span>
              </p>
            </div>

            <div className="mt-16 ml-40 space-y-11">
              <input
                className="w-3/4 py-3 px-6 rounded-full bg-white text-gray-700 placeholder-gray-500 focus:outline-none"
                placeholder="NIM / Email"
              />
              <input
                type="password"
                className="w-3/4 py-3 px-6 rounded-full bg-white text-gray-700 placeholder-gray-500 focus:outline-none"
                placeholder="Password"
              />
              <div className="mr-32 flex justify-center">
                <button className="w-52 py-3 text-xl rounded-full bg-white text-gray-900 font-semibold hover:bg-gray-200 transition">
                  Login
                </button>
              </div>
            </div>

            <p className="absolute bottom-5 right-10 text-sm text-gray-200 font-semibold">
              © 2025 SIMJUR
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
