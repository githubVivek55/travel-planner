'use server';

import { auth } from '@/auth';
import { prisma } from '../prisma';
import { redirect } from 'next/navigation';

export async function createTrip(formData: FormData) {
  const session = await auth();
  if (!session || !session.user?.id) {
    throw new Error('You must be logged in to create a trip.');
  }
  console.log('Creating trip with formData:', formData);
  const trip = {
    name: formData.get('tripName')?.toString(),
    startDate: formData.get('startDate')?.toString(),
    endDate: formData.get('endDate')?.toString(),
    description: formData.get('description')?.toString(),
  };
  if (!trip.name || !trip.startDate || !trip.endDate) {
    throw new Error('Trip name, start date, and end date are required.');
  }
  const startDateObj = new Date(trip.startDate);
  const endDateObj = new Date(trip.endDate);
  if (startDateObj >= endDateObj) {
    throw new Error('Start date must be before end date.');
  }
  const newTrip = await prisma.trip.create({
    data: {
      title: trip.name || '',
      startDate: startDateObj,
      endDate: endDateObj,
      imageUrl: formData.get('image')?.toString() || '',
      description: trip.description || '',
      userId: session.user.id,
    },
  });

  redirect(`/trips`);
}
