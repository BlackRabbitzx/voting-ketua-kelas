import {
  txTambahCalon,
  txMint,
  txVote,
  txTetapkanTerpilih,
  getBalance,
} from "@/lib/contract";
import { getStxBalance } from "@/lib/stx-utils";
import {
  AppConfig,
  openContractCall,
  showConnect,
  type UserData,
  UserSession,
} from "@stacks/connect";
import { PostConditionMode } from "@stacks/transactions";
import { useEffect, useState } from "react";

const appDetails = {
  name: "Voting Ketua Kelas",
  icon: "https://cryptologos.cc/logos/stacks-stx-logo.png",
};

const appConfig = new AppConfig(["store_write"]);
const userSession = new UserSession({ appConfig });

export function useVoting() {
  const [userData, setUserData] = useState<UserData | null>(null);
  const [stxBalance, setStxBalance] = useState(0);

  function connectWallet() {
    showConnect({
      appDetails,
      onFinish: () => {
        window.location.reload();
      },
      userSession,
    });
  }

  function disconnectWallet() {
    userSession.signUserOut();
    setUserData(null);
  }

  async function refreshBalance(userAddress: string) {
    const balance = await getStxBalance(userAddress);
    setStxBalance(balance);
  }

  async function handleTambahCalon(
    nama: string,
    visi: string,
    durasi: number
  ) {
    if (typeof window === "undefined") return;

    try {
      if (!userData) throw new Error("User not connected");
      const txOptions = txTambahCalon(nama, visi, durasi);
      await openContractCall({
        ...txOptions,
        appDetails,
        userSession,
        onFinish: () => {
          window.alert("Calon berhasil ditambahkan");
        },
        postConditionMode: PostConditionMode.Allow,
      });
    } catch (err: any) {
      console.error(err);
      window.alert(err.message);
    }
  }

  async function handleMint(jumlah: number, to: string) {
    console.log("nyampe bang")
  if (typeof window === "undefined") return;
  if (!to) {
    window.alert("Recipient address required.");
    return;
  }
  if (jumlah <= 0) {
    window.alert("Jumlah token harus lebih besar dari 0.");
    return;
  }

  try {
    if (!userData) throw new Error("User not connected");
    const txOptions = txMint(jumlah, to);
    await openContractCall({
      ...txOptions,
      appDetails,
      userSession, // jangan lupa sertakan userSession
      onFinish: () => {
        window.alert(`Sent mint transaction: ${jumlah} token(s) to ${to}`);
      },
      onCancel: () => {
        window.alert("Mint transaction canceled by user");
      },
      postConditionMode: PostConditionMode.Allow,
    });
  } catch (err) {
    console.error(err);
    window.alert((err as Error).message);
  }
}


  async function handleVote(calonId: number) {
    if (typeof window === "undefined") return;

    try {
      if (!userData) throw new Error("User not connected");
      const txOptions = txVote(calonId);
      await openContractCall({
        ...txOptions,
        appDetails,
        userSession,
        onFinish: () => {
          window.alert("Voting berhasil dikirim");
        },
        postConditionMode: PostConditionMode.Allow,
      });
    } catch (err: any) {
      console.error(err);
      window.alert(err.message);
    }
  }

  async function handleTetapkanTerpilih(calonId: number) {
    if (typeof window === "undefined") return;

    try {
      if (!userData) throw new Error("User not connected");
      const txOptions = txTetapkanTerpilih(calonId);
      await openContractCall({
        ...txOptions,
        appDetails,
        userSession,
        onFinish: () => {
          window.alert("Calon terpilih berhasil ditetapkan");
        },
        postConditionMode: PostConditionMode.Allow,
      });
    } catch (err: any) {
      console.error(err);
      window.alert(err.message);
    }
  }

  useEffect(() => {
    if (userSession.isSignInPending()) {
      userSession.handlePendingSignIn().then((data) => setUserData(data));
    } else if (userSession.isUserSignedIn()) {
      setUserData(userSession.loadUserData());
    }
  }, []);

  useEffect(() => {
    if (userData) {
      const address = userData.profile.stxAddress.testnet;
      refreshBalance(address);
    }
  }, [userData]);

  return {
    userData,
    stxBalance,
    connectWallet,
    disconnectWallet,
    handleTambahCalon,
    handleMint,
    handleVote,
    handleTetapkanTerpilih,
  };
}