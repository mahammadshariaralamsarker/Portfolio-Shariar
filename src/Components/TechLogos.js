import React from "react";
const map = { react:"react", "next.js":"nextdotjs", typescript:"typescript", javascript:"javascript", "node.js":"nodedotjs", express:"express", "express.js":"express", nestjs:"nestjs", postgresql:"postgresql", mongodb:"mongodb", prisma:"prisma", redis:"redis", docker:"docker", wordpress:"wordpress", shopify:"shopify", n8n:"n8n", tailwind:"tailwindcss", "tailwind css":"tailwindcss", redux:"redux", jwt:"jsonwebtokens", stripe:"stripe", firebase:"firebase", supabase:"supabase", vercel:"vercel", git:"git", github:"github", postman:"postman", figma:"figma", typeorm:"typeorm", cloudinary:"cloudinary" };
export default function TechLogos({ techstack, limit = 6 }) {
  if (!techstack) return null;
  const items = techstack.split(",").map((t) => t.trim()).filter(Boolean).slice(0, limit);
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      {items.map((t) => {
        const slug = map[t.toLowerCase()];
        return (
          <span key={t} className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-800 ring-1 ring-teal-100">
            {slug && <img src={`https://cdn.simpleicons.org/${slug}`} alt="" className="h-3.5 w-3.5" loading="lazy" />}
            {t}
          </span>
        );
      })}
    </div>
  );
}
