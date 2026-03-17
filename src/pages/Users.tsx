import { Link } from 'react-router-dom'
import { usersData } from '../data/user'

const Users = () => {
	return (
		<div>
			<h1 className="text-2xl font-bold">Users</h1>
			<p className="text-slate-600">Foydalanuvchilar ro'yxati</p>

			<table className="mt-4 w-full border-collapse overflow-hidden rounded bg-white">
				<thead>
					<tr className="bg-slate-100 text-left text-sm">
						<th className="px-3 py-2">Avatar</th>
						<th className="px-3 py-2">Name</th>
						<th className="px-3 py-2">Username</th>
						<th className="px-3 py-2">Email</th>
						<th className="px-3 py-2">Phone</th>
						<th className="px-3 py-2">Address</th>
						<th className="px-3 py-2">Action</th>
					</tr>
				</thead>

				<tbody>
					{usersData.map(user => (
						<tr key={user.id} className="border-t text-sm">
							<td className="px-3 py-2">
								<img
									src={user.avatar}
									alt={user.name}
									className="h-10 w-10 rounded-full object-cover"
								/>
							</td>

							<td className="px-3 py-2 font-semibold">{user.name}</td>
							<td className="px-3 py-2 text-slate-600">{user.username}</td>
							<td className="px-3 py-2">{user.email}</td>
							<td className="px-3 py-2">{user.phone}</td>
							<td className="px-3 py-2">{user.address}</td>

							<td className="px-3 py-2">
								<Link to={`/users/${user.id}`} className="text-blue-600">
									Detail
								</Link>
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	)
}

export default Users