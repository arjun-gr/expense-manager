export function ExpenseManagerDashboard() {
    return (
        <div className="mt-10">
            <h2 className="text-3xl font-semibold mb-4">Dashboard</h2>
            {/* Add your dashboard content here */}
            {/* Todays expense, total amount, past month expense cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-green-100 p-4 rounded shadow">
                    <h3 className="text-xl font-semibold mb-2 text-gray-500">Todays Expense</h3>
                    <p className="text-2xl font-bold text-gray-700">$50.00</p>
                    {/* Add your today's expense content here */}
                </div>
                <div className="bg-blue-100 p-4 rounded shadow">
                    <h3 className="text-xl font-semibold mb-2 text-gray-500">Total Amount</h3>
                    <p className="text-2xl font-bold text-gray-700">$500.00</p>
                    {/* Add your total amount content here */}
                </div>
                <div className="bg-yellow-100 p-4 rounded shadow">
                    <h3 className="text-xl font-semibold mb-2 text-gray-500">Past Month Expense</h3>
                    <p className="text-2xl font-bold text-gray-700">$1,200.00</p>
                    {/* Add your past month expense content here */}
                </div>
            </div>
        </div>
    )
}