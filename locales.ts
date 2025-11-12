import React from 'react';

export const translations = {
  en: {
    // Header & Nav
    home: 'Home',
    deals: 'Deals',
    myBookings: 'My Bookings',
    dashboard: 'Dashboard',
    profile: 'Profile',
    logout: 'Logout',
    login: 'Login',
    signUp: 'Sign Up',
    
    // Hero Section
    heroTitle: 'Find Your Perfect Stay',
    heroSubtitle: 'Book from thousands of hotels worldwide.',

    // Search Bar
    destination: 'Destination',
    destinationPlaceholder: 'e.g. Paris, New York',
    checkIn: 'Check-in',
    checkOut: 'Check-out',
    guests: 'Guests',
    search: 'Search',
    
    // Hotel Card & Details
    night: 'night',
    amenities: 'Amenities',
    availableRooms: 'Available Rooms',
    upToGuests: 'Up to {count} guests',
    bookNow: 'Book Now',
    unavailable: 'Unavailable',
    
    // Booking Modal
    confirmBookingTitle: 'Confirm Your Booking',
    guestInfo: 'Guest Information',
    fullName: 'Full Name',
    nationalId: 'National ID',
    phoneNumber: 'Phone Number',
    country: 'Country',
    adults: 'Adults',
    totalStay: 'Total Stay',
    nights: 'Nights',
    taxesAndFees: 'Taxes and fees included',
    confirmAndBook: 'Confirm and Book',
    errorFillAllGuestDetails: 'Please fill in all guest details.',
    errorSelectDates: 'Please select both check-in and check-out dates.',
    errorCheckoutAfterCheckin: 'Check-out date must be after check-in date.',
    
    // Booking Confirmation
    bookingConfirmedTitle: 'Booking Confirmed!',
    bookingConfirmedSubtitle: "Your room is booked. We're redirecting you to your bookings page shortly.",
    viewMyBookings: 'View My Bookings',
    
    // My Bookings Page
    backToHotels: 'Back to Hotels',
    totalPrice: 'Total Price',
    noBookingsYet: 'No Bookings Yet',
    noBookingsSubtitle: 'Your booked trips will appear here. Let\'s find your next adventure!',
    startBooking: 'Start Booking',
    
    // Admin Dashboard
    adminDashboardTitle: 'Admin Dashboard',
    addNewHotel: 'Add New Hotel',
    viewAllHotels: 'View All Hotels',
    totalBookings: 'Total Bookings',
    totalRevenue: 'Total Revenue',
    totalGuests: 'Total Guests',
    allReservations: 'All Reservations',
    guest: 'Guest',
    hotel: 'Hotel',
    dates: 'Dates',
    total: 'Total',
    noReservationsYet: 'No reservations have been made yet.',
    manageTeam: 'Manage Team',
    
    // Auth Modal
    welcomeBack: 'Welcome Back',
    createAccount: 'Create an Account',
    signInToContinue: 'Sign in to continue your journey.',
    joinToFindStay: 'Join us to find your perfect stay.',
    fullNamePlaceholder: 'John Doe',
    emailAddress: 'Email Address',
    emailPlaceholder: 'you@example.com (try superadmin@bookify.com)',
    password: 'Password',
    dontHaveAccount: "Don't have an account?",
    alreadyHaveAccount: 'Already have an account?',
    errorEnterFullName: 'Please enter your full name.',
    errorEnterEmailPassword: 'Please enter both email and password.',

    // Profile Modal
    editProfile: 'Edit Profile',
    changePassword: 'Change Password',
    cancel: 'Cancel',
    saveChanges: 'Save Changes',
    currentPassword: 'Current Password',
    newPassword: 'New Password',
    confirmNewPassword: 'Confirm New Password',
    updatePassword: 'Update Password',
    administrator: 'Administrator',
    profileUpdatedSuccess: 'Profile updated successfully!',
    errorPasswordsDoNotMatch: 'New passwords do not match.',
    errorPasswordCannotBeEmpty: 'New password cannot be empty.',
    passwordChangedSuccess: 'Password changed successfully! (Simulation)',

    // Deals Page
    dealsTitle: 'Special Deals & Offers',
    backToAllHotels: 'Back to All Hotels',
    
    // Add/Edit Hotel Modal
    addHotelDetails: 'Add Hotel Details',
    editHotelDetails: 'Edit Hotel Details',
    hotelImages: 'Hotel Images',
    uploadFiles: 'Upload files',
    orDragAndDrop: 'or drag and drop',
    hotelName: 'Hotel Name',
    location: 'Location',
    description: 'Description',
    ratingLabel: 'Rating (1-5)',
    startingPriceLabel: 'Starting Price ($)',
    amenitiesLabel: 'Amenities (comma-separated)',
    rooms: 'Rooms',
    roomType: 'Room Type',
    roomTypePlaceholder: 'e.g. Deluxe Suite',
    priceLabel: 'Price ($)',
    capacity: 'Capacity',
    descriptionAIPowered: 'Description (AI-Powered)',
    descriptionPlaceholder: 'Click generate or write your own...',
    addAnotherRoom: 'Add Another Room',
    addHotelToSystem: 'Add Hotel to System',
    available: 'Available',
    errorSetRoomTypeAndPrice: 'Please set a valid Room Type and Price before generating a description.',
    errorFailedToGenerateDescription: 'Failed to generate description. Please try again.',
    errorFillHotelFieldsAndUploadImage: 'Please fill in all hotel fields and upload at least one image.',
    errorFillRoomFields: 'Please ensure all rooms have a valid type, price, and capacity.',

    // Chatbot
    aiTravelAssistant: 'AI Travel Assistant',
    askAboutHotels: 'Ask about hotels...',
    chatbotWelcome: "Hello! I'm your AI travel assistant. How can I help you find the perfect hotel today? You can ask me about locations, ratings, or specific hotel features.",
    chatbotError: "Sorry, I'm having trouble connecting right now.",

    // Footer
    footerRights: 'All rights reserved.',
    termsOfService: 'Terms of Service',
    privacyPolicy: 'Privacy Policy',
    contactUs: 'Contact Us',
    aboutUs: 'About Us',

    // About Us Page
    aboutUsTitle: 'Meet Our Team',
    aboutUsSubtitle: 'The talented students behind the Bookify project.',
    universityId: 'University ID',
    aboutUsEmptyTitle: 'No Team Members Added Yet',
    aboutUsEmptySubtitle: 'Team information can be added by an administrator from the dashboard.',

    // Manage Team Modal
    manageTeamTitle: 'Manage Team Members',
    updateTeamMemberInfo: 'Update team member information and profile picture.',
    saveTeamChanges: 'Save Team Changes',
  },
  ar: {
    // Header & Nav
    home: 'الرئيسية',
    deals: 'العروض',
    myBookings: 'حجوزاتي',
    dashboard: 'لوحة التحكم',
    profile: 'الملف الشخصي',
    logout: 'تسجيل الخروج',
    login: 'تسجيل الدخول',
    signUp: 'إنشاء حساب',
    
    // Hero Section
    heroTitle: 'ابحث عن إقامتك المثالية',
    heroSubtitle: 'احجز من بين آلاف الفنادق حول العالم.',
    
    // Search Bar
    destination: 'الوجهة',
    destinationPlaceholder: 'مثال: باريس، نيويورك',
    checkIn: 'تسجيل الوصول',
    checkOut: 'تسجيل المغادرة',
    guests: 'الضيوف',
    search: 'بحث',
    
    // Hotel Card & Details
    night: 'ليلة',
    amenities: 'وسائل الراحة',
    availableRooms: 'الغرف المتاحة',
    upToGuests: 'حتى {count} ضيوف',
    bookNow: 'احجز الآن',
    unavailable: 'غير متاح',
    
    // Booking Modal
    confirmBookingTitle: 'تأكيد حجزك',
    guestInfo: 'معلومات الضيف',
    fullName: 'الاسم الكامل',
    nationalId: 'الرقم القومي',
    phoneNumber: 'رقم الهاتف',
    country: 'الدولة',
    adults: 'بالغين',
    totalStay: 'مدة الإقامة',
    nights: 'ليالٍ',
    taxesAndFees: 'شامل الضرائب والرسوم',
    confirmAndBook: 'تأكيد الحجز',
    errorFillAllGuestDetails: 'يرجى ملء جميع بيانات الضيف.',
    errorSelectDates: 'يرجى اختيار تاريخي الوصول والمغادرة.',
    errorCheckoutAfterCheckin: 'يجب أن يكون تاريخ المغادرة بعد تاريخ الوصول.',
    
    // Booking Confirmation
    bookingConfirmedTitle: 'تم تأكيد الحجز!',
    bookingConfirmedSubtitle: 'تم حجز غرفتك. سيتم توجيهك إلى صفحة حجوزاتك قريباً.',
    viewMyBookings: 'عرض حجوزاتي',
    
    // My Bookings Page
    backToHotels: 'العودة إلى الفنادق',
    totalPrice: 'السعر الإجمالي',
    noBookingsYet: 'لا توجد حجوزات بعد',
    noBookingsSubtitle: 'ستظهر رحلاتك المحجوزة هنا. هيا نجد مغامرتك التالية!',
    startBooking: 'ابدأ الحجز',
    
    // Admin Dashboard
    adminDashboardTitle: 'لوحة تحكم المسؤول',
    addNewHotel: 'إضافة فندق جديد',
    viewAllHotels: 'عرض كل الفنادق',
    totalBookings: 'إجمالي الحجوزات',
    totalRevenue: 'إجمالي الإيرادات',
    totalGuests: 'إجمالي الضيوف',
    allReservations: 'جميع الحجوزات',
    guest: 'الضيف',
    hotel: 'الفندق',
    dates: 'التواريخ',
    total: 'الإجمالي',
    noReservationsYet: 'لم يتم إجراء أي حجوزات بعد.',
    manageTeam: 'إدارة الفريق',

    // Auth Modal
    welcomeBack: 'مرحباً بعودتك',
    createAccount: 'إنشاء حساب',
    signInToContinue: 'سجل الدخول لمتابعة رحلتك.',
    joinToFindStay: 'انضم إلينا للعثور على إقامتك المثالية.',
    fullNamePlaceholder: 'جون دو',
    emailAddress: 'البريد الإلكتروني',
    emailPlaceholder: 'you@example.com (جرب superadmin@bookify.com)',
    password: 'كلمة المرور',
    dontHaveAccount: 'ليس لديك حساب؟',
    alreadyHaveAccount: 'هل لديك حساب بالفعل؟',
    errorEnterFullName: 'الرجاء إدخال اسمك الكامل.',
    errorEnterEmailPassword: 'الرجاء إدخال البريد الإلكتروني وكلمة المرور.',
    
    // Profile Modal
    editProfile: 'تعديل الملف الشخصي',
    changePassword: 'تغيير كلمة المرور',
    cancel: 'إلغاء',
    saveChanges: 'حفظ التغييرات',
    currentPassword: 'كلمة المرور الحالية',
    newPassword: 'كلمة المرور الجديدة',
    confirmNewPassword: 'تأكيد كلمة المرور الجديدة',
    updatePassword: 'تحديث كلمة المرور',
    administrator: 'مسؤول',
    profileUpdatedSuccess: 'تم تحديث الملف الشخصي بنجاح!',
    errorPasswordsDoNotMatch: 'كلمتا المرور الجديدتان غير متطابقتين.',
    errorPasswordCannotBeEmpty: 'كلمة المرور الجديدة لا يمكن أن تكون فارغة.',
    passwordChangedSuccess: 'تم تغيير كلمة المرور بنجاح! (محاكاة)',
    
    // Deals Page
    dealsTitle: 'عروض وصفقات خاصة',
    backToAllHotels: 'العودة إلى كل الفنادق',
    
    // Add/Edit Hotel Modal
    addHotelDetails: 'إضافة تفاصيل فندق',
    editHotelDetails: 'تعديل تفاصيل فندق',
    hotelImages: 'صور الفندق',
    uploadFiles: 'رفع ملفات',
    orDragAndDrop: 'أو السحب والإفلات',
    hotelName: 'اسم الفندق',
    location: 'الموقع',
    description: 'الوصف',
    ratingLabel: 'التقييم (1-5)',
    startingPriceLabel: 'السعر المبدئي ($)',
    amenitiesLabel: 'وسائل الراحة (مفصولة بفاصلة)',
    rooms: 'الغرف',
    roomType: 'نوع الغرفة',
    roomTypePlaceholder: 'مثال: جناح ديلوكس',
    priceLabel: 'السعر ($)',
    capacity: 'السعة',
    descriptionAIPowered: 'الوصف (مدعوم بالذكاء الاصطناعي)',
    descriptionPlaceholder: 'انقر على "إنشاء" أو اكتب بنفسك...',
    addAnotherRoom: 'إضافة غرفة أخرى',
    addHotelToSystem: 'إضافة الفندق إلى النظام',
    available: 'متاح',
    errorSetRoomTypeAndPrice: 'يرجى تحديد نوع الغرفة وسعرها قبل إنشاء الوصف.',
    errorFailedToGenerateDescription: 'فشل إنشاء الوصف. يرجى المحاولة مرة أخرى.',
    errorFillHotelFieldsAndUploadImage: 'يرجى ملء جميع حقول الفندق وتحميل صورة واحدة على الأقل.',
    errorFillRoomFields: 'يرجى التأكد من أن جميع الغرف لها نوع وسعر وسعة صالحة.',

    // Chatbot
    aiTravelAssistant: 'مساعد السفر الذكي',
    askAboutHotels: 'اسأل عن الفنادق...',
    chatbotWelcome: "مرحباً! أنا مساعد السفر الذكي الخاص بك. كيف يمكنني مساعدتك في العثور على الفندق المثالي اليوم؟ يمكنك سؤالي عن المواقع، التقييمات، أو مميزات فندق معين.",
    chatbotError: 'عذراً، أواجه مشكلة في الاتصال الآن.',
    
    // Footer
    footerRights: 'كل الحقوق محفوظة.',
    termsOfService: 'شروط الخدمة',
    privacyPolicy: 'سياسة الخصوصية',
    contactUs: 'اتصل بنا',
    aboutUs: 'من نحن',

    // About Us Page
    aboutUsTitle: 'تعرف على فريقنا',
    aboutUsSubtitle: 'الطلاب الموهوبون وراء مشروع Bookify.',
    universityId: 'الرقم الجامعي',
    aboutUsEmptyTitle: 'لم تتم إضافة أعضاء الفريق بعد',
    aboutUsEmptySubtitle: 'يمكن للمسؤول إضافة معلومات الفريق من لوحة التحكم.',

    // Manage Team Modal
    manageTeamTitle: 'إدارة أعضاء الفريق',
    updateTeamMemberInfo: 'تحديث معلومات وصورة عضو الفريق.',
    saveTeamChanges: 'حفظ التغييرات',
  },
};

type TranslationKey = keyof typeof translations.en;

export const LanguageContext = React.createContext({
  language: 'en',
  toggleLanguage: () => {},
  t: (key: TranslationKey, options?: { [key: string]: string | number }) => {
    let text = translations.en[key];
    if (options) {
      Object.keys(options).forEach(k => {
        text = text.replace(`{${k}}`, String(options[k]));
      });
    }
    return text;
  },
});

export const getTranslation = (lang: string, key: TranslationKey, options?: { [key: string]: string | number }) => {
  let text = lang === 'ar' ? translations.ar[key] : translations.en[key];
  if (options) {
      Object.keys(options).forEach(k => {
        text = text.replace(`{${k}}`, String(options[k]));
      });
    }
  return text;
};