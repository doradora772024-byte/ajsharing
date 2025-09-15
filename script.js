// Global variables
let currentLanguage = 'en'; // Default language


// Language content objects
const myanmarContent = {
    // Hero Section
    heroTitle: '🤖 AJ Sharing: YouTube သင်ခန်းစာများနှင့် Telegram Bot များ',
    heroSubtitle: 'ဗီဒီယိုကြည့်ပါ၊ bot များစူးစမ်းပါ၊ အစီအစဉ်ရွေးပါ။ AI automation ဖြင့် လုပ်ငန်းပြောင်းပါ။',
    watchVideos: 'နောက်ဆုံးရ ဗီဒီယိုများကို ကြည့်ရှုပါ',
    tryBot: 'ကျွန်ုပ်တို့၏ Bot ကို စမပ်ကြည့်ပါ',
    
    // Navigation
    home: 'မူလစာမျက်နှာ',
    features: 'အင်္ဂါရပ်များ',
    pricing: 'စျေးနှုန်း',
    contact: 'ဆက်သွယ်ရန်',
    
    // Feature Sections
    feature1Title: 'AI နည်းပညာဖြင့် မောင်းနှင်သော Telegram Bot များ',
    feature1Desc: 'ကျွန်ုပ်တို့၏ ဉာဏ်ရည်တု Telegram bot များဖြင့် အော်တိုမရေးရှင်း၏ အနာဂတ်ကို အတွေ့အကြုံရှိပါ။ ဖောက်သည်ဝန်ဆောင်မှုမှ လျှောက်လွှာရယူခြင်းအထိ၊ ကျွန်ုပ်တို့၏ bot များသည် အရာရာကို ကိုင်တွယ်ပြီး သင်သည် သင့်လုပ်ငန်းကို တိုးတက်စေရန် အာရုံစိုက်နိုင်ပါသည်။',
    feature1Highlight1: 'ဉာဏ်ရည်တု AI တုံ့ပြန်မှုများ',
    feature1Highlight2: '၂၄နာရီ ရရှိနိုင်မှု',
    feature1Highlight3: 'စွမ်းဆောင်ရည် ခွဲခြမ်းစိတ်ဖြာမှု',
    tryBotNow: 'ယခုပင် Bot ကို စမပ်ကြည့်ပါ',
    
    feature2Title: 'YouTube သင်ခန်းစာများ နှင့် လေ့ကျင့်မှု',
    feature2Desc: 'ကျွန်ုပ်တို့၏ ပြည့်စုံသော YouTube သင်ခန်းစာများဖြင့် Telegram bot ဖန်တီးခြင်း၏ အနုပညာကို ကျွမ်းကျင်ပါ။ အခြေခံထည့်သွင်းမှုမှ အဆင့်မြင့် အော်တိုမရေးရှင်း နည်းလမ်းများအထိ အဆင့်ဆင့် သင်ယူပါ။',
    feature2Highlight1: 'အဆင့်ဆင့် လမ်းညွှန်များ',
    feature2Highlight2: 'လူထု ထောက်ပံ့မှု',
    feature2Highlight3: 'အခမဲ့ အရင်းအမြစ်များ',
    watchTutorials: 'သင်ခန်းစာများကို ကြည့်ရှုပါ',
    
    feature3Title: 'သီးသန့် Bot ဖွံ့ဖြိုးရေး',
    feature3Desc: 'အထူးပြုဖြေရှင်းချက် လိုအပ်ပါသလား? ကျွန်ုပ်တို့၏ ကျွမ်းကျင်သူ အဖွဲ့သည် သင့်လုပ်ငန်း၏ အထူးလိုအပ်ချက်များနှင့် လုပ်ငန်းစဉ်များနှင့် ကိုက်ညီအောင် သီးသန့် Telegram bot များကို ဖန်တီးပေးပါသည်။',
    feature3Highlight1: 'သီးသန့် အင်္ဂါရပ်များ',
    feature3Highlight2: 'ကျွမ်းကျင်မှု ဖွံ့ဖြိုးရေး',
    feature3Highlight3: 'သီးသန့် ထောက်ပံ့မှု',
    getCustomQuote: 'သီးသန့် စျေးနှုန်း ရယူပါ',
    
    // CTA Section
    ctaTitle: 'ကျွန်ုပ်တို့၏ လူထုတွင် ပါဝင်ပါ - ကျွမ်းကျင်သူ ထောက်ပံ့မှု နှင့် လမ်းညွှန်မှု ရယူပါ',
    ctaDesc: 'ကျွန်ုပ်တို့၏ Telegram bot များနှင့် ကျွမ်းကျင်သူ လမ်းညွှန်မှုဖြင့် ၎င်းတို့၏ လုပ်ငန်းများကို တော်လှန်ပြောင်းလဲခဲ့သော ကျေနပ်သော ဖောက်သည်ထောင်ပေါင်းများစွာနှင့် ပူးပေါင်းပါ။ ယနေ့ပင် သင့်ခရီးကို စတင်ပါ!',
    subscribeChannel: 'Channel ကို Subscribe လုပ်ပါ',
    getStartedNow: 'ယခုပင် စတင်ပါ',
    
    // Trust Elements
    rating: '၄.၉/၅ အဆင့်သတ်မှတ်ချက်',
    happyClients: 'ကျေနပ်သော ဖောက်သည် ၁၀,၀၀၀+ ဦး',
    secure: '၁၀၀% လုံခြုံမှု',
    
    // Testimonials
    testimonial1: '"🤖 AJ Sharing ၏ Telegram bot များသည် ကျွန်ုပ်တို့၏ ဖောက်သည်ဝန်ဆောင်မှုကို လုံးဝပြောင်းလဲခဲ့ပါသည်။ ကျွန်ုပ်တို့သည် အဖွဲ့အတူတူဖြင့် မေးခွန်း ၁၀ဆ ပိုမို ကိုင်တွယ်နေပါသည်!"',
    testimonial2: '"အော်တိုမရေးရှင်း အင်္ဂါရပ်များသည် မယုံနိုင်လောက်အောင် ကောင်းမွန်ပါသည်။ ကျွန်ုပ်တို့၏ လျှောက်လွှာရယူခြင်းသည် ဤ bot များကို အကောင်အထည်ဖော်ပြီးနောက် ၃၀၀% တိုးတက်လာပါသည်။"',
    testimonial3: '"ကျွမ်းကျင်မှု၊ ယုံကြည်စိတ်ချရမှု နှင့် အမြဲတမ်း ရရှိနိုင်မှု။ 🤖 AJ Sharing သည် အော်တိုမရေးရှင်း လိုအပ်ချက်အားလုံးအတွက် ကျွန်ုပ်တို့၏ လုပ်ဖော်ကိုင်ဖက် ဖြစ်လာပါသည်။"',
    
    // Bot Showcase Section
    botShowcaseTitle: 'Bot ပုံစံ',
    botShowcaseSubtitle: 'ခေတ်မီ အင်တာဖေ့စ်များနှင့် အားကောင်းသော အင်္ဂါရပ်များဖြင့် ကျွန်ုပ်တို့၏ ကျွမ်းကျင်မှုဖြင့် ဒီဇိုင်းလုပ်ထားသော Telegram bot များ၏ စုစည်းမှုကို စူးစမ်းပါ',
    customerServiceBot: 'ဖောက်သည်ဝန်ဆောင်မှု Bot',
    leadGenerationBot: 'လျှောက်လွှာရယူခြင်း Bot',
    ecommerceBot: 'အီလက်ထရောနစ်စီးပွားရေး Bot',
    bookingBot: 'ဘွတ်ကင်လုပ်ခြင်း Bot',
    startBuilding: 'တည်ဆောက်ရန် စတင်ပါ',
    viewPricing: 'စျေးနှုန်းကို ကြည့်ရှုပါ',
    readyForCustomBot: 'သီးသန့် bot ဒီဇိုင်းကို ရရှိရန် အဆင်သင့်ဖြစ်ပါသလား?',
    
    // Bot Mockup Content - Customer Service Bot
    customerServiceBotName: 'ဖောက်သည်ဝန်ဆောင်မှု Bot',
    customerServiceBotStatus: 'အွန်လိုင်း',
    customerServiceBotGreeting: 'မင်္ဂလာပါ! ယနေ့ ကျွန်ုပ်က သင့်အား ဘယ်လို ကူညီနိုင်မည်နည်း?',
    customerServiceUserMessage: 'ကျွန်ုပ်၏ အော်ဒါနှင့် ပတ်သက်၍ အကူအညီ လိုအပ်ပါသည်',
    customerServiceBotResponse: 'ကူညီရန် ဝမ်းသာပါသည်! ကျေးဇူးပြု၍ သင့်အော်ဒါနံပါတ်ကို ပေးပါ။',
    
    // Bot Mockup Content - Lead Generation Bot
    leadGenerationBotName: 'လျှောက်လွှာရယူခြင်း Bot',
    leadGenerationBotStatus: 'အသုံးပြုနေဆဲ',
    leadGenerationBotGreeting: 'မင်္ဂလာပါ! လျှောက်လွှာများ ရယူရန် အတူတကွ လုပ်ဆောင်ကြပါစို့!',
    leadGenerationUserMessage: 'သင့်ဝန်ဆောင်မှုများကို စိတ်ဝင်စားပါသည်',
    leadGenerationBotResponse: 'ကောင်းပါသည်! ကျေးဇူးပြု၍ ကျွန်ုပ်တို့၏ လျင်မြန်သော ပုံစံကို ဖြည့်သွင်းပါ:',
    formNameLabel: 'အမည်:',
    formEmailLabel: 'အီးမေးလ်:',
    
    // Bot Mockup Content - E-commerce Bot
    ecommerceBotName: 'အီလက်ထရောနစ်စီးပွားရေး Bot',
    ecommerceBotStatus: 'အဆင်သင့်',
    ecommerceBotGreeting: 'ကျွန်ုပ်တို့၏ စတိုးဆိုင်သို့ ကြိုဆိုပါသည်! ဘာကို ဝယ်ယူလိုပါသနည်း?',
    ecommerceUserMessage: 'သင့်ထုတ်ကုန်များကို ပြပါ',
    ecommerceBotResponse: 'ထုတ်ကုန်များ:',
    product1Name: 'ထုတ်ကုန် ၁',
    product2Name: 'ထုတ်ကုန် ၂',
    
    // Bot Mockup Content - Booking Bot
    bookingBotName: 'ဘွတ်ကင်လုပ်ခြင်း Bot',
    bookingBotStatus: 'ရရှိနိုင်',
    bookingBotGreeting: 'မင်္ဂလာပါ! ရက်ချိန်းစီစဉ်ရန် ကူညီနိုင်ပါသည်',
    bookingUserMessage: 'မနက်ဖြန် ရက်ချိန်း လိုအပ်ပါသည်',
    bookingBotResponse: 'မနက်ဖြန် ရရှိနိုင်သော အချိန်များ:',
    calendarHeader: 'မနက်ဖြန်',
    timeSlot1: '၉:၀၀ နံနက်',
    
    // Contact Form Fields - Myanmar
    contactTitle: 'ဆက်သွယ်ရန်',
    contactSubtitle: 'သီးသန့် bot ဖန်တီးရန် အဆင်သင့်ဖြစ်ပါသလား? သင့်လိုအပ်ချက်များကို ဆွေးနွေးပြီး သင့်စီမံကိန်းကို စတင်ကြပါစို့',
    getInTouch: 'ဆက်သွယ်ရန်',
    getInTouchDesc: 'သီးသန့် bot ဖွံ့ဖြိုးရေးအတွက် ကျွန်ုပ်တို့ကို ဆက်သွယ်ရန် သင့်ကြိုက်နှစ်သက်သော နည်းလမ်းကို ရွေးချယ်ပါ',
    telegramChat: 'Telegram စကားပြော',
    telegramChatDesc: 'ချက်ချင်း ထောက်ပံ့မှုအတွက် Telegram တွင် တိုက်ရိုက် စကားပြောစတင်ပါ',
    chatOnTelegram: 'Telegram တွင် စကားပြောပါ',
    whatsappBusiness: 'WhatsApp စီးပွားရေး',
    whatsappBusinessDesc: 'လျင်မြန်သော တုံ့ပြန်မှုများအတွက် WhatsApp တွင် ကျွန်ုပ်တို့ကို မက်ဆေ့ချ်ပို့ပါ',
    chatOnWhatsapp: 'WhatsApp တွင် စကားပြောပါ',
    socialMedia: 'လူမှုမီဒီယာ',
    socialMediaDesc: 'ကျွန်ုပ်တို့ကို လိုက်နာပြီး သင့်ကြိုက်နှစ်သက်သော ပလပ်ဖောင်းတွင် မက်ဆေ့ချ်များ ပို့ပါ',
    sendUsMessage: 'ကျွန်ုပ်တို့ကို မက်ဆေ့ချ်ပို့ပါ',
    sendUsMessageDesc: 'အောက်ပါ ပုံစံကို ဖြည့်သွင်းပါ၊ ကျွန်ုပ်တို့သည် ၂၄နာရီအတွင်း ပြန်လည်ဆက်သွယ်ပေးပါမည်',
    fullName: 'အမည်အပြည့်အစုံ *',
    emailAddress: 'အီးမေးလ်လိပ်စာ *',
    phoneNumber: 'ဖုန်းနံပါတ်',
    botTypeInterest: 'Bot အမျိုးအစား စိတ်ဝင်စားမှု',
    budgetRange: 'ဘတ်ဂျက် ပမာဏ',
    projectTimeline: 'စီမံကိန်း အချိန်ဇယား',
    projectRequirements: 'စီမံကိန်း လိုအပ်ချက်များ *',
    selectBotType: 'Bot အမျိုးအစားကို ရွေးချယ်ပါ...',
    botTypeCustomerService: 'ဖောက်သည်ဝန်ဆောင်မှု Bot',
    botTypeLeadGeneration: 'လျှောက်လွှာရယူခြင်း Bot',
    botTypeEcommerce: 'အီလက်ထရောနစ်စီးပွားရေး Bot',
    botTypeBooking: 'ဘွတ်ကင်လုပ်ခြင်း Bot',
    botTypeCustom: 'သီးသန့် Bot',
    selectBudget: 'ဘတ်ဂျက်ကို ရွေးချယ်ပါ...',
    under500: '၅၀,၀၀၀ MMK အောက်',
    budget5001000: '၅၀,၀၀၀ - ၁၀၀,၀၀၀ MMK',
    budget10002500: '၁၀၀,၀၀၀ - ၂၅၀,၀၀၀ MMK',
    budget25005000: '၂၅၀,၀၀၀ - ၅၀၀,၀၀၀ MMK',
    over5000: '၅၀၀,၀၀၀ MMK အထက်',
    selectTimeline: 'အချိန်ဇယားကို ရွေးချယ်ပါ...',
    timelineASAP: 'အမြန်ဆုံး',
    timeline1To2Weeks: '၁-၂ ပတ်',
    timeline1Month: '၁ လ',
    timeline2To3Months: '၂-၃ လ',
    timelineFlexible: 'ပြောင်းလွယ်ပြင်လွယ်',
    projectRequirementsPlaceholder: 'သင့် bot လိုအပ်ချက်များ၊ လိုအပ်သော အင်္ဂါရပ်များ၊ ပစ်မှတ်ပရိသတ် စသည်တို့ကို ဖော်ပြပါ',
    subscribeNewsletter: 'Bot ဖွံ့ဖြိုးရေး အကြံဉာဏ်များနှင့် အပ်ဒိတ်များအတွက် ကျွန်ုပ်တို့၏ သတင်းလွှာကို စာရင်းသွင်းပါ',
    sendMessage: 'မက်ဆေ့ချ်ပို့ပါ',
    scheduleFreeConsultation: 'အခမဲ့ အကြံဉာဏ်ရယူရန် ရက်ချိန်းစီစဉ်ပါ',
    scheduleFreeConsultationDesc: 'သင့် bot စီမံကိန်းကို အသေးစိတ် ဆွေးနွေးရန် ၃၀မိနစ် အကြံဉာဏ်ရယူရန် ရက်ချိန်းစီစဉ်ပါ',
    videoCall: 'ဗီဒီယိုခေါ်ဆိုမှု',
    videoCallDesc: 'Zoom သို့မဟုတ် Google Meet မှတစ်ဆင့် မျက်နှာချင်းဆိုင် ဆွေးနွေးမှု',
    bookVideoCall: 'ဗီဒီယိုခေါ်ဆိုမှု စီစဉ်ပါ',
    phoneCall: 'ဖုန်းခေါ်ဆိုမှု',
    phoneCallDesc: 'သင့်အဆင်သင့်ဖြစ်ချိန်တွင် ရိုးရာ ဖုန်းအကြံဉာဏ်ရယူခြင်း',
    bookPhoneCall: 'ဖုန်းခေါ်ဆိုမှု စီစဉ်ပါ',
    chatConsultation: 'စကားပြော အကြံဉာဏ်ရယူခြင်း',
    chatConsultationDesc: 'Telegram သို့မဟုတ် WhatsApp မှတစ်ဆင့် လျင်မြန်သော စကားပြော အကြံဉာဏ်ရယူခြင်း',
    startChat: 'စကားပြောစတင်ပါ',
    customizeBudget: '💡 ဘတ်ဂျက် ပမာဏများကို စိတ်ကြိုက်ပြင်ဆင်ပါ:',
    budgetMin: 'အနည်းဆုံး:',
    budgetMax: 'အများဆုံး:',
    budgetCurrency: 'MMK',
    timeSlot2: '၁၀:၀၀ နံနက်',
    timeSlot3: '၁၁:၀၀ နံနက်',
    timeSlot4: '၂:၀၀ ညနေ',
    
    // New Pricing Section Content
    pricingSectionTitle: 'စျေးနှုန်း အစီအစဉ်များ',
    pricingSectionSubtitle: 'သင့်လုပ်ငန်း လိုအပ်ချက်များအတွက် ပြီးပြည့်စုံသော အစီအစဉ်ကို ရွေးချယ်ပါ - ပွင့်လင်းမြင်သာသော MMK စျေးနှုန်းများဖြင့်',
    plan1Name: '၁ လ အစီအစဉ်',
    plan2Name: '၆ လ အစီအစဉ်',
    plan3Name: '၁ နှစ် အစီအစဉ်',
    plan1Feature1: 'အခြေခံ Bot အင်္ဂါရပ်များ',
    plan1Feature2: '၂၄နာရီ ထောက်ပံ့မှု',
    plan1Feature3: 'အခြေခံ ခွဲခြမ်းစိတ်ဖြာမှု',
    plan2Feature1: 'အခြေခံ အင်္ဂါရပ်အားလုံး',
    plan2Feature2: 'အဆင့်မြင့် ခွဲခြမ်းစိတ်ဖြာမှု',
    plan2Feature3: 'ဦးစားပေး ထောက်ပံ့မှု',
    plan2Feature4: 'သီးသန့် ပေါင်းစပ်မှုများ',
    plan3Feature1: 'အဆင့်မြင့် အင်္ဂါရပ်အားလုံး',
    plan3Feature2: 'စီးပွားရေး ခွဲခြမ်းစိတ်ဖြာမှု',
    plan3Feature3: 'သီးသန့် ထောက်ပံ့မှု',
    plan3Feature4: 'သီးသန့် ဖွံ့ဖြိုးရေး',
    plan3Feature5: 'API ဝင်ရောက်ခွင့်',
    getStarted1: 'စတင်ပါ',
    getStarted2: 'စတင်ပါ',
    getStarted3: 'စတင်ပါ',
    pricingFooterText: 'အစီအစဉ်အားလုံးတွင် ဘာသာစကား နှစ်မျိုး ထောက်ပံ့မှု (အင်္ဂလိပ် နှင့် မြန်မာ) နှင့် လုံခြုံသော ငွေပေးချေမှု ရွေးချယ်မှုများ ပါဝင်ပါသည်',
    paymentMethodsText: 'ငွေပေးချေမှုနည်းလမ်းများ:',
    
    // New Payment System Modal
    paymentModalTitle: 'အစီအစဉ်ကို ရွေးချယ်ပါ နှင့် ငွေပေးချေမှုကို ပြီးမြောက်စေပါ',
    paymentSystemTitle: '🚀 အသစ်တိုးမြှင့်ထားသော ငွေပေးချေမှုစနစ်',
    pricingTitle: 'လက်ရှိ အစီအစဉ်များ နှင့် MMK စျေးနှုန်း',
    plan1Title: '၁ လ အစီအစဉ်',
    plan2Title: '၆ လ အစီအစဉ်',
    plan3Title: '၁ နှစ် အစီအစဉ်',
    discount1: 'လျှော့စျေးမရှိ',
    discount2: '၁၅% လျှော့စျေး',
    discount3: '၂၀% လျှော့စျေး',
    featuresTitle: '✨ တိုးမြှင့်ထားသော အင်္ဂါရပ်များ ရရှိနိုင်ပါသည်',
    bilingualTitle: 'ဘာသာစကား နှစ်မျိုး ထောက်ပံ့မှု',
    bilingualDesc: 'အင်္ဂလိပ် နှင့် မြန်မာ ဘာသာစကားများ',
    paymentMethodsTitle: 'ငွေပေးချေမှုနည်းလမ်းများ',
    paymentMethodsDesc: 'Kpay၊ Wave Money၊ ဘဏ်ငွေလွှဲမှု',
    integrationTitle: 'တိုက်ရိုက် ပေါင်းစပ်မှု',
    integrationDesc: 'Telegram သို့ တိုက်ရိုက်ပို့ပါ',
    accountTitle: '💳 ငွေပေးချေမှု အကောင့်အချက်အလက်',
    kpayTitle: 'Kpay',
    waveTitle: 'Wave Money',
    bankTitle: 'AYA Bank',
    phoneLabel: 'ဖုန်း:',
    nameLabel: 'အမည်:',
    accountLabel: 'အကောင့်:',
    readyTitle: 'စတင်ရန် အဆင်သင့်ဖြစ်ပါသလား?',
    readyDesc: 'ကျွန်ုပ်တို့၏ တိုးမြှင့်ထားသော ငွေပေးချေမှုစနစ်ကို အတွေ့အကြုံရှိပါ:',
    closeBtn: 'အဆုံးသတ်ပါ',
    
    // Contact Section
    contactTitle: 'ဆက်သွယ်ရန် နှင့် အကြံဉာဏ်ရယူခြင်း',
    contactSubtitle: 'သီးသန့် bot ဖန်တီးရန် အဆင်သင့်ဖြစ်ပါသလား? သင့်လိုအပ်ချက်များကို ဆွေးနွေးပြီး စီမံကိန်းကို စတင်ကြပါစို့',
    getInTouch: 'ဆက်သွယ်ရန်',
    getInTouchDesc: 'သီးသန့် bot ဖွံ့ဖြိုးရေးအတွက် ကျွန်ုပ်တို့ကို ဆက်သွယ်ရန် နည်းလမ်းကို ရွေးချယ်ပါ',
    telegramChat: 'Telegram ချက်တ်',
    telegramChatDesc: 'ချက်ချင်း ထောက်ပံ့မှုအတွက် Telegram တွင် တိုက်ရိုက် စကားပြောပါ',
    chatOnTelegram: 'Telegram တွင် ချက်တ်ပါ',
    whatsappBusiness: 'WhatsApp Business',
    whatsappBusinessDesc: 'အလျင်အမြန် တုံ့ပြန်မှုအတွက် WhatsApp တွင် မက်ဆေ့ပို့ပါ',
    chatOnWhatsapp: 'WhatsApp တွင် ချက်တ်ပါ',
    socialMedia: 'လူမှုမီဒီယာ',
    socialMediaDesc: 'ကျွန်ုပ်တို့ကို လိုက်နာပြီး သင့်ကြိုက်နှစ်သက်သော ပလပ်ဖောင်းတွင် မက်ဆေ့ပို့ပါ',
    sendUsMessage: 'ကျွန်ုပ်တို့ကို မက်ဆေ့ပို့ပါ',
    sendUsMessageDesc: 'အောက်ပါ ပုံစံကို ဖြည့်သွင်းပြီး ၂၄နာရီအတွင်း ပြန်လည်ဆက်သွယ်ပါမည်',
    fullName: 'အမည်အပြည့်အစုံ *',
    emailAddress: 'အီးမေးလ်လိပ်စာ *',
    phoneNumber: 'ဖုန်းနံပါတ်',
    botTypeInterest: 'Bot အမျိုးအစား စိတ်ဝင်စားမှု',
    selectBotType: 'Bot အမျိုးအစားကို ရွေးချယ်ပါ...',
    customerServiceBot: 'ဖောက်သည်ဝန်ဆောင်မှု Bot',
    leadGenerationBot: 'လျှောက်လွှာ ရယူခြင်း Bot',
    ecommerceBot: 'အီလက်ထရောနစ်စီးပွားရေး Bot',
    bookingBot: 'ဘွတ်ကင်လုပ်ခြင်း Bot',
    customBot: 'သီးသန့် Bot',
    budgetRange: 'ဘတ်ဂျက် ပမာဏ',
    selectBudget: 'ဘတ်ဂျက်ကို ရွေးချယ်ပါ...',
    under500: '၅၀,၀၀၀ MMK အောက်',
    budget5001000: '၅၀,၀၀၀ - ၁၀၀,၀၀၀ MMK',
    budget10002500: '၁၀၀,၀၀၀ - ၂၅၀,၀၀၀ MMK',
    budget25005000: '၂၅၀,၀၀၀ - ၅၀၀,၀၀၀ MMK',
    over5000: '၅၀၀,၀၀၀ MMK အထက်',
    projectTimeline: 'စီမံကိန်း အချိန်ဇယား',
    selectTimeline: 'အချိန်ဇယားကို ရွေးချယ်ပါ...',
    asap: 'ချက်ချင်း',
    timeline12Weeks: '၁-၂ ပတ်',
    timeline1Month: '၁ လ',
    timeline23Months: '၂-၃ လ',
    flexible: 'ပြောင်းလွယ်ပြင်လွယ်',
    projectRequirements: 'စီမံကိန်း လိုအပ်ချက်များ *',
    projectRequirementsPlaceholder: 'သင့် bot လိုအပ်ချက်များ၊ လိုအပ်သော အင်္ဂါရပ်များ၊ ပစ်မှတ်ပရိသတ် စသည်တို့ကို ဖော်ပြပါ',
    subscribeNewsletter: 'Bot ဖွံ့ဖြိုးရေး အကြံဉာဏ်များနှင့် အပ်ဒိတ်များအတွက် ကျွန်ုပ်တို့၏ သတင်းလွှာကို စာရင်းသွင်းပါ',
    sendMessage: 'မက်ဆေ့ပို့ပါ',
    scheduleFreeConsultation: 'အခမဲ့ အကြံဉာဏ်ရယူခြင်း စီစဉ်ပါ',
    scheduleFreeConsultationDesc: 'သင့် bot စီမံကိန်းကို အသေးစိတ် ဆွေးနွေးရန် ၃၀မိနစ် အကြံဉာဏ်ရယူခြင်း စီစဉ်ပါ',
    videoCall: 'ဗီဒီယိုခေါ်ဆိုခြင်း',
    videoCallDesc: 'Zoom သို့မဟုတ် Google Meet ဖြင့် မျက်နှာချင်းဆိုင် ဆွေးနွေးခြင်း',
    bookVideoCall: 'ဗီဒီယိုခေါ်ဆိုခြင်း စီစဉ်ပါ',
    phoneCall: 'ဖုန်းခေါ်ဆိုခြင်း',
    phoneCallDesc: 'သင့်အဆင်သင့်ဖြစ်ချိန်တွင် ရိုးရာဖုန်းခေါ်ဆိုခြင်း အကြံဉာဏ်ရယူခြင်း',
    bookPhoneCall: 'ဖုန်းခေါ်ဆိုခြင်း စီစဉ်ပါ',
    chatConsultation: 'ချက်တ် အကြံဉာဏ်ရယူခြင်း',
    chatConsultationDesc: 'Telegram သို့မဟုတ် WhatsApp ဖြင့် အလျင်အမြန် ချက်တ် အကြံဉာဏ်ရယူခြင်း',
    startChat: 'ချက်တ်စတင်ပါ',
    consultationModalTitle: 'အကြံဉာဏ်ရယူခြင်း စီစဉ်ပါ',
    consultationModalTitleVideo: 'ဗီဒီယို အကြံဉာဏ်ရယူခြင်း စီစဉ်ပါ',
    consultationModalTitlePhone: 'ဖုန်း အကြံဉာဏ်ရယူခြင်း စီစဉ်ပါ',
    preferredDate: 'ကြိုက်နှစ်သက်သော ရက်စွဲ *',
    preferredTime: 'ကြိုက်နှစ်သက်သော အချိန် *',
    selectTime: 'အချိန်ကို ရွေးချယ်ပါ...',
    consultationType: 'အကြံဉာဏ်ရယူခြင်း အမျိုးအစား',
    generalDiscussion: 'ယေဘုယျ ဆွေးနွေးခြင်း',
    requirementsGathering: 'လိုအပ်ချက်များ စုစည်းခြင်း',
    technicalDiscussion: 'နည်းပညာဆိုင်ရာ ဆွေးနွေးခြင်း',
    pricingDiscussion: 'စျေးနှုန်း ဆွေးနွေးခြင်း',
    additionalNotes: 'ထပ်ဆောင်း မှတ်ချက်များ',
    additionalNotesPlaceholder: 'ဆွေးနွေးလိုသော အကြောင်းအရာများ...',
    consultationAgreement: 'အကြံဉာဏ်ရယူခြင်း စည်းမျဉ်းများကို သဘောတူပြီး ရရှိနိုင်မှုကို အတည်ပြုပါသည်',
    bookConsultation: 'အကြံဉာဏ်ရယူခြင်း စီစဉ်ပါ',
    cancel: 'ပယ်ဖျက်ပါ',
    consultationSuccess: 'ပြီးပါပြီ! သင့် အကြံဉာဏ်ရယူခြင်းကို စီစဉ်ပြီးပါပြီ။ အတည်ပြုအီးမေးလ်ကို မကြာမီ ပို့ပါမည်။',
    pleaseFillRequired: 'ကျေးဇူးပြု၍ လိုအပ်သော အကွက်များကို ဖြည့်သွင်းပါ',
    validEmail: 'ကျေးဇူးပြု၍ မှန်ကန်သော အီးမေးလ်လိပ်စာကို ထည့်သွင်းပါ',
    messageSentSuccess: 'ကျေးဇူးတင်ပါသည်! သင့်မက်ဆေ့ကို အောင်မြင်စွာ ပို့ပြီးပါပြီ။ ၂၄နာရီအတွင်း ပြန်လည်ဆက်သွယ်ပါမည်။',
    
    // Budget Customization
    customizeBudget: '💡 ဘတ်ဂျက် ပမာဏများကို စိတ်ကြိုက် ပြင်ဆင်ပါ:',
    budgetMin: 'အနည်းဆုံး:',
    budgetMax: 'အများဆုံး:',
    budgetCurrency: 'MMK'
};

