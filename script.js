// ============================================
// WASSL - script.js
// ============================================

// ============================================
// FIREBASE CONFIGURATION
// ============================================
const firebaseConfig = {
    apiKey: "AIzaSyAGZ1QKi4o_3OqQSQJ9H9sQAsuRtm9PzqM",
    authDomain: "wa-f01de.firebaseapp.com",
    projectId: "wa-f01de",
    storageBucket: "wa-f01de.firebasestorage.app",
    messagingSenderId: "318603019726",
    appId: "1:318603019726:web:dd76e32154fc78e424179f",
    measurementId: "G-3XEW3L87ZD"
};

const app = firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();
const storage = firebase.storage();

// Google Sheets URL
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwq-HzbJo1HdXN_2EBO7o53cwL9YBVUtQky9BMbaI9bGZNWTrxns48XWbBg67iUtfC4NQ/exec';

// ============================================
// TRANSLATIONS
// ============================================
const translations = {
    en: {
        navHome: "Home", navServices: "Services", navAbout: "About Us",
        navAppointments: "Appointments", navContact: "Contact Us", langBtn: "العربية",
        selectCityPlaceholder: "Select City", budgetMin: "Min Price", budgetMax: "Max Price",
        additionalRq: "Please describe any specific features or requirements...",
        tourismDays: "Number of days", tourismLabelStart: "Start Date", tourismLabelEnd: "End Date",
        tourismDateRange: "Travel Dates", studentMajor: "Example: Business Administration, Engineering",
        medicalConditionDesc: "Please describe your medical condition and required treatments...",
        businessServiceType: "Example: Company Registration, Trade License, Feasibility Study",
        businessAdditionalInfo: "Please provide details about your business needs and goals...",
        otherServiceDetails: "Please provide detailed information about the service you need...",
        pendingTitle: "Account Pending Approval",
        pendingMessage: "Thank you for registering. Our team is currently reviewing your application.",
        pendingTime: "Estimated Review Time: 24 Hours", backToHome: "Back to Home",
        heroTitle: "Your Trusted Gateway in Turkey",
        heroSubtitle: "Comprehensive services for real estate, tourism, education, healthcare, and business solutions. Based in Bolu, serving all of Turkey with excellence and reliability.",
        ctaText: "Start Your Journey",
        loginTitle: "Login", registerTitle: "Create Account",
        loginBtn: "Login", registerBtn: "Create Account",
        noAccount: "Don't have an account?", haveAccount: "Already have an account?",
        registerLink: "Register Now", loginLink: "Login",
        customerRole: "Customer", businessRole: "Business",
        customerDesc: "Browse services and add to favorites",
        businessDesc: "Publish and manage your services",
        dashboardTitle: "Dashboard", dashboardSubtitle: "Manage your services and interactions",
        welcomeUser: "Welcome,", productsCount: "Published Services", favoritesCount: "Favorites",
        addProductBtn: "Add New Service", myProductsBtn: "My Published Services",
        myFavoritesBtn: "Favorites List", myProducts: "Your Published Services",
        availableServices: "Available Services",
        businessDashboardTitle: "Business Dashboard",
        businessDashboardSubtitle: "Manage your services and view statistics",
        customerDashboardTitle: "Customer Dashboard",
        customerDashboardSubtitle: "Browse services and add to favorites",
        totalViews: "Total Views", totalFavorites: "Total Favorites",
        businessStatsBtn: "Statistics", allServices: "All Services", viewedCount: "Viewed Services",
        servicesTitle: "Our Premium Services",
        servicesSubtitle: "Comprehensive solutions tailored to your needs in Turkey",
        service1Title: "Real Estate Services", service2Title: "Tourism Services",
        service3Title: "Student Services", service4Title: "Medical Services",
        service5Title: "Business Services", service6Title: "Additional Services",
        service1Link: "Discover Properties", service2Link: "Explore Turkey",
        service3Link: "Start Your Journey", service4Link: "Find Treatment",
        service5Link: "Grow Your Business", service6Link: "View All Services",
        service1Desc: "Find your dream property in Turkey's most desirable locations.",
        service2Desc: "Experience the breathtaking beauty of Turkey with our carefully curated tourism packages.",
        service3Desc: "Navigate the Turkish education system with expert guidance.",
        service4Desc: "Access Turkey's world-class healthcare system with our premium medical tourism services.",
        service5Desc: "Launch or expand your business in Turkey with our professional consultations.",
        service6Desc: "Comprehensive support including legal services, translation, residence permits, insurance, and transportation.",
        aboutTitle: "Your Trusted Partner in Turkey",
        aboutP1: "Wassl is your premium service provider, headquartered in Bolu with Turkey-wide reach.",
        aboutP2: "Whether you're looking for real estate investments, planning an unforgettable Turkish vacation, seeking educational opportunities, requiring medical treatments, or expanding your business ventures.",
        aboutP3: "Our dedicated team of industry professionals is committed to delivering exceptional service.",
        statText1: "Happy Clients", statText2: "Years Experience", statText3: "Customer Support",
        appointmentsTitle: "Schedule Your Consultation",
        appointmentsSubtitle: "Let's discuss how we can help you achieve your goals in Turkey",
        labelName: "Full Name", labelFirstName: "First Name", labelLastName: "Last Name",
        labelEmail: "Email Address", labelPhone: "Phone Number",
        labelService: "Service Needed", labelDate: "Preferred Date",
        labelMessage: "Your Requirements",
        requirementsPlaceholder: "Tell us more about your specific needs and expectations...",
        labelPassword: "Password", optionSelect: "Select a service...",
        option1: "Real Estate Services", option2: "Tourism Services",
        option3: "Student Services", option4: "Medical Services",
        option5: "Business Services", option6: "Other Services",
        btnText: "Request Consultation",
        successText: "Thank you! Your consultation request has been received.",
        errorText: "An error occurred. Please try again.",
        contactTitle: "Get In Touch",
        contactSubtitle: "We're here to answer your questions and help you get started",
        contact1Title: "Our Location", contact1Info: "Bolu, Turkey",
        contact2Title: "Call Us", contact2Info: "+90 538 213 6214",
        contact3Title: "Email Us", contact3Info: "wasslservices@gmail.com",
        productTitle: "Service Title", productDescription: "Service Description",
        productPrice: "Price ($)", productCategory: "Category",
        uploadImage: "Click to upload image", maxSize: "(Max: 5MB)",
        realEstateFormTitle: "Real Estate Consultation Request",
        realEstateLabel1: "Property Type", realEstateLabel2: "Transaction Type",
        realEstateLabel3: "Preferred Location", realEstateLabel4: "Budget Range",
        realEstateLabel5: "Specific Requirements", realEstateLabel6: "Property Images",
        realEstateLabel7: "Specific Address or GPS Link", realEstateLabel8: "Required Number of Rooms",
        realEstateSubmit: "Submit Request",
        realEstateOptionSelect: "Select property type", realEstateOption1: "Apartment",
        realEstateOption2: "Villa", realEstateOption3: "Commercial Property",
        realEstateOption4: "Land", realEstateOptionSelect2: "Select transaction type",
        realEstateOption5: "Purchase", realEstateOption6: "Rental",
        realEstateOption7: "Offer for Rent", realEstateOption8: "Request to Rent",
        tourismFormTitle: "Tourism Package Inquiry",
        tourismLabel1: "Package Preference", tourismLabel2: "Destination City",
        tourismLabel4: "Number of Travelers", tourismLabel5: "Transportation Preference",
        tourismLabel6: "Accommodation Needs", tourismLabel7: "Trip Type",
        tourismLabel8: "Room Type", tourismLabel9: "Number of Rooms",
        tourismSubmit: "Submit Inquiry",
        tourismOption1: "I want your best available offers",
        tourismOption3: "Car with Driver", tourismOption4: "Car without driver",
        tourismOption5: "Require Hotel Booking", tourismOption6: "I already have my own plan",
        tourismOption8: "Car with Driver & Translator",
        tourismOption9: "Group Trip (Bus with others)", tourismOption10: "Private Family Trip",
        tourismOption11: "Single", tourismOption12: "Double",
        studentFormTitle: "Student Service Request",
        studentLabel2: "Age", studentLabel3: "Gender", studentLabel4: "Preferred City",
        studentLabel5: "University Type Preference", studentLabel6: "Desired Degree Level",
        studentLabel7: "Intended Field of Study", studentLabel8: "Preferred Study Language",
        studentLabel9: "Accommodation Options",
        studentLabel10: "Do you need a preparatory language year?",
        studentLabel11: "Post-Acceptance Services", studentSubmit: "Submit Request",
        studentOption1: "Male", studentOption2: "Female",
        studentOption3: "Public University", studentOption4: "Private University",
        studentOption5: "Vocational Institute", studentOption6: "Bachelor's Degree",
        studentOption7: "Master's Degree", studentOption8: "PhD",
        studentOption9: "English", studentOption10: "Turkish",
        studentOption11: "University Dorm/Yurt", studentOption12: "Apartment",
        studentOption13: "Private Room", studentOption14: "Already have accommodation",
        studentOption15: "Yes", studentOption16: "No",
        studentCheck1: "Certificate Attestation", studentCheck2: "Travel Passport setup",
        studentCheck3: "Student Kimlik/ID extraction",
        medicalFormTitle: "Medical Service Consultation",
        medicalLabel1: "Gender", medicalLabel2: "Nationality",
        medicalLabel3: "Medical Condition Description", medicalLabel4: "Required Medical Services",
        medicalLabel5: "Accommodation Requirements", medicalLabel6: "Transportation Needs",
        medicalLabel7: "Translation Services", medicalLabel8: "Health Insurance Status",
        medicalSubmit: "Submit Consultation Request",
        medicalOption1: "Male", medicalOption2: "Female",
        medicalOption3: "Women's Health and Obstetrics", medicalOption4: "Surgical Procedures",
        medicalOption5: "Hair Transplantation", medicalOption6: "Dental Services",
        medicalOption7: "Other Medical Service", medicalOption8: "Hotel Room",
        medicalOption9: "Serviced Apartment", medicalOption10: "Accommodation Not Required",
        medicalOption11: "Car with Driver", medicalOption12: "Self-Drive Car",
        medicalOption13: "Transportation Not Required",
        medicalOption14: "Male Translator Required", medicalOption15: "Female Translator Required",
        medicalOption16: "Translation Not Required", medicalOption17: "Yes, I have it",
        medicalOption18: "No, I want to purchase it", medicalOption19: "No, I don't need it",
        medicalOptionOther: "Other",
        businessFormTitle: "Business Service Consultation",
        businessLabel1: "Company Name (if applicable)", businessLabel2: "Required Service Type",
        businessLabel3: "Additional Information", businessOtherLabel: "Please specify other service",
        businessSubmit: "Submit Business Inquiry",
        businessOption1: "Open a Business", businessOption2: "Close a Business",
        businessOption3: "Feasibility Study Request", businessOption4: "Site/Location Study",
        businessOption5: "Employee Search/Recruitment", businessOption6: "Legal Services",
        businessOption7: "Financial Consulting/Advisor", businessOption8: "Other",
        otherFormTitle: "Additional Service Request",
        otherLabel1: "Service Category", otherLabel2: "Service Specifications",
        otherSubmit: "Submit Service Request",
        otherOption1: "Legal Services", otherOption2: "Translation and Notarization",
        otherOption3: "Residency and Insurance", otherOption4: "Transportation Services",
        otherOption5: "Other Service",
        latestOppTitle: "Latest Opportunities",
        latestOppSubtitle: "Fresh listings just for you", seeAllBtn: "See All",
        allOppTitle: "All Opportunities", allOppSubtitle: "Explore our latest listings and offers."
    },
    ar: {
        navHome: "الرئيسية", navServices: "الخدمات", navAbout: "من نحن",
        navAppointments: "المواعيد", navContact: "اتصل بنا", langBtn: "English",
        selectCityPlaceholder: "اختر المدينة", budgetMin: "أقل سعر", budgetMax: "أعلى سعر",
        additionalRq: "يرجى وصف أي ميزات أو متطلبات محددة...",
        tourismDays: "عدد الأيام", tourismLabelStart: "تاريخ البدء", tourismLabelEnd: "تاريخ الانتهاء",
        tourismDateRange: "تاريخ السفر", studentMajor: "مثال: إدارة الأعمال، هندسة",
        medicalConditionDesc: "يرجى وصف حالتك الطبية والعلاجات المطلوبة...",
        businessServiceType: "مثال: تسجيل شركة، ترخيص تجاري، دراسة جدوى",
        businessAdditionalInfo: "يرجى تقديم تفاصيل عن احتياجاتك وأهدافك التجارية...",
        otherServiceDetails: "يرجى تقديم معلومات مفصلة عن الخدمة التي تحتاجها...",
        pendingTitle: "حسابك قيد المراجعة",
        pendingMessage: "شكراً لتسجيلك كشريك أعمال. يقوم فريقنا حالياً بمراجعة طلبك.",
        pendingTime: "وقت المراجعة المتوقع: 24 ساعة", backToHome: "العودة للرئيسية",
        heroTitle: "بوابتك الموثوقة في تركيا",
        heroSubtitle: "خدمات شاملة للعقارات، السياحة، التعليم، الرعاية الصحية، وحلول الأعمال. متمركزون في بولو، نخدم جميع أنحاء تركيا بتميز وموثوقية.",
        ctaText: "ابدأ رحلتك",
        loginTitle: "تسجيل الدخول", registerTitle: "إنشاء حساب جديد",
        loginBtn: "تسجيل الدخول", registerBtn: "إنشاء حساب",
        noAccount: "ليس لديك حساب؟", haveAccount: "لديك حساب بالفعل؟",
        registerLink: "سجل الآن", loginLink: "تسجيل الدخول",
        customerRole: "عميل", businessRole: "مقدم خدمة",
        customerDesc: "تصفح الخدمات وأضفها للمفضلة",
        businessDesc: "أنشر خدماتك وأدرجها في السوق",
        dashboardTitle: "لوحة التحكم", dashboardSubtitle: "إدارة خدماتك وتفاعلاتك",
        welcomeUser: "مرحباً،", productsCount: "الخدمات المنشورة", favoritesCount: "المفضلة",
        addProductBtn: "إضافة خدمة جديدة", myProductsBtn: "خدماتي المنشورة",
        myFavoritesBtn: "قائمة المفضلة", myProducts: "خدماتك المنشورة",
        availableServices: "الخدمات المتاحة",
        businessDashboardTitle: "لوحة تحكم مقدم الخدمة",
        businessDashboardSubtitle: "إدارة خدماتك وعرض إحصائياتك",
        customerDashboardTitle: "لوحة تحكم العميل",
        customerDashboardSubtitle: "استعرض الخدمات وأضفها للمفضلة",
        totalViews: "إجمالي المشاهدات", totalFavorites: "إجمالي المفضلة",
        businessStatsBtn: "الإحصائيات", allServices: "جميع الخدمات",
        viewedCount: "الخدمات المستعرضة",
        servicesTitle: "خدماتنا المتميزة",
        servicesSubtitle: "حلول شاملة مصممة خصيصاً لاحتياجاتك في تركيا",
        service1Title: "الخدمات العقارية", service2Title: "الخدمات السياحية",
        service3Title: "الخدمات الطلابية", service4Title: "الخدمات العلاجية",
        service5Title: "خدمات الأعمال", service6Title: "خدمات إضافية",
        service1Link: "اكتشف العقارات", service2Link: "استكشف تركيا",
        service3Link: "ابدأ رحلتك", service4Link: "ابحث عن العلاج",
        service5Link: "نَمِ بأعمالك", service6Link: "عرض جميع الخدمات",
        service1Desc: "اعثر على عقار أحلامك في أكثر المواقع المرغوبة في تركيا.",
        service2Desc: "اختبر جمال تركيا الأخاذ مع باقاتنا السياحية المختارة بعناية.",
        service3Desc: "تنقل في نظام التعليم التركي بإرشاد خبرائنا.",
        service4Desc: "الوصول إلى نظام الرعاية الصحية العالمي في تركيا.",
        service5Desc: "أطلق أو وسع عملك في تركيا مع استشاراتنا المهنية.",
        service6Desc: "دعم شامل يشمل الخدمات القانونية، الترجمة، تصاريح الإقامة، والتأمين.",
        aboutTitle: "شريكك الموثوق في تركيا",
        aboutP1: "وصل هو مزود الخدمات المتميز الخاص بك، بمقر رئيسي في بولو ووصول على مستوى تركيا.",
        aboutP2: "سواء كنت تبحث عن استثمارات عقارية، تخطط لعطلة تركية لا تُنسى، تتطلع إلى فرص تعليمية.",
        aboutP3: "فريقنا المتفاني من محترفي الصناعة ملتزم بتقديم خدمة استثنائية.",
        statText1: "عملاء سعداء", statText2: "سنوات خبرة", statText3: "دعم عملاء",
        appointmentsTitle: "جدول استشارتك",
        appointmentsSubtitle: "دعنا نناقش كيف يمكننا مساعدتك في تحقيق أهدافك في تركيا",
        labelName: "الاسم الكامل", labelFirstName: "الاسم الأول", labelLastName: "الاسم الأخير",
        labelEmail: "البريد الإلكتروني", labelPhone: "رقم الهاتف",
        labelService: "الخدمة المطلوبة", labelDate: "التاريخ المفضل",
        labelMessage: "متطلباتك",
        requirementsPlaceholder: "أخبرنا المزيد عن احتياجاتك وتوقعاتك المحددة...",
        labelPassword: "كلمة المرور", optionSelect: "اختر خدمة...",
        option1: "الخدمات العقارية", option2: "الخدمات السياحية",
        option3: "الخدمات الطلابية", option4: "الخدمات العلاجية",
        option5: "خدمات الأعمال", option6: "خدمات أخرى",
        btnText: "طلب استشارة",
        successText: "شكراً لك! تم استلام طلب استشارتك.",
        errorText: "حدث خطأ. يرجى المحاولة مرة أخرى.",
        contactTitle: "تواصل معنا",
        contactSubtitle: "نحن هنا للإجابة على أسئلتك ومساعدتك في البدء",
        contact1Title: "موقعنا", contact1Info: "بولو، تركيا",
        contact2Title: "اتصل بنا", contact2Info: "+90 538 213 6214",
        contact3Title: "راسلنا", contact3Info: "wasslservices@gmail.com",
        productTitle: "عنوان الخدمة", productDescription: "وصف الخدمة",
        productPrice: "السعر ($)", productCategory: "الفئة",
        uploadImage: "انقر لرفع صورة", maxSize: "(الحد الأقصى: 5MB)",
        realEstateFormTitle: "طلب استشارة عقارية",
        realEstateLabel1: "نوع العقار", realEstateLabel2: "نوع المعاملة",
        realEstateLabel3: "الموقع المفضل", realEstateLabel4: "نطاق الميزانية",
        realEstateLabel5: "متطلبات محددة", realEstateLabel6: "صور العقار",
        realEstateLabel7: "موقع كتابي أو رابط جي بي إس", realEstateLabel8: "عدد الغرف المطلوبة",
        realEstateSubmit: "إرسال الطلب",
        realEstateOptionSelect: "اختر نوع العقار", realEstateOption1: "شقة",
        realEstateOption2: "فيلا", realEstateOption3: "عقار تجاري",
        realEstateOption4: "أرض", realEstateOptionSelect2: "اختر نوع المعاملة",
        realEstateOption5: "شراء", realEstateOption6: "إيجار",
        realEstateOption7: "عرض إيجار", realEstateOption8: "طلب إيجار",
        tourismFormTitle: "استفسار عن باقة سياحية",
        tourismLabel1: "تفضيل الباقة", tourismLabel2: "مدينة الوجهة",
        tourismLabel4: "عدد المسافرين", tourismLabel5: "تفضيل النقل",
        tourismLabel6: "احتياجات الإقامة", tourismLabel7: "نوع الرحلة",
        tourismLabel8: "نوع الغرفة", tourismLabel9: "عدد الغرف",
        tourismSubmit: "إرسال الاستفسار",
        tourismOption1: "أريد الحصول على أفضل عروضكم المتاحة",
        tourismOption3: "سيارة مع سائق", tourismOption4: "سيارة بدون سائق",
        tourismOption5: "بحاجة لحجز فندق", tourismOption6: "لدي بالفعل خطتي الخاصة",
        tourismOption8: "سائق ومترجم في نفس الوقت",
        tourismOption9: "رحلة مع جروب (باص مع آخرين)", tourismOption10: "خاصة بالعائلة فقط",
        tourismOption11: "فردي", tourismOption12: "زوجي",
        studentFormTitle: "طلب خدمة طلابية",
        studentLabel2: "العمر", studentLabel3: "الجنس", studentLabel4: "المدينة المفضلة",
        studentLabel5: "تفضيل نوع الجامعة", studentLabel6: "المستوى الدراسي المطلوب",
        studentLabel7: "المجال الدراسي المقصود", studentLabel8: "لغة الدراسة المفضلة",
        studentLabel9: "خيارات السكن",
        studentLabel10: "هل تحتاج سنة تحضيرية للغة؟",
        studentLabel11: "خدمات ما بعد القبول", studentSubmit: "إرسال الطلب",
        studentOption1: "ذكر", studentOption2: "أنثى",
        studentOption3: "جامعة حكومية", studentOption4: "جامعة خاصة",
        studentOption5: "معهد مهني", studentOption6: "بكالوريوس",
        studentOption7: "ماجستير", studentOption8: "دكتوراه",
        studentOption9: "إنجليزي", studentOption10: "تركي",
        studentOption11: "يورت/سكن جامعي", studentOption12: "شقة",
        studentOption13: "غرفة", studentOption14: "لدي سكن بالفعل",
        studentOption15: "نعم", studentOption16: "لا",
        studentCheck1: "تصديق الشهادات", studentCheck2: "جواز السفر",
        studentCheck3: "استخراج كملك طلابي",
        medicalFormTitle: "استشارة الخدمة الطبية",
        medicalLabel1: "الجنس", medicalLabel2: "الجنسية",
        medicalLabel3: "وصف الحالة الطبية", medicalLabel4: "الخدمات الطبية المطلوبة",
        medicalLabel5: "متطلبات الإقامة", medicalLabel6: "احتياجات النقل",
        medicalLabel7: "خدمات الترجمة", medicalLabel8: "هل تمتلك تأمين صحي؟",
        medicalSubmit: "إرسال طلب الاستشارة",
        medicalOption1: "ذكر", medicalOption2: "أنثى",
        medicalOption3: "صحة المرأة والتوليد", medicalOption4: "الإجراءات الجراحية",
        medicalOption5: "زراعة الشعر", medicalOption6: "خدمات الأسنان",
        medicalOption7: "خدمة طبية أخرى", medicalOption8: "غرفة فندق",
        medicalOption9: "شقة مفروشة", medicalOption10: "لا حاجة للإقامة",
        medicalOption11: "سيارة مع سائق", medicalOption12: "سيارة ذاتية القيادة",
        medicalOption13: "لا حاجة للنقل",
        medicalOption14: "مترجم ذكر مطلوب", medicalOption15: "مترجمة أنثى مطلوبة",
        medicalOption16: "لا حاجة للترجمة", medicalOption17: "نعم، أمتلكه",
        medicalOption18: "لا، أريد شراءه", medicalOption19: "لا، لا أحتاجه",
        medicalOptionOther: "أخرى",
        businessFormTitle: "استشارة الخدمة التجارية",
        businessLabel1: "اسم الشركة (إن وجد)", businessLabel2: "نوع الخدمة المطلوبة",
        businessLabel3: "معلومات إضافية", businessOtherLabel: "يرجى تحديد الخدمة الأخرى",
        businessSubmit: "إرسال استفسار العمل",
        businessOption1: "فتح عمل", businessOption2: "إغلاق عمل",
        businessOption3: "طلب دراسات جدوى", businessOption4: "طلب دراسة موقع",
        businessOption5: "طلب بحث عن موظفين", businessOption6: "طلب خدمات قانونية",
        businessOption7: "طلب خدمات مالية ومستشار مالي", businessOption8: "أخرى",
        otherFormTitle: "طلب خدمة إضافية",
        otherLabel1: "فئة الخدمة", otherLabel2: "مواصفات الخدمة",
        otherSubmit: "إرسال طلب الخدمة",
        otherOption1: "الخدمات القانونية", otherOption2: "الترجمة والمصادقة",
        otherOption3: "الإقامة والتأمين", otherOption4: "خدمات النقل",
        otherOption5: "خدمة أخرى",
        latestOppTitle: "أحدث الفرص",
        latestOppSubtitle: "عروض جديدة مميزة لك", seeAllBtn: "عرض الكل",
        allOppTitle: "جميع الفرص", allOppSubtitle: "استكشف أحدث القوائم والعروض لدينا."
    }
};

