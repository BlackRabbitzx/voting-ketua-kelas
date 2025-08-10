import { STACKS_TESTNET } from "@stacks/network";
import {
  cvToValue,
  fetchCallReadOnlyFunction,
  uintCV,
  stringAsciiCV,
  principalCV,
} from "@stacks/transactions";

const CONTRACT_ADDRESS = "ST14KJZS8BBYDV72YKCAVXX8WHNS1A2JA7ZGE6QE8";
const CONTRACT_NAME = "voting-ketua-kelas";

// ==========================
// Types
// ==========================

export type Calon = {
  id: number;
  nama: string;
  visi: string;
  endBlock: number;
  jumlahSuara: number;
  terpilih: boolean;
};

// ==========================
// Read-Only Calls
// ==========================

export async function getTotalCalon() {
  const result = await fetchCallReadOnlyFunction({
    contractAddress: CONTRACT_ADDRESS,
    contractName: CONTRACT_NAME,
    functionName: "get-total-calon",
    functionArgs: [],
    senderAddress: CONTRACT_ADDRESS,
    network: STACKS_TESTNET,
  });

  return parseInt(cvToValue(result));
}

export async function getCalon(calonId: number): Promise<Calon | null> {
  const result = await fetchCallReadOnlyFunction({
    contractAddress: CONTRACT_ADDRESS,
    contractName: CONTRACT_NAME,
    functionName: "get-calon",
    functionArgs: [uintCV(calonId)],
    senderAddress: CONTRACT_ADDRESS,
    network: STACKS_TESTNET,
  });

  if (result.type === "none") return null;

  if (result.type === "tuple") {
    const tuple = result.value;
    return {
      id: calonId,
      nama: cvToValue(tuple.nama),
      visi: cvToValue(tuple.visi),
      endBlock: parseInt(cvToValue(tuple["end-block"])),
      jumlahSuara: parseInt(cvToValue(tuple["jumlah-suara"])),
      terpilih: cvToValue(tuple.terpilih),
    };
  }

  return null;
}

export async function getSuaraUser(
  calonId: number,
  pemilih: string
): Promise<boolean> {
  const result = await fetchCallReadOnlyFunction({
    contractAddress: CONTRACT_ADDRESS,
    contractName: CONTRACT_NAME,
    functionName: "get-suara-user",
    functionArgs: [uintCV(calonId), principalCV(pemilih)],
    senderAddress: CONTRACT_ADDRESS,
    network: STACKS_TESTNET,
  });

  return result.type !== "none";
}

export async function getBalance(user: string) {
  const result = await fetchCallReadOnlyFunction({
    contractAddress: CONTRACT_ADDRESS,
    contractName: CONTRACT_NAME,
    functionName: "get-balance",
    functionArgs: [principalCV(user)],
    senderAddress: CONTRACT_ADDRESS,
    network: STACKS_TESTNET,
  });

  return parseInt(cvToValue(result));
}

export async function getTotalSupply() {
  const result = await fetchCallReadOnlyFunction({
    contractAddress: CONTRACT_ADDRESS,
    contractName: CONTRACT_NAME,
    functionName: "get-total-supply",
    functionArgs: [],
    senderAddress: CONTRACT_ADDRESS,
    network: STACKS_TESTNET,
  });

  return parseInt(cvToValue(result));
}

// ==========================
// Transaction Functions
// ==========================

export function txTambahCalon(
  nama: string,
  visi: string,
  durasi: number
) {
  return {
    contractAddress: CONTRACT_ADDRESS,
    contractName: CONTRACT_NAME,
    functionName: "tambah-calon",
    functionArgs: [stringAsciiCV(nama), stringAsciiCV(visi), uintCV(durasi)],
  };
}

export function txMint(jumlah: number, to: string) {
  return {
    contractAddress: CONTRACT_ADDRESS,
    contractName: CONTRACT_NAME,
    functionName: "mint",
    functionArgs: [uintCV(jumlah), principalCV(to)],
  };
}

export function txVote(calonId: number) {
  return {
    contractAddress: CONTRACT_ADDRESS,
    contractName: CONTRACT_NAME,
    functionName: "vote",
    functionArgs: [uintCV(calonId)],
  };
}

export function txTetapkanTerpilih(calonId: number) {
  return {
    contractAddress: CONTRACT_ADDRESS,
    contractName: CONTRACT_NAME,
    functionName: "tetapkan-terpilih",
    functionArgs: [uintCV(calonId)],
  };
}