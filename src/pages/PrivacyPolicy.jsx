const Section = ({ title, children }) => (
  <section className="border-b border-gray-200 py-8 last:border-b-0">
    <h2 className="text-xl font-bold text-gray-900">{title}</h2>
    <div className="mt-4 space-y-4 leading-7 text-gray-600">{children}</div>
  </section>
);

const ItemList = ({ items }) => (
  <ul className="list-disc space-y-2 pl-6">
    {items.map((item) => <li key={item}>{item}</li>)}
  </ul>
);

export default function PrivacyPolicy() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="mb-8 rounded-2xl bg-blood-700 px-6 py-10 text-white sm:px-10">
        <p className="text-sm font-semibold uppercase tracking-widest text-blood-100">BloodMe · Privacy</p>
        <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">Privacy Policy</h1>
        <p className="mt-4 text-blood-100">Effective Date: November 28, 2026</p>
      </header>

      <div className="rounded-2xl bg-white px-6 shadow-sm ring-1 ring-gray-200 sm:px-10">
        <div className="border-b border-gray-200 py-6 leading-7 text-gray-600">
          <p><strong className="text-gray-900">App:</strong> BloodMe (<code>com.bloodme.app</code>)</p>
          <p><strong className="text-gray-900">Developer / Organization:</strong> Norvexa Technologies</p>
          <p><strong className="text-gray-900">Contact:</strong> <a className="text-blood-700 underline" href="mailto:support@bloodme.in">support@bloodme.in</a></p>
        </div>

        <Section title="1. Introduction">
          <p>Norvexa Technologies (“we,” “our,” or “us”) operates the BloodMe mobile application (the “App”). This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use the App. By using BloodMe, you agree to the collection and use of information in accordance with this policy.</p>
        </Section>

        <Section title="2. Information We Collect">
          <h3 className="font-semibold text-gray-900">a. Personal and account information</h3>
          <p>When you register as an individual user or an organization, we collect:</p>
          <ItemList items={["Name", "Email address", "Phone number", "Blood group or blood type", "Password, stored in encrypted or hashed form", "Donation history, such as donation count and latest donation date", "Organization details, if you register as a blood bank or organization"]} />

          <h3 className="pt-2 font-semibold text-gray-900">b. Blood request information</h3>
          <p>When you create or respond to a blood request, we collect the patient name, required blood group and number of units, hospital name and address, contact phone number, optional notes, urgency or priority level, and request status.</p>

          <h3 className="pt-2 font-semibold text-gray-900">c. Location information</h3>
          <p>With your permission, we collect precise and approximate location data (including <code>ACCESS_FINE_LOCATION</code> and <code>ACCESS_COARSE_LOCATION</code>) while you use the App to attach your location to a blood request, find nearby active blood requests and calculate distance, and display map locations using Google Maps. Location data is used only while you use location-dependent features and is not collected in the background for advertising.</p>

          <h3 className="pt-2 font-semibold text-gray-900">d. Device and notification data</h3>
          <p>We collect your Firebase Cloud Messaging (FCM) token to send push notifications (including through <code>POST_NOTIFICATIONS</code>) about urgent blood requests matching your blood type and updates when a donor responds to or confirms your blood request.</p>
        </Section>

        <Section title="3. How We Use Your Information">
          <p>We use collected information to:</p>
          <ItemList items={["Create and manage your user or organization account", "Connect blood requesters with eligible donors nearby", "Send real-time push notifications for blood requests and donor responses", "Display donation history and active request status", "Maintain App security, prevent misuse, and respond to support inquiries"]} />
        </Section>

        <Section title="4. How Your Information Is Shared">
          <ul className="list-disc space-y-3 pl-6">
            <li><strong className="text-gray-900">Between users:</strong> When you post a blood request, details such as the patient name, blood group, units needed, hospital name and address, and contact phone number are visible to other logged-in users so donors can respond or call you. When you respond as a donor, your name, blood type, and phone number may be shared with the requester.</li>
            <li><strong className="text-gray-900">Service providers:</strong> Google Firebase (Firebase Cloud Messaging) is used to deliver push notifications. Google Maps Platform is used to display maps and location data. These providers may process data under their own privacy policies.</li>
            <li><strong className="text-gray-900">Legal requirements:</strong> We may disclose information if required by law or in response to valid legal requests.</li>
            <li><strong className="text-gray-900">No sale of data:</strong> We do not sell, rent, or trade your personal information to third parties for marketing or advertising.</li>
          </ul>
        </Section>

        <Section title="5. Data Storage and Security">
          <p>Authentication tokens and session data are stored locally on your device using secure storage (<code>flutter_secure_storage</code> and <code>shared_preferences</code>). Server-side data is transmitted over HTTPS and stored on secured servers. However, no method of electronic transmission or storage is 100% secure, and we cannot guarantee absolute security.</p>
        </Section>

        <Section title="6. Data Retention and Account Deletion">
          <p>We retain your personal data only as long as your account is active or as needed to provide our services.</p>
          <p>You may request deletion of your account and associated personal data at any time by emailing <a className="text-blood-700 underline" href="mailto:support@bloodme.in?subject=Account%20Deletion%20Request">support@bloodme.in</a> with the subject line “Account Deletion Request” and your registered email address. Upon verification, we will delete or anonymize your personal account data within 30 days, except where retention is required by law.</p>
        </Section>

        <Section title="7. Children’s Privacy">
          <p>BloodMe is not intended for children under the age of 13 (or the minimum legal age in your jurisdiction; blood donation eligibility generally requires users to be 18 or older). We do not knowingly collect personal information from children under 13. If you believe a child has provided us with personal data, contact us so we can delete it.</p>
        </Section>

        <Section title="8. Medical Disclaimer">
          <p>BloodMe is a platform to help connect blood donors and requesters. We do not provide medical advice, blood screening, or healthcare services, and we are not responsible for medical procedures or interactions between users.</p>
        </Section>

        <Section title="9. Changes to This Privacy Policy">
          <p>We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated effective date.</p>
        </Section>

        <Section title="10. Contact Us">
          <p>If you have questions or requests regarding this Privacy Policy, contact us at <a className="text-blood-700 underline" href="mailto:support@bloodme.in">support@bloodme.in</a>.</p>
          <p><strong className="text-gray-900">Developer / Organization:</strong> Norvexa Technologies</p>
        </Section>
      </div>
    </article>
  );
}
