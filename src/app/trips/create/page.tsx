'use client';

import { Button } from '@/components/ui/button';
// component to create new trips
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { createTrip } from '@/lib/actions/create-trip';
import { UploadButton } from '@/lib/upload-thing';
import { cn } from '@/lib/utils';
import { useState, useTransition } from 'react';
import Image from 'next/image';

export default function CreateTripPage() {
  const [isPending, startTransition] = useTransition();
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  return (
    <div className='max-w-lg mx-auto mt-10'>
      <Card className='p-6 shadow-lg'>
        <CardHeader>New Trip</CardHeader>
        <CardContent>
          <form
            className='space-y-6'
            action={async (formData: FormData) => {
              startTransition(() => {
                if (imageUrl) {
                  formData.append('image', imageUrl);
                }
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

            <div>
              <label className='block text-sm font-medium text-gray-700'>
                Trip Image
              </label>
              {imageUrl && (
                <Image
                  src={imageUrl}
                  alt='Trip Preview'
                  width={800}
                  height={384}
                  className='w-full h-48 object-cover mb-4 rounded-md'
                  style={{
                    objectFit: 'cover',
                    borderRadius: '0.375rem',
                    marginBottom: '1rem',
                  }}
                  priority
                />
              )}
              <UploadButton
                endpoint='imageUploader'
                onClientUploadComplete={(res) => {
                  if (res && res[0].ufsUrl) {
                    setImageUrl(res[0].ufsUrl);
                  }
                }}
                onUploadError={(error: Error) => {
                  console.error('Upload failed:', error);
                }}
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