const englishContent = {
    // Hero Section
    heroTitle: '🤖 AJ Sharing: YouTube Tutorials & Telegram Bots',
    heroSubtitle: 'Watch videos, explore bots, choose your plan. Transform business with AI automation.',
    watchVideos: 'Watch Latest Videos',
    tryBot: 'Try Our Bot',
    
    // Navigation
    home: 'Home',
    features: 'Features',
    pricing: 'Pricing',
    contact: 'Contact',
    
    // Feature Sections
    feature1Title: 'AI-Powered Telegram Bots',
    feature1Desc: 'Experience the future of automation with our intelligent Telegram bots. From customer service to lead generation, our bots handle everything while you focus on growing your business.',
    feature1Highlight1: 'Smart AI Responses',
    feature1Highlight2: '24/7 Availability',
    feature1Highlight3: 'Performance Analytics',
    tryBotNow: 'Try Bot Now',
    
    feature2Title: 'YouTube Tutorials & Training',
    feature2Desc: 'Master the art of Telegram bot creation with our comprehensive YouTube tutorials. Learn step-by-step from basic setup to advanced automation techniques.',
    feature2Highlight1: 'Step-by-Step Guides',
    feature2Highlight2: 'Community Support',
    feature2Highlight3: 'Free Resources',
    watchTutorials: 'Watch Tutorials',
    
    feature3Title: 'Custom Bot Development',
    feature3Desc: 'Need a specialized solution? Our expert team creates custom Telegram bots tailored to your specific business requirements and workflow.',
    feature3Highlight1: 'Custom Features',
    feature3Highlight2: 'Professional Development',
    feature3Highlight3: 'Dedicated Support',
    getCustomQuote: 'Get Custom Quote',
    
    // CTA Section
    ctaTitle: 'Join Our Community - Get Expert Support & Guidance',
    ctaDesc: 'Join thousands of satisfied clients who have revolutionized their operations with our Telegram bots and expert guidance. Start your journey today!',
    subscribeChannel: 'Subscribe to Channel',
    getStartedNow: 'Get Started Now',
    
    // Trust Elements
    rating: '4.9/5 Rating',
    happyClients: '10,000+ Happy Clients',
    secure: '100% Secure',
    
    // Testimonials
    testimonial1: '"🤖 AJ Sharing\'s Telegram bots have completely transformed our customer service. We\'re handling 10x more inquiries with the same team!"',
    testimonial2: '"The automation features are incredible. Our lead generation has increased by 300% since implementing these bots."',
    testimonial3: '"Professional, reliable, and always available. 🤖 AJ Sharing has been our go-to partner for all automation needs."',
    
    // Bot Showcase Section
    botShowcaseTitle: 'Bot Design Showcase',
    botShowcaseSubtitle: 'Explore our collection of professionally designed Telegram bots with modern interfaces and powerful features',
    customerServiceBot: 'Customer Service Bot',
    leadGenerationBot: 'Lead Generation Bot',
    ecommerceBot: 'E-commerce Bot',
    bookingBot: 'Booking Bot',
    startBuilding: 'Start Building',
    viewPricing: 'View Pricing',
    readyForCustomBot: 'Ready to get your own custom bot design?',
    
    // Bot Mockup Content - Customer Service Bot
    customerServiceBotName: 'Customer Service Bot',
    customerServiceBotStatus: 'Online',
    customerServiceBotGreeting: 'Hello! How can I help you today?',
    customerServiceUserMessage: 'I need help with my order',
    customerServiceBotResponse: 'I\'d be happy to help! Please provide your order number.',
    
    // Bot Mockup Content - Lead Generation Bot
    leadGenerationBotName: 'Lead Generation Bot',
    leadGenerationBotStatus: 'Active',
    leadGenerationBotGreeting: 'Welcome! Let\'s generate some leads together!',
    leadGenerationUserMessage: 'I\'m interested in your services',
    leadGenerationBotResponse: 'Great! Please fill out our quick form:',
    formNameLabel: 'Name:',
    formEmailLabel: 'Email:',
    
    // Bot Mockup Content - E-commerce Bot
    ecommerceBotName: 'E-commerce Bot',
    ecommerceBotStatus: 'Ready',
    ecommerceBotGreeting: 'Welcome to our store! What would you like to buy?',
    ecommerceUserMessage: 'Show me your products',
    ecommerceBotResponse: 'Here are our products:',
    product1Name: 'Product 1',
    product2Name: 'Product 2',
    
    // Bot Mockup Content - Booking Bot
    bookingBotName: 'Booking Bot',
    bookingBotStatus: 'Available',
    bookingBotGreeting: 'Hello! I can help you schedule an appointment',
    bookingUserMessage: 'I need an appointment tomorrow',
    bookingBotResponse: 'Available times for tomorrow:',
    calendarHeader: 'Tomorrow',
    timeSlot1: '9:00 AM',
    timeSlot2: '10:00 AM',
    timeSlot3: '11:00 AM',
    timeSlot4: '2:00 PM',
    
    // Bot Feature Tags
    featureTagAIChat: 'AI Chat',
    featureTagTicketSystem: 'Ticket System',
    featureTagMultiLanguage: 'Multi-language',
    featureTagLeadCapture: 'Lead Capture',
    featureTagCRMIntegration: 'CRM Integration',
    featureTagAnalytics: 'Analytics',
    featureTagProductCatalog: 'Product Catalog',
    featureTagSecurePayment: 'Secure Payment',
    featureTagOrderTracking: 'Order Tracking',
    featureTagCalendarSync: 'Calendar Sync',
    featureTagAutoReminders: 'Auto Reminders',
    featureTagRescheduling: 'Rescheduling',
    
    // Bot Descriptions
    customerServiceBotDesc: '24/7 automated customer support with AI-powered responses and ticket management',
    leadGenerationBotDesc: 'Automated lead capture and qualification with smart form handling and CRM integration',
    ecommerceBotDesc: 'Complete shopping experience with product catalogs, secure payments, and order tracking',
    bookingBotDesc: 'Smart appointment scheduling with calendar integration and automated reminders',
    
    // Bot Mockup Content - Customer Service Bot
    customerServiceBotName: 'Customer Service Bot',
    customerServiceBotStatus: 'Online',
    customerServiceBotGreeting: 'Hello! How can I help you today?',
    customerServiceUserMessage: 'I need help with my order',
    customerServiceBotResponse: 'I\'d be happy to help! Please provide your order number.',
    
    // Bot Mockup Content - Lead Generation Bot
    leadGenerationBotName: 'Lead Generation Bot',
    leadGenerationBotStatus: 'Active',
    leadGenerationBotGreeting: 'Welcome! Let\'s generate some leads together!',
    leadGenerationUserMessage: 'I\'m interested in your services',
    leadGenerationBotResponse: 'Great! Please fill out our quick form:',
    formNameLabel: 'Name:',
    formEmailLabel: 'Email:',
    
    // Bot Mockup Content - E-commerce Bot
    ecommerceBotName: 'E-commerce Bot',
    ecommerceBotStatus: 'Ready',
    ecommerceBotGreeting: 'Welcome to our store! What would you like to buy?',
    ecommerceUserMessage: 'Show me your products',
    ecommerceBotResponse: 'Here are our products:',
    product1Name: 'Product 1',
    product2Name: 'Product 2',
    
    // Bot Mockup Content - Booking Bot
    bookingBotName: 'Booking Bot',
    bookingBotStatus: 'Available',
    bookingBotGreeting: 'Hello! I can help you schedule an appointment',
    bookingUserMessage: 'I need an appointment tomorrow',
    bookingBotResponse: 'Available times for tomorrow:',
    calendarHeader: 'Tomorrow',
    timeSlot1: '9:00 AM',
    timeSlot2: '10:00 AM',
    timeSlot3: '11:00 AM',
    timeSlot4: '2:00 PM',
    
    // Bot Feature Tags
    featureTagAIChat: 'AI Chat',
    featureTagTicketSystem: 'Ticket System',
    featureTagMultiLanguage: 'Multi-language',
    featureTagLeadCapture: 'Lead Capture',
    featureTagCRMIntegration: 'CRM Integration',
    featureTagAnalytics: 'Analytics',
    featureTagProductCatalog: 'Product Catalog',
    featureTagSecurePayment: 'Secure Payment',
    featureTagOrderTracking: 'Order Tracking',
    featureTagCalendarSync: 'Calendar Sync',
    featureTagAutoReminders: 'Auto Reminders',
    featureTagRescheduling: 'Rescheduling',
    
    // Bot Descriptions
    customerServiceBotDesc: '24/7 automated customer support with AI-powered responses and ticket management',
    leadGenerationBotDesc: 'Automated lead capture and qualification with smart form handling and CRM integration',
    ecommerceBotDesc: 'Complete shopping experience with product catalogs, secure payments, and order tracking',
    bookingBotDesc: 'Smart appointment scheduling with calendar integration and automated reminders',
    
    // New Pricing Section Content
    pricingSectionTitle: 'Pricing Plans',
    pricingSectionSubtitle: 'Choose the perfect plan for your business needs with transparent MMK pricing',
    plan1Name: '1 Month Plan',
    plan2Name: '6 Month Plan',
    plan3Name: '1 Year Plan',
    plan1Feature1: 'Basic Bot Features',
    plan1Feature2: '24/7 Support',
    plan1Feature3: 'Basic Analytics',
    plan2Feature1: 'All Basic Features',
    plan2Feature2: 'Advanced Analytics',
    plan2Feature3: 'Priority Support',
    plan2Feature4: 'Custom Integrations',
    plan3Feature1: 'All Premium Features',
    plan3Feature2: 'Enterprise Analytics',
    plan3Feature3: 'Dedicated Support',
    plan3Feature4: 'Custom Development',
    plan3Feature5: 'API Access',
    getStarted1: 'Get Started',
    getStarted2: 'Get Started',
    getStarted3: 'Get Started',
    pricingFooterText: 'All plans include bilingual support (English & Myanmar) and secure payment options',
    paymentMethodsText: 'Payment Methods:',
    
    // New Payment System Modal
    paymentModalTitle: 'Choose Your Plan & Complete Payment',
    paymentSystemTitle: '🚀 New Enhanced Payment System',
    pricingTitle: 'Current Plans & MMK Pricing',
    plan1Title: '1 Month Plan',
    plan2Title: '6 Month Plan',
    plan3Title: '1 Year Plan',
    discount1: 'No Discount',
    discount2: '15% OFF',
    discount3: '20% OFF',
    featuresTitle: '✨ Enhanced Features Available',
    bilingualTitle: 'Bilingual Support',
    bilingualDesc: 'English & Myanmar languages',
    paymentMethodsTitle: 'Payment Methods',
    paymentMethodsDesc: 'Kpay, Wave Money, Bank Transfer',
    integrationTitle: 'Direct Integration',
    integrationDesc: 'Sends directly to Telegram',
    accountTitle: '💳 Payment Account Information',
    kpayTitle: 'Kpay',
    waveTitle: 'Wave Money',
    bankTitle: 'AYA Bank',
    phoneLabel: 'Phone:',
    nameLabel: 'Name:',
    accountLabel: 'Account:',
    readyTitle: 'Ready to Get Started?',
    readyDesc: 'Experience our enhanced payment system with:',
    closeBtn: 'Got It, Close Modal',
    
    // Contact Section
    contactTitle: 'Contact & Consultation',
    contactSubtitle: 'Ready to create your custom bot? Let\'s discuss your requirements and get started on your project',
    getInTouch: 'Get in Touch',
    getInTouchDesc: 'Choose your preferred way to contact us for custom bot development',
    telegramChat: 'Telegram Chat',
    telegramChatDesc: 'Start a conversation directly on Telegram for instant support',
    chatOnTelegram: 'Chat on Telegram',
    whatsappBusiness: 'WhatsApp Business',
    whatsappBusinessDesc: 'Send us a message on WhatsApp for quick responses',
    chatOnWhatsapp: 'Chat on WhatsApp',
    socialMedia: 'Social Media',
    socialMediaDesc: 'Follow us and send messages on your preferred platform',
    sendUsMessage: 'Send us a Message',
    sendUsMessageDesc: 'Fill out the form below and we\'ll get back to you within 24 hours',
    fullName: 'Full Name *',
    emailAddress: 'Email Address *',
    phoneNumber: 'Phone Number',
    botTypeInterest: 'Bot Type Interest',
    selectBotType: 'Select bot type...',
    customerServiceBot: 'Customer Service Bot',
    leadGenerationBot: 'Lead Generation Bot',
    ecommerceBot: 'E-commerce Bot',
    bookingBot: 'Booking Bot',
    customBot: 'Custom Bot',
    budgetRange: 'Budget Range',
    selectBudget: 'Select budget...',
    under500: 'Under 50,000 MMK',
    budget5001000: '50,000 - 100,000 MMK',
    budget10002500: '100,000 - 250,000 MMK',
    budget25005000: '250,000 - 500,000 MMK',
    over5000: 'Over 500,000 MMK',
    projectTimeline: 'Project Timeline',
    selectTimeline: 'Select timeline...',
    asap: 'ASAP',
    timeline12Weeks: '1-2 weeks',
    timeline1Month: '1 month',
    timeline23Months: '2-3 months',
    flexible: 'Flexible',
    projectRequirements: 'Project Requirements *',
    projectRequirementsPlaceholder: 'Describe your bot requirements, features needed, target audience, etc.',
    subscribeNewsletter: 'Subscribe to our newsletter for bot development tips and updates',
    sendMessage: 'Send Message',
    scheduleFreeConsultation: 'Schedule a Free Consultation',
    scheduleFreeConsultationDesc: 'Book a 30-minute consultation call to discuss your bot project in detail',
    videoCall: 'Video Call',
    videoCallDesc: 'Face-to-face discussion via Zoom or Google Meet',
    bookVideoCall: 'Book Video Call',
    phoneCall: 'Phone Call',
    phoneCallDesc: 'Traditional phone consultation at your convenience',
    bookPhoneCall: 'Book Phone Call',
    chatConsultation: 'Chat Consultation',
    chatConsultationDesc: 'Quick chat consultation via Telegram or WhatsApp',
    startChat: 'Start Chat',
    consultationModalTitle: 'Book Consultation',
    consultationModalTitleVideo: 'Book Video Consultation',
    consultationModalTitlePhone: 'Book Phone Consultation',
    preferredDate: 'Preferred Date *',
    preferredTime: 'Preferred Time *',
    selectTime: 'Select time...',
    consultationType: 'Consultation Type',
    generalDiscussion: 'General Discussion',
    requirementsGathering: 'Requirements Gathering',
    technicalDiscussion: 'Technical Discussion',
    pricingDiscussion: 'Pricing Discussion',
    additionalNotes: 'Additional Notes',
    additionalNotesPlaceholder: 'Topics you\'d like to discuss...',
    consultationAgreement: 'I agree to the consultation terms and confirm my availability',
    bookConsultation: 'Book Consultation',
    cancel: 'Cancel',
    consultationSuccess: 'Success! Your consultation has been scheduled. A confirmation email will be sent shortly.',
    pleaseFillRequired: 'Please fill in all required fields',
    validEmail: 'Please enter a valid email address',
    messageSentSuccess: 'Thank you! Your message has been sent successfully. We\'ll get back to you within 24 hours.',
    
    // Budget Customization
    customizeBudget: '💡 Customize budget amounts:',
    budgetMin: 'Min:',
    budgetMax: 'Max:',
    budgetCurrency: 'MMK'
};

