export interface Brand {
	id: string
	name: string
	img: string
}

export interface Product {
	id: string
	img: string
	name: string
	description: string
	count: number
	brand: Brand
	price: number
	isDefault: boolean
}

export interface User {
	id: string
	avatar: string
	name: string
	username: string
	email: string
	phone: string
	address: string
}

export type ProductFormData = {
	img: string
	name: string
	description: string
	count: string
	price: string
	brand: string
}



