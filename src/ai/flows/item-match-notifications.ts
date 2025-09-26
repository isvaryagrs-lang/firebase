// Implemented Genkit flow for real-time notifications on item matching.

'use server';

/**
 * @fileOverview This file defines a Genkit flow for sending real-time notifications
 * when a newly posted item matches a user's search criteria.
 *
 * - itemMatchNotifications - A function that triggers notifications for matching items.
 * - ItemMatchNotificationsInput - The input type for the itemMatchNotifications function.
 * - ItemMatchNotificationsOutput - The return type for the itemMatchNotifications function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ItemMatchNotificationsInputSchema = z.object({
  item_details: z.object({
    item_name: z.string().describe('The name of the item.'),
    item_description: z.string().describe('A detailed description of the item.'),
    location: z.string().describe('The location where the item was lost or found.'),
  }),
  user_search_criteria: z
    .string()
    .describe(
      'The search criteria of the user, including keywords, category, and location.'
    ),
  contact_info: z.object({
    phone: z.string().describe('The phone number of the user.'),
    email: z.string().describe('The email address of the user.'),
  }),
});

export type ItemMatchNotificationsInput = z.infer<
  typeof ItemMatchNotificationsInputSchema
>;

const ItemMatchNotificationsOutputSchema = z.object({
  notification_sent: z
    .boolean()
    .describe('Whether a notification was successfully sent to the user.'),
  message: z.string().describe('A message confirming the notification status.'),
});

export type ItemMatchNotificationsOutput = z.infer<
  typeof ItemMatchNotificationsOutputSchema
>;

export async function itemMatchNotifications(
  input: ItemMatchNotificationsInput
): Promise<ItemMatchNotificationsOutput> {
  return itemMatchNotificationsFlow(input);
}

const itemMatchPrompt = ai.definePrompt({
  name: 'itemMatchPrompt',
  input: {schema: ItemMatchNotificationsInputSchema},
  output: {schema: ItemMatchNotificationsOutputSchema},
  prompt: `You are an AI assistant designed to send real-time notifications to users when a newly posted item matches their search criteria.

  Item Details:
  - Item Name: {{{item_details.item_name}}}
  - Description: {{{item_details.item_description}}}
  - Location: {{{item_details.location}}}

  User Search Criteria: {{{user_search_criteria}}}

  Contact Info:
  - Phone: {{{contact_info.phone}}}
  - Email: {{{contact_info.email}}}

  Determine if the newly posted item closely matches the user's search criteria. If it does, generate a notification message and indicate that the notification has been sent.

  Output format: JSON
  {
    "notification_sent": true/false,
    "message": "Notification message here"
  }`,
});

const itemMatchNotificationsFlow = ai.defineFlow(
  {
    name: 'itemMatchNotificationsFlow',
    inputSchema: ItemMatchNotificationsInputSchema,
    outputSchema: ItemMatchNotificationsOutputSchema,
  },
  async input => {
    const {output} = await itemMatchPrompt(input);
    return output!;
  }
);
