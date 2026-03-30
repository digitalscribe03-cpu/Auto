export interface Vehicle {
  id: string;
  name: string;
  brand: string;
  type: 'Essence' | 'Hybride' | 'Électrique';
  price: number;
  description: string;
  specs: string[];
  images: string[];
  isVisible: boolean;
  createdAt: number;
}

export interface QuoteRequest {
  id: string;
  civility: 'Monsieur' | 'Madame';
  lastName: string;
  firstName: string;
  birthDate: string;
  email: string;
  phone: string;
  whatsapp?: string;
  address: string;
  vehicleId: string;
  vehicleName: string;
  paymentMethod: 'Virement bancaire' | 'Prélèvement par carte';
  message: string;
  status: 'Nouveau' | 'Contacté' | 'Converti';
  createdAt: number;
}
