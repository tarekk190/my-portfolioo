import { content, links } from "@/content/content";

export const dynamic = "force-static";

/** vCard for "Save contact". The phone number lives only in this file, never on the page. */
export function GET() {
  const { identity } = content;
  const [first, ...rest] = identity.name.split(" ");
  const phone = "+" + links.whatsapp.replace(/\D/g, "");
  const card = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${rest.join(" ")};${first};;;`,
    `FN:${identity.name}`,
    `TITLE:${identity.role}`,
    `NOTE:Model ${identity.model}`,
    `EMAIL;TYPE=INTERNET:${links.email}`,
    `TEL;TYPE=CELL:${phone}`,
    `ADR;TYPE=WORK:;;;${identity.city};;;${identity.country}`,
    `URL:${links.site}`,
    `X-SOCIALPROFILE;TYPE=linkedin:${links.linkedin}`,
    `X-SOCIALPROFILE;TYPE=github:${links.github}`,
    "END:VCARD",
    "",
  ].join("\r\n");
  return new Response(card, {
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": 'attachment; filename="tarek-helal-th01.vcf"',
    },
  });
}
