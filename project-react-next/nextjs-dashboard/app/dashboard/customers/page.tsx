
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Customers',
};

export default function Page() {
  return (
    <main>
      <h1 className="text-2xl font-bold text-gray-900">
        Customers
      </h1>

      <p className="mt-4 text-gray-600">
        Welcome to the ACME Customers Page.
      </p>
    </main>
  );
}
