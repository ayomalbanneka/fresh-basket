import { supabase } from "@/lib/Supabase";

export type Address = {
  id: string;
  label: string;
  line: string;
  isDefault: boolean;
};

type Row = { id: string; label: string; line: string; is_default: boolean };

const toAddress = (r: Row): Address => ({
  id: r.id,
  label: r.label,
  line: r.line,
  isDefault: r.is_default,
});

type Input = { label: string; line: string; makeDefault: boolean };

export async function fetchAddresses(): Promise<Address[]> {
  const { data, error } = await supabase
    .from("addresses")
    .select("*")
    .order("created_at");
  if (error) throw error;
  return ((data ?? []) as Row[]).map(toAddress);
}

export async function setDefaultAddress(id: string) {
  const { error } = await supabase.rpc("set_default_address", { p_id: id });
  if (error) throw error;
}

export async function createAddress({ label, line, makeDefault }: Input) {
  const { data, error } = await supabase
    .from("addresses")
    .insert({ label, line })
    .select("id")
    .single();
  if (error) throw error;
  if (makeDefault) await setDefaultAddress(data.id as string);
}

export async function updateAddress(id: string, input: Input) {
  const { error } = await supabase
    .from("addresses")
    .update({ label: input.label, line: input.line })
    .eq("id", id);
  if (error) throw error;
  if (input.makeDefault) await setDefaultAddress(id);
}

export async function deleteAddress(id: string, wasDefault: boolean) {
  const { error } = await supabase.from("addresses").delete().eq("id", id);
  if (error) throw error;
  if (wasDefault) {
    const rest = await fetchAddresses();
    if (rest.length > 0) await setDefaultAddress(rest[0].id);
  }
}