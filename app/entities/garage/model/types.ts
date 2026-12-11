export interface Garage {
  id: string;
  organization_id?: string | null;
  owner_id?: string | null;
  supplier_id?: string | null;
  postal_code?: string | null;
  city?: string | null;
  state?: string | null;
  address?: string | null;
  address_second?: string | null;
  country?: string | null;
  company_name?: string | null;
  company_tax_id?: string | null;
  company_email?: string | null;
  company_phone?: string | null;
  company_logo?: string | null;
  siret?: string | null;
  ape_code?: string | null;
  timezone?: string | null;
  opened_at?: string | null;
  closed_at?: string | null;
  registry_source?: string | null;
  registry_last_checked_at?: string | null;
  registry_source_updated_at?: string | null;
  created_at?: string | null;
  updated_at?: string | null;
}

export type GarageCardData = Garage;
