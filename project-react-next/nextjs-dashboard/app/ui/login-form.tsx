
'use client';

import { useActionState } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  AtSymbolIcon,
  KeyIcon,
  ExclamationCircleIcon,
  ArrowRightIcon,
} from '@heroicons/react/24/outline';
import { authenticate } from '../lib/actions';
import { lusitana } from './fonts';
import { Button } from './button';

export default function LoginForm() {
  const searchParams = useSearchParams();

  const callbackUrl =
    searchParams.get('callbackUrl') || '/dashboard';

  const [errorMessage, formAction, isPending] =
    useActionState(authenticate, undefined);

  return (
    <form action={formAction} className="space-y-3">
      <div className="flex-1 rounded-lg bg-gray-50 px-6 pb-4 pt-8">

        <h1 className={`${lusitana.className} mb-3 text-2xl`}>
          Please log in to continue.
        </h1>

        {/* EMAIL */}
        <div className="mt-4">
          <label
            htmlFor="email"
            className="mb-2 block text-sm font-medium"
          >
            Email
          </label>

          <div className="relative">
            <input
              id="email"
              type="email"
              name="email"
              placeholder="Enter your email address"
              required
              className="block w-full rounded-md border border-gray-200 py-2 pl-10 text-sm"
            />

            <AtSymbolIcon className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-500" />
          </div>
        </div>

        {/* PASSWORD */}
        <div className="mt-4">
          <label
            htmlFor="password"
            className="mb-2 block text-sm font-medium"
          >
            Password
          </label>

          <div className="relative">
            <input
              id="password"
              type="password"
              name="password"
              placeholder="Enter password"
              required
              minLength={6}
              className="block w-full rounded-md border border-gray-200 py-2 pl-10 text-sm"
            />

            <KeyIcon className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-500" />
          </div>
        </div>

        <input
          type="hidden"
          name="redirectTo"
          value={callbackUrl}
        />

        <Button
          type="submit"
          disabled={isPending}
          className="mt-6 w-full"
        >
          {isPending ? 'Logging in...' : 'Log in'}

          <ArrowRightIcon className="ml-auto h-5 w-5" />
        </Button>

        <div
          className="mt-4 flex min-h-6 items-center gap-2"
          aria-live="polite"
          aria-atomic="true"
        >
          {errorMessage && (
            <>
              <ExclamationCircleIcon className="h-5 w-5 text-red-500" />
              <p className="text-sm text-red-500">
                {errorMessage}
              </p>
            </>
          )}
        </div>

      </div>
    </form>
  );
}
