// Public identifier matched to the business name, address and professional phone.
export const businessPlaceId = "ChIJbxzNUeZ75kcR1z8nImcG3W0";

export const businessProfileUrl =
  `https://www.google.com/maps/search/?api=1&query=Smarter%20Logic%20Web%2C%20Boulogne-Billancourt&query_place_id=${businessPlaceId}`;

export function validSummary(rating: unknown, total: unknown) {
  return typeof rating === "number" && rating >= 1 && rating <= 5 &&
    typeof total === "number" && Number.isSafeInteger(total) && total > 0;
}
