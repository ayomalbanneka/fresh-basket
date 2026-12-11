import EmptyState from "@/components/EmptyState";

export default function NoConnection({ onRetry }: { onRetry: () => void }) {
  return (
    <EmptyState
      icon="wifiOff"
      tone="danger"
      title="No connection"
      description="Check your internet connection and try again."
      actionLabel="Try again"
      onAction={onRetry}
    />
  );
}