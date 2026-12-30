export const MAIL = "contact@azuo.in";
export const LINKEDIN = "https://www.linkedin.com/company/azuo-technologies/";
/** A new message to us, opened in Gmail. */
export const gmail = (subject = "", body = "") =>
  `https://mail.google.com/mail/?${new URLSearchParams({ view: "cm", fs: "1", to: MAIL, su: subject, body })}`;
