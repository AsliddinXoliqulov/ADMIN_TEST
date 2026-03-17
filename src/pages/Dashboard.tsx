import { useProducts } from '../context/ProductContext'
import { usersData } from '../data/user'
import { brandsData } from '../data/product'

const Dashboard = () => {
	const { products } = useProducts()
	const addedProductsCount = products.filter(item => !item.isDefault).length

	const stats = [
		{ title: 'Total Products', value: products.length },
		{ title: 'Total Users', value: usersData.length },
		{ title: 'Total Brands', value: brandsData.length },
		{ title: 'Added Products', value: addedProductsCount }
	]

	return (
		<div>
			<h1 className="text-2xl font-bold">Dashboard</h1>
			<p className="text-slate-600">Asosiy statistika</p>

			<div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
				{stats.map(item => (
					<div key={item.title} className="rounded bg-white p-4">
						<p className="text-sm text-slate-600">{item.title}</p>
						<h3 className="mt-2 text-2xl font-bold">{item.value}</h3>
					</div>
				))}
			</div>
		</div>
	)
}

export default Dashboard