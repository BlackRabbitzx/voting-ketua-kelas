"use client";

import { useState, useEffect } from "react";
import { useVoting } from "@/hooks/use-voting";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Loader2,
  CheckCircle,
  XCircle,
  FileText,
  AlertCircle,
} from "lucide-react";
import Image from "next/image";

export default function Home() {
  const {
    userData,
    stxBalance,
    connectWallet,
    disconnectWallet,
    handleTambahCalon,
    handleMint,
    handleVote,
    handleTetapkanTerpilih,
  } = useVoting();

  // Dummy calon list, ganti dengan fetch dari contract jika sudah ada fungsi readnya
  const [calons, setCalons] = useState<
    {
      id: number;
      nama: string;
      visi: string;
      jumlahSuara: number;
      terpilih: boolean;
    }[]
  >([]);

  // Form state untuk mint
  const [mintJumlah, setMintJumlah] = useState(1);
  const [mintTo, setMintTo] = useState("");

  // Form state untuk tambah calon
  const [calonNama, setCalonNama] = useState("");
  const [calonVisi, setCalonVisi] = useState("");
  const [calonDurasi, setCalonDurasi] = useState(100); // contoh durasi block

  // Dummy load calons - sebaiknya ganti dengan fungsi real dari contract
  useEffect(() => {
    // contoh data statis
    setCalons([
      { id: 1, nama: "Budi", visi: "Membawa perubahan", jumlahSuara: 10, terpilih: false },
      { id: 2, nama: "Sari", visi: "Mempererat persatuan", jumlahSuara: 8, terpilih: false },
    ]);
  }, []);

  // Handle form submit mint
  const onSubmitMint = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userData) {
      alert("Connect wallet first");
      return;
    }
    if (mintJumlah <= 0) {
      alert("Jumlah token harus lebih besar dari 0");
      return;
    }
    if (!mintTo.trim()) {
      alert("Alamat tujuan harus diisi");
      return;
    }
    await handleMint(mintJumlah, mintTo.trim());
  };

  // Handle form submit tambah calon
  const onSubmitTambahCalon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userData) {
      alert("Connect wallet first");
      return;
    }
    if (!calonNama.trim() || !calonVisi.trim()) {
      alert("Nama dan visi calon harus diisi");
      return;
    }
    if (calonDurasi <= 0) {
      alert("Durasi harus lebih dari 0");
      return;
    }
    await handleTambahCalon(calonNama.trim(), calonVisi.trim(), calonDurasi);
  };

  return (
    <div className="container mx-auto px-10 md:px-40 py-8">
      {/* Header */}
      <div className="text-center space-y-4 mb-12">
        <div className="flex justify-center">
          <Image
            src={"/pemiluchain.png"}
            alt="logo"
            width={150}
            height={150}
            className="object-cover"
          />
        </div>

        <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
          Voting Ketua Kelas
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Ikuti pemilihan ketua kelas dengan suara digital yang terdesentralisasi.
        </p>

        {!userData ? (
          <Button
            className="mt-4 bg-gradient-to-r from-orange-500 to-red-500"
            onClick={connectWallet}
          >
            Connect Wallet
          </Button>
        ) : (
          <div className="mt-4 space-y-2">
            {/* {userData && (
              <pre className="bg-gray-100 p-4 rounded max-w-lg mx-auto my-4 overflow-auto text-sm">
                {JSON.stringify(userData, null, 2)}
              </pre>
            )} */}
            <p>
              Connected as <b>{userData.profile.stxAddress.testnet}</b> —{" "}
              <span>Balance: {stxBalance} STX</span>
            </p>
            <Button
              className="bg-gray-600 hover:bg-gray-700"
              onClick={disconnectWallet}
            >
              Disconnect Wallet
            </Button>
          </div>
        )}
      </div>

      {/* Mint Form */}
      {userData && (
        <div>
          <Button
            size="sm"
            className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer"
            onClick={() =>
              handleMint(1, userData.profile.stxAddress.testnet)
            }
          >
            Mint
          </Button>
          <form onSubmit={onSubmitMint} className="flex flex-col gap-3 max-w-md mb-10">
            <h2 className="text-xl font-semibold">Mint Token Suara</h2>
            <input
              type="number"
              min={1}
              value={mintJumlah}
              onChange={(e) => setMintJumlah(Number(e.target.value))}
              className="border p-2 rounded"
              placeholder="Jumlah token"
            />
            <input
              type="text"
              value={mintTo}
              onChange={(e) => setMintTo(e.target.value)}
              className="border p-2 rounded"
              placeholder="Alamat tujuan (principal)"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-gradient-to-r from-green-400 to-green-600 hover:from-green-500 hover:to-green-700 text-white rounded shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer"
            >
              Mint
            </button>
          </form>
        </div>
      )}

      {/* Tambah Calon Form */}
      {userData && (
        <form onSubmit={onSubmitTambahCalon} className="flex flex-col gap-3 max-w-md mb-10">
          <h2 className="text-xl font-semibold">Tambah Calon Ketua Kelas</h2>
          <input
            type="text"
            value={calonNama}
            onChange={(e) => setCalonNama(e.target.value)}
            className="border p-2 rounded"
            placeholder="Nama calon"
            maxLength={64}
          />
          <textarea
            value={calonVisi}
            onChange={(e) => setCalonVisi(e.target.value)}
            className="border p-2 rounded"
            placeholder="Visi calon"
            maxLength={256}
            rows={3}
          />
          <input
            type="number"
            min={1}
            value={calonDurasi}
            onChange={(e) => setCalonDurasi(Number(e.target.value))}
            className="border p-2 rounded"
            placeholder="Durasi voting (block)"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white rounded shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer"
          >
            Tambah Calon
          </button>
        </form>
      )}

      {/* List Calons */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {calons.length === 0 && (
          <div className="text-center py-12 col-span-full">
            <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Belum ada calon</h3>
            <p className="text-muted-foreground">
              Silakan tambahkan calon ketua kelas terlebih dahulu.
            </p>
          </div>
        )}

        {calons.map((calon) => (
          <Card
            key={calon.id}
            className="shadow-lg hover:shadow-xl transition-shadow duration-200"
          >
            <CardHeader>
              <CardTitle className="flex justify-between items-center">
                {calon.nama}
                {calon.terpilih && (
                  <Badge className="bg-green-100 text-green-800">Terpilih</Badge>
                )}
              </CardTitle>
              <CardDescription>{calon.visi}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-lg font-semibold mb-2">
                Jumlah Suara: {calon.jumlahSuara}
              </p>
              <div className="flex gap-3">
                <Button
                  className="bg-gradient-to-r from-green-600 to-green-700"
                  onClick={() => handleVote(calon.id)}
                >
                  Vote
                </Button>
                <Button
                  className="bg-gradient-to-r from-purple-600 to-pink-700"
                  onClick={() => handleTetapkanTerpilih(calon.id)}
                >
                  Tetapkan Terpilih
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}