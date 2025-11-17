import Image from 'next/image';
import Link from 'next/link';

export function Navbar() {
	return (
		<nav className='bg-white shadow-md border-b border-gray-200 sticky top-0 z-50'>
			<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
				<div className='flex justify-center items-center h-16 sm:h-20 md:h-24'>
					<Link href='/' className='flex items-center'>
						<Image
							src='/registon-logo.png'
							alt='Registon Language Center'
							width={280}
							height={100}
							priority
							className='w-[140px] sm:w-[180px] md:w-[220px] h-auto object-contain'
						/>
					</Link>
				</div>
			</div>
		</nav>
	);
}
