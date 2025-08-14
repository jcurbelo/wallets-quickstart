"use client";

import { useState } from "react";
import { useWallet } from "@crossmint/client-sdk-react-ui";
import { cn } from "@/lib/utils";

export function DelegatedSigner() {
  const { wallet } = useWallet();
  const [signerAddress, setSignerAddress] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  async function handleAddDelegatedSigner() {
    if (!wallet) {
      alert("Wallet not connected");
      return;
    }

    if (!signerAddress || signerAddress.trim() === "") {
      alert("Please enter a valid Solana wallet address");
      return;
    }

    try {
      setIsLoading(true);
      setSuccessMessage(null);

      // Call the addDelegatedSigner method from the wallet SDK
      await wallet.addDelegatedSigner({ signer: signerAddress });

      setSuccessMessage(
        `Successfully added delegated signer: ${signerAddress.slice(
          0,
          6
        )}...${signerAddress.slice(-6)}`
      );
      setSignerAddress(""); // Clear the input after success

      // Clear success message after 5 seconds
      setTimeout(() => {
        setSuccessMessage(null);
      }, 5000);
    } catch (err) {
      console.error("Failed to add delegated signer:", err);
      alert(`Failed to add delegated signer: ${err}`);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h3 className="text-lg font-semibold mb-1">
          Register delegated signer
        </h3>
        <p className="text-sm text-gray-500">
          Add a Solana wallet as a delegated signer for this wallet
        </p>
      </div>

      {/* Signer Address Input */}
      <div className="flex flex-col gap-2">
        <label
          htmlFor="signer-address"
          className="text-sm font-medium text-gray-700"
        >
          Solana wallet address
        </label>
        <input
          id="signer-address"
          type="text"
          value={signerAddress}
          className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="Enter Solana wallet address"
          onChange={(e) => setSignerAddress(e.target.value)}
          disabled={isLoading}
        />
        <p className="text-xs text-gray-500">
          The delegated signer will be able to sign transactions on behalf of
          this wallet
        </p>
      </div>

      {/* Add Signer Button */}
      <button
        type="button"
        className={cn(
          "w-full py-3 px-4 rounded-full text-sm font-medium transition-colors",
          isLoading || !signerAddress.trim()
            ? "bg-gray-300 text-gray-500 cursor-not-allowed"
            : "bg-gray-900 text-white hover:bg-gray-800"
        )}
        onClick={handleAddDelegatedSigner}
        disabled={isLoading || !signerAddress.trim()}
      >
        {isLoading ? "Adding signer..." : "Add delegated signer"}
      </button>

      {/* Success Message */}
      {successMessage && !isLoading && (
        <div className="p-3 bg-green-50 border border-green-200 rounded-md">
          <p className="text-sm text-green-700 text-center">{successMessage}</p>
        </div>
      )}
    </div>
  );
}
