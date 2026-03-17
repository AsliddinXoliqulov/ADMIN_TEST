import type { ReactNode } from 'react'

type ModalProps = {
	isOpen: boolean
	onClose: () => void
	children: ReactNode
}

const Modal = ({ isOpen, onClose, children }: ModalProps) => {
	if (!isOpen) return null

	return (
		<div
			className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
			onClick={onClose}
		>
			<div
				className="relative w-full max-w-2xl rounded bg-white p-4"
				onClick={e => e.stopPropagation()}
			>
				<button
					onClick={onClose}
					className="absolute right-3 top-3 px-2 py-1 text-sm"
				>
					X
				</button>
				{children}
			</div>
		</div>
	)
}

export default Modal	