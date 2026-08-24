import { z } from "zod";

export const affiliateClickSchema = z.object({
  affiliateLinkId: z.string().min(1),
  userId: z.string().optional(),
  sessionId: z.string().optional(),
  referrer: z.string().url().optional()
});

export const liveCallRsvpSchema = z.object({
  liveCallId: z.string().min(1),
  userId: z.string().min(1),
  status: z.enum(["going", "cancelled"]).default("going")
});

export const notificationReadSchema = z.object({
  notificationId: z.string().min(1),
  userId: z.string().min(1)
});

export const brokerVerificationActionSchema = z.object({
  userId: z.string().min(1),
  action: z.enum(["approve_100", "approve_500", "pending", "expire", "suspend"]),
  notes: z.string().max(2000).optional()
});
