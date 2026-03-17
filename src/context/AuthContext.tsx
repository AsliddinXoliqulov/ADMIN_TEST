import { createContext, useContext } from 'react'

export type AuthContextType = {
	isAuth: boolean
	login: () => void
	logout: () => void
}

export const AuthContext = createContext<AuthContextType | null>(null)

export const useAuth = () => {
	const context = useContext(AuthContext)

	if (!context) {
		throw new Error('useAuth AuthProvider ichida ishlatilishi kerak')
	}

	return context
}