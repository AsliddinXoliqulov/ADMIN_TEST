import { brandsData } from '../data/product'

const Brands = () => {
	return (
		<div className="space-y-4">
			<div>
				<h1 className="text-2xl font-bold">Brands</h1>
				<p className="text-slate-600">Brendlar ro'yxati</p>
			</div>

			<div className="overflow-hidden rounded bg-white">
				<table className="w-full">
					<thead>
						<tr className="bg-slate-100 text-left text-sm">
							<th className="px-4 py-2 font-semibold">ID</th>
							<th className="px-4 py-2 font-semibold">Image</th>
							<th className="px-4 py-2 font-semibold">Name</th>
						</tr>
					</thead>

					<tbody>
						{brandsData.map((brand, index) => (
							<tr key={brand.id} className="border-t">
								<td className="px-4 py-2 text-sm text-slate-600">{index + 1}</td>

								<td className="px-4 py-2">
									<img
										src={brand.img}
										alt={brand.name}
										className="h-10 w-10 rounded object-cover"
									/>
								</td>

								<td className="px-4 py-2 text-sm font-medium">{brand.name}</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</div>
	)
}

export default Brands