// Clean Professional Typing Effect
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    element.style.opacity = '1';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize typing effects
document.addEventListener('DOMContentLoaded', function() {
    const typingText1 = document.getElementById('typing-text-1');
    const typingText2 = document.getElementById('typing-text-2');
    
    if (typingText1 && typingText2) {
        // Start first typing effect after main title animation
        setTimeout(() => {
            typeWriter(typingText1, 'YouTube Tutorials &', 80);
        }, 1500);
        
        // Start second typing effect after first one
        setTimeout(() => {
            typeWriter(typingText2, 'Telegram Bots', 80);
        }, 3500);
    }
});

// Optional: Speed control button
function toggleTypingSpeed() {
    const button = document.querySelector('.speed-toggle');
    if (button) {
        const currentSpeed = button.getAttribute('data-speed') || 'normal';
        const newSpeed = currentSpeed === 'normal' ? 'fast' : 'normal';
        
        button.setAttribute('data-speed', newSpeed);
        button.textContent = newSpeed === 'normal' ? 'Fast Mode' : 'Normal Mode';
        
        // Reload page to apply new speed
        location.reload();
    }
}

// ===== PARTICLE BACKGROUND EFFECT =====
function createParticles() {
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'particles';
    particlesContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: -1;
        overflow: hidden;
    `;
    document.body.appendChild(particlesContainer);
    
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: 2px;
            height: 2px;
            background: var(--primary-color);
            border-radius: 50%;
            opacity: 0.3;
            animation: float-particle ${3 + Math.random() * 4}s infinite linear;
            left: ${Math.random() * 100}%;
            animation-delay: ${Math.random() * 2}s;
        `;
        particlesContainer.appendChild(particle);
    }
    
    const particleStyle = document.createElement('style');
    particleStyle.textContent = `
        @keyframes float-particle {
            0% {
                transform: translateY(100vh) rotate(0deg);
                opacity: 0;
            }
            10% {
                opacity: 0.3;
            }
            90% {
                opacity: 0.3;
            }
            100% {
                transform: translateY(-100px) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(particleStyle);
}

// ===== SCROLL PROGRESS BAR =====
function createScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, var(--primary-color), var(--secondary-color));
        z-index: 10000;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset;
        const docHeight = document.body.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    });
}

// Add cursor effects
function initCursorEffects() {
    document.addEventListener('mousemove', function(e) {
        const cursor = document.querySelector('.cursor') || createCursor();
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    function createCursor() {
        const cursor = document.createElement('div');
        cursor.className = 'cursor';
        cursor.style.cssText = `
            position: fixed;
            width: 20px;
            height: 20px;
            background: var(--primary-color);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            opacity: 0.5;
            transform: translate(-50%, -50%);
            transition: all 0.1s ease;
        `;
        document.body.appendChild(cursor);
        return cursor;
    }

    // Add hover effect to interactive elements
    document.querySelectorAll('a, button, .floating-card').forEach(element => {
        element.addEventListener('mouseenter', function() {
            const cursor = document.querySelector('.cursor');
            if (cursor) {
                cursor.style.transform = 'translate(-50%, -50%) scale(2)';
                cursor.style.opacity = '0.2';
            }
        });
        
        element.addEventListener('mouseleave', function() {
            const cursor = document.querySelector('.cursor');
            if (cursor) {
                cursor.style.transform = 'translate(-50%, -50%) scale(1)';
                cursor.style.opacity = '0.5';
            }
        });
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('=== DOM LOADED ===');
    console.log('DOM loaded, initializing...');
    
    try {
        // Initialize scroll progress bar
        console.log('Initializing scroll progress bar...');
        createScrollProgress();
        
        // Initialize particle background effect
        console.log('Initializing particle background...');
        createParticles();
        
        // Initialize cursor effects
        console.log('Initializing cursor effects...');
        initCursorEffects();
        
        // Initialize language switcher
        console.log('Initializing language switcher...');
        initLanguageSwitcher();
        
        // Initialize testimonials
        console.log('Initializing testimonials...');
        initTestimonials();
        
        // Initialize modal functionality
        console.log('Initializing modal functionality...');
        initModal();
        
        console.log('✓ All systems initialized successfully!');
        
        // Test if modal exists
        const modal = document.getElementById('paymentModal');
        if (modal) {
            console.log('✓ Modal element found during initialization');
            console.log('Modal display style:', modal.style.display);
        } else {
            console.error('❌ Modal element not found during initialization');
        }
        
    } catch (error) {
        console.error('❌ Error during initialization:', error);
    }
});

// Initialize page load effects
window.addEventListener('load', function() {
    console.log('=== PAGE LOADED ===');
    console.log('Page fully loaded, animations will start automatically...');
    
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        console.log('✓ Hero title found, CSS animations will handle the effects');
    } else {
        console.error('❌ Hero title not found');
    }
});

// Language switching functionality
function initLanguageSwitcher() {
    console.log('=== INITIALIZING LANGUAGE SWITCHER ===');
    
    // Check if language selector exists (for index.html)
    const langBtn = document.querySelector('.lang-btn');
    console.log('Language button found:', langBtn);
    
    if (langBtn) {
        // Initialize language from localStorage or default to English
        const savedLanguage = localStorage.getItem('language') || 'en';
        currentLanguage = savedLanguage;
        console.log('Language loaded from localStorage:', savedLanguage);
        
        // Set initial language display
        if (currentLanguage === 'my') {
            const langText = document.getElementById('currentLang');
            const flag = document.querySelector('.flag');
            
            if (langText) {
                langText.textContent = 'မြန်မာ';
                console.log('✓ Language text set to Myanmar');
            } else {
                console.error('❌ Language text element not found');
            }
            
            if (flag) {
                flag.textContent = '🇲🇲';
                console.log('✓ Flag set to Myanmar');
            } else {
                console.error('❌ Flag element not found');
            }
            
            updateToMyanmar();
        } else {
            console.log('✓ Language set to English (default)');
        }
        
        console.log('✓ Language switcher initialized with language:', currentLanguage);
    } else {
        console.error('❌ Language button not found');
    }
}

// Global language switching function
function toggleLanguage() {
    console.log('=== LANGUAGE TOGGLE CALLED ===');
    console.log('Function called successfully');
    console.log('Current language before toggle:', currentLanguage);
    
    try {
        if (currentLanguage === 'en') {
            console.log('Switching from English to Myanmar...');
            currentLanguage = 'my';
            localStorage.setItem('language', 'my');
            
            const langText = document.getElementById('currentLang');
            const flag = document.querySelector('.flag');
            
            if (langText) {
                langText.textContent = 'မြန်မာ';
                console.log('Language text updated to Myanmar');
            } else {
                console.error('Language text element not found');
            }
            
            if (flag) {
                flag.textContent = '🇲🇲';
                console.log('Flag updated to Myanmar');
            } else {
                console.error('Flag element not found');
            }
            
            updateToMyanmar();
        } else {
            console.log('Switching from Myanmar to English...');
            currentLanguage = 'en';
            localStorage.setItem('language', 'en');
            
            const langText = document.getElementById('currentLang');
            const flag = document.querySelector('.flag');
            
            if (langText) {
                langText.textContent = 'English';
                console.log('Language text updated to English');
            } else {
                console.error('Language text element not found');
            }
            
            if (flag) {
                flag.textContent = '🇺🇸';
                console.log('Flag updated to English');
            } else {
                console.error('Flag element not found');
            }
            
            updateToEnglish();
        }
        
        console.log('Current language after toggle:', currentLanguage);
        console.log('✓ Language toggle completed successfully');
        
    } catch (error) {
        console.error('❌ Error during language toggle:', error);
    }
}

// AI Assistant Language Toggle Function
function toggleAILanguage() {
    console.log('=== AI LANGUAGE TOGGLE CALLED ===');
    
    try {
        // Toggle between English and Myanmar for AI responses
        const aiLanguageToggle = document.querySelector('.ai-language-toggle');
        const statusText = document.querySelector('.robot-status .status-text');
        
        if (currentLanguage === 'en') {
            // Switch to Myanmar
            currentLanguage = 'mm';
            aiLanguageToggle.innerHTML = '<i class="fas fa-flag"></i>';
            aiLanguageToggle.title = 'Switch to English';
            statusText.textContent = 'AI လက်ထောက်';
            
            // Update welcome message
            updateAIWelcomeMessage('mm');
            
            console.log('✓ AI Assistant switched to Myanmar language');
            showNotification('AI Assistant: မြန်မာဘာသာသို့ ပြောင်းလဲပါပြီ', 'success');
        } else {
            // Switch to English
            currentLanguage = 'en';
            aiLanguageToggle.innerHTML = '<i class="fas fa-globe"></i>';
            aiLanguageToggle.title = 'Switch to Myanmar';
            statusText.textContent = 'AI Assistant';
            
            // Update welcome message
            updateAIWelcomeMessage('en');
            
            console.log('✓ AI Assistant switched to English language');
            showNotification('AI Assistant: Switched to English', 'success');
        }
        
        // Save language preference to localStorage
        localStorage.setItem('aiLanguage', currentLanguage);
        
    } catch (error) {
        console.error('❌ Error during AI language toggle:', error);
    }
}

// Function to update AI welcome message based on language
function updateAIWelcomeMessage(language) {
    const chatMessages = document.getElementById('chatMessages');
    if (chatMessages && chatMessages.children.length > 0) {
        const firstMessage = chatMessages.children[0];
        if (firstMessage.classList.contains('bot-message')) {
            const messageContent = firstMessage.querySelector('.message-content p');
            if (messageContent) {
                if (language === 'mm') {
                    messageContent.textContent = 'မင်္ဂလာပါ! ကျွန်တော်က သင့်ရဲ့ AI လက်ထောက်ပါ။ ဘယ်လိုကူညီပေးရမလဲ?';
                } else {
                    messageContent.textContent = 'Hello! I\'m your AI assistant. How can I help you today?';
                }
            }
        }
    }
    
    // Update chat input placeholder
    const chatInput = document.getElementById('chatInput');
    if (chatInput) {
        if (language === 'mm') {
            chatInput.placeholder = 'ဘာတွေ မေးချင်ပါသလဲ...';
        } else {
            chatInput.placeholder = 'Ask me anything...';
        }
    }
}

// Function to update pricing section content based on language
function updatePricingSection(content) {
    console.log('=== UPDATING PRICING SECTION ===');
    
    // Update section title and subtitle
    const sectionTitle = document.querySelector('#pricingSectionTitle');
    if (sectionTitle) {
        sectionTitle.textContent = content.pricingSectionTitle || 'Pricing Plans';
    }
    
    const sectionSubtitle = document.querySelector('#pricingSectionSubtitle');
    if (sectionSubtitle) {
        sectionSubtitle.textContent = content.pricingSectionSubtitle || 'Choose the perfect plan for your business needs with transparent MMK pricing';
    }
    
    // Update plan names
    const plan1Name = document.querySelector('#plan1Name');
    if (plan1Name) plan1Name.textContent = content.plan1Name || '1 Month Plan';
    
    const plan2Name = document.querySelector('#plan2Name');
    if (plan2Name) plan2Name.textContent = content.plan2Name || '6 Month Plan';
    
    const plan3Name = document.querySelector('#plan3Name');
    if (plan3Name) plan3Name.textContent = content.plan3Name || '1 Year Plan';
    
    // Update plan features
    const plan1Feature1 = document.querySelector('#plan1Feature1');
    if (plan1Feature1) plan1Feature1.textContent = content.plan1Feature1 || 'Basic Bot Features';
    
    const plan1Feature2 = document.querySelector('#plan1Feature2');
    if (plan1Feature2) plan1Feature2.textContent = content.plan1Feature2 || '24/7 Support';
    
    const plan1Feature3 = document.querySelector('#plan1Feature3');
    if (plan1Feature3) plan1Feature3.textContent = content.plan1Feature3 || 'Basic Analytics';
    
    const plan2Feature1 = document.querySelector('#plan2Feature1');
    if (plan2Feature1) plan2Feature1.textContent = content.plan2Feature1 || 'All Basic Features';
    
    const plan2Feature2 = document.querySelector('#plan2Feature2');
    if (plan2Feature2) plan2Feature2.textContent = content.plan2Feature2 || 'Advanced Analytics';
    
    const plan2Feature3 = document.querySelector('#plan2Feature3');
    if (plan2Feature3) plan2Feature3.textContent = content.plan2Feature3 || 'Priority Support';
    
    const plan2Feature4 = document.querySelector('#plan2Feature4');
    if (plan2Feature4) plan2Feature4.textContent = content.plan2Feature4 || 'Custom Integrations';
    
    const plan3Feature1 = document.querySelector('#plan3Feature1');
    if (plan3Feature1) plan3Feature1.textContent = content.plan3Feature1 || 'All Premium Features';
    
    const plan3Feature2 = document.querySelector('#plan3Feature2');
    if (plan3Feature2) plan3Feature2.textContent = content.plan3Feature2 || 'Enterprise Analytics';
    
    const plan3Feature3 = document.querySelector('#plan3Feature3');
    if (plan3Feature3) plan3Feature3.textContent = content.plan3Feature3 || 'Dedicated Support';
    
    const plan3Feature4 = document.querySelector('#plan3Feature4');
    if (plan3Feature4) plan3Feature4.textContent = content.plan3Feature4 || 'Custom Development';
    
    const plan3Feature5 = document.querySelector('#plan3Feature5');
    if (plan3Feature5) plan3Feature5.textContent = content.plan3Feature5 || 'API Access';
    
    // Update button texts
    const getStarted1 = document.querySelector('#getStarted1');
    if (getStarted1) getStarted1.textContent = content.getStarted1 || 'Get Started';
    
    const getStarted2 = document.querySelector('#getStarted2');
    if (getStarted2) getStarted2.textContent = content.getStarted2 || 'Get Started';
    
    const getStarted3 = document.querySelector('#getStarted3');
    if (getStarted3) getStarted3.textContent = content.getStarted3 || 'Get Started';
    
    // Update footer text
    const pricingFooterText = document.querySelector('#pricingFooterText');
    if (pricingFooterText) {
        pricingFooterText.textContent = content.pricingFooterText || 'All plans include bilingual support (English & Myanmar) and secure payment options';
    }
    
    const paymentMethodsText = document.querySelector('#paymentMethodsText');
    if (paymentMethodsText) {
        paymentMethodsText.textContent = content.paymentMethodsText || 'Payment Methods:';
    }
    
    console.log('✓ Pricing section updated successfully');
}

// Comprehensive Myanmar language update function
function updateToMyanmar() {
    console.log('Updating to Myanmar language...');
    
    try {
        // Update navigation
        const homeLink = document.querySelector('nav a[href="#home"]');
        if (homeLink) homeLink.textContent = 'ပင်မစာမျက်နှာ';
        
        const botShowcaseLink = document.querySelector('nav a[href="#bot-showcase"]');
        if (botShowcaseLink) botShowcaseLink.textContent = 'Bot ပုံစံ';
        
        const featuresLink = document.querySelector('nav a[href="#features"]');
        if (featuresLink) featuresLink.textContent = 'အင်္ဂါရပ်များ';
        
        const pricingLink = document.querySelector('nav a[href="#pricing"]');
        if (pricingLink) pricingLink.textContent = 'စျေးနှုန်း';
        
        const contactLink = document.querySelector('nav a[href="#contact"]');
        if (contactLink) contactLink.textContent = 'ဆက်သွယ်ရန်';
        
        // Update hero section content
        const heroTitle = document.querySelector('.hero-title');
        if (heroTitle) {
            const myanmarText = `
                <div class="title-line title-main">
                    <span class="gradient-text cartoon-text">AJ Sharing:</span>
                </div>
                <div class="title-line title-subtitle">
                    <span class="title-part typing-text" id="typing-text-1"></span>
                    <span class="title-part typing-text" id="typing-text-2"></span>
                </div>
            `;
            heroTitle.innerHTML = myanmarText;
            
            // Re-trigger typing effect
            setTimeout(() => {
                const typingText1 = document.getElementById('typing-text-1');
                const typingText2 = document.getElementById('typing-text-2');
                
                if (typingText1 && typingText2) {
                    // Start with first text after main title animation
                    setTimeout(() => {
                        typeWriter(typingText1, 'YouTube သင်ခန်းစာများနှင့်', 80);
                    }, 1800); // After main title blur effect
                    
                    // Start second text after first text
                    setTimeout(() => {
                        typeWriter(typingText2, 'Telegram Bot များ', 80);
                    }, 4000); // After first text completes
                }
            }, 100);
        }
        
        const heroSubtitle = document.querySelector('.hero-subtitle');
        if (heroSubtitle) {
            heroSubtitle.textContent = 'ကျွန်ုပ်၏ နောက်ဆုံးရ ဗီဒီယိုများကို ကြည့်ရှုပါ၊ အားကောင်းသော Telegram bot များကို စူးစမ်းပါ၊ သင့်လိုအပ်ချက်များအတွက် bot များကို အသုံးပြုရန် အစီအစဉ်ကို ရွေးချယ်ပါ။';
        }
        
        // Update Feature Section 1 (AI-Powered Telegram Bots)
        console.log('Updating Feature Section 1...');
        const feature1Title = document.querySelector('#features .feature-title');
        if (feature1Title) {
            feature1Title.textContent = 'AI နည်းပညာဖြင့် မောင်းနှင်သော Telegram Bot များ';
            console.log('✓ Feature 1 title updated to Myanmar');
        } else {
            console.error('❌ Feature 1 title not found');
        }
        
        const feature1Desc = document.querySelector('#features .feature-description');
        if (feature1Desc) {
            feature1Desc.textContent = 'ကျွန်ုပ်တို့၏ ဉာဏ်ရည်တု Telegram bot များဖြင့် အော်တိုမရေးရှင်း၏ အနာဂတ်ကို အတွေ့အကြုံရှိပါ။ ဖောက်သည်ဝန်ဆောင်မှုမှ လျှောက်လွှာရယူခြင်းအထိ၊ ကျွန်ုပ်တို့၏ bot များသည် အရာရာကို ကိုင်တွယ်ပြီး သင်သည် သင့်လုပ်ငန်းကို တိုးတက်စေရန် အာရုံစိုက်နိုင်ပါသည်။';
            console.log('✓ Feature 1 description updated to Myanmar');
        } else {
            console.error('❌ Feature 1 description not found');
        }
        
        // Update Feature 1 highlights
        const feature1Highlights = document.querySelectorAll('#features .highlight span');
        if (feature1Highlights.length >= 3) {
            feature1Highlights[0].textContent = 'ဉာဏ်ရည်တု AI တုံ့ပြန်မှုများ';
            feature1Highlights[1].textContent = '၂၄နာရီ ရရှိနိုင်မှု';
            feature1Highlights[2].textContent = 'စွမ်းဆောင်ရည် ခွဲခြမ်းစိတ်ဖြာမှု';
        }
        
        const tryBotNow = document.querySelector('#features .btn');
        if (tryBotNow) tryBotNow.textContent = 'ယခုပင် Bot ကို စမပ်ကြည့်ပါ';
        
        // Update Feature Section 2 (YouTube Tutorials)
        const feature2Title = document.querySelector('.feature-reverse .feature-title');
        if (feature2Title) feature2Title.textContent = 'YouTube သင်ခန်းစာများ နှင့် လေ့ကျင့်မှု';
        
        const feature2Desc = document.querySelector('.feature-reverse .feature-description');
        if (feature2Desc) feature2Desc.textContent = 'ကျွန်ုပ်တို့၏ ပြည့်စုံသော YouTube သင်ခန်းစာများဖြင့် Telegram bot ဖန်တီးခြင်း၏ အနုပညာကို ကျွမ်းကျင်ပါ။ အခြေခံထည့်သွင်းမှုမှ အဆင့်မြင့် အော်တိုမရေးရှင်း နည်းလမ်းများအထိ အဆင့်ဆင့် သင်ယူပါ။';
        
        // Update Feature 2 highlights
        const feature2Highlights = document.querySelectorAll('.feature-reverse .highlight span');
        if (feature2Highlights.length >= 3) {
            feature2Highlights[0].textContent = 'အဆင့်ဆင့် လမ်းညွှန်များ';
            feature2Highlights[1].textContent = 'လူထု ထောက်ပံ့မှု';
            feature2Highlights[2].textContent = 'အခမဲ့ အရင်းအမြစ်များ';
        }
        
        const watchTutorials = document.querySelector('.feature-reverse .btn');
        if (watchTutorials) watchTutorials.textContent = 'သင်ခန်းစာများကို ကြည့်ရှုပါ';
        
        // Update Feature Section 3 (Custom Bot Development)
        const feature3Title = document.querySelector('.feature-section:not(.feature-reverse):not(#features) .feature-title');
        if (feature3Title) feature3Title.textContent = 'သီးသန့် Bot ဖွံ့ဖြိုးရေး';
        
        const feature3Desc = document.querySelector('.feature-section:not(.feature-reverse):not(#features) .feature-description');
        if (feature3Desc) feature3Desc.textContent = 'အထူးပြုဖြေရှင်းချက် လိုအပ်ပါသလား? ကျွန်ုပ်တို့၏ ကျွမ်းကျင်သူ အဖွဲ့သည် သင့်လုပ်ငန်း၏ အထူးလိုအပ်ချက်များနှင့် လုပ်ငန်းစဉ်များနှင့် ကိုက်ညီအောင် သီးသန့် Telegram bot များကို ဖန်တီးပေးပါသည်။';
        
        // Update Feature 3 highlights
        const feature3Highlights = document.querySelectorAll('.feature-section:not(.feature-reverse):not(#features) .highlight span');
        if (feature3Highlights.length >= 3) {
            feature3Highlights[0].textContent = 'သီးသန့် အင်္ဂါရပ်များ';
            feature3Highlights[1].textContent = 'ကျွမ်းကျင်မှု ဖွံ့ဖြိုးရေး';
            feature3Highlights[2].textContent = 'သီးသန့် ထောက်ပံ့မှု';
        }
        
        const getCustomQuote = document.querySelector('.feature-section:not(.feature-reverse):not(#features) .btn');
        if (getCustomQuote) getCustomQuote.textContent = 'သီးသန့် စျေးနှုန်း ရယူပါ';
        
        // Update bot showcase section
        const botShowcaseSection = document.querySelector('.bot-showcase-section');
        if (botShowcaseSection) {
            const sectionTitle = botShowcaseSection.querySelector('.section-title .gradient-text');
            if (sectionTitle) sectionTitle.textContent = 'Bot ပုံစံ';
            
            const sectionSubtitle = botShowcaseSection.querySelector('.section-subtitle');
            if (sectionSubtitle) sectionSubtitle.textContent = 'ခေတ်မီ အင်တာဖေ့စ်များနှင့် အားကောင်းသော အင်္ဂါရပ်များဖြင့် ကျွန်ုပ်တို့၏ ကျွမ်းကျင်မှုဖြင့် ဒီဇိုင်းလုပ်ထားသော Telegram bot များ၏ စုစည်းမှုကို စူးစမ်းပါ';
            
            const ctaText = botShowcaseSection.querySelector('.bot-showcase-cta p');
            if (ctaText) ctaText.textContent = 'သီးသန့် bot ဒီဇိုင်းကို ရရှိရန် အဆင်သင့်ဖြစ်ပါသလား?';
            
            const startBuildingBtn = botShowcaseSection.querySelector('.cta-buttons .btn-primary span');
            if (startBuildingBtn) startBuildingBtn.textContent = 'တည်ဆောက်ရန် စတင်ပါ';
            
            const viewPricingBtn = botShowcaseSection.querySelector('.cta-buttons .btn-outline');
            if (viewPricingBtn) viewPricingBtn.innerHTML = '<i class="fas fa-credit-card"></i> စျေးနှုန်းကို ကြည့်ရှုပါ';
            
            // Update bot mockup content to Myanmar
            updateBotMockupContent(myanmarContent);
        }
        
        // Update CTA Section
        const ctaTitle = document.querySelector('.cta-title');
        if (ctaTitle) ctaTitle.textContent = 'ကျွန်ုပ်တို့၏ လူထုတွင် ပါဝင်ပါ - ကျွမ်းကျင်သူ ထောက်ပံ့မှု နှင့် လမ်းညွှန်မှု ရယူပါ';
        
        const ctaDesc = document.querySelector('.cta-description');
        if (ctaDesc) ctaDesc.textContent = 'ကျွန်ုပ်တို့၏ Telegram bot များနှင့် ကျွမ်းကျင်သူ လမ်းညွှန်မှုဖြင့် ၎င်းတို့၏ လုပ်ငန်းများကို တော်လှန်ပြောင်းလဲခဲ့သော ကျေနပ်သော ဖောက်သည်ထောင်ပေါင်းများစွာနှင့် ပူးပေါင်းပါ။ ယနေ့ပင် သင့်ခရီးကို စတင်ပါ!';
        
        const subscribeChannel = document.querySelector('.cta-buttons .btn-primary');
        if (subscribeChannel) subscribeChannel.textContent = 'Channel ကို Subscribe လုပ်ပါ';
        
        const getStartedNow = document.querySelector('.cta-buttons .btn-secondary');
        if (getStartedNow) getStartedNow.textContent = 'ယခုပင် စတင်ပါ';
        
        // Update Trust Elements
        const rating = document.querySelector('.trust-elements .trust-item:nth-child(1) span');
        if (rating) rating.textContent = '၄.၉/၅ အဆင့်သတ်မှတ်ချက်';
        
        const happyClients = document.querySelector('.trust-elements .trust-item:nth-child(2) span');
        if (happyClients) happyClients.textContent = 'ကျေနပ်သော ဖောက်သည် ၁၀,၀၀၀+ ဦး';
        
        const secure = document.querySelector('.trust-elements .trust-item:nth-child(3) span');
        if (secure) secure.textContent = '၁၀၀% လုံခြုံမှု';
        
        // Update Testimonials
        const testimonials = document.querySelectorAll('.testimonial-content p');
        if (testimonials.length >= 3) {
            testimonials[0].textContent = '"🤖 AJ Sharing ၏ Telegram bot များသည် ကျွန်ုပ်တို့၏ ဖောက်သည်ဝန်ဆောင်မှုကို လုံးဝပြောင်းလဲခဲ့ပါသည်။ ကျွန်ုပ်တို့သည် အဖွဲ့အတူတူဖြင့် မေးခွန်း ၁၀ဆ ပိုမို ကိုင်တွယ်နေပါသည်!"';
            testimonials[1].textContent = '"အော်တိုမရေးရှင်း အင်္ဂါရပ်များသည် မယုံနိုင်လောက်အောင် ကောင်းမွန်ပါသည်။ ကျွန်ုပ်တို့၏ လျှောက်လွှာရယူခြင်းသည် ဤ bot များကို အကောင်အထည်ဖော်ပြီးနောက် ၃၀၀% တိုးတက်လာပါသည်။"';
            testimonials[2].textContent = '"ကျွမ်းကျင်မှု၊ ယုံကြည်စိတ်ချရမှု နှင့် အမြဲတမ်း ရရှိနိုင်မှု။ 🤖 AJ Sharing သည် အော်တိုမရေးရှင်း လိုအပ်ချက်အားလုံးအတွက် ကျွန်ုပ်တို့၏ လုပ်ဖော်ကိုင်ဖက် ဖြစ်လာပါသည်။"';
        }
        
        // Update payment modal content to Myanmar
        updatePaymentModalContent(myanmarContent);
        
        // Update contact section content to Myanmar
        updateContactSection(myanmarContent);
        
        // Update pricing section content to Myanmar
        updatePricingSection(myanmarContent);
        
        console.log('✓ Successfully switched to Myanmar language');
        
    } catch (error) {
        console.error('Error updating to Myanmar language:', error);
    }
}

// Comprehensive English language update function
function updateToEnglish() {
    console.log('Updating to English language...');
    
    try {
        // Update navigation
        const homeLink = document.querySelector('nav a[href="#home"]');
        if (homeLink) homeLink.textContent = 'Home';
        
        const botShowcaseLink = document.querySelector('nav a[href="#bot-showcase"]');
        if (botShowcaseLink) botShowcaseLink.textContent = 'Bot Showcase';
        
        const featuresLink = document.querySelector('nav a[href="#features"]');
        if (featuresLink) featuresLink.textContent = 'Features';
        
        const pricingLink = document.querySelector('nav a[href="#pricing"]');
        if (pricingLink) pricingLink.textContent = 'Pricing';
        
        const contactLink = document.querySelector('nav a[href="#contact"]');
        if (contactLink) contactLink.textContent = 'Contact';
        
        // Update hero section content back to English
        const heroTitle = document.querySelector('.hero-title');
        if (heroTitle) {
            const englishText = `
                <div class="title-line title-main">
                    <span class="gradient-text cartoon-text">AJ Sharing:</span>
                </div>
                <div class="title-line title-subtitle">
                    <span class="title-part typing-text" id="typing-text-1"></span>
                    <span class="title-part typing-text" id="typing-text-2"></span>
                </div>
            `;
            heroTitle.innerHTML = englishText;
            
            // Re-trigger typing effect
            setTimeout(() => {
                const typingText1 = document.getElementById('typing-text-1');
                const typingText2 = document.getElementById('typing-text-2');
                
                if (typingText1 && typingText2) {
                    // Start with first text after main title animation
                    setTimeout(() => {
                        typeWriter(typingText1, 'YouTube Tutorials &', 80);
                    }, 1800); // After main title blur effect
                    
                    // Start second text after first text
                    setTimeout(() => {
                        typeWriter(typingText2, 'Telegram Bots', 80);
                    }, 4000); // After first text completes
                }
            }, 100);
        }
        
        const heroSubtitle = document.querySelector('.hero-subtitle');
        if (heroSubtitle) {
            heroSubtitle.textContent = 'Watch my latest videos, explore powerful Telegram bots, and choose a plan to use the bots for your needs. Transform your business with AI-powered automation that works 24/7.';
        }
        
        // Update Feature Section 1 (AI-Powered Telegram Bots)
        const feature1Title = document.querySelector('#features .feature-title');
        if (feature1Title) feature1Title.textContent = 'AI-Powered Telegram Bots';
        
        const feature1Desc = document.querySelector('#features .feature-description');
        if (feature1Desc) feature1Desc.textContent = 'Experience the future of automation with our intelligent Telegram bots. From customer service to lead generation, our bots handle everything while you focus on growing your business.';
        
        // Update Feature 1 highlights
        const feature1Highlights = document.querySelectorAll('#features .highlight span');
        if (feature1Highlights.length >= 3) {
            feature1Highlights[0].textContent = 'Smart AI Responses';
            feature1Highlights[1].textContent = '24/7 Availability';
            feature1Highlights[2].textContent = 'Performance Analytics';
        }
        
        const tryBotNow = document.querySelector('#features .btn');
        if (tryBotNow) tryBotNow.textContent = 'Try Bot Now';
        
        // Update Feature Section 2 (YouTube Tutorials)
        const feature2Title = document.querySelector('.feature-reverse .feature-title');
        if (feature2Title) feature2Title.textContent = 'YouTube Tutorials & Training';
        
        const feature2Desc = document.querySelector('.feature-reverse .feature-description');
        if (feature2Desc) feature2Desc.textContent = 'Master the art of Telegram bot creation with our comprehensive YouTube tutorials. Learn step-by-step from basic setup to advanced automation techniques.';
        
        // Update Feature 2 highlights
        const feature2Highlights = document.querySelectorAll('.feature-reverse .highlight span');
        if (feature2Highlights.length >= 3) {
            feature2Highlights[0].textContent = 'Step-by-Step Guides';
            feature2Highlights[1].textContent = 'Community Support';
            feature2Highlights[2].textContent = 'Free Resources';
        }
        
        const watchTutorials = document.querySelector('.feature-reverse .btn');
        if (watchTutorials) watchTutorials.textContent = 'Watch Tutorials';
        
        // Update Feature Section 3 (Custom Bot Development)
        const feature3Title = document.querySelector('.feature-section:not(.feature-reverse):not(#features) .feature-title');
        if (feature3Title) feature3Title.textContent = 'Custom Bot Development';
        
        const feature3Desc = document.querySelector('.feature-section:not(.feature-reverse):not(#features) .feature-description');
        if (feature3Desc) feature3Desc.textContent = 'Need a specialized solution? Our expert team creates custom Telegram bots tailored to your specific business requirements and workflow.';
        
        // Update Feature 3 highlights
        const feature3Highlights = document.querySelectorAll('.feature-section:not(.feature-reverse):not(#features) .highlight span');
        if (feature3Highlights.length >= 3) {
            feature3Highlights[0].textContent = 'Custom Features';
            feature3Highlights[1].textContent = 'Professional Development';
            feature3Highlights[2].textContent = 'Dedicated Support';
        }
        
        const getCustomQuote = document.querySelector('.feature-section:not(.feature-reverse):not(#features) .btn');
        if (getCustomQuote) getCustomQuote.textContent = 'Get Custom Quote';
        
        // Update bot showcase section
        const botShowcaseSection = document.querySelector('.bot-showcase-section');
        if (botShowcaseSection) {
            const sectionTitle = botShowcaseSection.querySelector('.section-title .gradient-text');
            if (sectionTitle) sectionTitle.textContent = 'Bot Design';
            
            const sectionSubtitle = botShowcaseSection.querySelector('.section-subtitle');
            if (sectionSubtitle) sectionSubtitle.textContent = 'Explore our collection of professionally designed Telegram bots with modern interfaces and powerful features';
            
            const ctaText = botShowcaseSection.querySelector('.bot-showcase-cta p');
            if (ctaText) ctaText.textContent = 'Ready to get your own custom bot design?';
            
            const startBuildingBtn = botShowcaseSection.querySelector('.cta-buttons .btn-primary span');
            if (startBuildingBtn) startBuildingBtn.textContent = 'Start Building';
            
            const viewPricingBtn = botShowcaseSection.querySelector('.cta-buttons .btn-outline');
            if (viewPricingBtn) viewPricingBtn.innerHTML = '<i class="fas fa-credit-card"></i> View Pricing';
            
            // Update bot mockup content to English
            updateBotMockupContent(englishContent);
        }
        
        // Update CTA Section
        const ctaTitle = document.querySelector('.cta-title');
        if (ctaTitle) ctaTitle.textContent = 'Join Our Community - Get Expert Support & Guidance';
        
        const ctaDesc = document.querySelector('.cta-description');
        if (ctaDesc) ctaDesc.textContent = 'Join thousands of satisfied clients who have revolutionized their operations with our Telegram bots and expert guidance. Start your journey today!';
        
        const subscribeChannel = document.querySelector('.cta-buttons .btn-primary');
        if (subscribeChannel) subscribeChannel.textContent = 'Subscribe to Channel';
        
        const getStartedNow = document.querySelector('.cta-buttons .btn-secondary');
        if (getStartedNow) getStartedNow.textContent = 'Get Started Now';
        
        // Update Trust Elements
        const rating = document.querySelector('.trust-elements .trust-item:nth-child(1) span');
        if (rating) rating.textContent = '4.9/5 Rating';
        
        const happyClients = document.querySelector('.trust-elements .trust-item:nth-child(2) span');
        if (happyClients) happyClients.textContent = '10,000+ Happy Clients';
        
        const secure = document.querySelector('.trust-elements .trust-item:nth-child(3) span');
        if (secure) secure.textContent = '100% Secure';
        
        // Update Testimonials
        const testimonials = document.querySelectorAll('.testimonial-content p');
        if (testimonials.length >= 3) {
            testimonials[0].textContent = '"🤖 AJ Sharing\'s Telegram bots have completely transformed our customer service. We\'re handling 10x more inquiries with the same team!"';
            testimonials[1].textContent = '"The automation features are incredible. Our lead generation has increased by 300% since implementing these bots."';
            testimonials[2].textContent = '"Professional, reliable, and always available. 🤖 AJ Sharing has been our go-to partner for all automation needs."';
        }
        
        // Update payment modal content to English
        updatePaymentModalContent(englishContent);
        
        // Update contact section content to English
        updateContactSection(englishContent);
        
        // Update pricing section content to English
        updatePricingSection(englishContent);
        
        console.log('✓ Successfully switched to English language');
        
    } catch (error) {
        console.error('Error updating to English language:', error);
    }
}

// Update payment modal content
function updatePaymentModalContent(content) {
    console.log('=== UPDATING PAYMENT MODAL CONTENT ===');
    console.log('Content received:', content);
    console.log('Content type:', typeof content);
    
    if (!content) {
        console.error('❌ No content provided to updatePaymentModalContent');
        return;
    }
    
    // Update modal title
    const modalTitle = document.querySelector('#modalTitle');
    if (modalTitle) {
        modalTitle.textContent = content.paymentModalTitle || 'Choose Your Plan & Complete Payment';
        console.log('✓ Modal title updated to:', content.paymentModalTitle);
    } else {
        console.error('❌ Modal title element not found');
    }
    
    // Update system title
    const systemTitle = document.querySelector('#systemTitle');
    if (systemTitle) systemTitle.textContent = content.paymentSystemTitle || '🚀 New Enhanced Payment System';
    
    // Update pricing title
    const pricingTitle = document.querySelector('#pricingTitle');
    if (pricingTitle) pricingTitle.textContent = content.pricingTitle || 'Current Plans & MMK Pricing';
    
    // Update plan titles
    const plan1Title = document.querySelector('#plan1Title');
    if (plan1Title) plan1Title.textContent = content.plan1Title || '1 Month Plan';
    
    const plan2Title = document.querySelector('#plan2Title');
    if (plan2Title) plan2Title.textContent = content.plan2Title || '6 Month Plan';
    
    const plan3Title = document.querySelector('#plan3Title');
    if (plan3Title) plan3Title.textContent = content.plan3Title || '1 Year Plan';
    
    // Update discount texts
    const discount1 = document.querySelector('#discount1');
    if (discount1) discount1.textContent = content.discount1 || 'No Discount';
    
    const discount2 = document.querySelector('#discount2');
    if (discount2) discount2.textContent = content.discount2 || '15% OFF';
    
    const discount3 = document.querySelector('#discount3');
    if (discount3) discount3.textContent = content.discount3 || '20% OFF';
    
    // Update features section
    const featuresTitle = document.querySelector('#featuresTitle');
    if (featuresTitle) {
        featuresTitle.textContent = content.featuresTitle || '✨ Enhanced Features Available';
        console.log('✓ Features title updated');
    } else {
        console.error('❌ Features title element not found');
    }
    
    const bilingualTitle = document.querySelector('#bilingualTitle');
    if (bilingualTitle) {
        bilingualTitle.textContent = content.bilingualTitle || 'Bilingual Support';
        console.log('✓ Bilingual title updated');
    } else {
        console.error('❌ Bilingual title element not found');
    }
    
    const bilingualDesc = document.querySelector('#bilingualDesc');
    if (bilingualDesc) {
        bilingualDesc.textContent = content.bilingualDesc || 'English & Myanmar languages';
        console.log('✓ Bilingual description updated');
    } else {
        console.error('❌ Bilingual description element not found');
    }
    
    const paymentTitle = document.querySelector('#paymentTitle');
    if (paymentTitle) {
        paymentTitle.textContent = content.paymentMethodsTitle || 'Payment Methods';
        console.log('✓ Payment title updated');
    } else {
        console.error('❌ Payment title element not found');
    }
    
    const paymentDesc = document.querySelector('#paymentDesc');
    if (paymentDesc) {
        paymentDesc.textContent = content.paymentMethodsDesc || 'Kpay, Wave Money, Bank Transfer';
        console.log('✓ Payment description updated');
    } else {
        console.error('❌ Payment description element not found');
    }
    
    const integrationTitle = document.querySelector('#integrationTitle');
    if (integrationTitle) {
        integrationTitle.textContent = content.integrationTitle || 'Direct Integration';
        console.log('✓ Integration title updated');
    } else {
        console.error('❌ Integration title element not found');
    }
    
    const integrationDesc = document.querySelector('#integrationDesc');
    if (integrationDesc) {
        integrationDesc.textContent = content.integrationDesc || 'Sends directly to Telegram';
        console.log('✓ Integration description updated');
    } else {
        console.error('❌ Integration description element not found');
    }
    
    // Update account section
    const accountTitle = document.querySelector('#accountTitle');
    if (accountTitle) {
        accountTitle.textContent = content.accountTitle || '💳 Payment Account Information';
        console.log('✓ Account title updated');
    } else {
        console.error('❌ Account title element not found');
    }
    
    const kpayTitle = document.querySelector('#kpayTitle');
    if (kpayTitle) {
        kpayTitle.textContent = content.kpayTitle || 'Kpay';
        console.log('✓ Kpay title updated');
    } else {
        console.error('❌ Kpay title element not found');
    }
    
    const waveTitle = document.querySelector('#waveTitle');
    if (waveTitle) {
        waveTitle.textContent = content.waveTitle || 'Wave Money';
        console.log('✓ Wave title updated');
    } else {
        console.error('❌ Wave title element not found');
    }
    
    const bankTitle = document.querySelector('#bankTitle');
    if (bankTitle) {
        bankTitle.textContent = content.bankTitle || 'AYA Bank';
        console.log('✓ Bank title updated');
    } else {
        console.error('❌ Bank title element not found');
    }
    
    // Update labels
    const phoneLabel = document.querySelector('#phoneLabel');
    if (phoneLabel) {
        phoneLabel.textContent = content.phoneLabel || 'Phone:';
        console.log('✓ Phone label 1 updated');
    } else {
        console.error('❌ Phone label 1 element not found');
    }
    
    const phoneLabel2 = document.querySelector('#phoneLabel2');
    if (phoneLabel2) {
        phoneLabel2.textContent = content.phoneLabel || 'Phone:';
        console.log('✓ Phone label 2 updated');
    } else {
        console.error('❌ Phone label 2 element not found');
    }
    
    const nameLabel = document.querySelector('#nameLabel');
    if (nameLabel) {
        nameLabel.textContent = content.nameLabel || 'Name:';
        console.log('✓ Name label 1 updated');
    } else {
        console.error('❌ Name label 1 element not found');
    }
    
    const nameLabel2 = document.querySelector('#nameLabel2');
    if (nameLabel2) {
        nameLabel2.textContent = content.nameLabel || 'Name:';
        console.log('✓ Name label 2 updated');
    } else {
        console.error('❌ Name label 2 element not found');
    }
    
    const nameLabel3 = document.querySelector('#nameLabel3');
    if (nameLabel3) {
        nameLabel3.textContent = content.nameLabel || 'Name:';
        console.log('✓ Name label 3 updated');
    } else {
        console.error('❌ Name label 3 element not found');
    }
    
    const accountLabel = document.querySelector('#accountLabel');
    if (accountLabel) {
        accountLabel.textContent = content.accountLabel || 'Account:';
        console.log('✓ Account label updated');
    } else {
        console.error('❌ Account label element not found');
    }
    
    // Update ready section
    const readyTitle = document.querySelector('#readyTitle');
    if (readyTitle) {
        readyTitle.textContent = content.readyTitle || 'Ready to Get Started?';
        console.log('✓ Ready title updated');
    } else {
        console.error('❌ Ready title element not found');
    }
    
    const readyDesc = document.querySelector('#readyDesc');
    if (readyDesc) {
        readyDesc.textContent = content.readyDesc || 'Experience our enhanced payment system with:';
        console.log('✓ Ready description updated');
    } else {
        console.error('❌ Ready description element not found');
    }
    
    const closeBtn = document.querySelector('#closeBtn');
    if (closeBtn) {
        closeBtn.textContent = content.closeBtn || 'Got It, Close Modal';
        console.log('✓ Close button updated');
    } else {
        console.error('❌ Close button element not found');
    }
    
    console.log('✓ Payment modal content updated successfully');
}

// ===== BOT MOCKUP CONTENT UPDATE FUNCTION =====
function updateBotMockupContent(content) {
    console.log('=== UPDATING BOT MOCKUP CONTENT ===');
    console.log('Content received:', content);
    
    if (!content) {
        console.error('❌ No content provided to updateBotMockupContent');
        return;
    }
    
    try {
        // Update Customer Service Bot
        const customerServiceBotName = document.querySelector('.bot-slide:nth-child(1) .bot-info h4');
        if (customerServiceBotName) customerServiceBotName.textContent = content.customerServiceBotName || 'Customer Service Bot';
        
        const customerServiceBotStatus = document.querySelector('.bot-slide:nth-child(1) .bot-status');
        if (customerServiceBotStatus) customerServiceBotStatus.textContent = content.customerServiceBotStatus || 'Online';
        
        const customerServiceBotGreeting = document.querySelector('.bot-slide:nth-child(1) .bot-message:nth-child(1) p');
        if (customerServiceBotGreeting) customerServiceBotGreeting.textContent = content.customerServiceBotGreeting || 'Hello! How can I help you today?';
        
        const customerServiceUserMessage = document.querySelector('.bot-slide:nth-child(1) .user-message p');
        if (customerServiceUserMessage) customerServiceUserMessage.textContent = content.customerServiceUserMessage || 'I need help with my order';
        
        const customerServiceBotResponse = document.querySelector('.bot-slide:nth-child(1) .bot-message:nth-child(3) p');
        if (customerServiceBotResponse) customerServiceBotResponse.textContent = content.customerServiceBotResponse || 'I\'d be happy to help! Please provide your order number.';
        
        const customerServiceBotTitle = document.querySelector('.bot-slide:nth-child(1) .bot-details h3');
        if (customerServiceBotTitle) customerServiceBotTitle.textContent = content.customerServiceBotName || 'Customer Service Bot';
        
        const customerServiceBotDesc = document.querySelector('.bot-slide:nth-child(1) .bot-details p');
        if (customerServiceBotDesc) customerServiceBotDesc.textContent = content.customerServiceBotDesc || '24/7 automated customer support with AI-powered responses and ticket management';
        
        // Update Customer Service Bot Feature Tags
        const customerServiceFeatures = document.querySelectorAll('.bot-slide:nth-child(1) .feature-tag');
        if (customerServiceFeatures.length >= 3) {
            customerServiceFeatures[0].textContent = content.featureTagAIChat || 'AI Chat';
            customerServiceFeatures[1].textContent = content.featureTagTicketSystem || 'Ticket System';
            customerServiceFeatures[2].textContent = content.featureTagMultiLanguage || 'Multi-language';
        }
        
        // Update Lead Generation Bot
        const leadGenerationBotName = document.querySelector('.bot-slide:nth-child(2) .bot-info h4');
        if (leadGenerationBotName) leadGenerationBotName.textContent = content.leadGenerationBotName || 'Lead Generation Bot';
        
        const leadGenerationBotStatus = document.querySelector('.bot-slide:nth-child(2) .bot-status');
        if (leadGenerationBotStatus) leadGenerationBotStatus.textContent = content.leadGenerationBotStatus || 'Active';
        
        const leadGenerationBotGreeting = document.querySelector('.bot-slide:nth-child(2) .bot-message:nth-child(1) p');
        if (leadGenerationBotGreeting) leadGenerationBotGreeting.textContent = content.leadGenerationBotGreeting || 'Welcome! Let\'s generate some leads together!';
        
        const leadGenerationUserMessage = document.querySelector('.bot-slide:nth-child(2) .user-message p');
        if (leadGenerationUserMessage) leadGenerationUserMessage.textContent = content.leadGenerationUserMessage || 'I\'m interested in your services';
        
        const leadGenerationBotResponse = document.querySelector('.bot-slide:nth-child(2) .bot-message:nth-child(3) p');
        if (leadGenerationBotResponse) leadGenerationBotResponse.textContent = content.leadGenerationBotResponse || 'Great! Please fill out our quick form:';
        
        const leadGenerationBotTitle = document.querySelector('.bot-slide:nth-child(2) .bot-details h3');
        if (leadGenerationBotTitle) leadGenerationBotTitle.textContent = content.leadGenerationBotName || 'Lead Generation Bot';
        
        const leadGenerationBotDesc = document.querySelector('.bot-slide:nth-child(2) .bot-details p');
        if (leadGenerationBotDesc) leadGenerationBotDesc.textContent = content.leadGenerationBotDesc || 'Automated lead capture and qualification with smart form handling and CRM integration';
        
        // Update Lead Generation Bot Feature Tags
        const leadGenerationFeatures = document.querySelectorAll('.bot-slide:nth-child(2) .feature-tag');
        if (leadGenerationFeatures.length >= 3) {
            leadGenerationFeatures[0].textContent = content.featureTagLeadCapture || 'Lead Capture';
            leadGenerationFeatures[1].textContent = content.featureTagCRMIntegration || 'CRM Integration';
            leadGenerationFeatures[2].textContent = content.featureTagAnalytics || 'Analytics';
        }
        
        // Update form labels
        const formNameLabel = document.querySelector('.bot-slide:nth-child(2) .form-field:nth-child(1) span');
        if (formNameLabel) formNameLabel.textContent = content.formNameLabel || 'Name:';
        
        const formEmailLabel = document.querySelector('.bot-slide:nth-child(2) .form-field:nth-child(2) span');
        if (formEmailLabel) formEmailLabel.textContent = content.formEmailLabel || 'Email:';
        
        // Update E-commerce Bot
        const ecommerceBotName = document.querySelector('.bot-slide:nth-child(3) .bot-info h4');
        if (ecommerceBotName) ecommerceBotName.textContent = content.ecommerceBotName || 'E-commerce Bot';
        
        const ecommerceBotStatus = document.querySelector('.bot-slide:nth-child(3) .bot-status');
        if (ecommerceBotStatus) ecommerceBotStatus.textContent = content.ecommerceBotStatus || 'Ready';
        
        const ecommerceBotGreeting = document.querySelector('.bot-slide:nth-child(3) .bot-message:nth-child(1) p');
        if (ecommerceBotGreeting) ecommerceBotGreeting.textContent = content.ecommerceBotGreeting || 'Welcome to our store! What would you like to buy?';
        
        const ecommerceUserMessage = document.querySelector('.bot-slide:nth-child(3) .user-message p');
        if (ecommerceUserMessage) ecommerceUserMessage.textContent = content.ecommerceUserMessage || 'Show me your products';
        
        const ecommerceBotResponse = document.querySelector('.bot-slide:nth-child(3) .bot-message:nth-child(3) p');
        if (ecommerceBotResponse) ecommerceBotResponse.textContent = content.ecommerceBotResponse || 'Here are our products:';
        
        const ecommerceBotTitle = document.querySelector('.bot-slide:nth-child(3) .bot-details h3');
        if (ecommerceBotTitle) ecommerceBotTitle.textContent = content.ecommerceBotName || 'E-commerce Bot';
        
        const ecommerceBotDesc = document.querySelector('.bot-slide:nth-child(3) .bot-details p');
        if (ecommerceBotDesc) ecommerceBotDesc.textContent = content.ecommerceBotDesc || 'Complete shopping experience with product catalogs, secure payments, and order tracking';
        
        // Update E-commerce Bot Feature Tags
        const ecommerceFeatures = document.querySelectorAll('.bot-slide:nth-child(3) .feature-tag');
        if (ecommerceFeatures.length >= 3) {
            ecommerceFeatures[0].textContent = content.featureTagProductCatalog || 'Product Catalog';
            ecommerceFeatures[1].textContent = content.featureTagSecurePayment || 'Secure Payment';
            ecommerceFeatures[2].textContent = content.featureTagOrderTracking || 'Order Tracking';
        }
        
        // Update product names
        const product1Name = document.querySelector('.bot-slide:nth-child(3) .product-item:nth-child(1) span:nth-child(2)');
        if (product1Name) product1Name.textContent = content.product1Name || 'Product 1';
        
        const product2Name = document.querySelector('.bot-slide:nth-child(3) .product-item:nth-child(2) span:nth-child(2)');
        if (product2Name) product2Name.textContent = content.product2Name || 'Product 2';
        
        // Update Booking Bot
        const bookingBotName = document.querySelector('.bot-slide:nth-child(4) .bot-info h4');
        if (bookingBotName) bookingBotName.textContent = content.bookingBotName || 'Booking Bot';
        
        const bookingBotStatus = document.querySelector('.bot-slide:nth-child(4) .bot-status');
        if (bookingBotStatus) bookingBotStatus.textContent = content.bookingBotStatus || 'Available';
        
        const bookingBotGreeting = document.querySelector('.bot-slide:nth-child(4) .bot-message:nth-child(1) p');
        if (bookingBotGreeting) bookingBotGreeting.textContent = content.bookingBotGreeting || 'Hello! I can help you schedule an appointment';
        
        const bookingUserMessage = document.querySelector('.bot-slide:nth-child(4) .user-message p');
        if (bookingUserMessage) bookingUserMessage.textContent = content.bookingUserMessage || 'I need an appointment tomorrow';
        
        const bookingBotResponse = document.querySelector('.bot-slide:nth-child(4) .bot-message:nth-child(3) p');
        if (bookingBotResponse) bookingBotResponse.textContent = content.bookingBotResponse || 'Available times for tomorrow:';
        
        const bookingBotTitle = document.querySelector('.bot-slide:nth-child(4) .bot-details h3');
        if (bookingBotTitle) bookingBotTitle.textContent = content.bookingBotName || 'Booking Bot';
        
        const bookingBotDesc = document.querySelector('.bot-slide:nth-child(4) .bot-details p');
        if (bookingBotDesc) bookingBotDesc.textContent = content.bookingBotDesc || 'Smart appointment scheduling with calendar integration and automated reminders';
        
        // Update Booking Bot Feature Tags
        const bookingFeatures = document.querySelectorAll('.bot-slide:nth-child(4) .feature-tag');
        if (bookingFeatures.length >= 3) {
            bookingFeatures[0].textContent = content.featureTagCalendarSync || 'Calendar Sync';
            bookingFeatures[1].textContent = content.featureTagAutoReminders || 'Auto Reminders';
            bookingFeatures[2].textContent = content.featureTagRescheduling || 'Rescheduling';
        }
        
        // Update calendar content
        const calendarHeader = document.querySelector('.bot-slide:nth-child(4) .calendar-header');
        if (calendarHeader) calendarHeader.textContent = content.calendarHeader || 'Tomorrow';
        
        const timeSlots = document.querySelectorAll('.bot-slide:nth-child(4) .time-slot');
        if (timeSlots.length >= 4) {
            timeSlots[0].textContent = content.timeSlot1 || '9:00 AM';
            timeSlots[1].textContent = content.timeSlot2 || '10:00 AM';
            timeSlots[2].textContent = content.timeSlot3 || '11:00 AM';
            timeSlots[3].textContent = content.timeSlot4 || '2:00 PM';
        }
        
        console.log('✓ Bot mockup content updated successfully');
        
    } catch (error) {
        console.error('Error updating bot mockup content:', error);
    }
}

// ===== PRICING MODAL FUNCTIONS =====
// Initialize modal functionality
function initModal() {
    console.log('=== INITIALIZING MODAL ===');
    
    // Check if modal exists
    const modal = document.getElementById('paymentModal');
    console.log('Modal element found:', modal);
    
    if (modal) {
        console.log('Modal found, setting up event listeners...');
        
        // Ensure modal is hidden by default
        modal.style.display = 'none';
        console.log('✓ Modal hidden by default');
        
        // Add click event listener for closing when clicking outside
        modal.addEventListener('click', function(event) {
            if (event.target === modal) {
                console.log('Modal background clicked, closing...');
                closePricingModal();
            }
        });
        
        console.log('✓ Modal initialization complete');
        console.log('Modal display style after initialization:', modal.style.display);
    } else {
        console.error('❌ Modal not found during initialization');
        console.log('Available elements with similar names:');
        const similarElements = document.querySelectorAll('[id*="modal"], [id*="Modal"], [id*="payment"]');
        similarElements.forEach(el => console.log('-', el.id, el.tagName));
    }
}

// Function to open the pricing modal
function openPricingModal() {
    console.log('=== OPENING PRICING MODAL ===');
    console.log('Function called successfully');
    
    const modal = document.getElementById('paymentModal');
    console.log('Modal element found:', modal);
    
    if (modal) {
        console.log('Modal exists, attempting to show...');
        console.log('Current modal display style:', modal.style.display);
        
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
        
        console.log('Modal display style after change:', modal.style.display);
        console.log('Modal should now be visible');
        console.log('✓ Pricing modal opened successfully');
    } else {
        console.error('❌ Pricing modal not found - element with ID "paymentModal" does not exist');
        console.log('Available elements with similar names:');
        const similarElements = document.querySelectorAll('[id*="modal"], [id*="Modal"], [id*="payment"]');
        similarElements.forEach(el => console.log('-', el.id, el.tagName));
    }
}

// Function to close the pricing modal
function closePricingModal() {
    console.log('=== CLOSING PRICING MODAL ===');
    console.log('Function called successfully');
    
    const modal = document.getElementById('paymentModal');
    console.log('Modal element found:', modal);
    
    if (modal) {
        console.log('Modal exists, attempting to hide...');
        console.log('Current modal display style:', modal.style.display);
        
        modal.style.display = 'none';
        document.body.style.overflow = 'auto'; // Restore background scrolling
        
        console.log('Modal display style after change:', modal.style.display);
        console.log('Modal should now be hidden');
        console.log('✓ Pricing modal closed successfully');
    } else {
        console.error('❌ Pricing modal not found - element with ID "paymentModal" does not exist');
    }
}

// Close modal when clicking outside of it
document.addEventListener('click', function(event) {
    const modal = document.getElementById('paymentModal');
    if (event.target === modal) {
        closePricingModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closePricingModal();
    }
});

// ===== TESTIMONIAL FUNCTIONS =====
// Testimonials Slider - Updated for current structure
let currentTestimonialIndex = 0;
let autoSlideInterval = null;
let totalTestimonials = 0;

// Initialize testimonials
function initTestimonials() {
    console.log('=== INITIALIZING TESTIMONIALS ===');
    
    try {
        // Clear any existing interval first
        if (autoSlideInterval) {
            clearInterval(autoSlideInterval);
            autoSlideInterval = null;
        }
        
        const testimonials = document.querySelectorAll('.testimonial');
        const dots = document.querySelectorAll('.dot');
        
        console.log('Testimonials found:', testimonials.length);
        console.log('Dots found:', dots.length);
        
        if (!testimonials || testimonials.length === 0) {
            console.log('No testimonials found');
            return;
        }
        
        totalTestimonials = testimonials.length;
        currentTestimonialIndex = 0;
        
        // Show first testimonial
        showTestimonial(0);
        
        // Start auto-sliding after a short delay
        setTimeout(() => {
            autoSlideInterval = setInterval(autoSlideTestimonials, 5000);
            console.log('Auto-sliding started with', totalTestimonials, 'testimonials');
        }, 1000);
        
        // Pause auto-sliding on hover
        const testimonialsContainer = document.querySelector('.testimonials-container');
        if (testimonialsContainer) {
            testimonialsContainer.addEventListener('mouseenter', function() {
                if (autoSlideInterval) {
                    clearInterval(autoSlideInterval);
                    autoSlideInterval = null;
                    console.log('Auto-sliding paused');
                }
            });
            
            testimonialsContainer.addEventListener('mouseleave', function() {
                if (!autoSlideInterval) {
                    autoSlideInterval = setInterval(autoSlideTestimonials, 5000);
                    console.log('Auto-sliding resumed');
                }
            });
        }
        
        console.log('✓ Testimonials slider initialized with', totalTestimonials, 'testimonials');
    } catch (error) {
        console.error('❌ Error initializing testimonials slider:', error);
    }
}

// Show specific testimonial
function showTestimonial(index) {
    try {
        const testimonials = document.querySelectorAll('.testimonial');
        const dots = document.querySelectorAll('.dot');
        
        if (!testimonials || testimonials.length === 0) {
            console.log('No testimonials found');
            return;
        }
        
        // Hide all testimonials
        testimonials.forEach(testimonial => {
            testimonial.style.display = 'none';
            testimonial.classList.remove('active');
        });
        
        // Remove active class from all dots
        dots.forEach(dot => {
            dot.classList.remove('active');
        });
        
        // Show selected testimonial
        if (testimonials[index]) {
            testimonials[index].style.display = 'block';
            testimonials[index].classList.add('active');
        }
        
        // Activate corresponding dot
        if (dots[index]) {
            dots[index].classList.add('active');
        }
        
        currentTestimonialIndex = index;
        console.log('Showing testimonial:', index + 1);
    } catch (error) {
        console.error('Error showing testimonial:', error);
    }
}

// Next testimonial
function nextTestimonial() {
    const nextIndex = (currentTestimonialIndex + 1) % totalTestimonials;
    showTestimonial(nextIndex);
}

// Previous testimonial
function prevTestimonial() {
    const prevIndex = currentTestimonialIndex === 0 ? totalTestimonials - 1 : currentTestimonialIndex - 1;
    showTestimonial(prevIndex);
}

// Go to specific testimonial
function goToTestimonial(index) {
    showTestimonial(index);
}

// Auto-slide testimonials
function autoSlideTestimonials() {
    nextTestimonial();
}

// Function to change testimonial (for backward compatibility)
function changeTestimonial(direction) {
    if (direction === 1) {
        nextTestimonial();
    } else {
        prevTestimonial();
    }
}

// ===== AI ROBOT FUNCTIONS =====
// Function to toggle AI robot
function toggleRobot() {
    console.log('=== AI ROBOT TOGGLE ===');
    console.log('Function called successfully');
    
    const robot = document.getElementById('aiRobot');
    const toggleBtn = document.querySelector('.robot-toggle i');
    
    console.log('Robot element found:', robot);
    console.log('Toggle button found:', toggleBtn);
    
    if (robot && toggleBtn) {
        if (robot.classList.contains('collapsed')) {
            // Expand robot
            robot.classList.remove('collapsed');
            toggleBtn.classList.remove('fa-chevron-down');
            toggleBtn.classList.add('fa-chevron-up');
            console.log('✓ AI robot expanded');
        } else {
            // Collapse robot
            robot.classList.add('collapsed');
            toggleBtn.classList.remove('fa-chevron-up');
            toggleBtn.classList.add('fa-chevron-down');
            console.log('✓ AI robot collapsed');
        }
    } else {
        console.error('❌ Robot or toggle button not found');
    }
}

// Function to handle chat input
function handleChatInput(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

// Function to send message
function sendMessage() {
    console.log('=== SEND MESSAGE ===');
    console.log('Function called successfully');
    
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    
    console.log('Input element found:', input);
    console.log('Message content:', message);
    
    if (input && message) {
        console.log('Adding user message to chat...');
        
        // Add user message
        addMessage(message, 'user');
        
        // Clear input immediately
        input.value = '';
        
        // Show typing indicator
        showTypingIndicator();
        
        // Simulate AI response with delay
        setTimeout(() => {
            hideTypingIndicator();
            const aiResponse = generateAIResponse(message);
            console.log('AI response generated:', aiResponse);
            addMessage(aiResponse, 'bot');
        }, 1500);
        
        console.log('✓ Message sent successfully');
    } else {
        console.error('❌ Input element not found or message is empty');
        showNotification('Please enter a message', 'error');
    }
}

// Function to show typing indicator
function showTypingIndicator() {
    const chatMessages = document.getElementById('chatMessages');
    if (chatMessages) {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message bot-message typing-indicator';
        typingDiv.id = 'typingIndicator';
        
        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        const icon = document.createElement('i');
        icon.className = 'fas fa-robot';
        avatar.appendChild(icon);
        
        const content = document.createElement('div');
        content.className = 'message-content typing-content';
        content.innerHTML = '<div class="typing-dots"><span></span><span></span><span></span></div>';
        
        typingDiv.appendChild(avatar);
        typingDiv.appendChild(content);
        chatMessages.appendChild(typingDiv);
        
        // Scroll to bottom
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
}

// Function to hide typing indicator
function hideTypingIndicator() {
    const typingIndicator = document.getElementById('typingIndicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

// Function to add message to chat
function addMessage(text, sender) {
    console.log('=== ADD MESSAGE ===');
    console.log('Adding message from:', sender);
    console.log('Message text:', text);
    
    const chatMessages = document.getElementById('chatMessages');
    console.log('Chat messages container found:', chatMessages);
    
    if (chatMessages) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        
        const icon = document.createElement('i');
        icon.className = sender === 'user' ? 'fas fa-user' : 'fas fa-robot';
        avatar.appendChild(icon);
        
        const content = document.createElement('div');
        content.className = 'message-content';
        
        const paragraph = document.createElement('p');
        paragraph.textContent = text;
        content.appendChild(paragraph);
        
        messageDiv.appendChild(avatar);
        messageDiv.appendChild(content);
        
        chatMessages.appendChild(messageDiv);
        
        // Scroll to bottom
        chatMessages.scrollTop = chatMessages.scrollHeight;
        
        console.log('✓ Message added successfully');
    } else {
        console.error('❌ Chat messages container not found');
    }
}

// Function to generate AI response
function generateAIResponse(userMessage) {
    console.log('=== GENERATE AI RESPONSE ===');
    console.log('User message:', userMessage);
    console.log('Current language:', currentLanguage);
    
    // English responses
    const englishResponses = [
        "That's a great question! Let me help you with that.",
        "I understand your concern. Here's what I can tell you about that topic.",
        "Thanks for asking! This is something I can definitely help you with.",
        "I'm here to assist you with any questions about our services.",
        "That's an interesting point. Let me provide you with some information.",
        "I'd be happy to help you with that. Here's what you need to know.",
        "Great question! Let me explain how we can help you with this.",
        "I'm glad you asked about that. Here's the information you're looking for.",
        "Excellent question! I have some helpful information for you.",
        "That's a common question. Let me break it down for you.",
        "I appreciate you asking about that. Here's what I can share.",
        "That's a great topic to discuss. Let me provide some insights."
    ];
    
    // Myanmar responses
    const myanmarResponses = [
        "မေးခွန်းကောင်းပါပဲ! ကူညီပေးပါရစေ။",
        "သင့်စိုးရိမ်မှုကို နားလည်ပါတယ်။ ဒီအကြောင်းအရာအကြောင်း ပြောပြပေးပါရစေ။",
        "မေးခွန်းမေးတဲ့အတွက် ကျေးဇူးတင်ပါတယ်! ဒါကို ကူညီပေးနိုင်ပါတယ်။",
        "ကျွန်တော်က ဝန်ဆောင်မှုတွေအကြောင်း မေးခွန်းတွေကို ကူညီပေးဖို့ ရောက်လာပါပြီ။",
        "စိတ်ဝင်စားစရာကောင်းတဲ့ အချက်ပါပဲ။ အချက်အလက်တွေ ပေးပါရစေ။",
        "ဒါကို ကူညီပေးရတာ ဝမ်းသာပါတယ်။ သင်သိထားသင့်တာတွေ ပြောပြပေးပါရစေ။",
        "မေးခွန်းကောင်းပါပဲ! ဒါကို ဘယ်လိုကူညီပေးနိုင်တယ်ဆိုတာ ရှင်းပြပေးပါရစေ။",
        "ဒါကို မေးတဲ့အတွက် ဝမ်းသာပါတယ်။ သင်ရှာနေတဲ့ အချက်အလက်တွေ ဒီမှာပါ။",
        "မေးခွန်းကောင်းပါပဲ! သင့်အတွက် အသုံးဝင်တဲ့ အချက်အလက်တွေ ရှိပါတယ်။",
        "ဒါက မေးခွန်းအဖြစ်များပါတယ်။ ရှင်းပြပေးပါရစေ။",
        "ဒါကို မေးတဲ့အတွက် ကျေးဇူးတင်ပါတယ်။ မျှဝေနိုင်တာတွေ ရှိပါတယ်။",
        "ဒါက ဆွေးနွေးရတာ ကောင်းတဲ့ အကြောင်းအရာပါပဲ။ ထိုးထွင်းသိမြင်မှုတွေ ပေးပါရစေ။"
    ];
    
    // Smart response selection based on message content and language
    let response;
    const lowerMessage = userMessage.toLowerCase();
    
    if (currentLanguage === 'mm') {
        // Myanmar language responses
        if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey') || 
            lowerMessage.includes('မင်္ဂလာ') || lowerMessage.includes('ဟယ်လို') || lowerMessage.includes('ဟိုင်း')) {
            response = "မင်္ဂလာပါ! ကျွန်တော်က သင့်ရဲ့ Telegram bot တွေ၊ YouTube သင်ခန်းစာတွေ သို့မဟုတ် ဝန်ဆောင်မှုတွေအကြောင်း မေးခွန်းတွေကို ကူညီပေးဖို့ ရောက်လာပါပြီ။ ဘာကို သိချင်ပါသလဲ?";
        } else if (lowerMessage.includes('bot') || lowerMessage.includes('telegram') || 
                   lowerMessage.includes('ဘော့') || lowerMessage.includes('တယ်လီဂရမ်')) {
            response = "ကျွန်တော်တို့ရဲ့ Telegram bot တွေအကြောင်း မေးခွန်းကောင်းပါပဲ! ကျွန်တော်တို့က ဖောက်သည်ဝန်ဆောင်မှု၊ ဖောက်သည်ရှာဖွေရေး နှင့် လုပ်ငန်းလုပ်ငန်းစဉ်တွေအတွက် AI နည်းပညာဖြင့် မောင်းနှင်သော အော်တိုမရေးရှင်း ဖြေရှင်းချက်တွေ ပေးပါတယ်။ ကျွန်တော်တို့ရဲ့ bot အင်္ဂါရပ်တွေ သို့မဟုတ် စျေးနှုန်းတွေအကြောင်း ပိုမိုသိချင်ပါသလား?";
        } else if (lowerMessage.includes('youtube') || lowerMessage.includes('tutorial') || lowerMessage.includes('video') ||
                   lowerMessage.includes('ယူကျု့') || lowerMessage.includes('သင်ခန်းစာ') || lowerMessage.includes('ဗီဒီယို')) {
            response = "ကျွန်တော်တို့ရဲ့ YouTube channel မှာ Telegram bot ဖန်တီးခြင်း၊ အော်တိုမရေးရှင်း နည်းလမ်းတွေ နှင့် လုပ်ငန်းဗျူဟာတွေအကြောင်း ပြည့်စုံသော သင်ခန်းစာတွေ ရှိပါတယ်။ အဆင့်ဆင့် လမ်းညွှန်တွေ နှင့် ကျွမ်းကျင်သူ အကြံဉာဏ်တွေကို ဒီမှာ တွေ့နိုင်ပါတယ်။ ကျွန်တော်တို့ရဲ့ channel ကို လင့်ခ်လိုချင်ပါသလား?";
        } else if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('plan') ||
                   lowerMessage.includes('စျေးနှုန်း') || lowerMessage.includes('ကုန်ကျ') || lowerMessage.includes('အစီအစဉ်')) {
            response = "ကျွန်တော်တို့က လွတ်လပ်သော စျေးနှုန်းအစီအစဉ်တွေ ပေးပါတယ်။ ၁ လအတွက် ၁၀,၀၀၀ ကျပ် မှ စတင်ပါတယ်။ ရေရှည်ကတိကဝတ်တွေအတွက် လျှော့စျေးတွေ ရှိပါတယ်။ ၆ လအစီအစဉ်က ၅၀,၀၀၀ ကျပ် (၁၅% လျှော့စျေး) နှင့် ၁ နှစ်အစီအစဉ်က ၁၀၀,၀၀၀ ကျပ် (၂၀% လျှော့စျေး) ဖြစ်ပါတယ်။ ငွေပေးချေမှုရွေးချယ်မှုတွေကို ကြည့်ချင်ပါသလား?";
        } else if (lowerMessage.includes('help') || lowerMessage.includes('support') ||
                   lowerMessage.includes('ကူညီ') || lowerMessage.includes('ထောက်ပံ့')) {
            response = "ကျွန်တော်က ကူညီပေးဖို့ ရောက်လာပါပြီ! ကျွန်တော်က ဝန်ဆောင်မှုတွေ၊ စျေးနှုန်းတွေ၊ သင်ခန်းစာတွေ နှင့် အခြားအရာတွေအကြောင်း ကူညီပေးနိုင်ပါတယ်။ ဘယ်လို ကူညီမှုကို တိကျစွာ လိုအပ်တယ်ဆိုတာ ပြောပြပါ၊ ကျွန်တော်က အသုံးဝင်တဲ့ အချက်အလက်တွေကို ပေးနိုင်အောင် ကြိုးစားပါမယ်။";
        } else {
            // Use message length to select from general Myanmar responses
            const index = userMessage.length % myanmarResponses.length;
            response = myanmarResponses[index];
        }
    } else {
        // English language responses
        if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
            response = "Hello! I'm here to help you with any questions about our Telegram bots, YouTube tutorials, or services. What would you like to know?";
        } else if (lowerMessage.includes('bot') || lowerMessage.includes('telegram')) {
            response = "Great question about our Telegram bots! We offer AI-powered automation solutions for customer service, lead generation, and business processes. Would you like to know more about our bot features or pricing?";
        } else if (lowerMessage.includes('youtube') || lowerMessage.includes('tutorial') || lowerMessage.includes('video')) {
            response = "Our YouTube channel has comprehensive tutorials on Telegram bot creation, automation techniques, and business strategies. You can find step-by-step guides and expert tips there. Would you like the link to our channel?";
        } else if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('plan')) {
            response = "We offer flexible pricing plans starting from 10,000 MMK for 1 month, with discounts for longer commitments. Our 6-month plan is 50,000 MMK (15% off) and 1-year plan is 100,000 MMK (20% off). Would you like to see our payment options?";
        } else if (lowerMessage.includes('help') || lowerMessage.includes('support')) {
            response = "I'm here to help! I can assist with information about our services, pricing, tutorials, and more. Just let me know what specific help you need, and I'll do my best to provide useful information.";
        } else {
            // Use message length to select from general English responses
            const index = userMessage.length % englishResponses.length;
            response = englishResponses[index];
        }
    }
    
    console.log('Generated response:', response);
    return response;
}

// ===== UTILITY FUNCTIONS =====
// Function to copy text to clipboard
function copyToClipboard(text) {
    console.log('=== COPY TO CLIPBOARD ===');
    console.log('Attempting to copy text:', text);
    
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
            console.log('✓ Text copied to clipboard successfully:', text);
            showNotification('Text copied to clipboard!', 'success');
        }).catch(err => {
            console.error('❌ Failed to copy text:', err);
            showNotification('Failed to copy text', 'error');
        });
    } else {
        // Fallback for older browsers
        console.log('Using fallback copy method...');
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        console.log('✓ Text copied to clipboard (fallback):', text);
        showNotification('Text copied to clipboard!', 'success');
    }
}

// Function to show notification
function showNotification(message, type = 'info') {
    console.log('=== SHOW NOTIFICATION ===');
    console.log('Message:', message);
    console.log('Type:', type);
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#00ff88' : type === 'error' ? '#ff6b6b' : '#6366f1'};
        color: ${type === 'success' ? '#000' : '#fff'};
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    console.log('✓ Notification element created and added to page');
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
        console.log('✓ Notification animated in');
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
                console.log('✓ Notification removed from page');
            }
        }, 300);
    }, 3000);
}

// Payment Form Handling
document.addEventListener('DOMContentLoaded', function() {
    const paymentForm = document.getElementById('paymentForm');
    if (paymentForm) {
        paymentForm.addEventListener('submit', handlePaymentSubmission);
    }
});

async function handlePaymentSubmission(event) {
    event.preventDefault();
    
    // Show loading state
    const submitBtn = event.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled = true;
    
    try {
        // Collect form data
        const formData = new FormData(event.target);
        const paymentData = {
            customerName: formData.get('customerName'),
            customerPhone: formData.get('customerPhone'),
            customerEmail: formData.get('customerEmail') || 'Not provided',
            selectedPlan: formData.get('selectedPlan'),
            paymentMethod: formData.get('paymentMethod'),
            additionalNotes: formData.get('additionalNotes') || 'None',
            paymentProof: formData.get('paymentProof')
        };
        
        // Validate required fields
        if (!paymentData.customerName || !paymentData.customerPhone || !paymentData.selectedPlan || !paymentData.paymentMethod || !paymentData.paymentProof) {
            throw new Error('Please fill in all required fields');
        }
        
        // Get plan details
        const planDetails = getPlanDetails(paymentData.selectedPlan);
        
        // Create payment message
        const paymentMessage = createPaymentMessage(paymentData, planDetails);
        
        // Send to Telegram
        await sendPaymentToTelegram(paymentMessage, paymentData.paymentProof);
        
        // Show success message
        showPaymentSuccess();
        
        // Reset form
        event.target.reset();
        
    } catch (error) {
        console.error('Payment submission error:', error);
        showPaymentError(error.message);
    } finally {
        // Restore button state
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }
}

function getPlanDetails(planValue) {
    const plans = {
        '1month': { name: '1 Month Plan', price: '10,000 MMK', discount: 'No Discount' },
        '6months': { name: '6 Month Plan', price: '50,000 MMK', discount: '15% OFF' },
        '1year': { name: '1 Year Plan', price: '100,000 MMK', discount: '20% OFF' }
    };
    return plans[planValue] || { name: 'Unknown Plan', price: 'Unknown', discount: 'None' };
}

function createPaymentMessage(paymentData, planDetails) {
    const paymentMethodDetails = {
        'kpay': 'Kpay (09770898468)',
        'wave': 'Wave Money (09676589978)',
        'bank': 'AYA Bank (9503 1090 1302 3272)'
    };
    
    return `🔔 NEW PAYMENT SUBMISSION