// ============================================
// GLOBAL VARIABLES
// ============================================
let currentUser = null;
let userRole = null;
let currentLang = 'ar';
let selectedImage = null;
let userListener = null;

// Turkish Cities List
const turkeyCities = [
    "Istanbul (Europe)", "Istanbul (Asia)", "Adana", "Adıyaman", "Afyonkarahisar", "Ağrı",
    "Aksaray", "Amasya", "Ankara", "Antalya", "Ardahan", "Artvin", "Aydın", "Balıkesir",
    "Bartın", "Batman", "Bayburt", "Bilecik", "Bingöl", "Bitlis", "Bolu", "Burdur", "Bursa",
    "Çanakkale", "Çankırı", "Çorum", "Denizli", "Diyarbakır", "Düzce", "Edirne", "Elazığ",
    "Erzincan", "Erzurum", "Eskişehir", "Gaziantep", "Giresun", "Gümüşhane", "Hakkâri",
    "Hatay", "Iğdır", "Isparta", "İzmir", "Kahramanmaraş", "Karabük", "Karaman", "Kars",
    "Kastamonu", "Kayseri", "Kilis", "Kırıkkale", "Kırklareli", "Kırşehir", "Kocaeli",
    "Konya", "Kütahya", "Malatya", "Manisa", "Mardin", "Mersin", "Muğla", "Muş", "Nevşehir",
    "Niğde", "Ordu", "Osmaniye", "Rize", "Sakarya", "Samsun", "Şanlıurfa", "Siirt", "Sinop",
    "Sivas", "Şırnak", "Tekirdağ", "Tokat", "Trabzon", "Tunceli", "Uşak", "Van", "Yalova",
    "Yozgat", "Zonguldak"
].sort();

