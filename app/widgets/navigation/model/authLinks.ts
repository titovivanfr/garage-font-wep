export interface NavigationLink {
  label: string;
  to: string;
}

export const authNavigationLinks: NavigationLink[] = [
  { label: "Mes organisations", to: "/organizations" },
];
