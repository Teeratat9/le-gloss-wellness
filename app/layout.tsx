import type { Metadata } from "next";
import "./globals.css";
import ThemeSwitcher from "@/components/ThemeSwitcher";

export const metadata: Metadata = {
  title: "Le Gloss Wellness Clinic — คลินิกความงามและเวลเนส | อารีย์ กรุงเทพฯ",
  description:
    "Le Gloss Wellness Clinic คลินิกความงามและเวลเนสระดับพรีเมียม ย่านอารีย์ กรุงเทพฯ ดูแลโดยทีมแพทย์ บริการ Gloss Slim Perfect วิตามินช่วยผอมเร่งการเผาผลาญ, Skin Booster ฟื้นบำรุงผิวหน้าใส และรักษาเส้นเลือดขอด เปิดทุกวัน 10.00–21.00 น.",
  keywords: [
    "Le Gloss", "Le Gloss Wellness Clinic", "เลอกลอส", "คลินิกความงาม", "คลินิกเวชกรรม",
    "คลินิกอารีย์", "wellness clinic อารีย์", "คลินิกความงามอารีย์", "คลินิกความงามกรุงเทพ",
    "Gloss Slim Perfect", "วิตามินช่วยผอม", "เร่งการเผาผลาญ", "ลดน้ำหนัก",
    "Skin Booster", "สกินบูสเตอร์", "ฟื้นบำรุงผิว", "หน้าใส", "ผิวใส",
    "รักษาเส้นเลือดขอด", "เส้นเลือดขอด", "IV Drip", "ดริปวิตามิน",
    "ทีมแพทย์", "wellness", "beauty clinic",
  ],
  openGraph: {
    title: "Le Gloss Wellness Clinic — คลินิกความงามและเวลเนส ย่านอารีย์",
    description:
      "Your ultimate Beauty Destination — ดูแลความงามอย่างมีระดับ โดยทีมแพทย์ ย่านอารีย์ กรุงเทพฯ เปิดทุกวัน 10.00–21.00 น.",
    locale: "th_TH",
    type: "website",
    siteName: "Le Gloss Wellness Clinic",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <head>
        {/* Apply saved theme before paint to avoid a flash of the default theme */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('legloss-theme');if(t==='ci'||t==='gold'||t==='rose'||t==='blue'){document.documentElement.setAttribute('data-theme',t);}}catch(e){}})();`,
          }}
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&family=Prompt:wght@300;400;500;600;700&family=Trirong:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        {children}
        <ThemeSwitcher />
      </body>
    </html>
  );
}
