
import { ArrowPathIcon } from '@heroicons/react/24/outline';
import Image from 'next/image';
import { lusitana } from '../fonts';
import type { LatestInvoice } from '../../lib/definitions';

export default function LatestInvoices({
  latestInvoices,
}: {
  latestInvoices: LatestInvoice[];
}) {
  return (
    <div className="flex w-full flex-col md:col-span-4">
      <h2 className={`${lusitana.className} mb-4 text-xl md:text-2xl`}>
        Latest Invoices
      </h2>

      <div className="flex grow flex-col justify-between rounded-xl bg-gray-50 p-4">
        <div className="bg-white px-6">
          {latestInvoices.map((invoice, index) => (
            <div
              key={invoice.id}
              className={`flex items-center justify-between gap-3 py-4 ${
                index > 0 ? 'border-t border-gray-200' : ''
              }`}
            >
              <div className="flex min-w-0 items-center">
                <Image
                  src={invoice.image_url}
                  alt={`${invoice.name}'s profile picture`}
                  width={32}
                  height={32}
                  className="mr-4 rounded-full"
                />

                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">
                    {invoice.name}
                  </p>
                  <p className="truncate text-sm text-gray-500">
                    {invoice.email}
                  </p>
                </div>
              </div>

              <p className={`${lusitana.className} shrink-0 text-sm font-medium`}>
                {invoice.amount}
              </p>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2 pt-6 text-sm text-gray-500">
          <ArrowPathIcon className="h-5 w-5" />
          <span>Updated just now</span>
        </div>
      </div>
    </div>
  );
}
