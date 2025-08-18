export interface TeamData {
  id: string | number;
  name: string;
  email: string;
  age: number;
  phone: string;
  access: "admin" | "editor" | "user";
}

export interface InvoiceData {
  id: string | number;
  name: string;
  email: string;
  phone: string;
  cost: number | string;
  date: string;
}

export interface ContactData {
  id: string;
  registerID: number | string;
  name: string;
  age: number;
  phone: string;
  email: string;
  address: string;
  city: string;
  zipCode: string;
}
