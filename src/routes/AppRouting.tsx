import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Login from '../pages/Login'
import Dashboard from '../pages/Dashboard'
import Products from '../pages/Product'
import ProductDetail from '../pages/ProductDetail'
import Brands from '../pages/Brands'
import Users from '../pages/Users'
import UserDetail from '../pages/UserDetail'
import MainLayout from '../components/layout/MainLayout'
import ProtectedRoute from './ProtectedRoute'

const AppRouter = () => {
	return (
		<BrowserRouter>
			<Routes>
				<Route path="/login" element={<Login />} />
				<Route
					path="/"
					element={
						<ProtectedRoute>
							<MainLayout />
						</ProtectedRoute>
					}
				>
					<Route index element={<Navigate to="/dashboard" />} />
					<Route path="dashboard" element={<Dashboard />} />
					<Route path="products" element={<Products />} />
					<Route path="products/:id" element={<ProductDetail />} />
					<Route path="brands" element={<Brands />} />
					<Route path="users" element={<Users />} />
					<Route path="users/:id" element={<UserDetail />} />
				</Route>
			</Routes>
		</BrowserRouter>
	)
}

export default AppRouter