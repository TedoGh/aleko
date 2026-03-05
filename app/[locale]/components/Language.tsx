// "use client";

// import { routing } from "../../i18n/routing";
// import { usePathname, useRouter } from "../../i18n/navigation";
// import { useLocale } from "next-intl";
// import { localeData } from "../../i18n/flags";

// import {
//   Select,
//   SelectContent,
//   SelectGroup,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";

// export default function Language() {
//   const pathname = usePathname();
//   const router = useRouter();
//   const locale = useLocale();

//   const otherLocales = localeData.filter((loc) => loc.code !== locale);

//   const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
//     const newLocale = e.target.value;
//     router.replace({ pathname }, { locale: newLocale });
//   };

//   return (
//     // <Select>
//     //   <SelectTrigger>
//     //     <SelectValue />
//     //   </SelectTrigger>
//     //   <SelectContent>
//     //     <SelectGroup>
//     //       <SelectItem value="light">Light</SelectItem>
//     //       <SelectItem value="dark">Dark</SelectItem>
//     //       <SelectItem value="system">System</SelectItem>
//     //     </SelectGroup>
//     //   </SelectContent>
//     // </Select>
//     <select
//       value={locale}
//       onChange={handleChange}
//       className="border px-2 py-1 rounded"
//     >
//       {routing.locales.map((code) => {
//         const lang = localeData.find((l) => l.code === code);
//         return (
//           <option key={code} value={code}>
//             {lang?.label ?? code}
//           </option>
//         );
//       })}
//     </select>
//   );
// }

"use client";
import { routing } from "../../i18n/routing";
import { Link } from "../../i18n/navigation";
import { usePathname, useRouter } from "../../i18n/navigation";
import { useLocale, useTranslations } from "next-intl";
import { localeData } from "../../i18n/flags";
import { useParams } from "next/navigation";
import Image from "next/image";

export default function Language() {
  const locales = routing.locales;
  const pathname = usePathname();
  const router = useRouter();
  const locale = useLocale();
  const params = useParams();

  const otherLocales = localeData.filter((loc) => loc.code !== locale);

  // console.log(otherLocales);

  const handleClick = (newLang: string) => {
    router.replace({ pathname }, { locale: newLang });
  };

  return (
    <div className="flex gap-6">
      {/* {otherLocales.map(({ code, label, flag }) => (
        <button
          key={code}
          onClick={() => handleClick(code)}
          className="flex items-center gap-1 border px-2 py-1 rounded hover:bg-gray-100 transition"
        >
          <span dangerouslySetInnerHTML={{ __html: flag }} />

          <span>{label}</span>
        </button>
      ))} */}
      {otherLocales.map(({ code, label, flag }) => (
        <Link key={code} locale={code} href={pathname} className="">
          <div className="flex items-center gap-2">
            <Image src={flag.src} width={20} height={20} alt={code} />
            <span className="font-bold">{label}</span>
          </div>
        </Link>
      ))}
    </div>
  );
}
