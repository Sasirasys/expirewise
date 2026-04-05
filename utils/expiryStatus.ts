export const expiryStatus = (expiryDate: Date) => {
  const today = new Date();
  const diffMs = expiryDate.getTime() - today.setHours(0, 0, 0, 0);
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays < 0) {
    return { label: "Expired", className: "bg-red-100 text-red-700" };
  }
  if (diffDays === 0) {
    return {
      label: "Expires today",
      className: "bg-orange-100 text-orange-700",
    };
  }
  if (diffDays <= 3) {
    return {
      label: `Expiring in ${diffDays} day${diffDays === 1 ? "" : "s"}`,
      className: "bg-orange-100 text-orange-700",
    };
  }
  if (diffDays <= 7) {
    return {
      label: `Expiring in ${diffDays} days`,
      className: "bg-yellow-100 text-yellow-700",
    };
  }
  return { label: "Fresh", className: "bg-green-100 text-green-700" };
};
