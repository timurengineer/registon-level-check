'use client';

import { Toaster as SonnerToaster } from 'sonner';

export function Toaster() {
	return (
		<SonnerToaster
			position='top-center'
			richColors
			closeButton
			duration={2000}
			toastOptions={{
				style: {
					background: 'white',
					border: '1px solid #e5e7eb',
				},
				className: 'text-sm',
				duration: 2000,
			}}
		/>
	);
}
