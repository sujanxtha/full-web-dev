
'use server';

import { z } from 'zod';
import postgres from 'postgres';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { signIn, auth } from '../../auth';
import { AuthError } from 'next-auth';

// Connect to PostgreSQL database
const sql = postgres(process.env.POSTGRES_URL!, {
  ssl: 'require',
});

// Invoice validation rules
const InvoiceSchema = z.object({
  customerId: z.string().uuid({
    message: 'Please select a customer.',
  }),
  amount: z.coerce
    .number()
    .positive('Please enter an amount greater than zero.')
    .finite(),
  status: z.enum(['pending', 'paid'], {
    message: 'Please select an invoice status.',
  }),
});

// Form validation state
export type State = {
  errors?: {
    customerId?: string[];
    amount?: string[];
    status?: string[];
  };
  message?: string | null;
};

// Check whether user is authenticated
async function requireAuthentication() {
  const session = await auth();

  if (!session?.user) {
    throw new Error('You must be logged in.');
  }
}

// Validate submitted invoice data
function validateInvoice(formData: FormData) {
  return InvoiceSchema.safeParse({
    customerId: formData.get('customerId'),
    amount: formData.get('amount'),
    status: formData.get('status'),
  });
}

// Convert dollar amount to cents
function toCents(amount: number) {
  const cents = Math.round(amount * 100);

  if (!Number.isSafeInteger(cents)) {
    throw new Error('Invalid invoice amount.');
  }

  return cents;
}

// ==========================================
// CREATE INVOICE
// ==========================================
export async function createInvoice(
  prevState: State,
  formData: FormData,
): Promise<State> {
  await requireAuthentication();

  const validated = validateInvoice(formData);

  if (!validated.success) {
    return {
      errors: validated.error.flatten().fieldErrors,
      message: 'Missing or invalid fields. Failed to create invoice.',
    };
  }

  const { customerId, amount, status } = validated.data;
  const amountInCents = toCents(amount);
  const date = new Date().toISOString().split('T')[0];

  try {
    await sql`
      INSERT INTO invoices (
        customer_id,
        amount,
        status,
        date
      )
      VALUES (
        ${customerId},
        ${amountInCents},
        ${status},
        ${date}
      )
    `;
  } catch (error) {
    console.error('Create invoice error:', error);

    return {
      message: 'Database error: Failed to create invoice.',
    };
  }

  revalidatePath('/dashboard/invoices');
  revalidatePath('/dashboard');

  redirect('/dashboard/invoices');
}

// ==========================================
// UPDATE INVOICE
// ==========================================
export async function updateInvoice(
  id: string,
  prevState: State,
  formData: FormData,
): Promise<State> {
  await requireAuthentication();

  const validated = validateInvoice(formData);

  if (!validated.success) {
    return {
      errors: validated.error.flatten().fieldErrors,
      message: 'Missing or invalid fields. Failed to update invoice.',
    };
  }

  const invoiceId = z.string().uuid().parse(id);

  const { customerId, amount, status } = validated.data;
  const amountInCents = toCents(amount);

  try {
    await sql`
      UPDATE invoices
      SET
        customer_id = ${customerId},
        amount = ${amountInCents},
        status = ${status}
      WHERE id = ${invoiceId}
    `;
  } catch (error) {
    console.error('Update invoice error:', error);

    return {
      message: 'Database error: Failed to update invoice.',
    };
  }

  revalidatePath('/dashboard/invoices');
  revalidatePath('/dashboard');

  redirect('/dashboard/invoices');
}

// ==========================================
// DELETE INVOICE
// ==========================================
export async function deleteInvoice(id: string) {
  await requireAuthentication();

  const invoiceId = z.string().uuid().parse(id);

  await sql`
    DELETE FROM invoices
    WHERE id = ${invoiceId}
  `;

  revalidatePath('/dashboard/invoices');
  revalidatePath('/dashboard');
}

// ==========================================
// LOGIN AUTHENTICATION
// ==========================================
export async function authenticate(
  prevState: string | undefined,
  formData: FormData,
): Promise<string | undefined> {
  try {
    await signIn('credentials', formData);
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case 'CredentialsSignin':
          return 'Invalid email or password.';

        default:
          return 'Something went wrong. Please try again.';
      }
    }

    // Important: Re-throw Next.js redirect errors
    throw error;
  }
}
