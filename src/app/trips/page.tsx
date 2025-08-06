import { auth } from '@/auth';
import { Button } from '@/components/ui/button';
import { CardHeader, CardTitle, Card, CardContent } from '@/components/ui/card';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';

export default async function TripsPage() {
  const session = await auth();
  const trips = await prisma.trip.findMany({
    where: { userId: session?.user?.id },
  });

  const sortedTrips = trips.sort((a, b) => {
    return new Date(a.startDate).getTime() - new Date(b.startDate).getTime();
  });

  const today = new Date();
  const upcomingTrips = sortedTrips.filter((trip) => {
    return new Date(trip.startDate) >= today;
  });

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
      <div className='flex items-center justify-between'>
        <h1 className='text-3xl font-bold tracking-tight'>Dashboard</h1>
        <Link href='/trips/create'>
          <Button variant='outline'>Add Trip</Button>
        </Link>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Welcome back, {session?.user?.name}!</CardTitle>
        </CardHeader>
        <CardContent>
          <p className='text-sm text-gray-600'>
            {trips.length > 0 ? (
              <p>
                `You have {upcomingTrips.length} upcoming trip
                {upcomingTrips.length > 1 ? 's' : ''} planned.`
              </p>
            ) : (
              <p>
                Start planning your first trip by clicking the button above.
              </p>
            )}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
