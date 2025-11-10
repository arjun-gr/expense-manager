import { useRouter } from "next/navigation";

export function SideBar({setActiveComponent, activeComponent}: {setActiveComponent: (component:string) => void, activeComponent: string}) {
    const router = useRouter();

    const handleLogout = () => {
        document.cookie = "token=; path=/; max-age=0";
        router.push("/login")
    }
    return (
        <aside className="w-64 h-screen bg-gray-800 text-white p-4">
            <h2 className="text-2xl font-bold mb-6">Expense Manager</h2>
            <nav className="flex flex-col ">
                <ul className="space-y-4">
                    <li>    
                        <p className={`block hover:bg-gray-700 p-2 rounded ${activeComponent === "dashboard" ? "bg-gray-700" : ""}`} onClick={() => setActiveComponent("dashboard")}>Home</p>
                    </li>
                    <li>
                        <p className={`block hover:bg-gray-700 p-2 rounded ${activeComponent === "expenses" ? "bg-gray-700" : ""}`} onClick={() => setActiveComponent("expenses")}>Expenses</p>
                    </li>
                    <li>
                        <p className={`block hover:bg-gray-700 p-2 rounded ${activeComponent === "categories" ? "bg-gray-700" : ""}`} onClick={() => setActiveComponent("categories")}>Categories</p>
                    </li>
                    <li>
                        <p className={`block hover:bg-gray-700 p-2 rounded ${activeComponent === "bank" ? "bg-gray-700" : ""}`} onClick={() => setActiveComponent("bank")}>Bank</p>
                    </li>
                </ul>
                    <button onClick={handleLogout} className="bg-red-400 p-2 text-white rounded hover:bg-red-600 mt-40">Logout</button>
            </nav>
        </aside>
    )
}