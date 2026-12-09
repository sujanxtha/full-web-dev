
'use client';

import { useEffect } from 'react';
import { ExclamationCircleIcon } from '@heroicons/react/24/outline';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex h-full flex-col items-center justify-center">
      <ExclamationCircleIcon className="h-10 w-10 text-red-500" />

      <h2 className="mt-4 text-center text-xl font-semibold">
        Something went wrong!
      </h2>

      <p className="mt-2 text-center text-gray-600">
        We could not load this page.
      </p>

      <button
        onClick={() => reset()}
        className="mt-4 rounded-md bg-blue-500 px-4 py-2 text-sm text-white hover:bg-blue-400"
      >
        Try again
      </button>
    </main>
  );
}
