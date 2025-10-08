// src/lib/admin.ts

export const isAdmin = (email: string | null | undefined): boolean => {
  const adminEmails = process.env.NEXT_PUBLIC_ADMIN_EMAILS ? process.env.NEXT_PUBLIC_ADMIN_EMAILS.split(',').map(e => e.trim()) : [];
  return email ? adminEmails.includes(email) : false;
};
