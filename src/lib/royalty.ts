import { supabase } from "./supabase"
import type { Database } from "./database.types"

export type RoyaltyHouseRow =
  Database["public"]["Tables"]["royalty_houses"]["Row"]

export async function fetchRoyaltyHouses(): Promise<RoyaltyHouseRow[]> {
  if (!supabase) throw new Error("Supabase ist nicht konfiguriert.")

  const { data, error } = await supabase
    .from("royalty_houses")
    .select("*")
    .order("year", { ascending: false })

  if (error) throw error
  return data ?? []
}
