export { cn } from "cn";

export function formatDate(date: string | null) {
  if (!date) return "";
  return new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

const LIMIT = 5;
export function parsedInputsPagination(
  page : number,
  limit : number,
) {
  const parsedPageToNumber = Number(page);
  const parsedLimitToNumber = Number(limit);

  const pageNumber =
    Number.isInteger(parsedPageToNumber) && parsedPageToNumber >= 1
      ? parsedPageToNumber
      : 1;
  
  const pageLimit =
    Number.isInteger(parsedLimitToNumber) && parsedLimitToNumber >= 1
      ? parsedLimitToNumber
      : LIMIT;

  return {pageNumber, pageLimit}
  
}
