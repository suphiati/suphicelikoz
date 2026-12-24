/* =============================================================================
   Gardivo bölümü (yalnızca İngilizce): ürün özeti, gizlilik politikası,
   kullanım koşulları, abonelik koşulları ve destek. Google Play ve App Store
   bu adresleri ister. Bu sayfalar ana menüde ve proje listesinde yoktur; site
   haritasındadır. Metinler uygulamanın yaptığını anlatır (gardivo deposu:
   CLAUDE.md "Privacy" maddesi ve docs/store/listing.md); uygulama ya da fiyat
   değişirse burası da değişir. Yer tutucular content/duskpath.js'teki gibidir.
   ========================================================================== */
"use strict";

const UPDATED = "24 December 2026";
const OPERATOR = "Suphi Atılım Çeliköz - SafeCargo Yazılım Teknoloji ve Danışmanlık Hizmetleri (Türkiye)";

const contact = function (intro) {
  return [
    '<section id="contact" aria-labelledby="contact-h">',
    '<h2 id="contact-h">Contact</h2>',
    intro,
    "</section>"
  ].join("\n");
};

module.exports = {
  updated: UPDATED,
  operator: OPERATOR,
  navLabel: "Gardivo",
  order: ["overview", "privacy", "terms", "subscription", "support"],
  pages: {
    overview: {
      path: "/gardivo/",
      nav: "Overview",
      title: "Gardivo: garden planner and step-by-step growing guide",
      description: "Gardivo is a garden planner that shows a first-time grower what to do for 106 fruits, vegetables and herbs, from seed to harvest, without chemical sprays.",
      kicker: "Gardivo",
      heading: "From seed to harvest, naturally.",
      lead: "Pick a plant. Gardivo shows you what to do from the first handful of soil to the harvest, without chemical sprays.",
      body: [
        '<section aria-labelledby="get-h">',
        '<h2 id="get-h">What you get</h2>',
        "<ul>",
        "<li><strong>Step-by-step guides.</strong> Ten clear steps for each of 106 fruits, vegetables and herbs: site, soil, sowing, early care, watering, feeding, protection, ripeness, harvest and storage.</li>",
        "<li><strong>Your garden, day by day.</strong> A to-do list, one reminder on days when a plant needs something, and a journal for watering, feeding, harvests, notes, photos and costs.</li>",
        "<li><strong>A calendar for where you live.</strong> What to sow, plant and pick each month in your region, with a 7-day forecast and frost notes.</li>",
        "<li><strong>Natural answers.</strong> A problem finder with natural fixes for pests and diseases, and a leaf atlas to compare your leaf with photos of healthy and sick leaves.</li>",
        "<li><strong>A bed planner.</strong> Enter the size of a bed, add crops row by row and see how many plants fit.</li>",
        "<li><strong>Private and offline.</strong> No account and no ads. Your garden, journal and photos stay on your phone.</li>",
        "</ul>",
        "</section>",
        '<section aria-labelledby="natural-h">',
        '<h2 id="natural-h">Grown naturally</h2>',
        "<p>Every guide in Gardivo works without synthetic pesticides, weedkillers or artificial fertilizers. Prevention comes first, then hands, water, nets and helpful insects.</p>",
        "</section>",
        '<section aria-labelledby="pro-h">',
        '<h2 id="pro-h">Gardivo Pro</h2>',
        '<p>Gardivo Pro is the app\'s subscription: USD 2.99 a month or USD 14.99 a year in the United States, charged by the Apple App Store or Google Play. New subscribers start with a 3-day free trial. The purchase screen shows what it includes and the price in your currency before you buy. See <a href="/gardivo-subscription/">Subscription</a>.</p>',
        "</section>",
        '<section aria-labelledby="avail-h">',
        '<h2 id="avail-h">Availability</h2>',
        "<p>Gardivo is coming to Google Play and the App Store. The app is in English.</p>",
        "</section>",
        '<section aria-labelledby="more-h">',
        '<h2 id="more-h">Read more</h2>',
        "<ul>",
        '<li><a href="/gardivo-privacy/">Privacy policy</a>: what the app stores and what leaves your phone.</li>',
        '<li><a href="/gardivo-terms/">Terms of use</a>: the rules for using the app.</li>',
        '<li><a href="/gardivo-subscription/">Subscription</a>: prices, renewal, cancelling and refunds.</li>',
        '<li><a href="/gardivo-support/">Support</a>: common questions and contact.</li>',
        "</ul>",
        "</section>"
      ].join("\n")
    },

    privacy: {
      path: "/gardivo-privacy/",
      nav: "Privacy policy",
      title: "Gardivo privacy policy",
      description: "The Gardivo privacy policy: what the app stores on your phone, the two things that leave it (your weather place and your purchase), permissions and deleting your data.",
      kicker: "Gardivo",
      heading: "Privacy policy",
      lead: "Gardivo keeps your garden on your own phone. This page says what the app stores, what leaves your phone and who receives it.",
      body: [
        '<p class="dp-meta">Last updated: ' + UPDATED + ". Controller: " + OPERATOR + ". Privacy contact: {{mailref}}.</p>",

        '<section aria-labelledby="p1">',
        '<h2 id="p1">1. In short</h2>',
        "<ul>",
        "<li>Gardivo has no account, no ads, no analytics and no tracking.</li>",
        "<li>Your plantings, journal and photos are stored on your phone and are not sent to us.</li>",
        "<li>Two things leave your phone: the weather place you choose goes to a weather service to get the forecast, and your subscription status and purchases go through the app store and our subscription provider.</li>",
        "</ul>",
        "</section>",

        '<section aria-labelledby="p2">',
        '<h2 id="p2">2. What the app stores on your phone</h2>',
        "<p>Your plantings (plant, name, variety, place and dates), the jobs and checklist items you tick, your journal (watering, feeding, harvests, notes, costs and photos), your bed plans, your saved plants and your settings (region, weather place, reminder hour and currency). All of it lives in a database and a photo folder inside the app on this phone. We have no copy of it and cannot see it.</p>",
        "</section>",

        '<section aria-labelledby="p3">',
        '<h2 id="p3">3. What leaves your phone</h2>',
        '<div class="table-wrap" role="region" aria-labelledby="p3" tabindex="0">',
        "<table>",
        '<thead><tr><th scope="col">Data</th><th scope="col">Why</th><th scope="col">Who receives it</th></tr></thead>',
        "<tbody>",
        "<tr><td>Weather place: the coordinates of the place you choose, rounded to two decimals (about a kilometre), or the town name you type to find it</td><td>To show the 7-day forecast and frost notes, and to find the town you search for.</td><td>Open-Meteo (open-meteo.com), a weather service</td></tr>",
        "<tr><td>Subscription status and purchases: a random app user identifier, your app version, your phone type and its system version and, if you subscribe, which plan you bought, when it started and when it renews or ends, and the store's transaction records. No name, email address or card details.</td><td>To check whether Gardivo Pro is active, to unlock it when you buy, and to give it back after you reinstall the app or change phones.</td><td>The Apple App Store or Google Play; RevenueCat, our subscription provider (United States)</td></tr>",
        "</tbody>",
        "</table>",
        "</div>",
        "<p>Like any internet service, these providers see the IP address your phone connects from. The app sends nothing else, and it sends nothing to us: we run no server for Gardivo.</p>",
        "</section>",

        '<section aria-labelledby="p4">',
        '<h2 id="p4">4. Permissions</h2>',
        "<ul>",
        "<li><strong>Notifications.</strong> Reminders are scheduled on your phone by the app itself. There is no push service, and you can switch reminders off in Settings.</li>",
        "<li><strong>Location.</strong> Only when you choose to set your weather place from your location. The app asks for your approximate location, reads it once, rounds it and keeps it as your weather place. You can type a town instead, and you can remove the place in Settings.</li>",
        "<li><strong>Photos and camera.</strong> A photo you pick or take for your journal is copied into the app's own folder on this phone. It is never uploaded.</li>",
        "</ul>",
        "</section>",

        '<section aria-labelledby="p5">',
        '<h2 id="p5">5. What the app does not do</h2>',
        "<p>There is no account and no sign-in. There are no ads, no analytics, no advertising identifiers and no tracking across apps or websites. We do not sell or share your data. The app does not read your contacts, and it reads no photo other than the ones you pick.</p>",
        "</section>",

        '<section aria-labelledby="p6">',
        '<h2 id="p6">6. Backups and sharing</h2>',
        "<p>Tools › Backup and restore saves your plantings, jobs done, journal, beds and settings to a file and hands it to your phone's share sheet. Photos are not in the file. Where the file goes next is your choice, and the privacy terms of the app or service you pick apply there. Restoring reads only the file you choose. Your phone's own backup (Android backup or iCloud) may keep a copy of the app's data under your account; that copy follows your phone's backup settings.</p>",
        "</section>",

        '<section aria-labelledby="p7">',
        '<h2 id="p7">7. Keeping and deleting your data</h2>',
        "<ul>",
        "<li>On your phone, your data stays until you delete it. Deleting a planting deletes its journal, photos and progress. Removing the weather place in Settings deletes it. Uninstalling the app deletes everything the app stored.</li>",
        "<li>Forecast requests carry no identifier of yours. Open-Meteo handles them under its own terms.</li>",
        "<li>The app stores and our subscription provider keep purchase records under their own rules and the law that applies to them. To have the record at our subscription provider deleted, write to us with the purchase identifier shown in the app under About Gardivo.</li>",
        "</ul>",
        "</section>",

        '<section aria-labelledby="p8">',
        '<h2 id="p8">8. Legal bases</h2>',
        "<p>Where a data protection law such as GDPR, UK GDPR or KVKK applies: we use your weather place to give you the forecast you ask for, and subscription and purchase information to provide the subscription (performance of a contract) and to keep the records the law requires (legal obligation). The app does no optional tracking, so there is nothing to consent to.</p>",
        "</section>",

        '<section aria-labelledby="p9">',
        '<h2 id="p9">9. Your rights</h2>',
        "<p>You can see, change and delete your garden data in the app at any time, and take a copy of it with a backup file. For subscription and purchase information you can ask us for access, correction or deletion, object to its use, and complain to your data protection authority. We answer within 30 days.</p>",
        "</section>",

        '<section aria-labelledby="p10">',
        '<h2 id="p10">10. Children</h2>',
        "<p>Gardivo is a general gardening app. It is not directed at children under 13, and we do not knowingly collect personal data from children.</p>",
        "</section>",

        contact("<p>We will post changes to this policy here. Controller: " + OPERATOR + ". Email: {{mail}}</p>")
      ].join("\n")
    },

    terms: {
      path: "/gardivo-terms/",
      nav: "Terms of use",
      title: "Gardivo terms of use",
      description: "The terms of use for the Gardivo app: growing advice, your garden data and backups, the Gardivo Pro subscription, liability, governing law and contact.",
      kicker: "Gardivo",
      heading: "Terms of use",
      body: [
        '<p class="dp-meta">Last updated: ' + UPDATED + ". Provider: " + OPERATOR + ".</p>",

        '<section aria-labelledby="t1">',
        '<h2 id="t1">1. The app</h2>',
        "<p>Gardivo is a gardening guide and planner for your personal, non-commercial use. It has no account. It is meant for people aged 13 and over. If you are under 18, buy a subscription only with the permission of a parent or guardian.</p>",
        "</section>",

        '<section aria-labelledby="t2">',
        '<h2 id="t2">2. Growing advice</h2>',
        "<ul>",
        "<li>The guides are general gardening information for home growers. They are not professional agricultural, medical or nutritional advice.</li>",
        "<li>Weather, soil, varieties and care differ from garden to garden, so we cannot promise that a plant will grow or how much it will yield. Dates, amounts and days to harvest are guides, not guarantees.</li>",
        "<li>Be sure what a plant is, and which parts of it are safe to eat, before you eat it. Follow the label and your local rules for any product you use on your plants.</li>",
        "<li>Forecasts and frost notes come from a weather service and can be wrong.</li>",
        "</ul>",
        "</section>",

        '<section aria-labelledby="t3">',
        '<h2 id="t3">3. Your garden data and backups</h2>',
        "<p>Your garden, journal and photos stay on your phone, and they stay yours. We have no copy, so we cannot restore them if your phone is lost or the app is deleted. Save a backup file (Tools › Backup and restore) and keep it somewhere safe. Photos are not included in the file.</p>",
        "</section>",

        '<section aria-labelledby="t4">',
        '<h2 id="t4">4. Gardivo Pro</h2>',
        "<ul>",
        "<li>Gardivo Pro is a paid subscription. What it includes, the price in your currency, the billing period and the 3-day free trial are shown in the app and the store before you buy.</li>",
        "<li>Payment is taken by the Apple App Store or Google Play. The subscription renews automatically until you cancel it in your store account, at least 24 hours before the current period ends.</li>",
        "<li>Refunds are handled by the store under its policy. When a subscription is refunded or ends, the features that need Gardivo Pro stop. Your garden data stays on your phone.</li>",
        '<li>The <a href="/gardivo-subscription/">subscription terms</a> are part of these terms.</li>',
        "</ul>",
        "<p>Consumer rights that the law gives you, such as a right of withdrawal, are not limited by these terms.</p>",
        "</section>",

        '<section aria-labelledby="t5">',
        '<h2 id="t5">5. Content and credits</h2>',
        "<p>The guides, pictures and software in Gardivo belong to us or are used under licence. You may use them for your own gardening. Do not copy, resell or redistribute the app or its guides. Weather data comes from Open-Meteo and the leaf photos from the PlantVillage dataset, both under CC BY 4.0; they are credited in the app under About Gardivo.</p>",
        "</section>",

        '<section aria-labelledby="t6">',
        '<h2 id="t6">6. Acceptable use</h2>',
        "<p>Do not use the app to break the law or the rights of others. Do not tamper with purchases or try to get paid features without paying for them.</p>",
        "</section>",

        '<section aria-labelledby="t7">',
        '<h2 id="t7">7. Availability and changes</h2>',
        "<p>We may change or improve the app through updates from the store, and features may change. The forecast needs an internet connection and depends on a weather service that we do not control. We may update these terms and will post the new version on this page with its date.</p>",
        "</section>",

        '<section aria-labelledby="t8">',
        '<h2 id="t8">8. Apple App Store and Google Play</h2>',
        "<p>These terms are between you and us, not Apple or Google. The stores are not responsible for the app or its content and have no duty to provide support for it. If you got the app from the App Store: your licence covers the Apple devices you own or control, as the App Store rules allow; if the app fails to meet a warranty that applies, you may tell Apple and Apple will refund the purchase price, and beyond that Apple has no warranty obligation for the app; Apple and its subsidiaries may rely on these terms as third-party beneficiaries. You confirm that you are not in a country under a United States government embargo and are not on a United States government list of prohibited or restricted parties.</p>",
        "</section>",

        '<section aria-labelledby="t9">',
        '<h2 id="t9">9. Liability</h2>',
        "<p>Nothing in these terms excludes or limits any liability that the law of your country does not allow us to exclude or limit, or any right you have as a consumer. Within those limits the app is provided as it is: gardening depends on weather, soil and care that we cannot see, and we are not responsible for plants that fail or harvests that fall short.</p>",
        "</section>",

        '<section aria-labelledby="t10">',
        '<h2 id="t10">10. Stopping</h2>',
        "<p>You can stop using Gardivo at any time. Cancel a subscription in your store account; uninstalling the app does not cancel it. Uninstalling deletes the data the app stored on your phone.</p>",
        "</section>",

        '<section aria-labelledby="t11">',
        '<h2 id="t11">11. Law and disputes</h2>',
        "<p>These terms are governed by the laws of the Republic of Türkiye. If you are a consumer, you keep the protection of the mandatory laws of the country where you live, and you may bring a claim in the courts of that country.</p>",
        "</section>",

        contact("<p>Provider: " + OPERATOR + ". Email: {{mail}}</p>")
      ].join("\n")
    },

    subscription: {
      path: "/gardivo-subscription/",
      nav: "Subscription",
      title: "Gardivo Pro subscription: prices, renewal and cancelling",
      description: "The Gardivo Pro subscription terms: monthly and yearly prices, the 3-day free trial, automatic renewal, how to cancel, refunds and getting your purchase back on a new phone.",
      kicker: "Gardivo",
      heading: "Subscription",
      lead: "Gardivo Pro is the paid subscription for Gardivo. The purchase screen in the app shows what it includes, the price in your currency and the 3-day free trial before you confirm.",
      body: [
        '<p class="dp-meta">Last updated: ' + UPDATED + ". Provider: " + OPERATOR + '. These subscription terms are part of the <a href="/gardivo-terms/">terms of use</a>.</p>',

        '<section aria-labelledby="s1">',
        '<h2 id="s1">Plans and prices</h2>',
        '<div class="table-wrap" role="region" aria-labelledby="s1" tabindex="0">',
        "<table>",
        '<thead><tr><th scope="col">Plan</th><th scope="col">Period</th><th scope="col">Free trial</th><th scope="col">Price in the United States</th></tr></thead>',
        "<tbody>",
        "<tr><td>Gardivo Pro Monthly</td><td>1 month</td><td>3 days</td><td>USD 2.99</td></tr>",
        "<tr><td>Gardivo Pro Yearly</td><td>1 year</td><td>3 days</td><td>USD 14.99</td></tr>",
        "</tbody>",
        "</table>",
        "</div>",
        "<p>In other countries the store sets the price in your currency, and it may include tax. The price you pay is the one the store shows when you confirm.</p>",
        "</section>",

        '<section aria-labelledby="s2">',
        '<h2 id="s2">Payment and renewal</h2>',
        "<ul>",
        "<li>Payment is charged to your Apple or Google Play account when you confirm the purchase or, with a free trial, when the trial ends.</li>",
        "<li>The subscription renews automatically for the same period, at the price then shown in the store, unless you cancel at least 24 hours before the current period ends.</li>",
        "<li>Your account is charged for the renewal within 24 hours before the current period ends.</li>",
        "</ul>",
        "</section>",

        '<section aria-labelledby="s3">',
        '<h2 id="s3">Free trial</h2>',
        "<p>Both plans start with a 3-day free trial for new subscribers, once per App Store or Google Play account. The store shows the trial and the date of the first charge before you confirm. When the 3 days end, the subscription begins and you are charged the price of the plan you chose, unless you cancelled at least 24 hours before the trial ended. If you cancel during the trial, you are not charged.</p>",
        "</section>",

        '<section aria-labelledby="s4">',
        '<h2 id="s4">Cancelling</h2>',
        "<ul>",
        "<li><strong>iPhone:</strong> Settings › your name › Subscriptions › Gardivo › Cancel subscription.</li>",
        "<li><strong>Android:</strong> Google Play › your profile picture › Payments and subscriptions › Subscriptions › Gardivo › Cancel subscription.</li>",
        "</ul>",
        "<p>Cancelling stops the next renewal. You keep Gardivo Pro until the period you paid for ends. Uninstalling the app does not cancel a subscription.</p>",
        "</section>",

        '<section aria-labelledby="s5">',
        '<h2 id="s5">Refunds</h2>',
        '<p>Apple and Google take the payment, so they decide refunds under their own policies. Ask Apple at <a href="https://reportaproblem.apple.com/" rel="noopener">reportaproblem.apple.com</a>, or ask Google Play from your order history. Any right of withdrawal or refund that the law of your country gives you is not limited by this page.</p>',
        "</section>",

        '<section aria-labelledby="s6">',
        '<h2 id="s6">Price changes</h2>',
        "<p>If the price of your plan changes, the store tells you before the change takes effect and, where that is required, asks you to agree. If you do not agree, the subscription ends when the period you paid for ends.</p>",
        "</section>",

        '<section aria-labelledby="s7">',
        '<h2 id="s7">A new phone or a reinstall</h2>',
        "<p>Gardivo has no account: your subscription belongs to your App Store or Google Play account. Open the subscription screen in Gardivo and choose Restore purchases while you are signed in to the same store account.</p>",
        "</section>",

        '<section aria-labelledby="s8">',
        '<h2 id="s8">When a subscription ends</h2>',
        "<p>The features that need Gardivo Pro stop. Your garden, journal and photos stay on your phone.</p>",
        "</section>",

        contact("<p>Questions about a purchase: {{mail}}. Tell us which store you bought from. We never need your card details.</p>")
      ].join("\n")
    },

    support: {
      path: "/gardivo-support/",
      nav: "Support",
      title: "Gardivo support and contact",
      description: "Get help with Gardivo: reminders, the weather forecast, moving your garden to a new phone, your Gardivo Pro subscription, deleting your data and how to contact us.",
      kicker: "Gardivo",
      heading: "Support",
      lead: "Gardivo keeps your garden on your phone, so there is no account to recover and no server to check.",
      body: [
        '<section aria-labelledby="faq-h">',
        '<h2 id="faq-h">Common questions</h2>',
        "<h3>Reminders do not arrive</h3>",
        "<p>Allow notifications for Gardivo in your phone's settings, and check that reminders are on in Tools › Settings. Gardivo sends one reminder on days when a plant needs something, around the hour you chose. Your phone may deliver it up to an hour later to save battery.</p>",
        "<h3>The forecast is missing</h3>",
        "<p>The forecast needs an internet connection and a weather place. Choose one in Tools › Settings › Weather place: use your location or type your town.</p>",
        "<h3>Moving to a new phone</h3>",
        "<p>Open Tools › Backup and restore and save a backup file somewhere you can reach from the new phone. On the new phone, install Gardivo and restore the file on the same screen. Photos are not in the backup file. Then choose Restore purchases on the subscription screen to get Gardivo Pro back.</p>",
        "<h3>Gardivo Pro: restore, cancel or refund</h3>",
        '<p>See <a href="/gardivo-subscription/">Subscription</a>.</p>',
        "<h3>Deleting your data</h3>",
        '<p>Deleting a planting deletes its journal, photos and progress. Uninstalling Gardivo deletes everything the app stored on your phone. See the <a href="/gardivo-privacy/">privacy policy</a> for details.</p>',
        "<h3>Something in a guide looks wrong</h3>",
        "<p>Write to us with the plant and the step. Every guide lists its sources at the end.</p>",
        "</section>",

        contact("<p>Email: {{mail}}. Please tell us your phone model, its Android or iOS version and the app version (Tools › About Gardivo).</p>")
      ].join("\n")
    }
  }
};
