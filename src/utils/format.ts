export const formatPrice = (value: number) => `$${value.toFixed(2)}`;

export const formatDate = (ms: number) =>
    new Date(ms).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });