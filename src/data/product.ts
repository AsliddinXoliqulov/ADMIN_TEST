import type { Brand, Product } from '../types'
export const defaultProducts: Product[] = [

	{
		id: 'p1',
		img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500',
		name: 'iPhone 14',
		description: 'Yaxshi kamera va kuchli ishlashga ega smartfon.',
		count: 12,
		brand: {
			id: 'b1',
			name: 'Apple',
			img: 'https://1000logos.net/wp-content/uploads/2016/10/Apple-Logo.png'
		},
		price: 1200,
		isDefault: true
	},
	{
		id: 'p2',
		img: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500',
		name: 'Samsung S23',
		description: 'Premium Android telefon, tezkor va zamonaviy.',
		count: 9,
		brand: {
			id: 'b2',
			name: 'Samsung',
			img: 'https://toppng.com/uploads/preview/samsung-logo-png-design-11661248820imj32zj0ew.png'		  
		}		,
		price: 1100,
		isDefault: true
	}
]

export const brandsData: Brand[] = Array.from(
	new Map(defaultProducts.map(p => [p.brand.id, p.brand] as const)).values()
)


