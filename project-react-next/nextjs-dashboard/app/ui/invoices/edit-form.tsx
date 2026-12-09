
'use client';

import { useActionState } from 'react';
import { CustomerField, InvoiceForm } from '../../lib/definitions';
import { updateInvoice, type State } from '../../lib/actions';
import Link from 'next/link';
import { Button } from '../button';

export default function EditInvoiceForm({
  invoice,
  customers,
}: {
  invoice: InvoiceForm;
  customers: CustomerField[];
}) {
  const initialState: State = {
    message: null,
    errors: {},
  };

  const updateInvoiceWithId = updateInvoice.bind(
    null,
    invoice.id,
  );

  const [state, formAction, isPending] = useActionState(
    updateInvoiceWithId,
    initialState,
  );

  return (
    <form action={formAction} noValidate>
      <div className="rounded-md bg-gray-50 p-4 md:p-6">
        <div className="mb-4">
          <label
            htmlFor="customer"
            className="mb-2 block text-sm font-medium"
          >
            Choose customer
          </label>
          <select
            id="customer"
            name="customerId"
            defaultValue={invoice.customer_id}
            aria-invalid={!!state.errors?.customerId}
            aria-describedby="customer-error"
            className="w-full rounded-md border border-gray-200 p-3 text-sm"
          >
            {customers.map((customer) => (
              <option key={customer.id} value={customer.id}>
                {customer.name}
              </option>
            ))}
          </select>
          <div id="customer-error" aria-live="polite">
            {state.errors?.customerId?.map((error) => (
              <p key={error} className="mt-2 text-sm text-red-500">
                {error}
              </p>
            ))}
          </div>
        </div>

        <div className="mb-4">
          <label
            htmlFor="amount"
            className="mb-2 block text-sm font-medium"
          >
            Invoice amount
          </label>
          <input
            id="amount"
            name="amount"
            type="number"
            step="0.01"
            min="0.01"
            defaultValue={invoice.amount}
            aria-invalid={!!state.errors?.amount}
            aria-describedby="amount-error"
            className="w-full rounded-md border border-gray-200 p-3 text-sm"
          />
          <div id="amount-error" aria-live="polite">
            {state.errors?.amount?.map((error) => (
              <p key={error} className="mt-2 text-sm text-red-500">
                {error}
              </p>
            ))}
          </div>
        </div>

        <fieldset>
          <legend className="mb-2 block text-sm font-medium">
            Invoice status
          </legend>
          <div className="rounded-md border border-gray-200 bg-white p-4">
            <label className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                name="status"
                value="pending"
                defaultChecked={invoice.status === 'pending'}
              />
              Pending
            </label>

            <label className="mt-3 flex items-center gap-2 text-sm">
              <input
                type="radio"
                name="status"
                value="paid"
                defaultChecked={invoice.status === 'paid'}
              />
              Paid
            </label>
          </div>

          <div aria-live="polite">
            {state.errors?.status?.map((error) => (
              <p key={error} className="mt-2 text-sm text-red-500">
                {error}
              </p>
            ))}
          </div>
        </fieldset>

        <div aria-live="polite" aria-atomic="true">
          {state.message && (
            <p className="mt-4 text-sm text-red-500">
              {state.message}
            </p>
          )}
        </div>
      </div>

      <div className="mt-6 flex justify-end gap-4">
        <Link
          href="/dashboard/invoices"
          className="flex h-10 items-center rounded-lg bg-gray-100 px-4 text-sm"
        >
          Cancel
        </Link>
        <Button type="submit" disabled={isPending}>
          {isPending ? 'Saving...' : 'Save Changes'}
        </Button>
      </div>
    </form>
  );
}
