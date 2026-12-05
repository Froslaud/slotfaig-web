export type LegalBlock = { kind: "paragraph"; text: string } | { kind: "list"; items: string[] };

export type LegalSection = {
  id: string;
  title: string;
  blocks: LegalBlock[];
};

export type LegalDocument = {
  title: string;
  summary: string;
  lastUpdated: string;
  sections: LegalSection[];
};
