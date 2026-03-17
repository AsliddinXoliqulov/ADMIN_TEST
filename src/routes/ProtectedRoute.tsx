import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import type { ReactNode } from 'react'

const ProtectedRoute = ({ children }: { children: ReactNode }) => {
	const { isAuth } = useAuth()

	if (!isAuth) {
		return <Navigate to="/login" />
	}

	return children
}

export default ProtectedRoute