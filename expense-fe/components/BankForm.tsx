import React, { useState } from "react";


export function BankForm({setBanks}: {setBanks: React.Dispatch<React.SetStateAction<any[]>>}) {
  const [bankDetails, setBankDetails] = useState({ name: "", amount: "" });
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { id, value } = e.target;
    setBankDetails((prev) => ({ ...prev, [id]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsLoading(true);

    try{
         const cookieToken = document.cookie
        .split("; ")
        .find((row) => row.startsWith("token="))
        ?.split("=")[1];
        console.log(cookieToken)
        const data = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/banks`,
            {
                method:"post",
                headers:{
                    "Content-Type":"application/json",
                    "Authorization": `Bearer ${cookieToken}`
                },
                body:JSON.stringify(bankDetails)
            }
        )
        const res = await data.json();
        if(res.success){
            console.log("res",res)
            setIsLoading(false);
            setBanks((prevBanks) => [...prevBanks, res.data.data]);
            console.log("Bank added successfully")
            setSuccessMessage("Bank added successfully");
        }
    } catch(error){
        setIsLoading(false)
        setSuccessMessage("Something went wrong adding bank.");
        console.log("Something went wrong adding bank")
    }
    finally{
        setIsLoading(false)
    }
    setBankDetails({ name: "", amount: "" });
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="flex flex-col mb-4">
        <label htmlFor="name" className="text-sm mb-1 text-neutral-300">
          Bank
        </label>
        <input
          id="name"
          type="text"
          placeholder="eg. SBI"
          className="border border-neutral-700 p-2 rounded bg-neutral-800 text-white focus:outline-none"
          value={bankDetails.name}
          onChange={handleChange}
        />
      </div>

      <div className="flex flex-col mb-5">
        <label htmlFor="amount" className="text-sm mb-1 text-neutral-300">
          Amount
        </label>
        <input
          id="amount"
          type="text"
          placeholder="eg. 5000"
          className="border border-neutral-700 p-2 rounded bg-neutral-800 text-white focus:outline-none"
          value={bankDetails.amount}
          onChange={handleChange}
        />
      </div>

      <button
        type="submit"
        className={`bg-green-500 w-full p-2 rounded hover:bg-green-600 text-white font-semibold ${isLoading ? "opacity-50 cursor-not-allowed" : ""}`}
      >
        Add
      </button>
        {successMessage && <p className="text-green-400 mt-3">{successMessage}</p>}
    </form>
  );
}
