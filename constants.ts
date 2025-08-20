
import type { Language } from './types';

export const APP_NAME = "Digital Health Companion";

export const STRINGS: Record<Language, any> = {
  English: {
    // General
    appName: "Digital Health Companion",
    welcome: "Welcome",
    home: "Home",
    adherence: "Adherence",
    tracking: "Tracking",
    education: "Education",
    settings: "Settings",
    save: "Save",
    add: "Add",
    cancel: "Cancel",

    // Setup
    setupTitle: "Let's get you set up",
    yourName: "What is your name?",
    yourCondition: "What is your primary condition?",
    hypertension: "Hypertension (High Blood Pressure)",
    hiv: "HIV",
    getStarted: "Get Started",

    // Home Screen
    todaysMeds: "Today's Medications",
    noMedsToday: "No medications scheduled for today.",
    addFirstMed: "Add your first medication in Settings.",
    taken: "Taken",
    markAsTaken: "Mark as Taken",
    allDosesTaken: "All doses taken for today",
    nextDose: "Next dose",
    daysLeft: "days left",


    // Adherence Screen
    adherenceHistory: "Adherence History",
    
    // Tracking Screen
    bpReadings: "Blood Pressure Readings",
    addReading: "Add New BP Reading",
    systolic: "Systolic (SYS)",
    diastolic: "Diastolic (DIA)",
    notesOptional: "Notes (optional)",
    noReadings: "No blood pressure readings yet.",
    
    // Education Screen
    htnTitle: "Understanding Hypertension (HTN)",
    htnContent: "Hypertension often has no symptoms. It's vital to take your medication every day, even when you feel well, to prevent serious issues like stroke or heart attack. Some medicines have side effects; talk to your doctor if you are concerned.",
    hivTitle: "Living with HIV",
    hivContent: "Taking your HIV medication consistently every day (adherence) is the key to keeping your viral load low (undetectable) and staying healthy. Missing doses allows the virus to multiply. Always take your medicine as prescribed.",
    utiTitle: "Urinary Tract Infections (UTIs)",
    utiContent: "Finish your full course of antibiotics, even if you feel better. Stopping early can lead to the infection returning and can contribute to antibiotic resistance, making future infections harder to treat.",

    // Settings Screen
    language: "Language",
    medications: "Medications",
    addMedication: "Add Medication",
    medName: "Medication Name",
    dosage: "Dosage (e.g., 50mg)",
    frequency: "Frequency",
    daily: "Once a day",
    twiceDaily: "Twice a day",
    thriceDaily: "Three times a day",
    fourTimesDaily: "Four times a day",
    reminderTime: "Reminder Time",
    firstTime: "1st Time",
    secondTime: "2nd Time",
    thirdTime: "3rd Time",
    fourthTime: "4th Time",
    startDate: "Start Date",
    durationInDays: "Duration (in days)",
    privacyPolicy: "Privacy Policy",
    privacyContent: "Your data is stored only on this device. It is not sent to any server. We respect your privacy."
  },
  Swahili: {
    // General
    appName: "Msaidizi wa Afya Kidijitali",
    welcome: "Karibu",
    home: "Nyumbani",
    adherence: "Ufuasi",
    tracking: "Ufuatiliaji",
    education: "Elimu",
    settings: "Mipangilio",
    save: "Hifadhi",
    add: "Ongeza",
    cancel: "Ghairi",

    // Setup
    setupTitle: "Tukusanidishe",
    yourName: "Jina lako ni nani?",
    yourCondition: "Hali yako kuu ni ipi?",
    hypertension: "Shinikizo la Juu la Damu (HTN)",
    hiv: "VVU",
    getStarted: "Anza",

    // Home Screen
    todaysMeds: "Dawa za Leo",
    noMedsToday: "Hakuna dawa zilizopangwa kwa leo.",
    addFirstMed: "Ongeza dawa yako ya kwanza kwenye Mipangilio.",
    taken: "Imechukuliwa",
    markAsTaken: "Weka alama kuwa imechukuliwa",
    allDosesTaken: "Dozi zote zimechukuliwa kwa leo",
    nextDose: "Dozi inayofuata",
    daysLeft: "siku zilizobaki",

    // Adherence Screen
    adherenceHistory: "Historia ya Ufuasi",
    
    // Tracking Screen
    bpReadings: "Vipimo vya Shinikizo la Damu",
    addReading: "Ongeza Kipimo Kipya cha BP",
    systolic: "Systolic (SYS)",
    diastolic: "Diastolic (DIA)",
    notesOptional: "Maelezo (si lazima)",
    noReadings: "Hakuna vipimo vya shinikizo la damu bado.",

    // Education Screen
    htnTitle: "Kuelewa Shinikizo la Juu la Damu (HTN)",
    hivContent: "Kunywa dawa zako za VVU kila siku bila kukosa (ufuasi) ndiyo ufunguo wa kuweka kiwango chako cha virusi chini (kisichopimika) na kubaki na afya. Kukosa dozi kunaruhusu virusi kuzaliana. Daima kunywa dawa zako kama ulivyoelekezwa.",
    utiTitle: "Maambukizi ya Njia ya Mkojo (UTIs)",
    utiContent: "Maliza dozi yako kamili ya antibiotiki, hata kama unajisikia vizuri. Kuacha mapema kunaweza kusababisha maambukizi kurudi na kunaweza kuchangia usugu wa antibiotiki, na kufanya maambukizi ya baadaye kuwa magumu kutibu.",

    // Settings Screen
    language: "Lugha",
    medications: "Dawa",
    addMedication: "Ongeza Dawa",
    medName: "Jina la Dawa",
    dosage: "Kipimo (k.m., 50mg)",
    frequency: "Mara kwa siku",
    daily: "Mara moja kwa siku",
    twiceDaily: "Mara mbili kwa siku",
    thriceDaily: "Mara tatu kwa siku",
    fourTimesDaily: "Mara nne kwa siku",
    reminderTime: "Muda wa Kikumbusho",
    firstTime: "Muda wa 1",
    secondTime: "Muda wa 2",
    thirdTime: "Muda wa 3",
    fourthTime: "Muda wa 4",
    startDate: "Tarehe ya Kuanza",
    durationInDays: "Muda (kwa siku)",
    privacyPolicy: "Sera ya Faragha",
    privacyContent: "Data yako imehifadhiwa kwenye kifaa hiki pekee. Haitumwi kwenye seva yoyote. Tunaheshimu faragha yako."
  }
};