import { lazy } from "react";
export const pages = [
  {
    path: "/about-us",
    title:
      "About Devolyt Technologies Pvt. Ltd. | Aditya Gupta — Founder &amp; CEO | White Label EMI Locker App Development",
    Component: lazy(() => import("../components/AboutUs.jsx")),
  },
  {
    path: "/acceptable-use-policy",
    title:
      "Acceptable Use Policy — White Label EMI Locker | Devolyt Technologies",
    Component: lazy(() => import("../components/AcceptableUsePolicy.jsx")),
  },
  {
    path: "/blog",
    title: "White Label EMI Locker - Blogs &amp; News | Devolyt Technologies",
    Component: lazy(() => import("../components/Blog.jsx")),
  },
  {
    path: "/blog/are-you-still-using-excel-to-manage-mobile-emi-payments",
    title: "Are You Still Using Excel to Manage Mobile EMI Payments?",
    Component: lazy(
      () =>
        import("../components/BlogAreYouStillUsingExcelToManageMobileEmiPayments.jsx"),
    ),
  },
  {
    path: "/blog/best-device-lock-app-for-mobile-distributors-in-india",
    title: "Best Device Lock App for Mobile Distributors in India",
    Component: lazy(
      () =>
        import("../components/BlogBestDeviceLockAppForMobileDistributorsInIndia.jsx"),
    ),
  },
  {
    path: "/blog/best-emi-locker-app-for-retailers-in-india-2026",
    title: "Best EMI Locker App for Retailers in India 2026",
    Component: lazy(
      () => import("../components/BlogBestEmiLockerAppForRetailersInIndia2026.jsx"),
    ),
  },
  {
    path: "/blog/best-emi-locker-app-in-india-2026-white-label-emi-locker",
    title: "Best EMI Locker App in India 2026 | White Label EMI Locker",
    Component: lazy(
      () =>
        import("../components/BlogBestEmiLockerAppInIndia2026WhiteLabelEmiLocker.jsx"),
    ),
  },
  {
    path: "/blog/best-ways-for-mobile-retailers-to-manage-customers-buying-phones-on-emi",
    title:
      "Best Ways for Mobile Retailers to Manage Customers Buying Phones on EMI",
    Component: lazy(
      () =>
        import("../components/BlogBestWaysForMobileRetailersToManageCustomersBuyingPhonesOnEmi.jsx"),
    ),
  },
  {
    path: "/blog/can-a-finance-company-legally-lock-your-phone-in-india",
    title: "Can a Finance Company Legally Lock Your Phone in India?",
    Component: lazy(
      () =>
        import("../components/BlogCanAFinanceCompanyLegallyLockYourPhoneInIndia.jsx"),
    ),
  },
  {
    path: "/blog/can-an-emi-locker-app-stop-working-common-issues-and-solutions",
    title: "Can an EMI Locker App Stop Working? Common Issues and Solutions",
    Component: lazy(
      () =>
        import("../components/BlogCanAnEmiLockerAppStopWorkingCommonIssuesAndSolutions.jsx"),
    ),
  },
  {
    path: "/blog/can-an-emi-locker-app-work-without-internet-how-offline-emi-locker-works",
    title:
      "Can an EMI Locker App Work Without Internet? How Offline EMI Locker Works",
    Component: lazy(
      () =>
        import("../components/BlogCanAnEmiLockerAppWorkWithoutInternetHowOfflineEmiLockerWorks.jsx"),
    ),
  },
  {
    path: "/blog/can-customers-bypass-emi-phone-lock-software-risks-explained",
    title: "Can Customers Bypass EMI Phone Lock Software? Risks Explained",
    Component: lazy(
      () =>
        import("../components/BlogCanCustomersBypassEmiPhoneLockSoftwareRisksExplained.jsx"),
    ),
  },
  {
    path: "/blog/custom-emi-device-lock-app-development-for-nbfcs-and-retailers",
    title: "Custom EMI Device Lock App Development for NBFCs and Retailers",
    Component: lazy(
      () =>
        import("../components/BlogCustomEmiDeviceLockAppDevelopmentForNbfcsAndRetailers.jsx"),
    ),
  },
  {
    path: "/blog/custom-emi-locker-app-vs-white-label-which-should-you-choose",
    title:
      "Custom EMI Locker App vs White Label: Which Should You Choose? | White Label EMI Locker Blog",
    Component: lazy(
      () =>
        import("../components/BlogCustomEmiLockerAppVsWhiteLabelWhichShouldYouChoose.jsx"),
    ),
  },
  {
    path: "/blog/customers-not-paying-their-phone-emis-here-s-what-retailers-can-do",
    title:
      "Customers Not Paying Their Phone EMIs? Here&#39;s What Retailers Can Do",
    Component: lazy(
      () =>
        import("../components/BlogCustomersNotPayingTheirPhoneEmisHereSWhatRetailersCanDo.jsx"),
    ),
  },
  {
    path: "/blog/emi-collection-software-vs-emi-locker-app-which-one-do-you-need",
    title: "EMI Collection Software vs EMI Locker App: Which One Do You Need?",
    Component: lazy(
      () =>
        import("../components/BlogEmiCollectionSoftwareVsEmiLockerAppWhichOneDoYouNeed.jsx"),
    ),
  },
  {
    path: "/blog/emi-lock-vs-mdm-whats-the-difference",
    title: "EMI Lock vs MDM: What&#39;s the Difference?",
    Component: lazy(
      () => import("../components/BlogEmiLockVsMdmWhatsTheDifference.jsx"),
    ),
  },
  {
    path: "/blog/emi-locker-app-automatic-phone-lock-missed-payment",
    title:
      "Can an EMI Locker App Lock a Phone Automatically After a Missed Payment?",
    Component: lazy(
      () =>
        import("../components/BlogEmiLockerAppAutomaticPhoneLockMissedPayment.jsx"),
    ),
  },
  {
    path: "/blog/emi-locker-app-business-growth-india",
    title: "EMI Locker App Business Growth in India Market",
    Component: lazy(
      () => import("../components/BlogEmiLockerAppBusinessGrowthIndia.jsx"),
    ),
  },
  {
    path: "/blog/emi-locker-app-demo-before-buying",
    title: "EMI Locker App Demo: What Should Retailers Check Before Buying?",
    Component: lazy(
      () => import("../components/BlogEmiLockerAppDemoBeforeBuying.jsx"),
    ),
  },
  {
    path: "/blog/emi-locker-app-development-build-your-own-branded-emi-locking-solution",
    title:
      "EMI Locker App Development: Build Your Own Branded EMI Locking Solution",
    Component: lazy(
      () =>
        import("../components/BlogEmiLockerAppDevelopmentBuildYourOwnBrandedEmiLockingSolution.jsx"),
    ),
  },
  {
    path: "/blog/emi-locker-app-not-working-after-android-update-here-s-how-to-fix-it",
    title:
      "EMI Locker App Not Working After Android Update? Here&#39;s How to Fix It",
    Component: lazy(
      () =>
        import("../components/BlogEmiLockerAppNotWorkingAfterAndroidUpdateHereSHowToFixIt.jsx"),
    ),
  },
  {
    path: "/blog/emi-locker-app-revenue-model-explained",
    title:
      "EMI Locker App Revenue Model Explained Clearly | White Label EMI Locker Blog",
    Component: lazy(
      () => import("../components/BlogEmiLockerAppRevenueModelExplained.jsx"),
    ),
  },
  {
    path: "/blog/emi-locker-app-vs-mobile-emi-locker-app-vs-emi-locker-software-are-they-the-same",
    title:
      "EMI Locker App vs Mobile EMI Locker App vs EMI Locker Software: Are They the Same?",
    Component: lazy(
      () =>
        import("../components/BlogEmiLockerAppVsMobileEmiLockerAppVsEmiLockerSoftwareAreTheyTheSame.jsx"),
    ),
  },
  {
    path: "/blog/emi-locker-app-vs-traditional-recovery-methods-which-is-better-for-financed-devices",
    title:
      "EMI Locker App vs Traditional Recovery Methods: Which Is Better for Financed Devices?",
    Component: lazy(
      () =>
        import("../components/BlogEmiLockerAppVsTraditionalRecoveryMethodsWhichIsBetterForFinancedDevices.jsx"),
    ),
  },
  {
    path: "/blog/emi-locker-for-android-ios-reduce-emi-defaults-and-improve-recovery",
    title:
      "EMI Locker for Android &amp; iOS: Reduce EMI Defaults and Improve Recovery",
    Component: lazy(
      () =>
        import("../components/BlogEmiLockerForAndroidIosReduceEmiDefaultsAndImproveRecovery.jsx"),
    ),
  },
  {
    path: "/blog/emi-locker-software-for-finance-companies",
    title: "EMI Locker Software for Finance Companies: 7 Must-Have Features",
    Component: lazy(
      () => import("../components/BlogEmiLockerSoftwareForFinanceCompanies.jsx"),
    ),
  },
  {
    path: "/blog/emi-locker-software-prevent-duplicate-device-registrations",
    title:
      "Can EMI Locker Software Help Prevent Duplicate Device Registrations?",
    Component: lazy(
      () =>
        import("../components/BlogEmiLockerSoftwarePreventDuplicateDeviceRegistrations.jsx"),
    ),
  },
  {
    path: "/blog/emi-paid-but-phone-still-locked",
    title: "What Happens If a Customer Pays EMI but the Phone Remains Locked?",
    Component: lazy(
      () => import("../components/BlogEmiPaidButPhoneStillLocked.jsx"),
    ),
  },
  {
    path: "/blog/emi-phone-lock-software-for-finance-companies-in-india",
    title: "EMI Phone Lock Software for Finance Companies in India",
    Component: lazy(
      () =>
        import("../components/BlogEmiPhoneLockSoftwareForFinanceCompaniesInIndia.jsx"),
    ),
  },
  {
    path: "/blog/finance-locker-app-for-nbfcs",
    title: "Finance Locker App for NBFCs: Features, Benefits and Use Cases",
    Component: lazy(() => import("../components/BlogFinanceLockerAppForNbfcs.jsx")),
  },
  {
    path: "/blog/finance-locker-app-vs-emi-locker-app",
    title: "Finance Locker App vs EMI Locker App: Is There Any Difference?",
    Component: lazy(
      () => import("../components/BlogFinanceLockerAppVsEmiLockerApp.jsx"),
    ),
  },
  {
    path: "/blog/finance-locker-app-vs-mdm-software",
    title: "Finance Locker App vs MDM Software: Which Does Your Business Need?",
    Component: lazy(
      () => import("../components/BlogFinanceLockerAppVsMdmSoftware.jsx"),
    ),
  },
  {
    path: "/blog/financed-phone-lost-or-stolen-before-emi-completion",
    title:
      "What Happens If a Financed Phone Is Lost or Stolen Before EMI Completion?",
    Component: lazy(
      () =>
        import("../components/BlogFinancedPhoneLostOrStolenBeforeEmiCompletion.jsx"),
    ),
  },
  {
    path: "/blog/free-vs-paid-emi-locker-apps-which-is-right-for-your-business",
    title: "Free vs Paid EMI Locker Apps: Which Is Right for Your Business?",
    Component: lazy(
      () =>
        import("../components/BlogFreeVsPaidEmiLockerAppsWhichIsRightForYourBusiness.jsx"),
    ),
  },
  {
    path: "/blog/how-emi-collection-software-helps-small-mobile-retailers-in-india",
    title: "How EMI Collection Software Helps Small Mobile Retailers in India",
    Component: lazy(
      () =>
        import("../components/BlogHowEmiCollectionSoftwareHelpsSmallMobileRetailersInIndia.jsx"),
    ),
  },
  {
    path: "/blog/how-emi-lock-works-for-lenders-and-finance-companies",
    title: "How EMI Lock Works for Lenders and Finance Companies",
    Component: lazy(
      () =>
        import("../components/BlogHowEmiLockWorksForLendersAndFinanceCompanies.jsx"),
    ),
  },
  {
    path: "/blog/how-finance-locker-software-helps-prevent-emi-fraud-in-india",
    title: "How Finance Locker Software Helps Prevent EMI Fraud in India",
    Component: lazy(
      () =>
        import("../components/BlogHowFinanceLockerSoftwareHelpsPreventEmiFraudInIndia.jsx"),
    ),
  },
  {
    path: "/blog/how-to-choose-a-finance-locker-app",
    title:
      "How to Choose a Finance Locker App for Your Mobile Financing Business",
    Component: lazy(
      () => import("../components/BlogHowToChooseAFinanceLockerApp.jsx"),
    ),
  },
  {
    path: "/blog/how-to-grow-your-business-using-a-mobile-emi-lock-solution",
    title: "How to Grow Your Business Using a Mobile EMI Lock Solution?",
    Component: lazy(
      () =>
        import("../components/BlogHowToGrowYourBusinessUsingAMobileEmiLockSolution.jsx"),
    ),
  },
  {
    path: "/blog/how-to-handle-emi-payment-disputes-between-retailers-and-customers",
    title: "How to Handle EMI Payment Disputes Between Retailers and Customers",
    Component: lazy(
      () =>
        import("../components/BlogHowToHandleEmiPaymentDisputesBetweenRetailersAndCustomers.jsx"),
    ),
  },
  {
    path: "/blog/how-to-improve-emi-collection-rates",
    title:
      "How to Improve EMI Collection Rates Without Damaging Customer Relationships",
    Component: lazy(
      () => import("../components/BlogHowToImproveEmiCollectionRates.jsx"),
    ),
  },
  {
    path: "/blog/how-to-lock-a-financed-phone-for-unpaid-emi-retailer-guide",
    title: "How to Lock a Financed Phone for Unpaid EMI: Retailer Guide",
    Component: lazy(
      () =>
        import("../components/BlogHowToLockAFinancedPhoneForUnpaidEmiRetailerGuide.jsx"),
    ),
  },
  {
    path: "/blog/how-to-manage-multiple-mobile-shops-with-one-emi-locker-dashboard",
    title: "How to Manage Multiple Mobile Shops with One EMI Locker Dashboard",
    Component: lazy(
      () =>
        import("../components/BlogHowToManageMultipleMobileShopsWithOneEmiLockerDashboard.jsx"),
    ),
  },
  {
    path: "/blog/how-to-simplify-emi-operations-for-a-growing-mobile-retail-business",
    title:
      "How to Simplify EMI Operations for a Growing Mobile Retail Business",
    Component: lazy(
      () =>
        import("../components/BlogHowToSimplifyEmiOperationsForAGrowingMobileRetailBusiness.jsx"),
    ),
  },
  {
    path: "/blog/how-to-unlock-an-emi-locked-phone-safely-step-by-step-guide",
    title: "How to Unlock an EMI-Locked Phone Safely: Step-by-Step Guide",
    Component: lazy(
      () =>
        import("../components/BlogHowToUnlockAnEmiLockedPhoneSafelyStepByStepGuide.jsx"),
    ),
  },
  {
    path: "/blog/launch-your-own-emi-locker-app-with-unlimited-keys",
    title: "Launch Your Own EMI Locker App with Unlimited Keys",
    Component: lazy(
      () =>
        import("../components/BlogLaunchYourOwnEmiLockerAppWithUnlimitedKeys.jsx"),
    ),
  },
  {
    path: "/blog/manage-1000-financed-phones-emi-locker-app",
    title: "Can You Manage 1,000 Financed Phones with One EMI Locker App?",
    Component: lazy(
      () => import("../components/BlogManage1000FinancedPhonesEmiLockerApp.jsx"),
    ),
  },
  {
    path: "/blog/manage-500-plus-emi-customers",
    title: "Is Your Mobile Shop Ready to Manage 500+ EMI Customers?",
    Component: lazy(() => import("../components/BlogManage500PlusEmiCustomers.jsx")),
  },
  {
    path: "/blog/mobile-device-management-mdm-what-it-is-and-why-businesses-need-it",
    title:
      "Mobile Device Management (MDM): What It Is and Why Businesses Need It",
    Component: lazy(
      () =>
        import("../components/BlogMobileDeviceManagementMdmWhatItIsAndWhyBusinessesNeedIt.jsx"),
    ),
  },
  {
    path: "/blog/online-vs-offline-emi-locker-which-is-better-for-mobile-retailers",
    title: "EMI Locker App &amp; Device Management",
    Component: lazy(
      () =>
        import("../components/BlogOnlineVsOfflineEmiLockerWhichIsBetterForMobileRetailers.jsx"),
    ),
  },
  {
    path: "/blog/phone-emi-overdue-for-30-days",
    title: "Phone EMI Overdue for 30 Days? Here&#39;s What You Should Know",
    Component: lazy(() => import("../components/BlogPhoneEmiOverdueFor30Days.jsx")),
  },
  {
    path: "/blog/selling-phones-on-emi-here-s-how-to-manage-customers-and-payments",
    title:
      "Selling Phones on EMI? Here&#39;s How to Manage Customers and Payments",
    Component: lazy(
      () =>
        import("../components/BlogSellingPhonesOnEmiHereSHowToManageCustomersAndPayments.jsx"),
    ),
  },
  {
    path: "/blog/still-chasing-customers-for-emi-payments-use-an-emi-locker-app",
    title: "Still Chasing Customers for EMI Payments? Use an EMI Locker App",
    Component: lazy(
      () =>
        import("../components/BlogStillChasingCustomersForEmiPaymentsUseAnEmiLockerApp.jsx"),
    ),
  },
  {
    path: "/blog/top-3-mobile-device-management-mdm-providers-in-india-2026-27-guide",
    title:
      "Top 3 Mobile Device Management (MDM) Providers in India (2026–27 Guide)",
    Component: lazy(
      () =>
        import("../components/BlogTop3MobileDeviceManagementMdmProvidersInIndia202627Guide.jsx"),
    ),
  },
  {
    path: "/blog/top-5-emi-recovery-apps-for-mobile-retailers-in-india-2026",
    title: "Top 5 EMI Recovery Apps for Mobile Retailers in India (2026)",
    Component: lazy(
      () =>
        import("../components/BlogTop5EmiRecoveryAppsForMobileRetailersInIndia2026.jsx"),
    ),
  },
  {
    path: "/blog/top-5-mobile-finance-locker-apps-in-india-for-2026-27",
    title: "Top 5 Mobile Finance Locker Apps in India for 2026–27",
    Component: lazy(
      () =>
        import("../components/BlogTop5MobileFinanceLockerAppsInIndiaFor202627.jsx"),
    ),
  },
  {
    path: "/blog/top-5-white-label-emi-locker-software-solutions-in-india",
    title: "Top 5 White Label EMI Locker Software Solutions in India",
    Component: lazy(
      () =>
        import("../components/BlogTop5WhiteLabelEmiLockerSoftwareSolutionsInIndia.jsx"),
    ),
  },
  {
    path: "/blog/what-features-should-a-good-mobile-emi-locker-have",
    title: "What Features Should a Good Mobile EMI Locker Have?",
    Component: lazy(
      () =>
        import("../components/BlogWhatFeaturesShouldAGoodMobileEmiLockerHave.jsx"),
    ),
  },
  {
    path: "/blog/what-happens-if-a-customer-changes-the-sim-card-in-an-emi-locked-phone",
    title:
      "What Happens If a Customer Changes the SIM Card in an EMI-Locked Phone?",
    Component: lazy(
      () =>
        import("../components/BlogWhatHappensIfACustomerChangesTheSimCardInAnEmiLockedPhone.jsx"),
    ),
  },
  {
    path: "/blog/what-happens-if-a-customer-disappears-after-buying-a-phone-on-emi",
    title: "What Happens If a Customer Disappears After Buying a Phone on EMI?",
    Component: lazy(
      () =>
        import("../components/BlogWhatHappensIfACustomerDisappearsAfterBuyingAPhoneOnEmi.jsx"),
    ),
  },
  {
    path: "/blog/what-happens-if-you-don-t-pay-phone-emi-complete-guide-to-payment-recovery-and-device-locking",
    title:
      "What Happens If You Don’t Pay Phone EMI? Complete Guide to Payment Recovery and Device Locking",
    Component: lazy(
      () =>
        import("../components/BlogWhatHappensIfYouDonTPayPhoneEmiCompleteGuideToPaymentRecoveryAndDeviceLocking.jsx"),
    ),
  },
  {
    path: "/blog/what-happens-to-emi-locker-software-after-all-phone-emis-are-paid",
    title: "What Happens to EMI Locker Software After All Phone EMIs Are Paid?",
    Component: lazy(
      () =>
        import("../components/BlogWhatHappensToEmiLockerSoftwareAfterAllPhoneEmisArePaid.jsx"),
    ),
  },
  {
    path: "/blog/what-happens-when-an-emi-locked-phone-goes-offline",
    title: "What Happens When an EMI-Locked Phone Goes Offline?",
    Component: lazy(
      () =>
        import("../components/BlogWhatHappensWhenAnEmiLockedPhoneGoesOffline.jsx"),
    ),
  },
  {
    path: "/blog/what-if-a-customer-factory-resets-a-financed-phone",
    title: "What If a Customer Factory Resets a Financed Phone?",
    Component: lazy(
      () =>
        import("../components/BlogWhatIfACustomerFactoryResetsAFinancedPhone.jsx"),
    ),
  },
  {
    path: "/blog/what-is-an-emi-locker-app-and-why-is-it-essential-for-mobile-retailers-today",
    title:
      "What Is an EMI Locker App and Why Is It Essential for Mobile Retailers Today?",
    Component: lazy(
      () =>
        import("../components/BlogWhatIsAnEmiLockerAppAndWhyIsItEssentialForMobileRetailersToday.jsx"),
    ),
  },
  {
    path: "/blog/white-label-emi-locker-app-development-how-it-works",
    title:
      "White Label EMI Locker App Development: How It Works | White Label EMI Locker Blog",
    Component: lazy(
      () =>
        import("../components/BlogWhiteLabelEmiLockerAppDevelopmentHowItWorks.jsx"),
    ),
  },
  {
    path: "/blog/white-label-emi-locker-revenue-model-how-it-works",
    title: "White Label EMI Locker Revenue Model: How It Works",
    Component: lazy(
      () =>
        import("../components/BlogWhiteLabelEmiLockerRevenueModelHowItWorks.jsx"),
    ),
  },
  {
    path: "/blog/white-label-emi-locker-software-mobile-retailers-device-financing",
    title: "White Label EMI Locker Software for Mobile Retailers & Device Financing",
    Component: lazy(
      () =>
        import("../components/BlogWhiteLabelEmiLockerSoftwareMobileRetailersDeviceFinancing.jsx"),
    ),
  },
  {
    path: "/blog/white-label-locker-software-security-features",
    title: "Is Your White Label Locker Software Secure? 7 Features to Check",
    Component: lazy(
      () => import("../components/BlogWhiteLabelLockerSoftwareSecurityFeatures.jsx"),
    ),
  },
  {
    path: "/blog/who-uses-emi-locker-apps-real-business",
    title: "Who Uses EMI Locker Apps in Real Business Operations",
    Component: lazy(
      () => import("../components/BlogWhoUsesEmiLockerAppsRealBusiness.jsx"),
    ),
  },
  {
    path: "/blog/why-choose-white-label-emi-locker",
    title:
      "Why Businesses Choose White Label EMI Locker Over Other EMI Lock Apps",
    Component: lazy(
      () => import("../components/BlogWhyChooseWhiteLabelEmiLocker.jsx"),
    ),
  },
  {
    path: "/blog/why-do-mobile-retailers-struggle-with-emi-payment-collection",
    title: "Why Do Mobile Retailers Struggle with EMI Payment Collection?",
    Component: lazy(
      () =>
        import("../components/BlogWhyDoMobileRetailersStruggleWithEmiPaymentCollection.jsx"),
    ),
  },
  {
    path: "/blog/why-emi-locker-apps-essential-businesses",
    title: "Why EMI Locker Apps Are Essential Today Businesses",
    Component: lazy(
      () => import("../components/BlogWhyEmiLockerAppsEssentialBusinesses.jsx"),
    ),
  },
  {
    path: "/business-case-studies",
    title: "EMI Locker Apps - Business Case Studies | Devolyt Technologies",
    Component: lazy(() => import("../components/BusinessCaseStudies.jsx")),
  },
  {
    path: "/contact-us",
    title:
      "Contact Us | White Label EMI Locker App Consultation | Devolyt Technologies",
    Component: lazy(() => import("../components/ContactUs.jsx")),
  },
  {
    path: "/disclaimer",
    title: "Disclaimer — White Label EMI Locker | Aditya CRM &amp; Devolyt",
    Component: lazy(() => import("../components/Disclaimer.jsx")),
  },
  {
    path: "/faqs",
    title:
      "Frequently Asked Questions — White Label EMI Locker | Devolyt Technologies",
    Component: lazy(() => import("../components/Faqs.jsx")),
  },
  {
    path: "/",
    title:
      "White Label EMI Locker App Development | Devolyt Technologies (Aditya Gupta)",
    Component: lazy(() => import("../components/Home.jsx")),
  },
  {
    path: "/mission-vision",
    title:
      "Our Mission &amp; Vision | Empowering Device Financing &amp; EMI Recovery | Devolyt",
    Component: lazy(() => import("../components/MissionVision.jsx")),
  },
  {
    path: "/premium-clients",
    title: "Our Premium Clients | Top Rated Mobile App Development Company",
    Component: lazy(() => import("../components/PremiumClients.jsx")),
  },
  {
    path: "/pricing",
    title:
      "White Label EMI Locker Pricing — Build Your EMI App (₹5L to ₹15L) | Aditya Gupta, Founder &amp; CEO – Devolyt Technologies",
    Component: lazy(() => import("../components/Pricing.jsx")),
  },
  {
    path: "/privacy-policy",
    title: "Privacy Policy — White Label EMI Locker | Devolyt Technologies",
    Component: lazy(() => import("../components/PrivacyPolicy.jsx")),
  },
  {
    path: "/terms-and-conditions",
    title:
      "Terms &amp; Conditions — White Label EMI Locker | Devolyt Technologies",
    Component: lazy(() => import("../components/TermsAndConditions.jsx")),
  },
  {
    path: "/white-label-emi-locker",
    title:
      "White Label EMI Locker App Development | Custom Fintech Solutions | Devolyt",
    Component: lazy(() => import("../components/WhiteLabelEmiLocker.jsx")),
  },
  {
    path: "/why-choose-us",
    title:
      "Why Choose Devolyt for White Label EMI Locker | Leading App Development",
    Component: lazy(() => import("../components/WhyChooseUs.jsx")),
  },
];
