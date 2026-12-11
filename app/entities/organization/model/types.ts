export interface Organization {
  id: string;
  uuid?: string;
  name?: string;
  entity_type?: string;
  legal_name?: string | null;
  trade_name?: string | null;
  legal_form?: string | null;
  siren?: string | null;
  siret?: string | null;
  vat_number?: string | null;
  share_capital?: number | string | null;
  registered_address_line_1?: string | null;
  registered_address_line_2?: string | null;
  registered_postal_code?: string | null;
  registered_city?: string | null;
  registered_country_code?: string | null;
  email?: string | null;
  phone?: string | null;
  registry_source?: string | null;
  registry_last_checked_at?: string | null;
  registry_source_updated_at?: string | null;
  created_at?: string | null;
  updated_at?: string | null;
}

export interface OrganizationCardData {
  organizationId: string;
  name?: string;
  legalName?: string | null;
  tradeName?: string | null;
  registeredAddressLine1?: string | null;
  registeredAddressLine2?: string | null;
  registeredPostalCode?: string | null;
  registeredCity?: string | null;
  legalForm?: string | null;
  createdAt?: string | null;
}

export type CollectionResponse<T> = T[] | { data: T[] };
