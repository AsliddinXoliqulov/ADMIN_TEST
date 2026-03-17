import type { ChangeEvent, FormEvent } from 'react'

import Modal from '../../components/ui/modal'
import { brandsData } from '../../data/product'
import type { ProductFormData } from '../../types'

type Props = {
	isOpen: boolean
	onClose: () => void
	editingId: string | null
	formData: ProductFormData
	onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void
	onSubmit: (e: FormEvent<HTMLFormElement>) => void
}

export const ProductFormModal = ({ isOpen, onClose, editingId, formData, onChange, onSubmit }: Props) => {
	return (
		<Modal isOpen={isOpen} onClose={onClose}>
			<form onSubmit={onSubmit} className="space-y-4">
				<h2 className="text-2xl font-bold text-slate-800">
					{editingId ? 'Edit Product' : 'Add Product'}
				</h2>

				<input
					name="img"
					placeholder="Image URL"
					value={formData.img}
					onChange={onChange}
					className="border w-full h-14 p-3 rounded-2xl"
				/>

				<input
					name="name"
					placeholder="Name"
					value={formData.name}
					onChange={onChange}
					className="border w-full h-14 p-3 rounded-2xl"
				/>

				<textarea
					name="description"
					placeholder="Description"
					value={formData.description}
					onChange={onChange}
					className="border w-full h-24 p-3 rounded-2xl"
				/>

				<div className="grid grid-cols-2 gap-5">
					<input
					name="count"
					type="number"
					placeholder="Count"
					value={formData.count}
					onChange={onChange}
					className="border w-full h-14 p-3 rounded-2xl"
				/>
				<input
					name="price"
					type="number"
					placeholder="Price"
					value={formData.price}
					onChange={onChange}
					className="border w-full h-14 p-3 rounded-2xl"
				/>
		

				<select
					name="brand"
					value={formData.brand}
					onChange={onChange}
					className="border w-full h-14 p-3 rounded-2xl"
				>
					{brandsData.map(brand => (
						<option key={brand.id} value={brand.id}>
							{brand.name}
						</option>
					))}
				</select>

				<button
					type="submit"
					className="border w-full h-14 p-3 rounded-2xl"
				>
					{editingId ? 'Save' : 'Add'}
				</button>
				</div>
			</form>
		</Modal>
	)
}

