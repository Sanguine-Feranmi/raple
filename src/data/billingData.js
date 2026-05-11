export const paymentHistory = Array.from({ length: 4 }, (_, i) => ({
  id:           i + 1,
  no:           'EKG464SJFN17',
  invoiceDate:  '10 Dec, 2021',
  datePaid:     '10 Dec, 2021',
  status:       i === 0 ? 'Pending' : 'Completed',
  method:       '0077 **** **** 3814 (Visa)',
  subscription: 'Premium (Yearly)',
  amount:       '$129.99 USD',
}));
