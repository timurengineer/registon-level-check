import Image from 'next/image';
import Link from 'next/link';

export function Navbar() {
	return (
		<nav className='bg-white shadow-md border-b border-gray-200'>
			<div className='max-w-7xl mx-auto px-2 xs:px-3 sm:px-4 lg:px-8'>
				<div className='flex justify-center items-center h-14 xs:h-16 sm:h-20'>
					<Link href='/' className='flex items-center'>
						<Image
							src='/registon-logo.png'
							alt='Registon Language Center'
							width={280}
							height={100}
							priority
							className='w-[100px] xs:w-[120px] sm:w-[150px] h-auto object-contain'
						/>
					</Link>
				</div>
			</div>
		</nav>
	);
}
