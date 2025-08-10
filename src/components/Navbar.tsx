"use client";

import Link from "next/link";
import { useVoting } from "@/hooks/use-voting";

export default function Navbar() {
  const { userData, connectWallet, disconnectWallet, stxBalance } = useVoting();

  // Konversi microSTX → STX normal (6 desimal)
  const formattedBalance = (stxBalance / 1_000_000).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 6,
  });

  return (
    <nav className="bg-white text-black px-6 py-3 flex justify-between items-center shadow-md">
      {/* Left: Logo / Name */}
      <div className="flex items-center gap-3">
        <span className="text-xl font-bold">Suara Token</span>
        <span className="text-sm text-gray-400 hidden sm:block">
          Voting Ketua Kelas
        </span>
      </div>

      {/* Middle: Links */}
      <div className="hidden sm:flex gap-6">
        <Link href="/" className="hover:text-yellow-400 transition">
          Home
        </Link>
        <Link href="/calon" className="hover:text-yellow-400 transition">
          Calon
        </Link>
        <Link href="/vote" className="hover:text-yellow-400 transition">
          Vote
        </Link>
        <Link href="/hasil" className="hover:text-yellow-400 transition">
          Hasil
        </Link>
      </div>

      {/* Right: Wallet */}
      <div className="flex items-center gap-4">
        {userData ? (
          <>
            <span className="hidden sm:block text-sm font-medium bg-gray-800 px-3 py-1 rounded">
              {formattedBalance} STX
            </span>
            <button
              onClick={disconnectWallet}
              className="bg-red-600 text-white hover:bg-red-700 px-3 py-1 rounded text-sm"
            >
              Disconnect
            </button>
          </>
        ) : (
          <button
            onClick={connectWallet}
            className="bg-green-500 text-white hover:bg-green-700 px-3 py-1 rounded text-sm"
          >
            Connect Wallet
          </button>
        )}
      </div>
    </nav>
  );
}