👤 Customer Information:
• Name: ${paymentData.customerName}
• Phone: ${paymentData.customerPhone}
• Email: ${paymentData.customerEmail}

📋 Plan Selected:
• Plan: ${planDetails.name}
• Price: ${planDetails.price}
• Discount: ${planDetails.discount}

💳 Payment Method:
• Method: ${paymentMethodDetails[paymentData.paymentMethod]}

📝 Additional Notes:
${paymentData.additionalNotes}

⏰ Submission Time: ${new Date().toLocaleString()}
🌐 Website: AJ Sharing Payment System`;
}

async function sendPaymentToTelegram(message, paymentProof) {
    // Get bot token and chat ID from the existing configuration
    const botToken = 'YOUR_BOT_TOKEN_HERE'; // Replace with actual bot token
    const chatId = 'YOUR_CHAT_ID_HERE'; // Replace with actual chat ID
    
    if (botToken === 'YOUR_BOT_TOKEN_HERE' || chatId === 'YOUR_CHAT_ID_HERE') {
        throw new Error('Please configure your Telegram bot token and chat ID in script.js');
    }
    
    try {
        // Send text message first
        const textResponse = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                chat_id: chatId,
                text: message,
                parse_mode: 'HTML'
            })
        });
        
        if (!textResponse.ok) {
            throw new Error('Failed to send text message to Telegram');
        }
        
        // Send payment proof image if available
        if (paymentProof && paymentProof.size > 0) {
            const formData = new FormData();
            formData.append('chat_id', chatId);
            formData.append('photo', paymentProof);
            formData.append('caption', '📸 Payment Proof Screenshot');
            
            const imageResponse = await fetch(`https://api.telegram.org/bot${botToken}/sendPhoto`, {
                method: 'POST',
                body: formData
            });
            
            if (!imageResponse.ok) {
                console.warn('Failed to send payment proof image, but text message was sent');
            }
        }
        
        return true;
        
    } catch (error) {
        console.error('Telegram API error:', error);
        throw new Error('Failed to send payment to Telegram. Please check your bot configuration.');
    }
}

