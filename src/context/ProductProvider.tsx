import { useMemo, useState, type ReactNode } from 'react'

import { defaultProducts } from '../data/product'
import type { Product } from '../types'
import { ProductContext } from './ProductContext'

export const ProductProvider = ({ children }: { children: ReactNode }) => {
	const [addedProducts, setAddedProducts] = useState<Product[]>([])

	const products = useMemo(() => {
		return [...defaultProducts, ...addedProducts]
	}, [addedProducts])

	const addProduct = (product: Omit<Product, 'id' | 'isDefault'>) => {
		const newProduct: Product = {
			id: crypto.randomUUID(),
			...product,
			isDefault: false
		}

		setAddedProducts(prev => [...prev, newProduct])
	}

	const deleteProduct = (id: string) => {
		setAddedProducts(prev => prev.filter(item => item.id !== id))
	}

	const updateProduct = (id: string, updatedProduct: Omit<Product, 'id' | 'isDefault'>) => {
		setAddedProducts(prev =>
			prev.map(item => (item.id === id ? { ...item, ...updatedProduct } : item))
		)
	}

	const getProductById = (id: string) => products.find(item => item.id === id)

	return (
		<ProductContext.Provider value={{ products, addProduct, deleteProduct, updateProduct, getProductById }}>
			{children}
		</ProductContext.Provider>
	)
}

