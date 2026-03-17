import { useMemo, useState, type ChangeEvent, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { brandsData, defaultProducts } from '../data/product'
import { ProductFormModal } from '../components/ui/ProductFormModal'
import { createInitialProductFormData } from '../types/productForm'
import type { Product, ProductFormData } from '../types'

function Products() {
	const [products, setProducts] = useState<Product[]>(defaultProducts)
	const [isOpen, setIsOpen] = useState(false)
	const [editingId, setEditingId] = useState<string | null>(null)
	const [formData, setFormData] = useState<ProductFormData>(
		createInitialProductFormData(brandsData[0]?.id)
	)

	const totalProducts = useMemo(() => products.length, [products])

	const openAddModal = () => {
		setEditingId(null)
		setFormData(createInitialProductFormData(brandsData[0]?.id))
		setIsOpen(true)
	}

	const openEditModal = (product: Product) => {
		setEditingId(product.id)
		setFormData({
			img: product.img,
			name: product.name,
			description: product.description,
			count: String(product.count),
			price: String(product.price),
			brand: product.brand.id,
		})
		setIsOpen(true)
	}

	const handleChange = (
		e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
	) => {
		const { name, value } = e.target
		setFormData(prev => ({
			...prev,
			[name]: value,
		}))
	}

	const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault()

		if (
			!formData.img.trim() ||
			!formData.name.trim() ||
			!formData.description.trim() ||
			!formData.count.trim() ||
			!formData.price.trim() ||
			!formData.brand.trim()
		) {
			alert('Barcha maydonlarni to‘ldiring')
			return
		}
		const selectedBrand = brandsData.find(b => b.id === formData.brand)

		if (!selectedBrand) return


		const preparedProduct: Product = {
			id: editingId ?? crypto.randomUUID(),
			img: formData.img,
			name: formData.name,
			description: formData.description,
			count: Number(formData.count),
			price: Number(formData.price),
			brand: selectedBrand,
			isDefault: editingId ? products.find(item => item.id === editingId)?.isDefault ?? false : false,
		}

		if (editingId) {
			setProducts(prev =>
				prev.map(item => (item.id === editingId ? preparedProduct : item))
			)
		} else {
			setProducts(prev => [...prev, preparedProduct])
		}

		setFormData(createInitialProductFormData(brandsData[0]?.id))
		setEditingId(null)
		setIsOpen(false)
	}

	const handleDelete = (id: string) => {
		setProducts(prev => prev.filter(item => item.id !== id))
	}

	return (
		<div className="space-y-6">
			<div className="flex flex-col gap-4 rounded-2xl bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
				<div>
					<h1 className="text-3xl font-bold text-slate-800">Products</h1>
					<p className="mt-1 text-slate-500">
						Jami productlar soni: {totalProducts}
					</p>
				</div>

				<button
					onClick={openAddModal}
					className="rounded-xl px-5 py-3 font-semibold transition"
				>
					+ Add Product
				</button>
			</div>

			<div className="grid gap-5 grid-cols-4">
				{products.map(product => (
					<div
						key={product.id}
						className="overflow-hidden rounded-2xl bg-white shadow-sm transition hover:shadow-md"
					>
						<Link to={`/products/${product.id}`} className="block">
							<img
								src={product.img}
								alt=""
								className="h-56 w-full object-cover"
							/>
						</Link>

						<div className="space-y-3 p-5">
							<div className="flex items-start justify-between gap-3">
								<div className="min-w-0">
									<h2 className="truncate text-lg font-bold text-slate-800">
										{product.name}
									</h2>
									<p className="mt-1 text-sm text-slate-500">
										Narxi · ${product.price}
									</p>
								</div>

								{product.isDefault && (
									<span className="shrink-0 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
										{product.brand.name}
									</span>
								)}
							</div>

							<div className="flex gap-3">
								<button
									onClick={() => openEditModal(product)}
									className="flex-1 rounded-xl px-4 py-3 border"
								>
									Edit
								</button>

								<button
									onClick={() => handleDelete(product.id)}
									className="flex-1 rounded-xl border px-4 py-3"
								>
									Delete
								</button>
							</div>
						</div>
					</div>
				))}
			</div>

			<ProductFormModal
				isOpen={isOpen}
				onClose={() => setIsOpen(false)}
				editingId={editingId}
				formData={formData}
				onChange={handleChange}
				onSubmit={handleSubmit}
			/>
		</div>
	)
}

export default Products