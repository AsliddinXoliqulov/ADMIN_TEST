import type { Product } from '../types'
import { createContext, useContext } from 'react'

export type ProductContextType = {
	products: Product[]
	addProduct: (product: Omit<Product, 'id' | 'isDefault'>) => void
	deleteProduct: (id: string) => void
	updateProduct: (id: string, updatedProduct: Omit<Product, 'id' | 'isDefault'>) => void
	getProductById: (id: string) => Product | undefined
}

export const ProductContext = createContext<ProductContextType | null>(null)

export const useProducts = () => {
	const context = useContext(ProductContext)

	if (!context) {
		throw new Error('useProducts ProductProvider ichida ishlatilishi kerak')
	}

	return context
}