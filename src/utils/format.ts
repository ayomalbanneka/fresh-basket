export const formatPrice = (value: number) => {
    const [whole, cents] = value.toFixed(2).split(".");
    return `Rs. ${whole.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}.${cents}`;
};

export const formatDate = (ms: number) =>
    new Date(ms).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });

export const formatStamp = (ms?: number) =>
    ms === undefined
        ? ""
        : `${new Date(ms).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}, ${new Date(ms).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}`;