export const business = {
  name: "Sahu Fabrication Works",
  locality: "Thane West, Maharashtra",
  enquiryEmail: "sahufabrication.info@gmail.com",
  // Phone and establishment year still await owner confirmation.
  verifiedPhone: null as string | null,
  verifiedAddress:
    "Beside New Lucky Autoparts, near Riddhi Siddhi Complex, Apartment, Louis Wadi, Thane West, Thane, Maharashtra 400604, India",
  established: null as number | null,
  // TODO(owner): fill before launch
  privacyEmail: null as string | null,
  // TODO(owner): fill before launch
  retentionMonths: null as number | null,
  // TODO(owner): fill before launch
  legalOwnerName: null as string | null,
  // TODO(owner): fill before launch
  gstin: null as string | null,
  siteUrl: process.env.SITE_URL || null,
};
// Exact Sahu listing supplied by the owner and verified in Google Maps.
// Google-generated directions preserve the business feature ID and leave the
// starting point empty, so visitors can navigate from their own location.
export const directionsLink =
  "https://www.google.com/maps/dir//Sahu%20Fabrication%20Works,%20beside%20New%20Lucky%20Autoparts,%20near%20Riddhi%20Siddhi%20Complex,%20Apartment,%20Louis%20Wadi,%20Thane%20West,%20Thane,%20Maharashtra%20400604/@19.1970696,72.9622477,19z/data=!4m16!1m7!3m6!1s0x3be7b96440bfed79:0x34ea90195f1d1ef!2sSahu+Fabrication+Works!8m2!3d19.1974905!4d72.9621853!16s%2Fg%2F11_1pksfq0!4m7!1m0!1m5!1m1!1s0x3be7b96440bfed79:0x34ea90195f1d1ef!2m2!1d72.9621853!2d19.1974905";
export const mapEmbedLink =
  "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d941.9893116992394!2d72.9621853!3d19.1974905!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b96440bfed79%3A0x34ea90195f1d1ef!2sSahu%20Fabrication%20Works!5e0!3m2!1sen!2sin!4v1795357700855!5m2!1sen!2sin";
export function phoneLink(phone: string) {
  return `tel:+91${phone.replace(/\D/g, "")}`;
}
export function whatsappLink(phone: string) {
  return `https://wa.me/91${phone.replace(/\D/g, "")}`;
}
