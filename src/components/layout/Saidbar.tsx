import { NavLink } from 'react-router-dom'

const links = [
	['/dashboard', 'Dashboard'],
	['/products', 'Products'],
	['/brands', 'Brands'],
	['/users', 'Users']
]

const Sidebar = () => {
	return (
		<div className="min-h-screen w-64 bg-slate-900 p-5 text-white">
			<h2 className="mb-8 text-2xl font-bold">Panel</h2>

			<nav className="flex flex-col gap-2">
				{links.map(([path, label]) => (
					<NavLink
						key={path}
						to={path}
						className="p-3 rounded-2xl hover:bg-slate-500"
					>
						{label}
					</NavLink>
				))}
			</nav>
		</div>
	)
}

export default Sidebar