function showPaymentSuccess() {
    // Create success notification
    const successDiv = document.createElement('div');
    successDiv.className = 'payment-success';
    successDiv.innerHTML = `
        <div class="success-content">
            <i class="fas fa-check-circle"></i>
            <h3>Payment Submitted Successfully!</h3>
            <p>Your payment proof has been sent to our team. We'll review it and get back to you soon.</p>
            <button onclick="this.parentElement.parentElement.remove()" class="btn btn-primary">Close</button>
        </div>
    `;
    
    // Add to page
    document.body.appendChild(successDiv);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (successDiv.parentElement) {
            successDiv.remove();
        }
    }, 5000);
}

function showPaymentError(errorMessage) {
    // Create error notification
    const errorDiv = document.createElement('div');
    errorDiv.className = 'payment-error';
    errorDiv.innerHTML = `
        <div class="error-content">
            <i class="fas fa-exclamation-triangle"></i>
            <h3>Payment Submission Failed</h3>
            <p>${errorMessage}</p>
            <button onclick="this.parentElement.parentElement.remove()" class="btn btn-secondary">Close</button>
        </div>
    `;
    
    // Add to page
    document.body.appendChild(errorDiv);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (errorDiv.parentElement) {
            errorDiv.remove();
        }
    }, 5000);
}

