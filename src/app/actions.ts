"use server";

import { itemMatchNotifications, type ItemMatchNotificationsInput } from '@/ai/flows/item-match-notifications';

interface FormState {
  notification_sent: boolean;
  message: string;
}

export async function checkForMatches(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const searchCriteria = formData.get("searchCriteria") as string;
  const phone = formData.get("phone") as string;
  const email = formData.get("email") as string;

  if (!searchCriteria || !phone || !email) {
    return {
      notification_sent: false,
      message: "Please fill in all fields.",
    };
  }

  // Since we are simulating a user setting up a notification *before* an item is posted,
  // we'll use a representative dummy item to trigger the AI flow logic.
  // In a real system, this flow would be triggered for each new item against saved user searches.
  const dummyItemForMatching = {
    item_name: "Generic Lost Item",
    item_description: `This is a test item to see if it matches the criteria: "${searchCriteria}"`,
    location: "Campus-wide",
  };

  const input: ItemMatchNotificationsInput = {
    item_details: dummyItemForMatching,
    user_search_criteria: searchCriteria,
    contact_info: { phone, email },
  };

  try {
    const result = await itemMatchNotifications(input);
    return result;
  } catch (error) {
    console.error("Error in Genkit flow:", error);
    return {
      notification_sent: false,
      message: "An unexpected error occurred while checking for matches.",
    };
  }
}