// ============================================
// INITIALIZATION
// ============================================
function init() {
    const dateInput = document.getElementById('date');
    if (dateInput) dateInput.min = new Date().toISOString().split('T')[0];

    auth.onAuthStateChanged(async (user) => {
        if (user) {
            currentUser = user;
            if (userListener) userListener();

            userListener = db.collection('users').doc(user.uid).onSnapshot((doc) => {
                if (doc.exists) {
                    const userData = doc.data();
                    userRole = userData.role;

                    if (userData.role === 'business' && userData.isApproved !== true) {
                        auth.signOut().then(() => {
                            alert(currentLang === 'ar'
                                ? "تم تعليق حسابك من قبل الإدارة."
                                : "Your account approval has been revoked by the admin.");
                            navigateTo('pending-approval');
                        });
                    } else {
                        updateAuthUI();
                    }
                } else {
                    auth.signOut();
                }
            });
        } else {
            currentUser = null;
            userRole = null;
            if (userListener) { userListener(); userListener = null; }
            updateAuthUI();
        }
    });

    const savedLang = localStorage.getItem('wassl-lang') || 'ar';
    setLanguage(savedLang);
    populateCities();
    loadLatestOpportunities();

    setTimeout(() => {
        const hash = window.location.hash.replace('#', '');
        if (hash) navigateTo(hash);
    }, 100);
}

