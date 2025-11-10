"use client";
import { useEffect, useState } from "react";
import Skeleton from "./Skeleton";
import { Modal } from "./Modal";
import { BankForm } from "./BankForm";

export function Bank() {
  const [showModal, setShowModal] = useState(false);
  const [banks, setBanks] = useState<any[]>([]);

  async function fetchBanks() {
    const cookieToken = document.cookie
      .split("; ")
      .find((row) => row.startsWith("token="))
      ?.split("=")[1];

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/banks`, {
        headers: {
          Authorization: `Bearer ${cookieToken}`,
        },
      });

      const data = await res.json();
      if (data.success) {
        const updatedBanks = data.data;
        setBanks(updatedBanks);
      }
    } catch (error) {
      console.error('Failed to fetch banks:', error);
    }
  }

  useEffect(() => {
    const loadBanks = async () => {
      await fetchBanks();
    };
    loadBanks();
  }, []);

  return (
    <div className="text-white">
      <Skeleton className="w-full h-48 mb-6" />
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-semibold">Your Banks</h2>
        <button
          className="bg-green-600 px-4 py-2 rounded hover:bg-green-700 font-medium"
          onClick={() => setShowModal(true)}
        >
          + Add Bank
        </button>
      </div>

      {/* Bank list */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {banks.length === 0 ? (
          <div className="col-span-full text-neutral-400 text-center py-10 border border-neutral-800 rounded-lg">
            No banks added yet.
          </div>
        ) : (
          banks.map((bank) => (
            <div
              key={bank.id}
              className="border border-neutral-800 bg-neutral-900/60 p-4 rounded-lg hover:bg-neutral-900 transition-all shadow-md"
            >
              <h3 className="text-lg font-semibold text-white">{bank.name}</h3>
              <p className="text-green-400 text-xl font-bold mt-2">
                ₹ {bank.amount.toLocaleString()}
              </p>
            </div>
          ))
        )}
      </div>

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Add Bank"
      >
        <BankForm setBanks={setBanks}/>
      </Modal>
    </div>
  );
}
