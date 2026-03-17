import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Login = () => {
	const { login } = useAuth()
	const navigate = useNavigate()

	const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault()
		login()
		navigate('/dashboard')
	}

	return (
		<div className="flex min-h-screen items-center justify-center bg-slate-900 p-6">
			<form onSubmit={handleSubmit} className="w-full max-w-xs space-y-3 rounded-xl bg-white p-6">
				<h1 className="text-xl font-bold text-slate-900">Login</h1>

				<input
					type="text"
					name="login"
					placeholder="Login"
					required
					className="w-full rounded border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
				/>

				<input
					type="password"
					name="password"
					placeholder="Parol"
					required
					className="w-full rounded border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
				/>

				<button
					type="submit"
					className="w-full rounded bg-blue-600 px-3 py-2 font-semibold text-white hover:bg-blue-700"
				>
					Kirish
				</button>
			</form>
		</div>
	)
}

export default Login