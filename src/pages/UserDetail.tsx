import { Link, useParams } from 'react-router-dom'
import { usersData } from '../data/user'
import { useState } from 'react'

const UserDetail = () => {
	const { id } = useParams()
	const user = usersData.find(u => u.id === id)

	const [active, setActive] = useState(1)

	if (!user) return <h2>User topilmadi</h2>

	return (
		<div className="p-6">

			<div className='flex items-center justify-start gap-5'>
				<img src={user.avatar} alt="" className="h-24 w-24 rounded-full object-cover" />
				<div className='flex flex-col gap-2 uppercase items-start justify-center'>
					<h1>{user.name}</h1>
					<h1>{user.username}</h1>
				</div>
			</div>

			<div className="flex gap-2 my-4">
				<button className='p-2 border rounded-2xl bg-gray-300' onClick={() => setActive(1)}>Asosiy malumotlari</button>
				<button className='p-2 border rounded-2xl bg-gray-300' onClick={() => setActive(2)}>Rezumesi</button>
				<button className='p-2 border rounded-2xl bg-gray-300' onClick={() => setActive(3)}>Yashash joyi manzil</button>
			</div>

				<div className='h-52 border p-5 rounded-2xl'>
			{active === 1 && 
			  <div className="grid gap-3 sm:grid-cols-2">
			  	<div className="rounded bg-slate-100 p-4">
				  	<p className="text-sm text-slate-600">Email</p>
					  <p className="mt-1 font-semibold">{user.email}</p>
				  </div>
				  <div className="rounded bg-slate-100 p-4">
					  <p className="text-sm text-slate-600">Phone</p>
					  <p className="mt-1 font-semibold">{user.phone}</p>
				  </div>
				  <div className="rounded bg-slate-100 p-4 sm:col-span-2">
					  <p className="text-sm text-slate-600">Address</p>
					  <p className="mt-1 font-semibold">{user.address}</p>
				  </div>
			  </div>
			}
			{active === 2 && 
				<div>
				  <h2>Resume</h2>
				  <h2 className='text-blue-500'>{user.phone}</h2>
				  <p>
				    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Pariatur sit ipsam optio exercitationem mollitia nulla excepturi numquam, quam iste enim earum similique laudantium vel laboriosam odit? Rem similique repudiandae inventore.
				  </p>
				</div>
			}
			{active === 3 && 
				<div>
				  <h2 className='text-blue-500'>{user.address}</h2>
				  <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Doloribus impedit vel possimus, ipsum dicta quae sunt at saepe amet dolore veniam laborum culpa, quis voluptatum adipisci eum error? Fugit cumque quidem, sapiente repellendus atque consectetur, sunt eum commodi ut laboriosam accusamus, quaerat corrupti! Hic ullam qui exercitationem natus eius consectetur?</p>
				</div>
			}
				</div>

			<div className='p-3 border mt-10 w-14 rounded-2xl'>
				<Link to="/users">Back</Link>
			</div>

		</div>
	)
}

export default UserDetail

































