import { z } from 'zod';

export const complaintSchema = z.object({
  customer_name: z.string().trim().min(2).max(100),
  customer_email: z.string().trim().email().max(254),
  order_id: z.string().min(4).max(30).regex(/^\S+$/u),
  complaint_subject: z.string().trim().min(3).max(150),
  complaint_description: z.string().trim().min(10).max(5000),
  previous_contact_attempts: z.number().int().min(0).max(99),
}).strict();

export type Complaint = z.infer<typeof complaintSchema>;
export const ticketIdSchema = z.string().regex(/^RIQ-\d{8}-[A-Za-z0-9]{6}$/);
