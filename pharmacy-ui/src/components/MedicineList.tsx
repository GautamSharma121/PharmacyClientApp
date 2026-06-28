import React from 'react';
import type { MedicineGridData } from '../types/medicine';

interface MedicineListProps {
    medicines: MedicineGridData[];
    searchTerm: string;
    onSearchChange: (value: string) => void;
}

const MedicineList = ({ medicines, searchTerm, onSearchChange }: MedicineListProps) => {

   const getStyle = (expiryDate: string, quantity: number) => {
    const today = new Date();
    const expiry = new Date(expiryDate);
    const diffDays = (expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24);

    if (diffDays < 30) {
        return { backgroundColor: "#fecaca", color: "#7f1d1d" };
    }

    if (quantity < 10) {
        return { backgroundColor: "#fef9c3", color: "#854d0e" };
    }

    return {};
};

    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                <h3 className="text-xl font-bold text-gray-800">Medicines Inventory</h3>

                <div className="w-full md:w-72">
                    <input
                        type="text"
                        placeholder="Search by medicine name..."
                        value={searchTerm}
                        onChange={(e) => onSearchChange(e.target.value)}
                        className="w-full rounded-md border-gray-300 shadow-sm p-2 border focus:ring-blue-500 focus:border-blue-500"
                    />
                </div>
            </div>

            <div className="overflow-x-auto border rounded-lg">
                <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
                    <thead className="bg-gray-100 font-semibold text-gray-700 uppercase tracking-wider">
                        <tr>
                            <th className="p-3">Full Name</th>
                            <th className="p-3">Brand</th>
                            <th className="p-3">Expiry Date</th>
                            <th className="p-3">Quantity</th>
                            <th className="p-3">Price</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {medicines.length === 0 ? (
                            <tr>
                                <td colSpan={5} className="p-4 text-center text-gray-500">No matching medicines found.</td>
                            </tr>
                        ) : (
                            medicines.map((med, index) => {
                                const rowStyle = getStyle(med.expiryDate, med.quantity);

                                return (
                                    <tr key={index} style={rowStyle}>
                                        <td className="p-3 border-b">{med.fullName}</td>
                                        <td className="p-3 border-b">{med.brand}</td>
                                        <td className="p-3 border-b">
                                            {new Date(med.expiryDate).toLocaleDateString()}
                                        </td>
                                        <td className="p-3 border-b">{med.quantity}</td>
                                        <td className="p-3 border-b">
                                            ${Number(med.price).toFixed(2)}
                                        </td>
                                    </tr>
                                );
                            })
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default MedicineList;
