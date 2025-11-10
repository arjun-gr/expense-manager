"use client";

import { Bank } from "@/components/Bank";
import { Categories } from "@/components/Categories";
import { ExpenseManagerDashboard } from "@/components/ExpenseManagerDashboard";
import { Expenses } from "@/components/Expenses";
import { SideBar } from "@/components/Sidebar";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Home() {
  const [activeComponent, setActiveComponent] = useState("dashboard");
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const cookieToken = document.cookie
      .split("; ")
      .find((row) => row.startsWith("token="))
      ?.split("=")[1];

    if (!cookieToken) {
      router.push("/login");
      return;
    }

    // defer setState to avoid calling setState synchronously within the effect
    const t = setTimeout(() => {
      setIsCheckingAuth(false); // allow rendering
    }, 0);

    return () => clearTimeout(t);
  }, [router]);

  if (isCheckingAuth) {
    return null;
  }

  return (
    <div className="flex min-h-screen bg-gray-900">
      {/* sidebar */}
      <SideBar
        setActiveComponent={setActiveComponent}
        activeComponent={activeComponent}
      />
      {/* main content */}
      <main className="p-4 text-white w-full">
        <h1 className="text-5xl pb-5">Welcome to Expense Manager</h1>
        {activeComponent === "dashboard" && <ExpenseManagerDashboard />}
        {activeComponent === "expenses" && <Expenses />}
        {activeComponent === "categories" && <Categories />}
        {activeComponent === "bank" && <Bank />}
      </main>
    </div>
  );
}