// ===== AI ASSISTANT INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('=== AI ASSISTANT INITIALIZATION ===');
    
    // Initialize AI robot
    const robot = document.getElementById('aiRobot');
    if (robot) {
        console.log('✓ AI Robot element found and initialized');
        
        // Start with robot expanded
        robot.classList.remove('collapsed');
        
        // Initialize AI language preference
        const savedAILanguage = localStorage.getItem('aiLanguage');
        if (savedAILanguage && savedAILanguage === 'mm') {
            // Restore Myanmar language preference
            currentLanguage = 'mm';
            const aiLanguageToggle = document.querySelector('.ai-language-toggle');
            const statusText = document.querySelector('.robot-status .status-text');
            if (aiLanguageToggle) {
                aiLanguageToggle.innerHTML = '<i class="fas fa-flag"></i>';
                aiLanguageToggle.title = 'Switch to English';
            }
            if (statusText) {
                statusText.textContent = 'AI လက်ထောက်';
            }
            // Update welcome message to Myanmar
            updateAIWelcomeMessage('mm');
            console.log('✓ AI Assistant language restored to Myanmar');
        }
        
        // Add welcome message if chat is empty
        const chatMessages = document.getElementById('chatMessages');
        if (chatMessages && chatMessages.children.length === 1) {
            // Only the initial welcome message exists
            console.log('Chat is empty, adding welcome message');
            
            // Add a helpful tip message based on current language
            setTimeout(() => {
                let tipMessage;
                if (currentLanguage === 'mm') {
                    tipMessage = "💡 အကြံဉာဏ်: ကျွန်တော်ကို ကျွန်တော်တို့ရဲ့ Telegram bot တွေ၊ YouTube သင်ခန်းစာတွေ၊ စျေးနှုန်းအစီအစဉ်တွေ သို့မဟုတ် အခြားဝန်ဆောင်မှုတွေအကြောင်း မေးနိုင်ပါတယ်။ 'ဘာတွေ ကူညီပေးနိုင်လဲ?' သို့မဟုတ် 'သင့်ရဲ့ bot တွေအကြောင်း ပြောပြပါ!' လို့ မေးကြည့်ပါ။";
                } else {
                    tipMessage = "💡 Tip: You can ask me about our Telegram bots, YouTube tutorials, pricing plans, or any other services. Try asking 'What can you help me with?' or 'Tell me about your bots!'";
                }
                addMessage(tipMessage, 'bot');
            }, 2000);
        }
    } else {
        console.error('❌ AI Robot element not found');
    }
    
    // Add keyboard shortcuts
    document.addEventListener('keydown', function(event) {
        // Ctrl/Cmd + / to focus chat input
        if ((event.ctrlKey || event.metaKey) && event.key === '/') {
            event.preventDefault();
            const chatInput = document.getElementById('chatInput');
            if (chatInput) {
                chatInput.focus();
            }
        }
        
        // Escape to collapse robot
        if (event.key === 'Escape') {
            const robot = document.getElementById('aiRobot');
            if (robot && !robot.classList.contains('collapsed')) {
                toggleRobot();
            }
        }
    });
    
    console.log('✓ AI Assistant initialization complete');
});

