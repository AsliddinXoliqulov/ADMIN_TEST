import { Link, useParams } from 'react-router-dom'
import { useProducts } from '../context/ProductContext'

const ProductDetail = () => {
	const { id } = useParams()
	const { getProductById } = useProducts()
	const product = getProductById(id || '')

	if (!product) {
		return <h2 className="text-2xl font-bold text-red-500">Product topilmadi</h2>
	}

	return (
		<div className="mx-auto max-w-4xl overflow-hidden rounded bg-white">
			<img src={product.img} alt={product.name} className="h-80 w-full object-cover" />
			<div className="p-6">
				<div className="mb-4 flex flex-wrap items-center justify-between gap-3">
					<h1 className="text-2xl font-bold">{product.name}</h1>
					<span
						className={`rounded-full px-4 py-2 text-sm font-semibold ${
							product.isDefault ? 'bg-slate-200 text-slate-700' : 'bg-emerald-100 text-emerald-700'
						}`}
					>
						{product.isDefault ? product.brand.name : 'Added product'}
					</span>
				</div>

				<p className="text-slate-700">{product.description}</p>

				<div className="mt-6 grid gap-3 sm:grid-cols-3">
					<div className="rounded bg-slate-100 p-4">
						<p className="text-sm text-slate-600">Brand</p>
						<p className="mt-1 font-semibold">{product.brand.name}</p>
					</div>
					<div className="rounded bg-slate-100 p-4">
						<p className="text-sm text-slate-600">Count</p>
						<p className="mt-1 font-semibold">{product.count}</p>
					</div>
					<div className="rounded bg-slate-100 p-4">
						<p className="text-sm text-slate-600">Price</p>
						<p className="mt-1 font-semibold">${product.price}</p>
					</div>
				</div>

				<Link
					to="/products"
					className="mt-4 inline-block rounded px-4 py-2 border"
				>
					Back
				</Link>
			</div>
		</div>
	)
}

export default ProductDetail