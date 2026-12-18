import { config } from "@/lib/config";
import { pageMeta } from "@/lib/seo";
import { L } from "@/lib/i18n";
import { DirectAd } from "@/components/ads/direct-ad";

export const metadata = pageMeta("गोपनीयता नीति और शर्तें", "गोपनीयता नीति, कुकीज़ और उपयोग की शर्तें", "/privacy");

export default function PrivacyPage() {
  const email = config.contact.email;
  return (
    <main className="shell shell-read rise py-12 lg:py-16">
      <p className="text-sm font-medium text-primary"><L hi={config.site.name} en={config.site.nameEnglish} /></p>
      <h1 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl"><L hi="गोपनीयता नीति और शर्तें" en="Privacy policy and terms" /></h1>
      <div className="article mt-10 text-[1.0625rem] leading-[1.95]">
        <h2><L hi="हम कौन-सी जानकारी लेते हैं" en="What information we collect" /></h2>
        <p><L hi="जब आप संपर्क फ़ॉर्म से हमें खबर या संदेश भेजते हैं, तो आपका नाम, फ़ोन नंबर और संदेश हमारे पास सुरक्षित रखा जाता है। इसका उपयोग केवल आपसे संपर्क करने के लिए होता है।"
          en="When you send us news or a message through the contact form, your name, phone number and message are stored securely. They are used only to contact you." /></p>
        <h2><L hi="खाता और साइन-इन (ऐप में)" en="Accounts and sign-in (in the app)" /></h2>
        <p><L hi={`बलिया न्यूज़ ऐप में साइन-इन करना पूरी तरह वैकल्पिक है; साइन-इन के बिना आप सारी खबरें पढ़ सकते हैं। यदि आप Google से साइन-इन करते हैं, तो हमें आपका नाम और ईमेल पता मिलता है। इनका उपयोग केवल आपका खाता पहचानने और आपकी सहेजी गई खबरों को आपके फ़ोन पर दिखाने के लिए होता है। हम इन्हें बेचते या किसी और को नहीं देते। आप ऐप में “मेरा खाता” खोलकर “मेरा खाता हटाएँ” दबाकर अपना खाता और सहेजी गई सभी खबरें कभी भी हमेशा के लिए हटा सकते हैं। मदद के लिए ${email} पर लिखें।`}
          en={`Signing in to the Ballia News app is entirely optional; you can read all the news without it. If you sign in with Google, we receive your name and email address. We use them only to recognise your account and to show your saved stories on your phone. We do not sell them or share them with anyone. You can delete your account and all your saved stories at any time: open “My account” in the app and tap “Delete my account”. For help, write to ${email}.`} /></p>
        <h2><L hi="कुकीज़ और एनालिटिक्स" en="Cookies and analytics" /></h2>
        <p><L hi="वेबसाइट के उपयोग को समझने के लिए हम Google Analytics या Microsoft Clarity जैसे टूल उपयोग कर सकते हैं, जो कुकीज़ का इस्तेमाल करते हैं।"
          en="To understand how the website is used, we may use tools such as Google Analytics or Microsoft Clarity, which use cookies." /></p>
        <h2><L hi="तृतीय-पक्ष विज्ञापन" en="Third-party advertising" /></h2>
        <p><L hi={`इस वेबसाइट पर Adsterra जैसे तृतीय-पक्ष विज्ञापन नेटवर्क के विज्ञापन दिखाए जा सकते हैं। ये नेटवर्क आपकी रुचि के अनुसार विज्ञापन दिखाने के लिए कुकीज़ का उपयोग कर सकते हैं। सभी विज्ञापन “प्रायोजित” के रूप में चिह्नित होते हैं। किसी आपत्तिजनक विज्ञापन की सूचना हमें ${email} पर दें।`}
          en={`This website may show ads from third-party networks such as Adsterra. These networks may use cookies to show ads based on your interests. All ads are marked “Sponsored”. Please report any objectionable ad to ${email}.`} /></p>
        <h2><L hi="उपयोग की शर्तें" en="Terms of use" /></h2>
        <p><L hi="इस वेबसाइट की सामग्री केवल सूचना के लिए है। बिना अनुमति इसकी नकल या पुनः प्रकाशन की अनुमति नहीं है। हम सटीक खबर देने का प्रयास करते हैं; गलती होने पर सुधार किया जाएगा।"
          en="The content of this website is for information only. Copying or republishing it without permission is not allowed. We try to report accurately; mistakes will be corrected." /></p>
        <h2><L hi="संपर्क" en="Contact" /></h2>
        <p>{[config.contact.email, config.contact.phone].filter(Boolean).join(" · ")}</p>
      </div>
      <DirectAd className="mt-12" seed="privacy" />
    </main>
  );
}