// ===== BOT SHOWCASE SLIDER FUNCTIONALITY =====

let currentBotSlide = 0;
const botSlides = document.querySelectorAll('.bot-slide');
const botSlider = document.getElementById('botSlider');
const botDots = document.querySelectorAll('.bot-showcase-section .dot');

function changeBotSlide(direction) {
    const newIndex = currentBotSlide + direction;
    
    if (newIndex >= 0 && newIndex < botSlides.length) {
        // Remove active class from current slide
        botSlides[currentBotSlide].classList.remove('active');
        botDots[currentBotSlide].classList.remove('active');
        
        // Update current slide index
        currentBotSlide = newIndex;
        
        // Add active class to new slide
        botSlides[currentBotSlide].classList.add('active');
        botDots[currentBotSlide].classList.add('active');
        
        // Update slider transform
        botSlider.style.transform = `translateX(-${currentBotSlide * 100}%)`;
        
        // Update navigation buttons
        updateBotSliderButtons();
    }
}

function goToBotSlide(index) {
    if (index >= 0 && index < botSlides.length) {
        // Remove active class from current slide
        botSlides[currentBotSlide].classList.remove('active');
        botDots[currentBotSlide].classList.remove('active');
        
        // Update current slide index
        currentBotSlide = index;
        
        // Add active class to new slide
        botSlides[currentBotSlide].classList.add('active');
        botDots[currentBotSlide].classList.add('active');
        
        // Update slider transform
        botSlider.style.transform = `translateX(-${currentBotSlide * 100}%)`;
        
        // Update navigation buttons
        updateBotSliderButtons();
    }
}

function updateBotSliderButtons() {
    const prevBtn = document.querySelector('.bot-showcase-section .slider-btn.prev');
    const nextBtn = document.querySelector('.bot-showcase-section .slider-btn.next');
    
    if (prevBtn) {
        prevBtn.disabled = currentBotSlide === 0;
    }
    
    if (nextBtn) {
        nextBtn.disabled = currentBotSlide === botSlides.length - 1;
    }
}

// Auto-advance bot slider
function autoAdvanceBotSlider() {
    if (currentBotSlide < botSlides.length - 1) {
        changeBotSlide(1);
    } else {
        // Reset to first slide
        goToBotSlide(0);
    }
}

// Initialize bot slider
function initBotSlider() {
    if (botSlides.length > 0) {
        // Set initial state
        botSlides[0].classList.add('active');
        botDots[0].classList.add('active');
        updateBotSliderButtons();
        
        // Start auto-advance
        setInterval(autoAdvanceBotSlider, 5000); // Change slide every 5 seconds
    }
}

// Initialize bot slider when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initBotSlider();
});

// Add touch/swipe support for mobile
let touchStartX = 0;
let touchEndX = 0;

function handleBotTouchStart(e) {
    touchStartX = e.changedTouches[0].screenX;
}

function handleBotTouchEnd(e) {
    touchEndX = e.changedTouches[0].screenX;
    handleBotSwipe();
}

function handleBotSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe left - next slide
            changeBotSlide(1);
        } else {
            // Swipe right - previous slide
            changeBotSlide(-1);
        }
    }
}

// Add touch event listeners to bot slider
if (botSlider) {
    botSlider.addEventListener('touchstart', handleBotTouchStart, false);
    botSlider.addEventListener('touchend', handleBotTouchEnd, false);
}

// ===== CONTACT FORM & CONSULTATION FUNCTIONALITY =====

// Contact form submission
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }
});

function handleContactForm(event) {
    event.preventDefault();
    
    // Get form data
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData);
    
    // Basic validation
    if (!data.name || !data.email || !data.message) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    // Show loading state
    const submitBtn = event.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled = true;
    
    // Prepare message content
    const messageContent = `
🚨 New Contact Form Submission!

👤 Name: ${data.name}
📧 Email: ${data.email}
📱 Phone: ${data.phone || 'Not provided'}
🤖 Bot Type: ${data.botType || 'Not specified'}
💰 Budget: ${data.budget || 'Not specified'}
⏰ Timeline: ${data.timeline || 'Not specified'}

💬 Message:
${data.message}

📧 Newsletter: ${data.newsletter === 'on' ? 'Yes' : 'No'}
🕐 Submitted: ${new Date().toLocaleString('en-US', { 
    timeZone: 'Asia/Yangon',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
})}
🌐 Source: Website Contact Form
    `.trim();

    // Simple Telegram notification using direct bot API
    let telegramSent = false;
    
    // Method 1: Send to Telegram using direct bot API (simplest method)
    const TELEGRAM_BOT_TOKEN = '7559357435:AAG5PSkcJD-0rv9wOXHretTNJrN5IGPF2Hs';
    const TELEGRAM_CHAT_ID = '7200049630';
    
    if (TELEGRAM_BOT_TOKEN !== 'YOUR_BOT_TOKEN_HERE' && TELEGRAM_CHAT_ID !== 'YOUR_CHAT_ID_HERE') {
        try {
            const telegramUrl = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
            
            fetch(telegramUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    chat_id: TELEGRAM_CHAT_ID,
                    text: messageContent,
                    parse_mode: 'HTML'
                })
            })
            .then(response => response.json())
            .then(result => {
                if (result.ok) {
                    telegramSent = true;
                    console.log('✅ Message sent to Telegram successfully');
                } else {
                    console.log('⚠️ Telegram API error:', result.description);
                }
            })
            .catch(error => {
                console.log('⚠️ Telegram API failed:', error.message);
            });
        } catch (error) {
            console.log('⚠️ Telegram API not available');
        }
    }
    
    // Method 2: Fallback - Copy to clipboard and show instructions
    setTimeout(() => {
        if (!telegramSent) {
            // Copy message to clipboard
            navigator.clipboard.writeText(messageContent).then(() => {
                showNotification('Message copied to clipboard! Please paste it in your Telegram chat with @Aung10101010', 'info');
            }).catch(() => {
                // If clipboard fails, show the message in a popup
                const popup = window.open('', '_blank', 'width=600,height=400');
                popup.document.write(`
                    <html>
                        <head><title>Contact Form Message</title></head>
                        <body style="font-family: Arial, sans-serif; padding: 20px;">
                            <h2>📱 Send this message to your Telegram:</h2>
                            <p>Copy the message below and send it to <strong>@Aung10101010</strong> on Telegram:</p>
                            <textarea style="width: 100%; height: 200px; font-family: monospace; padding: 10px; border: 1px solid #ccc;">${messageContent}</textarea>
                            <br><br>
                            <button onclick="window.close()" style="padding: 10px 20px; background: #007bff; color: white; border: none; border-radius: 5px; cursor: pointer;">Close</button>
                        </body>
                    </html>
                `);
            });
        }
        
        // Reset form
        event.target.reset();
        
        // Show success message
        let successMessage = 'Thank you! Your message has been sent successfully. We\'ll get back to you within 24 hours.';
        
        if (telegramSent) {
            successMessage += ' We\'ve sent you a Telegram notification.';
        } else {
            successMessage += ' Please check the popup window for instructions to send via Telegram.';
        }
        
        showNotification(successMessage, 'success');
        
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        console.log('✅ Contact form processed successfully');
        
    }, 2000);
}

