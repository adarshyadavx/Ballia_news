import { MapPin } from "lucide-react";
import { config } from "@/lib/config";
import { pageMeta } from "@/lib/seo";
import { L } from "@/lib/i18n";
import { DirectAd } from "@/components/ads/direct-ad";

export const metadata = pageMeta("हमारे बारे में", `${config.site.name} के बारे में: हमारा मिशन, हमारी खबरें कैसे तैयार होती हैं, गलती कैसे बताएं और हमसे संपर्क कैसे करें।`, "/about");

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
        {/* Shown once a name is filled in at config.json > contact.editor */}
        {config.contact.editor && <>
          <h2><L hi="संपादक" en="Editor" /></h2>
          <p>{config.contact.editor}</p>
        </>}
        <h2><L hi="हमारी खबरें कैसे तैयार होती हैं" en="How our stories are made" /></h2>
        <p><L hi="हमारी कई खबरें दूसरे समाचार माध्यमों की रिपोर्ट पर आधारित होती हैं और AI की मदद से अपने शब्दों में लिखी जाती हैं। ऐसी हर खबर के नीचे मूल स्रोत का नाम और लिंक दिया जाता है।"
          en="Many of our stories are based on reports by other news organisations and are written in our own words with the help of AI. Each of these stories names and links to its original source at the end." /></p>
        <h2><L hi="गलती सुधार" en="Corrections" /></h2>
        <p><L hi="किसी खबर में गलती दिखे तो खबर के नीचे “गलती बताएं” दबाएँ या हमें ईमेल करें। गलती होने पर सुधार किया जाएगा।"
          en="If you see a mistake, tap “Report an error” below the story or email us. Mistakes will be corrected." />{" "}
          <a href={`mailto:${config.contact.email}`}>{config.contact.email}</a></p>
        <h2><L hi="कार्यालय" en="Office" /></h2>
        <p className="flex items-center gap-2"><MapPin size={18} className="text-primary" /> <L hi={config.contact.address} en="Ballia, Uttar Pradesh" /></p>
      </div>
      <DirectAd className="mt-12" seed="about" />
    </main>
  );
}
