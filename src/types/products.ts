export interface IProduct {
  id: number
  title: string
  price: number
  category: string
  description: string
  images: string
  availabilityStatus: number
  brand: string
  rating: number
  stock: number
  discountPercentage: number
}
export interface Option{
    value:string
    label:string
}