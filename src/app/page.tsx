import Image from 'next/image';

export default function Home() {
  return (
    <div className='font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20'>
      <main className='flex flex-col gap-[32px] row-start-2 items-center sm:items-start'>
        <h1 className='text-4xl font-bold text-gray-800'>
          Welcome to Travel Planner
        </h1>
        <p className='text-lg text-gray-600'>
          Plan your next trip with ease and convenience.
        </p>
        <Image
          src='/travel-planner.png'
          alt='Travel Planner'
          width={500}
          height={300}
          className='rounded-lg shadow-lg'
        />
      </main>
      <footer className='row-start-3 flex gap-[24px] flex-wrap items-center justify-center'></footer>
    </div>
  );
}