// Consultation modal functionality
function openConsultationModal(type) {
    console.log('=== OPENING CONSULTATION MODAL ===');
    console.log('Current language:', currentLanguage);
    console.log('Modal type:', type);
    
    const modal = document.createElement('div');
    modal.className = 'consultation-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>${type === 'video' ? getTranslation('videoTitle') : getTranslation('phoneTitle')}</h3>
                <button class="close-btn" onclick="this.closest('.consultation-modal').remove()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="modal-body">
                <form id="consultationForm">
                    <div class="form-group">
                        <label for="consultName">${getTranslation('fullName')}</label>
                        <input type="text" id="consultName" name="name" required>
                    </div>
                    
                    <div class="form-group">
                        <label for="consultEmail">${getTranslation('emailAddress')}</label>
                        <input type="email" id="consultEmail" name="email" required>
                    </div>
                    
                    <div class="form-group">
                        <label for="consultPhone">${getTranslation('phoneNumber')}</label>
                        <input type="tel" id="consultPhone" name="phone" required>
                    </div>
                    
                    <div class="form-group">
                        <label for="consultDate">${getTranslation('preferredDate')}</label>
                        <input type="date" id="consultDate" name="date" required min="${new Date().toISOString().split('T')[0]}">
                    </div>
                    
                    <div class="form-group">
                        <label for="consultTime">${getTranslation('preferredTime')}</label>
                        <select id="consultTime" name="time" required>
                            <option value="">${getTranslation('selectTime')}</option>
                            <option value="09:00">9:00 AM</option>
                            <option value="10:00">10:00 AM</option>
                            <option value="11:00">11:00 AM</option>
                            <option value="12:00">12:00 PM</option>
                            <option value="13:00">1:00 PM</option>
                            <option value="14:00">2:00 PM</option>
                            <option value="15:00">3:00 PM</option>
                            <option value="16:00">4:00 PM</option>
                            <option value="17:00">5:00 PM</option>
                        </select>
                    </div>
                    
                    <div class="form-group">
                        <label for="consultType">${getTranslation('consultationType')}</label>
                        <select id="consultType" name="type">
                            <option value="general">${getTranslation('generalDiscussion')}</option>
                            <option value="requirements">${getTranslation('requirementsGathering')}</option>
                            <option value="technical">${getTranslation('technicalDiscussion')}</option>
                            <option value="pricing">${getTranslation('pricingDiscussion')}</option>
                        </select>
                    </div>
                    
                    <div class="form-group">
                        <label for="consultNotes">${getTranslation('additionalNotes')}</label>
                        <textarea id="consultNotes" name="notes" rows="3" placeholder="${getTranslation('notesPlaceholder')}"></textarea>
                    </div>
                    
                    <div class="form-group">
                        <label class="checkbox-label">
                            <input type="checkbox" id="consultAgreement" name="agreement" required>
                            <span class="checkmark"></span>
                            ${getTranslation('agreement')}
                        </label>
                    </div>
                    
                    <div class="form-actions">
                        <button type="submit" class="btn btn-primary">
                            <i class="fas fa-calendar-check"></i>
                            ${getTranslation('bookConsultation')}
                        </button>
                        <button type="button" class="btn btn-outline" onclick="this.closest('.consultation-modal').remove()">
                            ${getTranslation('cancel')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    `;
    
    // Add modal to page
    document.body.appendChild(modal);
    
    // Add event listener to form
    const consultationForm = modal.querySelector('#consultationForm');
    consultationForm.addEventListener('submit', handleConsultationForm);
    
    // Add modal styles
    if (!document.getElementById('consultationModalStyles')) {
        const styles = document.createElement('style');
        styles.id = 'consultationModalStyles';
        styles.textContent = `
            .consultation-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.8);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 10000;
                backdrop-filter: blur(10px);
            }
            
            .modal-content {
                background: #1a1a1a;
                border: 1px solid rgba(255, 255, 255, 0.1);
                border-radius: 20px;
                max-width: 600px;
                width: 90%;
                max-height: 90vh;
                overflow-y: auto;
                position: relative;
            }
            
            .modal-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 30px 30px 20px;
                border-bottom: 1px solid rgba(255, 255, 255, 0.1);
            }
            
            .modal-header h3 {
                color: #fff;
                margin: 0;
                font-size: 1.8rem;
            }
            
            .close-btn {
                background: none;
                border: none;
                color: #ccc;
                font-size: 24px;
                cursor: pointer;
                padding: 5px;
                border-radius: 50%;
                transition: all 0.3s ease;
            }
            
            .close-btn:hover {
                background: rgba(255, 255, 255, 0.1);
                color: #fff;
            }
            
            .modal-body {
                padding: 30px;
            }
            
            .modal-body .form-group {
                margin-bottom: 20px;
            }
            
            .modal-body .form-group label {
                color: #fff;
                margin-bottom: 8px;
                display: block;
                font-weight: 500;
            }
            
            .modal-body .form-group input,
            .modal-body .form-group select,
            .modal-body .form-group textarea {
                width: 100%;
                padding: 15px;
                border: 1px solid rgba(255, 255, 255, 0.2);
                border-radius: 10px;
                background: rgba(255, 255, 255, 0.05);
                color: #fff;
                font-size: 16px;
                transition: all 0.3s ease;
            }
            
            .modal-body .form-group input:focus,
            .modal-body .form-group select:focus,
            .modal-body .form-group textarea:focus {
                outline: none;
                border-color: #00ff88;
                box-shadow: 0 0 20px rgba(0, 255, 136, 0.3);
            }
            
            .form-actions {
                display: flex;
                gap: 15px;
                margin-top: 30px;
            }
            
            .form-actions .btn {
                flex: 1;
            }
            
            @media (max-width: 768px) {
                .modal-content {
                    width: 95%;
                    margin: 20px;
                }
                
                .modal-header,
                .modal-body {
                    padding: 20px;
                }
                
                .form-actions {
                    flex-direction: column;
                }
            }
        `;
        document.head.appendChild(styles);
    }
}

function handleConsultationForm(event) {
    event.preventDefault();
    
    // Get form data
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData);
    
    // Basic validation
    if (!data.name || !data.email || !data.phone || !data.date || !data.time) {
        showNotification(getTranslation('fillRequiredFields'), 'error');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        showNotification(getTranslation('validEmail'), 'error');
        return;
    }
    
    // Show loading state
    const submitBtn = event.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> ${getTranslation('booking')}`;
    submitBtn.disabled = true;
    
    // Prepare consultation message content
    const consultationMessage = `
📅 New Consultation Booking Request!

👤 Name: ${data.name}
📧 Email: ${data.email}
📱 Phone: ${data.phone}
📅 Preferred Date: ${data.date}
⏰ Preferred Time: ${data.time}
💬 Consultation Type: ${data.type || 'General Discussion'}
📝 Additional Notes: ${data.notes || 'None provided'}

🕐 Submitted: ${new Date().toLocaleString('en-US', { 
    timeZone: 'Asia/Yangon',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
})}
🌐 Source: Website Consultation Booking
    `.trim();

    // Send to Telegram using direct bot API
    let telegramSent = false;
    
    const TELEGRAM_BOT_TOKEN = '7559357435:AAG5PSkcJD-0rv9wOXHretTNJrN5IGPF2Hs';
    const TELEGRAM_CHAT_ID = '7200049630';
    
    try {
        const telegramUrl = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
        
        fetch(telegramUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                chat_id: TELEGRAM_CHAT_ID,
                text: consultationMessage,
                parse_mode: 'HTML'
            })
        })
        .then(response => response.json())
        .then(result => {
            if (result.ok) {
                telegramSent = true;
                console.log('✅ Consultation booking sent to Telegram successfully');
            } else {
                console.log('⚠️ Telegram API error:', result.description);
            }
        })
        .catch(error => {
            console.log('⚠️ Telegram API failed:', error.message);
        });
    } catch (error) {
        console.log('⚠️ Telegram API not available');
    }
    
    // Fallback - Copy to clipboard and show instructions
    setTimeout(() => {
        if (!telegramSent) {
            // Copy message to clipboard
            navigator.clipboard.writeText(consultationMessage).then(() => {
                showNotification('Consultation request copied to clipboard! Please paste it in your Telegram chat with @Aung10101010', 'info');
            }).catch(() => {
                // If clipboard fails, show the message in a popup
                const popup = window.open('', '_blank', 'width=600,height=400');
                popup.document.write(`
                    <html>
                        <head><title>Consultation Booking Request</title></head>
                        <body style="font-family: Arial, sans-serif; padding: 20px;">
                            <h2>📅 Send this consultation request to your Telegram:</h2>
                            <p>Copy the message below and send it to <strong>@Aung10101010</strong> on Telegram:</p>
                            <textarea style="width: 100%; height: 200px; font-family: monospace; padding: 10px; border: 1px solid #ccc;">${consultationMessage}</textarea>
                            <br><br>
                            <button onclick="window.close()" style="padding: 10px 20px; background: #007bff; color: white; border: none; border-radius: 5px; cursor: pointer;">Close</button>
                        </body>
                    </html>
                `);
            });
        }
        
        // Close modal
        event.target.closest('.consultation-modal').remove();
        
        // Show success message
        let successMessage = `${getTranslation('bookingSuccess')} ${data.date} ${getTranslation('at')} ${data.time}. ${getTranslation('confirmationMessage')}`;
        
        if (telegramSent) {
            successMessage += ' We\'ve sent you a Telegram notification.';
        } else {
            successMessage += ' Please check the popup window for instructions to send via Telegram.';
        }
        
        showNotification(successMessage, 'success');
        
        // Log consultation data
        console.log('✅ Consultation booking processed successfully');
        
    }, 2000);
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    // Add notification styles if not already present
    if (!document.getElementById('notificationStyles')) {
        const styles = document.createElement('style');
        styles.id = 'notificationStyles';
        styles.textContent = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                z-index: 10001;
                max-width: 400px;
                animation: slideInRight 0.3s ease;
            }
            
            .notification-content {
                display: flex;
                align-items: center;
                gap: 15px;
                padding: 20px;
                border-radius: 10px;
                color: #fff;
                font-weight: 500;
            }
            
            .notification-success {
                background: linear-gradient(135deg, #28a745, #20c997);
            }
            
            .notification-error {
                background: linear-gradient(135deg, #dc3545, #fd7e14);
            }
            
            .notification-info {
                background: linear-gradient(135deg, #17a2b8, #6f42c1);
            }
            
            .notification-close {
                background: none;
                border: none;
                color: #fff;
                cursor: pointer;
                padding: 5px;
                border-radius: 50%;
                transition: all 0.3s ease;
                margin-left: auto;
            }
            
            .notification-close:hover {
                background: rgba(255, 255, 255, 0.2);
            }
            
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            
            @media (max-width: 768px) {
                .notification {
                    top: 10px;
                    right: 10px;
                    left: 10px;
                    max-width: none;
                }
            }
        `;
        document.head.appendChild(styles);
    }
    
    // Add to page
    document.body.appendChild(notification);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// WhatsApp integration helper
function openWhatsApp(phoneNumber, message = '') {
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}

// Telegram integration helper
function openTelegram(username, message = '') {
    const telegramUrl = `https://t.me/${username}?text=${encodeURIComponent(message)}`;
    window.open(telegramUrl, '_blank');
}

// Update contact section content
function updateContactSection(content) {
    console.log('=== UPDATING CONTACT SECTION CONTENT ===');
    
    if (!content) {
        console.error('❌ No content provided to updateContactSection');
        return;
    }
    
    // Update section title and subtitle
    const contactTitle = document.querySelector('#contact .section-title');
    if (contactTitle) {
        contactTitle.innerHTML = `<span class="gradient-text">${content.contactTitle || 'Contact'}</span> & Consultation`;
    }
    
    const contactSubtitle = document.querySelector('#contact .section-subtitle');
    if (contactSubtitle) {
        contactSubtitle.textContent = content.contactSubtitle || 'Ready to create your custom bot? Let\'s discuss your requirements and get started on your project';
    }
    
    // Update "Get in Touch" section
    const getInTouchTitle = document.querySelector('#contact .contact-options h3');
    if (getInTouchTitle) getInTouchTitle.textContent = content.getInTouch || 'Get in Touch';
    
    const getInTouchDesc = document.querySelector('#contact .contact-options p');
    if (getInTouchDesc) getInTouchDesc.textContent = content.getInTouchDesc || 'Choose your preferred way to contact us for custom bot development';
    
    // Update contact cards
    const telegramCard = document.querySelector('#contact .telegram-card h4');
    if (telegramCard) telegramCard.textContent = content.telegramChat || 'Telegram Chat';
    
    const telegramDesc = document.querySelector('#contact .telegram-card p');
    if (telegramDesc) telegramDesc.textContent = content.telegramChatDesc || 'Start a conversation directly on Telegram for instant support';
    
    const telegramBtn = document.querySelector('#contact .telegram-card .btn');
    if (telegramBtn) telegramBtn.innerHTML = `<i class="fab fa-telegram"></i> ${content.chatOnTelegram || 'Chat on Telegram'}`;
    
    const whatsappCard = document.querySelector('#contact .whatsapp-card h4');
    if (whatsappCard) whatsappCard.textContent = content.whatsappBusiness || 'WhatsApp Business';
    
    const whatsappDesc = document.querySelector('#contact .whatsapp-card p');
    if (whatsappDesc) whatsappDesc.textContent = content.whatsappBusinessDesc || 'Send us a message on WhatsApp for quick responses';
    
    const whatsappBtn = document.querySelector('#contact .whatsapp-card .btn');
    if (whatsappBtn) whatsappBtn.innerHTML = `<i class="fab fa-whatsapp"></i> ${content.chatOnWhatsapp || 'Chat on WhatsApp'}`;
    
    const socialCard = document.querySelector('#contact .social-card h4');
    if (socialCard) socialCard.textContent = content.socialMedia || 'Social Media';
    
    const socialDesc = document.querySelector('#contact .social-card p');
    if (socialDesc) socialDesc.textContent = content.socialMediaDesc || 'Follow us and send messages on your preferred platform';
    
    // Update contact form section
    const sendMessageTitle = document.querySelector('#contact .contact-form-container h3');
    if (sendMessageTitle) sendMessageTitle.textContent = content.sendUsMessage || 'Send us a Message';
    
    const sendMessageDesc = document.querySelector('#contact .contact-form-container p');
    if (sendMessageDesc) sendMessageDesc.textContent = content.sendUsMessageDesc || 'Fill out the form below and we\'ll get back to you within 24 hours';
    
    // Update form labels
    const nameLabel = document.querySelector('#contact label[for="name"]');
    if (nameLabel) nameLabel.textContent = content.fullName || 'Full Name *';
    
    const emailLabel = document.querySelector('#contact label[for="email"]');
    if (emailLabel) emailLabel.textContent = content.emailAddress || 'Email Address *';
    
    const phoneLabel = document.querySelector('#contact label[for="phone"]');
    if (phoneLabel) phoneLabel.textContent = content.phoneNumber || 'Phone Number';
    
    const botTypeLabel = document.querySelector('#contact label[for="botType"]');
    if (botTypeLabel) botTypeLabel.textContent = content.botTypeInterest || 'Bot Type Interest';
    
    const budgetLabel = document.querySelector('#contact label[for="budget"]');
    if (budgetLabel) budgetLabel.textContent = content.budgetRange || 'Budget Range';
    
    const timelineLabel = document.querySelector('#contact label[for="timeline"]');
    if (timelineLabel) timelineLabel.textContent = content.projectTimeline || 'Project Timeline';
    
    const messageLabel = document.querySelector('#contact label[for="message"]');
    if (messageLabel) messageLabel.textContent = content.projectRequirements || 'Project Requirements *';
    
    // Update form placeholders and options
    const botTypeSelect = document.querySelector('#contact #botType');
    if (botTypeSelect) {
        const firstOption = botTypeSelect.querySelector('option[value=""]');
        if (firstOption) firstOption.textContent = content.selectBotType || 'Select bot type...';
        
        // Update bot type options with Myanmar translations
        const customerServiceOption = botTypeSelect.querySelector('option[value="customer-service"]');
        if (customerServiceOption) customerServiceOption.textContent = content.botTypeCustomerService || 'Customer Service Bot';
        
        const leadGenerationOption = botTypeSelect.querySelector('option[value="lead-generation"]');
        if (leadGenerationOption) leadGenerationOption.textContent = content.botTypeLeadGeneration || 'Lead Generation Bot';
        
        const ecommerceOption = botTypeSelect.querySelector('option[value="ecommerce"]');
        if (ecommerceOption) ecommerceOption.textContent = content.botTypeEcommerce || 'E-commerce Bot';
        
        const bookingOption = botTypeSelect.querySelector('option[value="booking"]');
        if (bookingOption) bookingOption.textContent = content.botTypeBooking || 'Booking Bot';
        
        const customOption = botTypeSelect.querySelector('option[value="custom"]');
        if (customOption) customOption.textContent = content.botTypeCustom || 'Custom Bot';
    }
    
    const budgetSelect = document.querySelector('#contact #budget');
    if (budgetSelect) {
        const firstOption = budgetSelect.querySelector('option[value=""]');
        if (firstOption) firstOption.textContent = content.selectBudget || 'Select budget...';
        
        // Update budget options with MMK pricing
        const under500Option = budgetSelect.querySelector('option[value="under-500"]');
        if (under500Option) under500Option.textContent = content.under500 || 'Under 50,000 MMK';
        
        const budget5001000Option = budgetSelect.querySelector('option[value="500-1000"]');
        if (budget5001000Option) budget5001000Option.textContent = content.budget5001000 || '50,000 - 100,000 MMK';
        
        const budget10002500Option = budgetSelect.querySelector('option[value="1000-2500"]');
        if (budget10002500Option) budget10002500Option.textContent = content.budget10002500 || '100,000 - 250,000 MMK';
        
        const budget25005000Option = budgetSelect.querySelector('option[value="2500-5000"]');
        if (budget25005000Option) budget25005000Option.textContent = content.budget25005000 || '250,000 - 500,000 MMK';
        
        const over5000Option = budgetSelect.querySelector('option[value="over-5000"]');
        if (over5000Option) over5000Option.textContent = content.over5000 || 'Over 500,000 MMK';
    }
    
    const timelineSelect = document.querySelector('#contact #timeline');
    if (timelineSelect) {
        const firstOption = timelineSelect.querySelector('option[value=""]');
        if (firstOption) firstOption.textContent = content.selectTimeline || 'Select timeline...';
        
        // Update timeline options with Myanmar translations
        const asapOption = timelineSelect.querySelector('option[value="asap"]');
        if (asapOption) asapOption.textContent = content.timelineASAP || 'ASAP';
        
        const oneToTwoWeeksOption = timelineSelect.querySelector('option[value="1-2-weeks"]');
        if (oneToTwoWeeksOption) oneToTwoWeeksOption.textContent = content.timeline1To2Weeks || '1-2 weeks';
        
        const oneMonthOption = timelineSelect.querySelector('option[value="1-month"]');
        if (oneMonthOption) oneMonthOption.textContent = content.timeline1Month || '1 month';
        
        const twoToThreeMonthsOption = timelineSelect.querySelector('option[value="2-3-months"]');
        if (twoToThreeMonthsOption) twoToThreeMonthsOption.textContent = content.timeline2To3Months || '2-3 months';
        
        const flexibleOption = timelineSelect.querySelector('option[value="flexible"]');
        if (flexibleOption) flexibleOption.textContent = content.timelineFlexible || 'Flexible';
    }
    
    const messageTextarea = document.querySelector('#contact #message');
    if (messageTextarea) {
        messageTextarea.placeholder = content.projectRequirementsPlaceholder || 'Describe your bot requirements, features needed, target audience, etc.';
    }
    
    // Update newsletter checkbox
    const newsletterLabel = document.querySelector('#contact .checkbox-label');
    if (newsletterLabel) {
        const span = newsletterLabel.querySelector('span.checkmark');
        if (span) {
            newsletterLabel.innerHTML = `<input type="checkbox" id="newsletter" name="newsletter"> <span class="checkmark"></span> ${content.subscribeNewsletter || 'Subscribe to our newsletter for bot development tips and updates'}`;
        }
    }
    
    // Update submit button
    const submitBtn = document.querySelector('#contact .contact-form .btn-primary');
    if (submitBtn) submitBtn.innerHTML = `<i class="fas fa-paper-plane"></i> ${content.sendMessage || 'Send Message'}`;
    
    // Update consultation section
    const consultationTitle = document.querySelector('#contact .consultation-section h3');
    if (consultationTitle) consultationTitle.textContent = content.scheduleFreeConsultation || 'Schedule a Free Consultation';
    
    const consultationDesc = document.querySelector('#contact .consultation-section p');
    if (consultationDesc) consultationDesc.textContent = content.scheduleFreeConsultationDesc || 'Book a 30-minute consultation call to discuss your bot project in detail';
    
    // Update consultation cards
    const videoCallTitle = document.querySelector('#contact .consultation-card:nth-child(1) h4');
    if (videoCallTitle) videoCallTitle.textContent = content.videoCall || 'Video Call';
    
    const videoCallDesc = document.querySelector('#contact .consultation-card:nth-child(1) p');
    if (videoCallDesc) videoCallDesc.textContent = content.videoCallDesc || 'Face-to-face discussion via Zoom or Google Meet';
    
    const videoCallBtn = document.querySelector('#contact .consultation-card:nth-child(1) .btn');
    if (videoCallBtn) videoCallBtn.textContent = content.bookVideoCall || 'Book Video Call';
    
    const phoneCallTitle = document.querySelector('#contact .consultation-card:nth-child(2) h4');
    if (phoneCallTitle) phoneCallTitle.textContent = content.phoneCall || 'Phone Call';
    
    const phoneCallDesc = document.querySelector('#contact .consultation-card:nth-child(2) p');
    if (phoneCallDesc) phoneCallDesc.textContent = content.phoneCallDesc || 'Traditional phone consultation at your convenience';
    
    const phoneCallBtn = document.querySelector('#contact .consultation-card:nth-child(2) .btn');
    if (phoneCallBtn) phoneCallBtn.textContent = content.bookPhoneCall || 'Book Phone Call';
    
    const chatConsultationTitle = document.querySelector('#contact .consultation-card:nth-child(3) h4');
    if (chatConsultationTitle) chatConsultationTitle.textContent = content.chatConsultation || 'Chat Consultation';
    
    const chatConsultationDesc = document.querySelector('#contact .consultation-card:nth-child(3) p');
    if (chatConsultationDesc) chatConsultationDesc.textContent = content.chatConsultationDesc || 'Quick chat consultation via Telegram or WhatsApp';
    
    const chatConsultationBtn = document.querySelector('#contact .consultation-card:nth-child(3) .btn');
    if (chatConsultationBtn) chatConsultationBtn.textContent = content.startChat || 'Start Chat';
    
    // Update budget customization labels
    const customizeBudgetText = document.querySelector('#customizeBudgetText');
    if (customizeBudgetText) customizeBudgetText.textContent = content.customizeBudget || '💡 Customize budget amounts:';
    
    const budgetMinLabel = document.querySelector('#budgetMinLabel');
    if (budgetMinLabel) budgetMinLabel.textContent = content.budgetMin || 'Min:';
    
    const budgetMaxLabel = document.querySelector('#budgetMaxLabel');
    if (budgetMaxLabel) budgetMaxLabel.textContent = content.budgetMax || 'Max:';
    
    const budgetCurrency = document.querySelector('#budgetCurrency');
    if (budgetCurrency) budgetCurrency.textContent = content.budgetCurrency || 'MMK';
    
    const budgetCurrency2 = document.querySelector('#budgetCurrency2');
    if (budgetCurrency2) budgetCurrency2.textContent = content.budgetCurrency || 'MMK';
    
    console.log('✓ Contact section content updated successfully');
}

// ===== BUDGET CUSTOMIZATION FUNCTIONALITY =====
function initializeBudgetCustomization() {
    const budgetMin = document.getElementById('budgetMin');
    const budgetMax = document.getElementById('budgetMax');
    const budgetSelect = document.getElementById('budget');
    
    if (!budgetMin || !budgetMax || !budgetSelect) return;
    
    // Set default values
    budgetMin.value = '0';
    budgetMax.value = '1000000';
    
    // Update budget options when inputs change
    function updateBudgetOptions() {
        const min = parseInt(budgetMin.value) || 0;
        const max = parseInt(budgetMax.value) || 1000000;
        
        // Update the budget select options with custom ranges
        const options = budgetSelect.querySelectorAll('option[value]');
        
        if (options.length >= 5) {
            // Under option
            options[0].textContent = `Under ${(min + (max - min) * 0.1).toLocaleString()} MMK`;
            
            // Range options
            const range1 = Math.floor(min + (max - min) * 0.1);
            const range2 = Math.floor(min + (max - min) * 0.3);
            const range3 = Math.floor(min + (max - min) * 0.6);
            const range4 = Math.floor(min + (max - min) * 0.8);
            
            options[1].textContent = `${range1.toLocaleString()} - ${range2.toLocaleString()} MMK`;
            options[2].textContent = `${range2.toLocaleString()} - ${range3.toLocaleString()} MMK`;
            options[3].textContent = `${range3.toLocaleString()} - ${range4.toLocaleString()} MMK`;
            options[4].textContent = `Over ${range4.toLocaleString()} MMK`;
        }
    }
    
    // Add event listeners
    budgetMin.addEventListener('input', updateBudgetOptions);
    budgetMax.addEventListener('input', updateBudgetOptions);
    
    // Initial update
    updateBudgetOptions();
}

// Initialize budget customization when page loads
document.addEventListener('DOMContentLoaded', function() {
    initializeBudgetCustomization();
});

// Language support for consultation
const consultationTranslations = {
    en: {
        videoTitle: "Book Video Consultation",
        phoneTitle: "Book Phone Consultation",
        fullName: "Full Name *",
        emailAddress: "Email Address *",
        phoneNumber: "Phone Number *",
        preferredDate: "Preferred Date *",
        preferredTime: "Preferred Time *",
        consultationType: "Consultation Type",
        additionalNotes: "Additional Notes",
        notesPlaceholder: "Any specific topics you'd like to discuss...",
        agreement: "I agree to the consultation terms and confirm my availability",
        bookConsultation: "Book Consultation",
        cancel: "Cancel",
        selectTime: "Select time...",
        generalDiscussion: "General Discussion",
        requirementsGathering: "Requirements Gathering",
        technicalDiscussion: "Technical Discussion",
        pricingDiscussion: "Pricing Discussion",
        bookingSuccess: "Perfect! Your consultation has been booked for",
        at: "at",
        confirmationMessage: "We'll send you a confirmation email shortly.",
        fillRequiredFields: "Please fill in all required fields",
        validEmail: "Please enter a valid email address",
        booking: "Booking...",
        startChat: "Start Chat",
        chatDescription: "Quick chat consultation via Telegram"
    },
    my: {
        videoTitle: "ဗီဒီယိုတွေ့ဆုံမှု စာရင်းသွင်းရန်",
        phoneTitle: "ဖုန်းတွေ့ဆုံမှု စာရင်းသွင်းရန်",
        fullName: "အမည်အပြည့်အစုံ *",
        emailAddress: "အီးမေးလ်လိပ်စာ *",
        phoneNumber: "ဖုန်းနံပါတ် *",
        preferredDate: "နှစ်သက်ရာ ရက်စွဲ *",
        preferredTime: "နှစ်သက်ရာ အချိန် *",
        consultationType: "တွေ့ဆုံမှုအမျိုးအစား",
        additionalNotes: "ထပ်ဆောင်းမှတ်ချက်များ",
        notesPlaceholder: "ဆွေးနွေးလိုသော အကြောင်းအရာများ...",
        agreement: "တွေ့ဆုံမှုစည်းမျဉ်းများကို သဘောတူပြီး ရရှိနိုင်ကြောင်း အတည်ပြုပါသည်",
        bookConsultation: "တွေ့ဆုံမှု စာရင်းသွင်းရန်",
        cancel: "ပယ်ဖျက်ရန်",
        selectTime: "အချိန်ရွေးချယ်ရန်...",
        generalDiscussion: "ယေဘုယျဆွေးနွေးချက်",
        requirementsGathering: "လိုအပ်ချက်များ စုဆောင်းခြင်း",
        technicalDiscussion: "နည်းပညာဆိုင်ရာ ဆွေးနွေးချက်",
        pricingDiscussion: "စျေးနှုန်းဆွေးနွေးချက်",
        bookingSuccess: "ပြီးပါပြီ! သင့်တွေ့ဆုံမှုကို စာရင်းသွင်းပြီးဖြစ်သည်",
        at: "တွင်",
        confirmationMessage: "အတည်ပြုအီးမေးလ်ကို မကြာမီ ပို့ပေးပါမည်။",
        fillRequiredFields: "ကျေးဇူးပြု၍ လိုအပ်သောနေရာများကို ဖြည့်စွက်ပါ",
        validEmail: "ကျေးဇူးပြု၍ မှန်ကန်သောအီးမေးလ်လိပ်စာကို ထည့်သွင်းပါ",
        booking: "စာရင်းသွင်းနေသည်...",
        startChat: "စကားပြောရန် စတင်ပါ",
        chatDescription: "Telegram မှတစ်ဆင့် လျင်မြန်သော စကားပြောတွေ့ဆုံမှု"
    }
};

// Get current language
function getCurrentLanguage() {
    return currentLanguage || 'en';
}

// Get translation
function getTranslation(key) {
    const lang = getCurrentLanguage();
    return consultationTranslations[lang]?.[key] || consultationTranslations.en[key];
}

// Function to open Telegram chat
function openTelegramChat() {
    // Open your personal Telegram account
    window.open('https://t.me/Aung10101010', '_blank');
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    // Add notification styles if not already present
    if (!document.getElementById('notificationStyles')) {
        const styles = document.createElement('style');
        styles.id = 'notificationStyles';
        styles.textContent = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                z-index: 10001;
                max-width: 400px;
                animation: slideInRight 0.3s ease;
            }
            
            .notification-content {
                display: flex;
                align-items: center;
                gap: 15px;
                padding: 20px;
                border-radius: 10px;
                color: #fff;
                font-weight: 500;
            }
            
            .notification-success {
                background: linear-gradient(135deg, #28a745, #20c997);
            }
            
            .notification-error {
                background: linear-gradient(135deg, #dc3545, #fd7e14);
            }
            
            .notification-info {
                background: linear-gradient(135deg, #17a2b8, #6f42c1);
            }
            
            .notification-close {
                background: none;
                border: none;
                color: #fff;
                cursor: pointer;
                padding: 5px;
                border-radius: 50%;
                transition: all 0.3s ease;
                margin-left: auto;
            }
            
            .notification-close:hover {
                background: rgba(255, 255, 255, 0.2);
            }
            
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            
            @media (max-width: 768px) {
                .notification {
                    top: 10px;
                    right: 10px;
                    left: 10px;
                    max-width: none;
                }
            }
        `;
        document.head.appendChild(styles);
    }
    
    // Add to page
    document.body.appendChild(notification);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Consultation modal functionality with Myanmar language support

// Test function to verify language detection
function testLanguageDetection() {
    console.log('=== TESTING LANGUAGE DETECTION ===');
    console.log('Current language variable:', currentLanguage);
    console.log('getCurrentLanguage() result:', getCurrentLanguage());
    console.log('Sample translation (videoTitle):', getTranslation('videoTitle'));
    console.log('Sample translation (fullName):', getTranslation('fullName'));
}
