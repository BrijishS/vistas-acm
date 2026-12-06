export interface ContactMessage {
  name: string;
  email: string;
  branchYear: string;
  interest: string;
  message: string;
}

const CHAPTER_CONTACT_EMAIL = "nudayakumar.se@vistas.ac.in";

export function buildContactMailto(form: ContactMessage): string {
  const subjectName = form.name.replace(/[\r\n]+/g, " ").trim();
  const subject = `VISTAS ACM enquiry from ${subjectName}`;
  const details = [
    `Name: ${form.name.trim()}`,
    `Email: ${form.email.trim()}`,
    form.branchYear.trim() ? `Branch & year: ${form.branchYear.trim()}` : null,
    form.interest.trim() ? `Interested in: ${form.interest.trim()}` : null,
  ]
    .filter((line): line is string => line !== null);
  const body = [...details, "", form.message.trim()].join("\n");

  return `mailto:${CHAPTER_CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