// ============================================
// LANGUAGE
// ============================================
function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('wassl-lang', lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-key]').forEach(element => {
        const key = element.getAttribute('data-key');
        if (translations[lang] && translations[lang][key]) {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = translations[lang][key];
            } else {
                element.textContent = translations[lang][key];
            }
        }
    });
    updateAuthUI();
}

function toggleLanguage() {
    setLanguage(currentLang === 'en' ? 'ar' : 'en');
}

// ============================================
// AUTH UI
// ============================================
function updateAuthUI() {
    const authButtons = document.getElementById('authButtons');
    const mobileAuth = document.getElementById('mobileAuth');
    const langData = translations[currentLang];

    if (currentUser) {
        let dashboardTitle = langData.customerDashboardTitle;
        let dashboardAction = "showDashboard()";
        let roleLabel = langData.customerRole;
        let roleStyle = "";

        if (userRole === 'business') {
            dashboardTitle = langData.businessDashboardTitle;
            roleLabel = langData.businessRole;
            roleStyle = "background: #10b981; color: white;";
        } else if (userRole === 'admin') {
            dashboardTitle = "ADMIN CONSOLE";
            dashboardAction = "navigateTo('admin-dashboard')";
            roleLabel = "ADMIN";
            roleStyle = "background: #000; color: #fff; border: 1px solid #d4af37;";
        }

        const menuHTML = `
            <div class="user-menu">
                <span class="user-greeting">
                    <i class="fas fa-user-circle"></i>
                    ${currentUser.displayName || currentUser.email.split('@')[0]}
                    <span class="user-role-badge" style="${roleStyle}">${roleLabel}</span>
                </span>
                <button class="auth-btn" onclick="${dashboardAction}">
                    <i class="fas fa-tachometer-alt"></i>
                    <span>${dashboardTitle}</span>
                </button>
                <button class="auth-btn secondary" onclick="signOut()">
                    <i class="fas fa-sign-out-alt"></i>
                    <span>${currentLang === 'ar' ? 'تسجيل الخروج' : 'Logout'}</span>
                </button>
            </div>`;

        authButtons.innerHTML = menuHTML;
        mobileAuth.innerHTML = menuHTML;
    } else {
        const guestHTML = `
            <button class="auth-btn" onclick="showLoginModal()">
                <i class="fas fa-sign-in-alt"></i>
                <span>${langData.loginBtn}</span>
            </button>
            <button class="auth-btn secondary" onclick="showRegisterModal()">
                <i class="fas fa-user-plus"></i>
                <span>${langData.registerBtn}</span>
            </button>`;

        authButtons.innerHTML = guestHTML;
        mobileAuth.innerHTML = guestHTML;
    }
}

// ============================================
// MODALS
// ============================================
function showModal(id) {
    document.getElementById(id).classList.add('active');
    document.body.style.overflow = 'hidden';
}

function hideModal(id) {
    document.getElementById(id).classList.remove('active');
    document.body.style.overflow = 'auto';
}

function showLoginModal() { hideModal('registerModal'); showModal('loginModal'); }
function showRegisterModal() { hideModal('loginModal'); showModal('registerModal'); }
function showAddProductModal() { showModal('addProductModal'); }

function selectRole(role) {
    document.getElementById('register-role').value = role;
    document.querySelectorAll('.role-option').forEach(o => o.classList.remove('selected'));
    document.getElementById(`role-${role}`).classList.add('selected');
}

function previewImage(event) {
    const file = event.target.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
        showToast(currentLang === 'ar' ? 'حجم الصورة كبير جداً (الحد الأقصى 5MB)' : 'Image too large (max 5MB)', 'error');
        event.target.value = '';
        return;
    }
    selectedImage = file;
    const reader = new FileReader();
    reader.onload = (e) => {
        document.getElementById('file-preview').innerHTML = `<img src="${e.target.result}" alt="Preview">`;
    };
    reader.readAsDataURL(file);
}

// ============================================
// AUTH FUNCTIONS
// ============================================
async function signUp(name, email, password, role) {
    const btn = document.querySelector('#registerForm button');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> ' + (currentLang === 'ar' ? 'جاري المعالجة...' : 'Processing...');
    btn.disabled = true;

    try {
        const userCredential = await auth.createUserWithEmailAndPassword(email, password);
        const user = userCredential.user;
        await user.updateProfile({ displayName: name });

        const isApproved = (role === 'customer');
        await db.collection('users').doc(user.uid).set({
            name, email, role, isApproved,
            createdAt: firebase.firestore.FieldValue.serverTimestamp(),
            lastLogin: firebase.firestore.FieldValue.serverTimestamp()
        });

        hideModal('registerModal');

        if (role === 'business') {
            await auth.signOut();
            showToast(currentLang === 'ar'
                ? "تم إنشاء حسابك التجاري بنجاح! سيتم تفعيله بعد مراجعة الإدارة."
                : "Business account created! Pending admin approval (within 24 hours).", 'info');
            setTimeout(() => showModal('loginModal'), 3000);
        } else {
            showToast(currentLang === 'ar' ? 'تم إنشاء الحساب بنجاح!' : 'Account created successfully!', 'success');
            setTimeout(() => navigateTo('customer-dashboard'), 1500);
        }
    } catch (error) {
        let msg = error.message;
        if (currentLang === 'ar') {
            if (error.code === 'auth/email-already-in-use') msg = 'البريد الإلكتروني مستخدم بالفعل';
            else if (error.code === 'auth/weak-password') msg = 'كلمة المرور ضعيفة. يجب أن تكون 6 أحرف على الأقل';
        }
        showToast(msg, 'error');
    } finally {
        btn.innerHTML = originalText;
        btn.disabled = false;
    }
}

