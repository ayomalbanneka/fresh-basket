import { queryClient } from "@/lib/queryClient";
import { fetchAddresses } from "@/services/addresses";
import { useAppStore } from "@/store/useAppStore";
import { useQuery } from "@tanstack/react-query";

export function useAddresses() {
  const userId = useAppStore((s) => s.user?.id);
  return useQuery({
    queryKey: ["addresses", userId],
    queryFn: fetchAddresses,
    enabled: !!userId,
  });
}

export const refreshAddresses = () =>
  queryClient.invalidateQueries({ queryKey: ["addresses"] });