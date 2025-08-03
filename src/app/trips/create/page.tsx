'use client';

import { Button } from '@/components/ui/button';
// component to create new trips
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { createTrip } from '@/lib/actions/create-trip';
import { cn } from '@/lib/utils';
import { useTransition } from 'react';

export default function CreateTripPage() {
  const [isPending, startTransition] = useTransition();
  return (
    <div className='max-w-lg mx-auto mt-10'>
      <Card className='p-6 shadow-lg'>
        <CardHeader>New Trip</CardHeader>
        <CardContent>
          <form
            className='space-y-6'
            action={async (formData: FormData) => {
              startTransition(() => {
                // This will call the createTrip function
                createTrip(formData);
              });
            }}
          >
            <div>
              <label className='block text-sm font-medium text-gray-700'>
                Trip Name
              </label>
              <input
                type='text'
                placeholder='Trip Name'
                name='tripName'
                className={cn(
                  'w-full border border-gray-300',
                  'rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
                )}
              />
            </div>
            <div className='grid grid-cols-2 gap-4'>
              <div>
                <label className='block text-sm font-medium text-gray-700'>
                  Start Date
                </label>
                <input
                  type='date'
                  placeholder='Start Date'
                  name='startDate'
                  className={cn(
                    'w-full border border-gray-300',
                    'rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
                  )}
                />
              </div>
              <div>
                <label className='block text-sm font-medium text-gray-700'>
                  End Date
                </label>
                <input
                  type='date'
                  placeholder='End Date'
                  name='endDate'
                  className={cn(
                    'w-full border border-gray-300',
                    'rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
                  )}
                />
              </div>
            </div>
            <div>
              <label className='block text-sm font-medium text-gray-700'>
                Description
              </label>
              <textarea
                name='description'
                placeholder='Description'
                className={cn(
                  'w-full border border-gray-300',
                  'rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
                )}
              />
            </div>
            <Button type='submit' disabled={isPending} className='w-full'>
              {isPending ? 'Creating...' : 'Create Trip'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