async function signIn(email, password) {
    const btn = document.querySelector('#loginForm button');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> ' + (currentLang === 'ar' ? 'جاري التحقق...' : 'Checking...');
    btn.disabled = true;

    try {
        const userCredential = await auth.signInWithEmailAndPassword(email, password);
        const user = userCredential.user;
        const userDoc = await db.collection('users').doc(user.uid).get();

        if (userDoc.exists) {
            const userData = userDoc.data();
            if (userData.role === 'business' && userData.isApproved !== true) {
                await auth.signOut();
                alert(currentLang === 'ar'
                    ? "عذراً، حسابك لا يزال قيد المراجعة."
                    : "Access Denied. Your account is still pending admin approval.");
                hideModal('loginModal');
                navigateTo('pending-approval');
                return;
            }

            db.collection('users').doc(user.uid).update({ lastLogin: firebase.firestore.FieldValue.serverTimestamp() });
            hideModal('loginModal');
            showToast(currentLang === 'ar' ? 'تم تسجيل الدخول بنجاح!' : 'Logged in successfully!', 'success');

            if (userData.role === 'business') navigateTo('business-dashboard');
            else if (userData.role === 'admin') navigateTo('admin-dashboard');
            else navigateTo('customer-dashboard');
        }
    } catch (error) {
        let msg = error.message;
        if (currentLang === 'ar') {
            if (error.code === 'auth/wrong-password') msg = 'كلمة المرور غير صحيحة';
            else if (error.code === 'auth/user-not-found') msg = 'لا يوجد حساب بهذا البريد الإلكتروني';
        }
        showToast(msg, 'error');
        await auth.signOut();
    } finally {
        btn.innerHTML = originalText;
        btn.disabled = false;
    }
}

async function signOut() {
    try {
        await auth.signOut();
        if (window.location.hash.includes('dashboard')) navigateTo('home');
        showToast(currentLang === 'ar' ? 'تم تسجيل الخروج' : 'Logged out', 'success');
    } catch (error) {
        showToast(error.message, 'error');
    }
}

