import { MapPin } from "lucide-react";
import { config } from "@/lib/config";
import { pageMeta } from "@/lib/seo";
import { L } from "@/lib/i18n";
import { DirectAd } from "@/components/ads/direct-ad";

export const metadata = pageMeta("हमारे बारे में", `${config.site.name} के बारे में जानें`, "/about");

export default function AboutPage() {
  return (
    <main className="shell shell-read rise py-12 lg:py-16">
      <p className="text-sm font-medium text-primary"><L hi={config.site.name} en={config.site.nameEnglish} /></p>
      <h1 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl"><L hi="हमारे बारे में" en="About us" /></h1>
      <p className="mt-4 text-lg leading-relaxed text-muted-foreground"><L hi={`${config.site.tagline}।`} en="Every story from Ballia, first." /></p>
      <div className="article mt-10 text-[1.0625rem] leading-[1.95]">
        <p><L hi={`${config.site.name} बलिया जिले की खबरों के लिए एक स्थानीय समाचार वेबसाइट है। हमारा उद्देश्य है — बलिया की हर खबर, सबसे पहले और सही रूप में आप तक पहुँचाना।`}
          en={`${config.site.nameEnglish} is a local news website for Ballia district. Our aim is to bring you every story from Ballia, first and accurately.`} /></p>
        <h2><L hi="हमारा मिशन" en="Our mission" /></h2>
        <p><L hi="शहर, तहसील और गाँव की ज़रूरी खबरें, प्रशासन और राजनीति की जानकारी, शिक्षा, खेल, कृषि और रोज़गार से जुड़ी सूचनाएँ सरल हिंदी में देना।"
          en="To report the important news of the city, tehsils and villages, along with administration, politics, education, sports, farming and jobs, in simple language." /></p>
        <h2><L hi="संपादक" en="Editor" /></h2>
        <p><L hi="संपादक का नाम यहाँ जोड़ें।" en="Add the editor's name here." /></p>
        <h2><L hi="कार्यालय" en="Office" /></h2>
        <p className="flex items-center gap-2"><MapPin size={18} className="text-primary" /> <L hi={config.contact.address} en="Ballia, Uttar Pradesh" /></p>
      </div>
      <DirectAd className="mt-12" seed="about" />
    </main>
  );
}
