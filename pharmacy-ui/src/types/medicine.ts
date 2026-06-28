export interface Medicine{
    id:string,
    fullName:string,
    notes:string
    expiryDate:string,
    quantity:number,
    price:number,
    brand:string
}

export type CreateMedicineDto=Omit<Medicine,"id">;
export type MedicineGridData=Omit<Medicine,'id'| 'notes'>;