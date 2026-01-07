import dotenv from "dotenv";
import mongoose from "mongoose";
import { Property } from "./src/models/property.js";

dotenv.config();

// Fallujah, Iraq coordinates: approximately 33.3489° N, 43.7839° E
const FALLUJAH_CENTER = { lat: 33.3489, lng: 43.7839 };

// Property types in Arabic
const PROPERTY_TYPES = ["residential", "commercial", "industrial", "land"];
const TRANSACTION_TYPES = ["sale", "rent"];

// Sample property names in Arabic (Fallujah area)
const PROPERTY_NAMES = [
    "فيلا الفرقان",
    "شقة الأندلس",
    "مبنى النور التجاري",
    "منزل الرشيد",
    "مجمع الزهراء السكني",
    "محل شارع بغداد",
    "بلازا الجمهورية",
    "منزل السلام العائلي",
    "فيلا الواحة الخضراء",
    "برج المجد",
    "شقة الفردوس",
    "بيت الكرامة",
    "مركز الشهداء التجاري",
    "مبنى القدس السكني",
    "فيلا النصر",
    "عقار ساحة التحرير",
    "عقار المنصور",
    "مجمع الجزيرة",
    "مبنى الرافدين",
    "مساحة البصرة التجارية"
];

const STREETS = [
    "شارع الفرقان",
    "طريق بغداد",
    "شارع الأندلس",
    "شارع الجمهورية",
    "شارع السلام",
    "شارع النور",
    "طريق الرشيد",
    "شارع الزهراء",
    "شارع المجد",
    "طريق الكرامة"
];

// Arabic descriptions for different property types
const DESCRIPTIONS = {
    residential: [
        "منزل جميل يقع في موقع مميز في الفلوجة. يتميز هذا العقار بتصميم عصري ووسائل راحة حديثة مع سهولة الوصول إلى المرافق المحلية والمواصلات.",
        "عقار سكني رائع في قلب الفلوجة. يوفر هذا المنزل مساحات واسعة وإطلالات جميلة مع قربه من المدارس والأسواق.",
        "شقة فاخرة في منطقة هادئة وآمنة. تتميز بتشطيبات عالية الجودة ومرافق متكاملة للعائلات.",
        "بيت عائلي واسع مع حديقة خاصة. موقع ممتاز بالقرب من جميع الخدمات الأساسية والمراكز التجارية."
    ],
    commercial: [
        "مساحة تجارية ممتازة في موقع استراتيجي. مثالية للمكاتب أو المحلات التجارية مع حركة مرور عالية.",
        "مبنى تجاري حديث في قلب المدينة. يوفر مساحات مرنة ومرافق متطورة للأعمال التجارية.",
        "محل تجاري في شارع رئيسي. موقع مثالي للاستثمار مع إمكانيات نمو كبيرة.",
        "مكتب تجاري فاخر مع تجهيزات كاملة. يقع في منطقة حيوية مع سهولة الوصول والمواقف."
    ],
    industrial: [
        "مساحة صناعية واسعة مع مرافق حديثة. مثالية للمصانع والمستودعات مع سهولة الوصول للطرق الرئيسية.",
        "مبنى صناعي متكامل مع مساحات تخزين كبيرة. يتميز بارتفاع سقف عالي وقدرة كهربائية صناعية.",
        "مستودع حديث في منطقة صناعية منظمة. يوفر مساحات واسعة ومرافق شحن وتفريغ.",
        "منشأة صناعية مجهزة بالكامل. موقع استراتيجي مع بنية تحتية ممتازة."
    ],
    land: [
        "أرض سكنية في موقع ممتاز. تضاريس مستوية مع توفر جميع المرافق والخدمات الأساسية.",
        "قطعة أرض استثمارية في منطقة نامية. مثالية للبناء السكني أو التجاري مع إمكانيات نمو عالية.",
        "أرض زراعية خصبة مع مصدر مياه. موقع هادئ ومناسب للمشاريع الزراعية أو السكنية.",
        "أرض تجارية على طريق رئيسي. فرصة استثمارية ممتازة مع تخطيط معتمد."
    ]
};

