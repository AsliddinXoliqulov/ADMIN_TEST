import { useAuth } from '../../context/AuthContext'

const Header = () => {
	const { logout } = useAuth()

	return (
		<div className="flex items-center justify-between border-b bg-white px-6 py-4">
			<h1 className="text-xl font-bold text-slate-800">Admin Panel</h1>
			<button onClick={logout}>Logout</button>
		</div>
	)
}

export default Header