// ============================================
// PRODUCTS
// ============================================
async function addProduct(productData) {
    if (!currentUser || userRole !== 'business') {
        showToast(currentLang === 'ar' ? 'يجب أن تكون مقدم خدمة لإضافة منتجات' : 'Must be a business user', 'error');
        return;
    }

    const submitBtn = document.querySelector('#addProductForm button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = currentLang === 'ar' ? '<i class="fas fa-spinner fa-spin"></i> جاري الرفع...' : '<i class="fas fa-spinner fa-spin"></i> Uploading...';

    try {
        let imageUrl = null;

        if (selectedImage) {
            const storageRef = firebase.storage().refFromURL("gs://wa-f01de.firebasestorage.app");
            const imageRef = storageRef.child(`products/${currentUser.uid}/${Date.now()}_${selectedImage.name}`);
            const uploadTask = imageRef.put(selectedImage);

            await new Promise((resolve, reject) => {
                uploadTask.on('state_changed',
                    (snapshot) => {
                        const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
                        submitBtn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> ${Math.round(progress)}%`;
                    },
                    reject,
                    resolve
                );
            });

            imageUrl = await uploadTask.snapshot.ref.getDownloadURL();
        }

        submitBtn.innerHTML = currentLang === 'ar' ? 'جاري الحفظ...' : 'Saving...';

        await db.collection('products').add({
            ...productData,
            userId: currentUser.uid,
            userName: currentUser.displayName || currentUser.email,
            createdAt: firebase.firestore.FieldValue.serverTimestamp(),
            imageUrl,
            status: 'active'
        });

        hideModal('addProductModal');
        showToast(currentLang === 'ar' ? 'تمت إضافة الخدمة بنجاح!' : 'Service added successfully!', 'success');
        document.getElementById('addProductForm').reset();
        document.getElementById('file-preview').innerHTML = '';
        selectedImage = null;
        loadBusinessProducts();
    } catch (error) {
        showToast(error.message, 'error');
    } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
    }
}

async function deleteProduct(productId) {
    if (!confirm(currentLang === 'ar' ? 'هل أنت متأكد من حذف هذه الخدمة؟' : 'Are you sure you want to delete this service?')) return;
    try {
        const productDoc = await db.collection('products').doc(productId).get();
        if (productDoc.exists && productDoc.data().userId === currentUser.uid) {
            await db.collection('products').doc(productId).delete();
            showToast(currentLang === 'ar' ? 'تم حذف الخدمة بنجاح' : 'Service deleted successfully', 'success');
            loadBusinessProducts();
        } else {
            showToast(currentLang === 'ar' ? 'لا يمكنك حذف هذه الخدمة' : 'You cannot delete this service', 'error');
        }
    } catch (error) {
        showToast(error.message, 'error');
    }
}

async function toggleFavorite(productId) {
    if (!currentUser) {
        showToast(currentLang === 'ar' ? 'يجب تسجيل الدخول لإضافة للمفضلة' : 'Please login to add favorites', 'error');
        return;
    }
    try {
        const favoriteQuery = await db.collection('productFavorites')
            .where('productId', '==', productId)
            .where('userId', '==', currentUser.uid)
            .limit(1).get();

        if (!favoriteQuery.empty) {
            await db.collection('productFavorites').doc(favoriteQuery.docs[0].id).delete();
            showToast(currentLang === 'ar' ? 'تمت الإزالة من المفضلة' : 'Removed from favorites', 'success');
        } else {
            await db.collection('productFavorites').add({
                productId, userId: currentUser.uid,
                createdAt: firebase.firestore.FieldValue.serverTimestamp()
            });
            showToast(currentLang === 'ar' ? 'تمت الإضافة إلى المفضلة' : 'Added to favorites', 'success');
        }
    } catch (error) {
        showToast(error.message, 'error');
    }
}

// ============================================
// DASHBOARD
// ============================================
function showDashboard() {
    if (!currentUser) { showToast(currentLang === 'ar' ? 'يجب تسجيل الدخول' : 'Please login first', 'error'); return; }
    if (userRole === 'business') navigateTo('business-dashboard');
    else if (userRole === 'admin') navigateTo('admin-dashboard');
    else navigateTo('customer-dashboard');
}

async function loadBusinessDashboard() {
    if (!currentUser || userRole !== 'business') return;
    document.getElementById('welcome-business-user').textContent =
        `${translations[currentLang].welcomeUser} ${currentUser.displayName || currentUser.email.split('@')[0]}`;
    await loadBusinessProducts();
}

async function loadBusinessProducts() {
    const container = document.getElementById('business-dashboard-products');
    if (!container || !currentUser || userRole !== 'business') return;

    try {
        const querySnapshot = await db.collection('products')
            .where('userId', '==', currentUser.uid)
            .orderBy('createdAt', 'desc').get();

        document.getElementById('business-products-count').textContent = querySnapshot.size;

        if (querySnapshot.empty) {
            container.innerHTML = `<div class="empty-state"><i class="fas fa-box-open"></i>
                <h3>${currentLang === 'ar' ? 'لم تقم بإضافة أي خدمات بعد' : 'No services added yet'}</h3>
                <button class="auth-btn" onclick="showAddProductModal()" style="margin-top:1rem">
                    <i class="fas fa-plus"></i> ${currentLang === 'ar' ? 'إضافة خدمة' : 'Add Service'}
                </button></div>`;
            return;
        }

        let html = '';
        let totalViews = 0, totalFavorites = 0;

        for (const doc of querySnapshot.docs) {
            const product = doc.data();
            const viewsCount = (await db.collection('productViews').where('productId', '==', doc.id).get()).size;
            const favCount = (await db.collection('productFavorites').where('productId', '==', doc.id).get()).size;
            totalViews += viewsCount; totalFavorites += favCount;

            html += renderProductCard(doc.id, product, false, true, viewsCount, favCount);
        }

        document.getElementById('business-total-views').textContent = totalViews;
        document.getElementById('business-favorites-count').textContent = totalFavorites;
        container.innerHTML = html;
    } catch (error) { console.error(error); }
}

async function loadCustomerDashboard() {
    if (!currentUser || userRole !== 'customer') return;
    document.getElementById('welcome-customer-user').textContent =
        `${translations[currentLang].welcomeUser} ${currentUser.displayName || currentUser.email.split('@')[0]}`;
    await loadAllServicesForCustomer();
    await updateCustomerStats();
}

async function loadAllServicesForCustomer() {
    const container = document.getElementById('customer-dashboard-products');
    if (!container || !currentUser) return;

    try {
        const snapshot = await db.collection('products').orderBy('createdAt', 'desc').limit(50).get();
        const favSnap = await db.collection('productFavorites').where('userId', '==', currentUser.uid).get();
        const userFavorites = favSnap.docs.map(d => d.data().productId);

        let html = '';
        snapshot.forEach(doc => {
            const p = doc.data();
            if (p.status === 'hidden') return;
            html += renderProductCard(doc.id, p, userFavorites.includes(doc.id), false);
        });

        container.innerHTML = html || `<div class="empty-state"><i class="fas fa-box-open"></i><h3>${currentLang === 'ar' ? 'لا توجد خدمات' : 'No services available'}</h3></div>`;
    } catch (error) { console.error(error); }
}

async function showCategoryForCustomer(category) {
    const container = document.getElementById('customer-dashboard-products');
    if (!container || !currentUser) return;

    try {
        const snapshot = await db.collection('products').where('category', '==', category).orderBy('createdAt', 'desc').get();
        const favSnap = await db.collection('productFavorites').where('userId', '==', currentUser.uid).get();
        const userFavorites = favSnap.docs.map(d => d.data().productId);

        let html = '';
        snapshot.forEach(doc => {
            const p = doc.data();
            if (p.status !== 'hidden') html += renderProductCard(doc.id, p, userFavorites.includes(doc.id), false);
        });

        container.innerHTML = html || `<div class="empty-state"><i class="fas fa-box-open"></i><h3>${currentLang === 'ar' ? 'لا توجد خدمات في هذه الفئة' : 'No services in this category'}</h3></div>`;
        document.querySelectorAll('.service-categories .service-nav-link').forEach(b => b.classList.remove('active'));
        if (event.target) event.target.classList.add('active');
        document.getElementById('customer-dashboard-section-title').textContent = getCategoryName(category);
    } catch (error) { console.error(error); }
}

async function updateCustomerStats() {
    if (!currentUser || userRole !== 'customer') return;
    try {
        const favSnap = await db.collection('productFavorites').where('userId', '==', currentUser.uid).get();
        document.getElementById('customer-favorites-count').textContent = favSnap.size;
        const viewsSnap = await db.collection('productViews').where('userId', '==', currentUser.uid).get();
        const uniqueViews = [...new Set(viewsSnap.docs.map(d => d.data().productId))];
        document.getElementById('customer-viewed-count').textContent = uniqueViews.length;
    } catch (error) { console.error(error); }
}

async function showMyFavorites() {
    if (!currentUser) { showToast(currentLang === 'ar' ? 'يجب تسجيل الدخول' : 'Please login', 'error'); return; }
    const container = document.getElementById('customer-dashboard-products');
    if (!container) return;

    try {
        const favSnap = await db.collection('productFavorites').where('userId', '==', currentUser.uid).get();
        const ids = favSnap.docs.map(d => d.data().productId);
        let html = '';
        for (const id of ids) {
            const doc = await db.collection('products').doc(id).get();
            if (doc.exists) html += renderProductCard(id, doc.data(), true, false);
        }
        container.innerHTML = html || `<div class="empty-state"><i class="fas fa-heart"></i><h3>${currentLang === 'ar' ? 'لا توجد مفضلة' : 'No favorites yet'}</h3></div>`;
    } catch (error) { console.error(error); }
}

function showMyProducts() { loadBusinessProducts(); }
function showBusinessStats() { alert(currentLang === 'ar' ? 'سيتم عرض إحصائيات مفصلة قريباً' : 'Detailed statistics coming soon'); }

// ============================================
// RENDER HELPERS
// ============================================
function renderProductCard(id, product, isFavorite, isOwner, viewsCount = 0, favCount = 0) {
    return `
        <div class="product-card">
            <div class="product-image">
                ${product.imageUrl
            ? `<img src="${product.imageUrl}" alt="${product.title}" loading="lazy">`
            : `<i class="fas fa-image" style="font-size:3rem;color:var(--text-light)"></i>`}
            </div>
            <div class="product-content">
                <div class="product-header">
                    <h3 class="product-title">${product.title}</h3>
                    ${isOwner ? `<div style="display:flex;gap:10px">
                        <span style="font-size:.8rem;color:var(--text-light)"><i class="fas fa-eye"></i> ${viewsCount}</span>
                        <span style="font-size:.8rem;color:var(--text-light)"><i class="fas fa-heart"></i> ${favCount}</span>
                    </div>` : (isFavorite ? `<i class="fas fa-heart" style="color:var(--accent)"></i>` : '')}
                </div>
                <span class="product-category">${getCategoryName(product.category)}</span>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <div class="product-price">$${parseFloat(product.price).toFixed(2)}</div>
                    <div class="product-actions">
                        ${!isOwner ? `<button class="favorite-btn ${isFavorite ? 'favorited' : ''}" onclick="toggleFavorite('${id}')"><i class="fas fa-heart"></i></button>` : ''}
                        ${isOwner ? `<button class="delete-btn" onclick="deleteProduct('${id}')">${currentLang === 'ar' ? 'حذف' : 'Delete'}</button>` : ''}
                    </div>
                </div>
            </div>
        </div>`;
}

function getCategoryName(category) {
    const categories = {
        'real-estate': currentLang === 'ar' ? 'العقارات' : 'Real Estate',
        'tourism': currentLang === 'ar' ? 'السياحة' : 'Tourism',
        'student': currentLang === 'ar' ? 'الطلابية' : 'Student',
        'medical': currentLang === 'ar' ? 'الطبية' : 'Medical',
        'business': currentLang === 'ar' ? 'الأعمال' : 'Business',
        'other': currentLang === 'ar' ? 'خدمات أخرى' : 'Other Services'
    };
    return categories[category] || category;
}

function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => {
        toast.style.animation = 'slideUp 0.3s ease';
        setTimeout(() => document.body.removeChild(toast), 300);
    }, 3000);
}

function formatTimeAgo(date) {
    const now = new Date();
    const diff = Math.floor((now - date) / 1000);
    if (diff < 60) return currentLang === 'ar' ? 'الآن' : 'Just now';
    if (diff < 3600) return currentLang === 'ar' ? `${Math.floor(diff / 60)} دقيقة` : `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return currentLang === 'ar' ? `${Math.floor(diff / 3600)} ساعة` : `${Math.floor(diff / 3600)}h ago`;
    return currentLang === 'ar' ? `${Math.floor(diff / 86400)} يوم` : `${Math.floor(diff / 86400)}d ago`;
}

// ============================================
// NAVIGATION
// ============================================
function navigateTo(route) {
    const navLinks = document.getElementById('navLinks');
    if (navLinks) navLinks.classList.remove('active');

    // Dashboard routes
    if (route.includes('dashboard') || route === 'pending-approval') {
        document.querySelectorAll('.service-page').forEach(p => p.classList.remove('active'));
        document.querySelectorAll('.dashboard-section').forEach(p => p.style.display = 'none');
        const page = document.getElementById(`${route}-page`);
        if (page) {
            page.style.display = 'block';
            page.classList.add('active');
        }

        if (route === 'business-dashboard' && currentUser && userRole === 'business') loadBusinessDashboard();
        else if (route === 'customer-dashboard' && currentUser && userRole === 'customer') loadCustomerDashboard();
        else if (route === 'admin-dashboard' && currentUser && userRole === 'admin') loadAdminDashboard();
        history.pushState(null, null, `#${route}`);
        return;
    }

    const serviceRoutes = ['real-estate', 'tourism', 'student', 'medical', 'business', 'other'];

    if (serviceRoutes.includes(route)) {
        history.pushState(null, null, `#${route}`);
        document.querySelectorAll('.service-page').forEach(p => p.classList.remove('active'));
        document.querySelectorAll('.dashboard-section').forEach(p => p.style.display = 'none');

        const hub = document.getElementById('services-hub-page');
        if (hub) hub.classList.add('active');

        document.querySelectorAll('.service-tab').forEach(tab => {
            tab.classList.remove('active');
            if (tab.getAttribute('onclick')?.includes(route)) tab.classList.add('active');
        });

        document.querySelectorAll('.service-content').forEach(p => p.style.display = 'none');
        const target = document.getElementById(`${route}-page`);
        if (target) {
            target.style.display = 'block';
            setTimeout(() => {
                const offset = target.getBoundingClientRect().top + window.pageYOffset - 100;
                window.scrollTo({ top: offset, behavior: 'smooth' });
            }, 100);
            loadServicePosts(route, `latest-${route}-posts`);
        }
        return;
    }

    if (route === 'opportunities') {
        history.pushState(null, null, '#opportunities');
        document.querySelectorAll('.service-page').forEach(p => p.classList.remove('active'));
        document.querySelectorAll('.dashboard-section').forEach(p => p.style.display = 'none');
        document.getElementById('services-hub-page').classList.add('active');
        document.querySelectorAll('.service-content').forEach(p => p.style.display = 'none');
        const page = document.getElementById('opportunities-page');
        if (page) { page.style.display = 'block'; loadAllOpportunities(); }
        return;
    }

    if (route.startsWith('home#')) {
        const anchor = route.split('#')[1];
        history.pushState(null, null, `#${anchor}`);
        document.querySelectorAll('.service-page').forEach(p => p.classList.remove('active'));
        document.querySelectorAll('.dashboard-section').forEach(p => p.style.display = 'none');
        document.getElementById('home-page').classList.add('active');
        setTimeout(() => {
            const el = document.getElementById(anchor);
            if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - 100, behavior: 'smooth' });
        }, 100);
        return;
    }

    if (route === 'services') {
        history.pushState(null, null, '#services');
        document.querySelectorAll('.service-page').forEach(p => p.classList.remove('active'));
        document.querySelectorAll('.dashboard-section').forEach(p => p.style.display = 'none');
        document.getElementById('home-page').classList.add('active');
        setTimeout(() => {
            const el = document.getElementById('services');
            if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - 100, behavior: 'smooth' });
        }, 100);
        return;
    }

    // Default: home
    const homePage = document.getElementById('home-page');
    if (homePage?.classList.contains('active')) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        history.pushState(null, null, ' ');
        return;
    }
    history.pushState(null, null, ' ');
    document.querySelectorAll('.service-page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.dashboard-section').forEach(p => p.style.display = 'none');
    homePage?.classList.add('active');
    window.scrollTo(0, 0);
}

window.MapsTo = navigateTo;

function toggleMenu() {
    document.getElementById('navLinks').classList.toggle('active');
}

// ============================================
// LATEST OPPORTUNITIES
// ============================================
async function loadLatestOpportunities() {
    const container = document.getElementById('latest-opportunities-grid');
    if (!container) return;

    try {
        const snapshot = await db.collection('products').orderBy('createdAt', 'desc').limit(50).get();
        let html = '';
        let count = 0;

        for (const doc of snapshot.docs) {
            if (count >= 2) break;
            const p = doc.data();
            if (p.status === 'active') {
                const img = p.imageUrl || 'https://via.placeholder.com/400x300?text=Wassl+Opportunity';
                html += `<div class="product-card" onclick="navigateTo('opportunities')" style="cursor:pointer">
                    <div class="product-image" style="height:250px"><img src="${img}" alt="${p.title}" style="width:100%;height:100%;object-fit:cover"></div>
                    <div class="product-content">
                        <span class="product-category" style="background:var(--secondary);color:var(--dark)">${getCategoryName(p.category)}</span>
                        <h3 class="product-title">${p.title}</h3>
                        <p class="product-description">${p.description.substring(0, 80)}...</p>
                        <div class="product-footer"><div class="product-price">$${p.price}</div></div>
                    </div></div>`;
                count++;
            }
        }

        const section = document.getElementById('latest-opportunities');
        if (count === 0) { if (section) section.style.display = 'none'; }
        else { container.innerHTML = html; }
    } catch (error) {
        console.error("Latest Opps Error:", error);
    }
}

async function loadAllOpportunities() {
    const container = document.getElementById('all-opportunities-grid');
    if (!container) return;
    container.innerHTML = '<div class="loading-spinner"><i class="fas fa-spinner fa-spin"></i> Loading...</div>';

    try {
        const snapshot = await db.collection('products').orderBy('createdAt', 'desc').limit(50).get();
        let html = '';
        snapshot.forEach(doc => {
            const p = doc.data();
            if (p.status === 'active') {
                const img = p.imageUrl || 'https://via.placeholder.com/400x300?text=Wassl';
                html += `<div class="product-card">
                    <div class="product-image" style="height:200px"><img src="${img}" alt="${p.title}" style="width:100%;height:100%;object-fit:cover"></div>
                    <div class="product-content">
                        <div class="product-header"><h3 class="product-title">${p.title}</h3><span class="product-category">${getCategoryName(p.category)}</span></div>
                        <p class="product-description">${p.description}</p>
                        <div class="product-footer">
                            <div class="product-price">$${p.price}</div>
                            <button class="auth-btn secondary" onclick="showContactModal('${p.title}')" style="font-size:.8rem;padding:.3rem .8rem">${currentLang === 'ar' ? 'تواصل معنا' : 'Contact Us'}</button>
                        </div>
                    </div></div>`;
            }
        });
        container.innerHTML = html || `<p>${currentLang === 'ar' ? 'لا توجد عروض نشطة' : 'No active listings'}</p>`;
    } catch (error) {
        container.innerHTML = `<p class="error-text">Error: ${error.message}</p>`;
    }
}

async function loadServicePosts(category, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '<div class="loading-spinner"><i class="fas fa-spinner fa-spin"></i> Loading...</div>';

    try {
        const snapshot = await db.collection('products').where('category', '==', category).orderBy('createdAt', 'desc').limit(20).get();
        let html = `<div style="display:flex;justify-content:space-between;align-items:flex-end;margin-top:3rem;margin-bottom:1.5rem">
            <h3 class="section-title" style="font-size:1.5rem;margin-bottom:.5rem">Latest ${category} Opportunities</h3>
            <button onclick="navigateTo('opportunities')" class="auth-btn secondary" style="border-radius:30px;padding:.4rem 1.2rem;font-size:.9rem">See All <i class="fas fa-arrow-right"></i></button>
        </div><div class="products-grid" style="grid-template-columns:repeat(auto-fit,minmax(280px,1fr))">`;

        let count = 0;
        snapshot.forEach(doc => {
            if (count >= 4) return;
            const p = doc.data();
            if (p.status !== 'active') return;
            count++;
            const timeAgo = formatTimeAgo(p.createdAt ? p.createdAt.toDate() : new Date());
            html += `<div class="product-card">
                <div class="product-image"><img src="${p.imageUrl || 'https://via.placeholder.com/300'}" alt="${p.title}"></div>
                <div class="product-content">
                    <div class="product-header"><h3 class="product-title">${p.title}</h3></div>
                    <span class="product-category">${getCategoryName(p.category)}</span>
                    <p class="product-description">${p.description ? p.description.substring(0, 80) + '...' : ''}</p>
                    <div class="product-footer">
                        <div class="product-price">${p.price ? '$' + p.price : (currentLang === 'ar' ? 'تواصل معنا' : 'Contact us')}</div>
                        <small style="color:var(--text-light)">${timeAgo}</small>
                    </div>
                </div></div>`;
        });

        html += '</div>';
        container.innerHTML = count === 0 ? '' : html;
    } catch (error) {
        console.error(`Error loading posts for ${category}:`, error);
        container.innerHTML = '';
    }
}

// ============================================
// ADMIN FUNCTIONS
// ============================================
async function loadAdminDashboard() {
    if (!currentUser || userRole !== 'admin') { alert("ACCESS DENIED"); navigateTo('home'); return; }
    loadPendingApprovals();
    loadAllPostsAdmin('all');
    loadActiveBusinesses();
}

async function loadPendingApprovals() {
    const container = document.getElementById('admin-pending-list');
    if (!container) return;
    container.innerHTML = '<div class="loading-spinner"><i class="fas fa-spinner fa-spin"></i> Loading...</div>';

    try {
        const snapshot = await db.collection('users').where('role', '==', 'business').where('isApproved', '==', false).get();
        if (snapshot.empty) {
            container.innerHTML = `<div class="empty-state"><i class="fas fa-check-circle" style="color:#10b981"></i><h3>All Caught Up</h3><p>No new business requests.</p></div>`;
            return;
        }

        let html = '';
        snapshot.forEach(doc => {
            const user = doc.data();
            const date = user.createdAt ? new Date(user.createdAt.toDate()).toLocaleDateString() : 'Just now';
            html += `<div class="product-card"><div class="product-content">
                <div class="product-header"><h3 class="product-title">${user.name || 'Unknown'}</h3>
                <span class="product-category" style="background:var(--text-light);color:white">PENDING</span></div>
                <p class="product-description"><strong>Email:</strong> ${user.email}<br><strong>Applied:</strong> ${date}</p>
                <div class="product-footer"><div class="product-actions" style="width:100%;display:flex;gap:10px">
                    <button onclick="adminAction('${doc.id}','approve')" class="auth-btn" style="flex:1;font-size:.9rem"><i class="fas fa-check"></i> Approve</button>
                    <button onclick="adminAction('${doc.id}','reject')" class="auth-btn secondary" style="flex:1;font-size:.9rem;border-color:#ef4444;color:#ef4444"><i class="fas fa-times"></i> Reject</button>
                </div></div></div></div>`;
        });
        container.innerHTML = html;
    } catch (error) { container.innerHTML = `<p class="error-text">Error: ${error.message}</p>`; }
}

async function loadActiveBusinesses() {
    const container = document.getElementById('admin-active-list');
    if (!container) return;
    container.innerHTML = '<div class="loading-spinner"><i class="fas fa-spinner fa-spin"></i> Loading...</div>';

    try {
        const snapshot = await db.collection('users').where('role', '==', 'business').where('isApproved', '==', true).get();
        if (snapshot.empty) { container.innerHTML = '<div class="empty-state"><p>No active business partners.</p></div>'; return; }

        let html = '';
        snapshot.forEach(doc => {
            const user = doc.data();
            html += `<div class="product-card"><div class="product-content">
                <div class="product-header"><h3 class="product-title">${user.name}</h3>
                <span class="product-category" style="background:var(--accent);color:white">BUSINESS</span></div>
                <p class="product-description">${user.email}<br><small>ID: ${doc.id}</small></p>
                <div class="product-footer">
                    <button onclick="adminAction('${doc.id}','suspend')" class="delete-btn" style="width:100%"><i class="fas fa-ban"></i> Suspend</button>
                </div></div></div>`;
        });
        container.innerHTML = html;
    } catch (error) { container.innerHTML = `<p class="error-text">${error.message}</p>`; }
}

async function loadAllPostsAdmin(filter = 'all') {
    const container = document.getElementById('admin-posts-feed');
    if (!container) return;
    container.innerHTML = '<div class="loading-spinner"><i class="fas fa-spinner fa-spin"></i> Loading...</div>';

    try {
        const snapshot = await db.collection('products').orderBy('createdAt', 'desc').limit(100).get();
        let html = '';
        snapshot.forEach(doc => {
            const p = doc.data();
            if (filter !== 'all' && p.status !== filter) return;
            const isHidden = p.status === 'hidden';
            html += `<div class="product-card" style="${isHidden ? 'opacity:.7;border:1px dashed #999' : ''}">
                <div class="product-content">
                    <div class="product-header"><h3 class="product-title">${p.title}</h3>
                    ${isHidden ? '<span class="product-category" style="background:#64748b">HIDDEN</span>' : '<span class="product-category" style="background:#10b981">ACTIVE</span>'}</div>
                    <p class="product-description">${p.description.substring(0, 100)}...</p>
                    <div class="product-footer"><div class="product-price">$${p.price}</div>
                    <div class="product-actions">
                        ${isHidden
                    ? `<button onclick="togglePostStatus('${doc.id}','active')" class="auth-btn" style="padding:5px 10px;font-size:.8rem"><i class="fas fa-eye"></i> Show</button>`
                    : `<button onclick="togglePostStatus('${doc.id}','hidden')" class="auth-btn secondary" style="padding:5px 10px;font-size:.8rem"><i class="fas fa-eye-slash"></i> Hide</button>`}
                        <button onclick="deleteProduct('${doc.id}')" class="delete-btn" style="padding:5px 10px;font-size:.8rem"><i class="fas fa-trash"></i></button>
                    </div></div>
                </div></div>`;
        });
        container.innerHTML = html || '<p>No items match filter.</p>';
    } catch (error) { container.innerHTML = `<p class="error-text">Error: ${error.message}</p>`; }
}

async function adminAction(userId, action) {
    const SUPER_ADMINS = ['wasslservices@gmail.com', 'wiilwaal713@gmail.com'];
    if (!confirm(`Are you sure you want to ${action} this user?`)) return;
    try {
        const userRef = db.collection('users').doc(userId);
        const doc = await userRef.get();
        if (doc.exists && SUPER_ADMINS.includes(doc.data().email)) { alert("Cannot modify Super Admin."); return; }

        if (action === 'approve') { await userRef.update({ isApproved: true }); showToast("User Approved", "success"); loadPendingApprovals(); }
        else if (action === 'reject') { await userRef.delete(); showToast("User Rejected", "info"); loadPendingApprovals(); }
        else if (action === 'suspend') { await userRef.update({ isApproved: false }); showToast("User Suspended", "warning"); loadActiveBusinesses(); }
    } catch (e) { alert("Action Failed: " + e.message); }
}

async function togglePostStatus(postId, newStatus) {
    try {
        await db.collection('products').doc(postId).update({ status: newStatus });
        showToast(`Product ${newStatus}`, "success");
        loadAllPostsAdmin('all');
    } catch (error) { alert("Update Failed: " + error.message); }
}

// ============================================
// CITIES & FORM UTILS
// ============================================
function populateCities() {
    document.querySelectorAll('.city-select').forEach(select => {
        const placeholder = select.firstElementChild;
        select.innerHTML = '';
        if (placeholder) select.appendChild(placeholder);
        turkeyCities.forEach(city => {
            const option = document.createElement('option');
            option.value = city;
            option.textContent = city;
            select.appendChild(option);
        });
    });
}

function toggleBusinessOther(selectElement) {
    const otherGroup = document.getElementById('business-other-group');
    if (selectElement.value === 'other') {
        otherGroup.style.display = 'block';
        otherGroup.querySelector('input').required = true;
    } else {
        otherGroup.style.display = 'none';
        otherGroup.querySelector('input').required = false;
    }
}

// ============================================
// GOOGLE SHEETS SUBMISSION
// ============================================
async function submitToGoogleSheets(formElement, formId) {
    const submitBtn = formElement.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = currentLang === 'en' ? 'Sending...' : 'جاري الإرسال...';

    const formData = new FormData(formElement);
    const params = new URLSearchParams();
    let minPrice = null, maxPrice = null;

    formData.forEach((value, key) => {
        if (key === 'budget-min') minPrice = value;
        else if (key === 'budget-max') maxPrice = value;
        else params.append(key, value);
    });

    if (minPrice && maxPrice) params.append('budget', `${minPrice} - ${maxPrice} USD`);
    params.append('formSource', formId);

    try {
        await fetch(GOOGLE_SCRIPT_URL, { method: 'POST', body: params, mode: 'no-cors', headers: { 'Content-Type': 'application/x-www-form-urlencoded' } });

        if (formId === 'appointmentForm') {
            document.getElementById('successMessage').style.display = 'block';
            setTimeout(() => { document.getElementById('successMessage').style.display = 'none'; }, 6000);
        } else {
            alert(currentLang === 'en' ? 'Thank you! Your request was received.' : 'شكراً لك! تم استلام طلبك بنجاح.');
        }
        formElement.reset();
    } catch (error) {
        alert(currentLang === 'en' ? 'Connection failed.' : 'فشل الاتصال.');
    } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
    }
}

function showContactModal(productTitle) {
    navigateTo('home#appointments');
    setTimeout(() => {
        const messageBox = document.getElementById('message');
        if (messageBox) {
            messageBox.value = `I am interested in: ${productTitle}. Please contact me.`;
            messageBox.focus();
        }
    }, 500);
}

// ============================================
// EVENT LISTENERS
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    init();

    // Forms
    const allForms = ['appointmentForm', 'realEstateForm', 'tourismForm', 'studentForm', 'medicalForm', 'businessForm', 'otherForm'];
    allForms.forEach(formId => {
        const form = document.getElementById(formId);
        if (form) form.addEventListener('submit', async (e) => { e.preventDefault(); await submitToGoogleSheets(form, formId); });
    });

    document.getElementById('loginForm')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        await signIn(document.getElementById('login-email').value, document.getElementById('login-password').value);
    });

    document.getElementById('registerForm')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const firstName = document.querySelector('#registerForm [name="first-name"]')?.value || '';
        const lastName = document.querySelector('#registerForm [name="last-name"]')?.value || '';
        const name = `${firstName} ${lastName}`.trim();
        await signUp(name, document.getElementById('register-email').value, document.getElementById('register-password').value, document.getElementById('register-role').value);
    });

    document.getElementById('addProductForm')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        await addProduct({
            title: document.getElementById('product-title').value,
            description: document.getElementById('product-description').value,
            price: parseFloat(document.getElementById('product-price').value),
            category: document.getElementById('product-category').value
        });
    });

    // Header scroll
    window.addEventListener('scroll', () => {
        document.getElementById('main-header').classList.toggle('scrolled', window.scrollY > 50);
    });

    // Popstate
    window.addEventListener('popstate', () => {
        const hash = window.location.hash.replace('#', '');
        if (hash) navigateTo(hash);
        else navigateTo('home');
    });
});

// Expose globals
window.loadAdminDashboard = loadAdminDashboard;
window.loadAllPostsAdmin = loadAllPostsAdmin;
window.adminAction = adminAction;
window.togglePostStatus = togglePostStatus;
window.loadActiveBusinesses = loadActiveBusinesses;
window.navigateTo = navigateTo;
window.MapsTo = navigateTo;
