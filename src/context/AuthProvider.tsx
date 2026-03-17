import { useEffect, useState, type ReactNode } from 'react'

import { AuthContext } from './AuthContext'

const AUTH_STORAGE_KEY = 'adminpanel:isAuth'

export const AuthProvider = ({ children }: { children: ReactNode }) => {
	const [isAuth, setIsAuth] = useState(() => {
		try {
			return localStorage.getItem(AUTH_STORAGE_KEY) === '1'
		} catch {
			return false
		}
	})

	const login = () => setIsAuth(true)
	const logout = () => setIsAuth(false)

	useEffect(() => {
		try {
			if (isAuth) localStorage.setItem(AUTH_STORAGE_KEY, '1')
			else localStorage.removeItem(AUTH_STORAGE_KEY)
		} catch {
			// ignore storage failures (private mode, disabled storage)
		}
	}, [isAuth])

	return (
		<AuthContext.Provider value={{ isAuth, login, logout }}>
			{children}
		</AuthContext.Provider>
	)
}

