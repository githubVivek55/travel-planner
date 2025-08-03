import { auth } from '@/auth';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default async function TripsPage() {
  const session = await auth();
  if (!session) {
    return (
      <div className='flex items-center justify-center min-h-screen'>
        <p className='text-lg text-gray-600'>
          Please sign in to view your trips.
        </p>
      </div>
    );
  }
  return (
    <div className='space-y-6 container mx-auto px-4 py-8'>
      <h1 className='text-2xl font-bold'>Dashboard</h1>
      <Link href='/trips/create' className='text-blue-600 hover:underline'>
        <Button variant='outline'>Add Trip</Button>
      </Link>
      {/* Add your trip management components here */}
    </div>
  );
}
