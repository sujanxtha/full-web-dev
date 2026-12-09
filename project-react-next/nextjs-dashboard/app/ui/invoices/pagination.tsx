
'use client';

import {
  ArrowLeftIcon,
  ArrowRightIcon,
} from '@heroicons/react/24/outline';
import Link from 'next/link';
import {
  usePathname,
  useSearchParams,
} from 'next/navigation';

export default function Pagination({
  totalPages,
}: {
  totalPages: number;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentPage = Number(searchParams.get('page')) || 1;

  function createPageURL(pageNumber: number) {
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', pageNumber.toString());

    return `${pathname}?${params.toString()}`;
  }

  if (totalPages <= 0) {
    return null;
  }

  const pages = Array.from(
    { length: totalPages },
    (_, index) => index + 1,
  );

  return (
    <div className="flex items-center justify-center gap-2">
      {currentPage > 1 ? (
        <Link
          href={createPageURL(currentPage - 1)}
          aria-label="Previous page"
          className="flex h-10 w-10 items-center justify-center rounded-md border border-gray-200 hover:bg-gray-100"
        >
          <ArrowLeftIcon className="w-4" />
        </Link>
      ) : (
        <span className="flex h-10 w-10 items-center justify-center rounded-md border border-gray-200 text-gray-300">
          <ArrowLeftIcon className="w-4" />
        </span>
      )}

      {pages.map((page) => (
        <Link
          key={page}
          href={createPageURL(page)}
          aria-current={currentPage === page ? 'page' : undefined}
          className={`flex h-10 w-10 items-center justify-center rounded-md border text-sm ${
            currentPage === page
              ? 'border-blue-600 bg-blue-600 text-white'
              : 'border-gray-200 hover:bg-gray-100'
          }`}
        >
          {page}
        </Link>
      ))}

      {currentPage < totalPages ? (
        <Link
          href={createPageURL(currentPage + 1)}
          aria-label="Next page"
          className="flex h-10 w-10 items-center justify-center rounded-md border border-gray-200 hover:bg-gray-100"
        >
          <ArrowRightIcon className="w-4" />
        </Link>
      ) : (
        <span className="flex h-10 w-10 items-center justify-center rounded-md border border-gray-200 text-gray-300">
          <ArrowRightIcon className="w-4" />
        </span>
      )}
    </div>
  );
}
