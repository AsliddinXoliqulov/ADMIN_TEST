import { Outlet } from 'react-router-dom'
import Sidebar from './Saidbar'
import Header from './Header'

const MainLayout = () => {
	return (
		<div className="flex min-h-screen bg-slate-100">
			<Sidebar />

			<div className="flex-1">
				<Header />
				<div className="p-6">
					<Outlet />
				</div>
			</div>
		</div>
	)
}

export default MainLayout