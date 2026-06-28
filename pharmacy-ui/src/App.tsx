import React, { useState, useEffect } from 'react';
import MedicineList from './components/MedicineList';
import { medicineService } from './services/MedicineService';
import type { MedicineGridData, CreateMedicineDto } from './types/medicine';
import AddMedicine from './components/AddMedicine';
 
const App = () => {
  const [medicines, setMedicines] = useState<MedicineGridData[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
 
  const loadMedicines = async (search: string = '') => {
    setLoading(true);
    try {
      const data = await medicineService.getAll(search);
      setMedicines(data); // Perfect type match now
    } catch (err: any) {
      console.error(err.message);
    } finally {
      setLoading(false);
    }
  };
 
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      loadMedicines(searchTerm);
    }, 400);
 
    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm]);
 
  const handleAddMedicine = async (newMedicine: CreateMedicineDto) => {
    await medicineService.add(newMedicine);
    await loadMedicines(searchTerm);
  };
 
  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-extrabold text-blue-900 tracking-tight">ABC Pharmacy SPA Portal</h1>
          <p className="mt-2 text-sm text-gray-600">TypeScript Inventory Control Matrix</p>
        </header>
 
        <main>
          {<AddMedicine onAddMedicine={handleAddMedicine} />}
          
          {loading && <div className="text-center text-blue-600 font-semibold my-4">Filtering Inventory Rows...</div>}
          
          <MedicineList
            medicines={medicines}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
          />
        </main>
      </div>
    </div>
  );
};
 
export default App;