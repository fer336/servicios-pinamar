// Holder details shown in the footer, legal pages and LocalBusiness schema.
// Values must match the holder's ARCA registration exactly: Meta Business
// Verification compares them against it. Do not invent values.
export const legalHolder: {
  name: string | null;
  address: string | null;
  cuit: string | null;
  email: string | null;
} = {
  name: 'Cassera Fernando Ariel',
  address: 'Corbeta Belfast 1422, Valeria del Mar (7167), Provincia de Buenos Aires, Argentina',
  cuit: '23-35946257-3',
  email: 'info@serviciospinamar.com'
};