// Generate random coordinates around Fallujah
function getRandomCoordinates() {
    // Generate coordinates within ~5km radius of Fallujah center
    const latOffset = (Math.random() - 0.5) * 0.05; // ~5km
    const lngOffset = (Math.random() - 0.5) * 0.05;

    return {
        lat: FALLUJAH_CENTER.lat + latOffset,
        lng: FALLUJAH_CENTER.lng + lngOffset
    };
}

// Generate random property
function generateProperty(index) {
    const type = PROPERTY_TYPES[Math.floor(Math.random() * PROPERTY_TYPES.length)];
    const transactionType = TRANSACTION_TYPES[Math.floor(Math.random() * TRANSACTION_TYPES.length)];
    const position = getRandomCoordinates();

    // Price ranges based on transaction type
    const basePrice = transactionType === "sale"
        ? Math.floor(Math.random() * 200000) + 50000  // $50k - $250k
        : Math.floor(Math.random() * 1500) + 300;      // $300 - $1800/month

    const name = PROPERTY_NAMES[index % PROPERTY_NAMES.length];
    const street = STREETS[Math.floor(Math.random() * STREETS.length)];
    const number = Math.floor(Math.random() * 500) + 1;

    // Get random description based on type
    const descriptions = DESCRIPTIONS[type] || DESCRIPTIONS.residential;
    const description = descriptions[Math.floor(Math.random() * descriptions.length)];

    return {
        property_id: `PROP-${Date.now()}-${index}`,
        name: name,
        address: `${number} ${street}، الفلوجة، الأنبار، العراق`,
        description: description,
        type: type,
        transactionType: transactionType,
        position: position,
        price: basePrice,
        paymentFrequency: transactionType === "rent" ? ["monthly", "quarterly", "yearly"][Math.floor(Math.random() * 3)] : undefined,
        features: generateFeatures(type),
        currency: "USD",
        contactNumber: `+964 ${Math.floor(Math.random() * 900000000) + 100000000}`,
        contactEmail: `property${index}@fallujah-realestate.iq`,
        user_id: "seed_user_fallujah"
    };
}

// Generate features based on property type in Arabic
function generateFeatures(type) {
    const commonFeatures = ["موقف سيارات", "حراسة أمنية", "مياه", "كهرباء"];

    const typeSpecificFeatures = {
        residential: ["٣ غرف نوم", "٢ حمام", "حديقة", "شرفة", "مطبخ حديث", "تكييف مركزي"],
        commercial: ["مساحة مكتبية", "استقبال", "غرف اجتماعات", "إنترنت عالي السرعة", "مصعد"],
        industrial: ["مساحة مستودع", "منصة تحميل", "سقف عالي", "طاقة صناعية", "أمن على مدار الساعة"],
        land: ["تضاريس مستوية", "وصول للطريق", "مرافق متوفرة", "مخطط للتطوير", "موقع استراتيجي"]
    };

    return [...commonFeatures, ...(typeSpecificFeatures[type] || [])];
}

// Main seed function
async function seedDatabase() {
    try {
        console.log("الاتصال بقاعدة البيانات...");
        await mongoose.connect(process.env.DB_CONNECT, {
            useUnifiedTopology: true,
            useNewUrlParser: true,
        });

        console.log("تم الاتصال بقاعدة البيانات بنجاح!");

        // Delete existing seed data
        console.log("إزالة البيانات القديمة...");
        await Property.deleteMany({ user_id: "seed_user_fallujah" });

        // Generate 20 random properties
        console.log("إنشاء 20 عقار في الفلوجة...");
        const properties = [];
        for (let i = 0; i < 20; i++) {
            properties.push(generateProperty(i));
        }

        // Insert properties
        console.log("إدراج العقارات في قاعدة البيانات...");
        const result = await Property.insertMany(properties);

        console.log(`✅ تم إضافة ${result.length} عقار في الفلوجة، العراق بنجاح!`);
        console.log("\nأمثلة على العقارات:");
        result.slice(0, 3).forEach(prop => {
            console.log(`  - ${prop.name} (${prop.type}, ${prop.transactionType})`);
            console.log(`    الموقع: ${prop.position.lat.toFixed(4)}, ${prop.position.lng.toFixed(4)}`);
            console.log(`    السعر: $${prop.price} ${prop.currency}`);
        });

        process.exit(0);
    } catch (error) {
        console.error("❌ خطأ في إضافة البيانات:", error);
        process.exit(1);
    }
}

// Run the seed
seedDatabase();
