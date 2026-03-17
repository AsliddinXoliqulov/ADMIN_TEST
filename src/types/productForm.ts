import { brandsData } from '../data/product'
import type { ProductFormData } from '../types'

export const createInitialProductFormData = (brandId?: string): ProductFormData => ({
	img: '',
	name: '',
	description: '',
	count: '',
	price: '',
	brand: brandId || brandsData[0]?.id || '',
})

