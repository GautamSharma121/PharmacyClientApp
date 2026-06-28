import type { CreateMedicineDto, Medicine } from "../types/medicine";

const BASE_URL = "https://localhost:44361/api/Medicines/";

export const medicineService = {

    getAll: async (searchItem: string = ''): Promise<Medicine[]> => {
        debugger;
        const url = searchItem ? `${BASE_URL}serach?searchItem=${encodeURIComponent(searchItem)}` : `${BASE_URL}search`;
        const response = await fetch(url);
        if (!response.ok) throw new Error('Failed to fetch medicines');
        return response.json();
    },

    add: async (data: CreateMedicineDto): Promise<void> => {
        debugger;
        const url = `${BASE_URL}add`;
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        if (!response.ok) {
            throw new Error("Failed to add medicine");
        }
    }
}