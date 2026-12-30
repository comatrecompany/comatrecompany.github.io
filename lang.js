/* Comatre — زرار عربي / إنجليزي + قاموس ترجمة المحتوى
   الاستخدام: <script src="lang.js"></script> في آخر الصفحة. بيضيف زرار جنب اللوجو ويحوّل كل نص معروف في القاموس. */
(function () {
  var DICT = {
 /* بوكس المحاضرة التعريفية (صفحة التدريب) */
 "محاضرة تعريفية مجانية": "Free intro lecture",
 "شوف كورس تحليل البيانات قبل ما تحجز": "See the Data Analysis course before you book",
 "محاضرة تعريفية 30 دقيقة بتشرح الكورس بيغطي إيه، ومفتوحة للكل من غير تسجيل دخول.": "A 30-minute intro lecture on what the course covers, open to everyone with no login.",
 "اتفرج على المحاضرة التعريفية": "Watch the intro lecture",
 "الأكاديمية": "Academy",
 "فرد": "Individual",
 "ج.م": "EGP",
 "شهر": "month",
 "أداة": "Tool",
 "مميز": "Featured",
 "موظف": "Employee",
 "خدمي": "Services",
 "أخرى": "Other",
 "الكل": "All",
 "غيره": "Other",
 "جنيه": "EGP",
 "اختر": "Select",
 "شركة": "Company",
 "مالية": "Financial",
 "حسابي": "My account",
 "أفراد": "Individuals",
 "غذائي": "Food & beverage",
 "إلغاء": "Cancel",
 "شركات": "Companies",
 "صناعي": "Industrial",
 "صيدلي": "Pharmacist",
 "تجاري": "Commercial",
 "متابعة": "Follow-up",
 "من نحن": "About us",
 "قريبًا": "Coming soon",
 "إدارية": "Administrative",
 "السن *": "Age *",
 "← رجوع": "← Back",
 "تعليمي": "Education",
 "مدربونا": "Our trainers",
 "تشغيلية": "Operational",
 "خدماتنا": "Our services",
 "عملاؤنا": "Our clients",
 "التسويق": "Marketing",
 "التدريب": "Training",
 "تسويقية": "Marketing",
 "التفاصيل": "Details",
 "الكورس *": "Course *",
 "الابتكار": "Innovation",
 "التعيينات": "Recruitment",
 "طلب خدمة:": "Service request:",
 "🏢 للشركات": "🏢 For companies",
 "· ▶ فيديو": "· ▶ Video",
 "طبي / صحي": "Medical / healthcare",
 "محاسب عام": "General accountant",
 "سجّل الآن": "Register now",
 "🎓 التدريب": "🎓 Training",
 "اطلب خدمة": "Request a service",
 "📣 التسويق": "📣 Marketing",
 "احجز جلسة": "Book a session",
 "مدير مالي": "Finance manager",
 "الخصوصية:": "Privacy:",
 "👤 للأفراد": "👤 For individuals",
 "مندوب بيع": "Sales representative",
 "محمد عليان": "Mohamed Aliayan",
 "مدير تسويق": "Marketing manager",
 "تواصل معنا": "Contact us",
 "صانع محتوى": "Content creator",
 "الاستشارات": "Consultation",
 "تحويل بنكي": "Bank transfer",
 "اختر الوقت": "Choose a time",
 "براءة نبيل": "Baraa Nabil",
 "مدير إداري": "Administrative manager",
 "مندوب تسويق": "Marketing representative",
 "مشرف حسابات": "Accounts supervisor",
 "روابط سريعة": "Quick links",
 "موارد بشرية": "Human resources",
 "(مرة واحدة)": "(one-off)",
 "مؤسسة / جهة": "Institution / entity",
 "د. رشا فهمي": "Dr. Rasha Fahmy",
 "إرسال الطلب": "Send request",
 "اطلب الخدمة": "Request the service",
 "مدير حسابات": "Accounts manager",
 "مدير مبيعات": "Sales manager",
 "مدير تنفيذي": "Executive director",
 "اختر الكورس": "Choose a course",
 "مصمم جرافيك": "Graphic designer",
 "حاسبة تكلفة": "Cost calculator",
 "د. رشا شوقي": "Dr. Rasha Shawky",
 "💡 الاستشارات": "💡 Consultation",
 "احسب التكلفة": "Calculate",
 "د. محمد حنفي": "Dr. Mohamed Hanafy",
 "رقم الهاتف *": "Phone number *",
 "شركاؤك للنمو": "Your partners in growth",
 "نوع الطالب *": "Requester type *",
 "شهور التدريب": "Training months",
 "افتح الحاسبة": "Open the calculator",
 "اختر الوظيفة": "Choose the job",
 "تسجيل الدخول": "Log in",
 "د. لميس فايز": "Dr. Lamis Fayez",
 "د. عمرو سمير": "Dr. Amr Samir",
 "د. محمد يوسف": "Dr. Mohamed Youssef",
 "محاسب تكاليف": "Cost accountant",
 "عصرًا (2 - 4)": "Afternoon (2 - 4)",
 "نوع التسجيل *": "Registration type *",
 "إدارة الصفحات": "Page management",
 "مساءً (6 - 8)": "Evening (6 - 8)",
 "د. محمد غنايم": "Dr. Mohamed Ghonaim",
 "د. أحمد مختار": "Dr. Ahmed Mokhtar",
 "د. براءة نبيل": "Dr. Baraa Nabil",
 "اختر المستشار": "Choose the consultant",
 "سياحي / مطاعم": "Tourism / restaurants",
 "بوستات ومحتوى": "Posts and content",
 "التوظيف الغلط": "The wrong hire",
 "🧑‍💼 التعيينات": "🧑‍💼 Recruitment",
 "المرتب الشهري": "Monthly salary",
 "🔒 لوحة المدير": "🔒 Manager dashboard",
 "اليوم المفضل *": "Preferred day *",
 "د. محمد طنطاوي": "Dr. Mohamed Tantawy",
 "استكشف خدماتنا": "Explore our services",
 "📝 سجّل في كورس": "📝 Enrol in a course",
 "أي مستشار متاح": "Any available consultant",
 "الوصول العالمي": "Global reach",
 "(بعد الخصومات)": "(after deductions)",
 "المسمى الوظيفي": "Job title",
 "مصاريف التوظيف": "Hiring costs",
 "نقدًا في المقر": "Cash at our office",
 "الوقت المفضل *": "Preferred time *",
 "سكرتير استقبال": "Receptionist",
 "ظهرًا (12 - 2)": "Midday (12 - 2)",
 "استشارات أعمال": "Business consulting",
 "تقني / برمجيات": "Technology / software",
 "سأتفق مع الفريق": "I'll agree with the team",
 "محفظة إلكترونية": "E-wallet",
 "اطلب خدمتك الآن": "Request your service now",
 "إرسال طلب الحجز": "Send booking request",
 "الاسم بالكامل *": "Full name *",
 "🩺 التسويق الطبي": "🩺 Medical marketing",
 "اطلب هذه الباقة": "Request this package",
 "محلل نظم وأعمال": "Systems and business analyst",
 "د. أحمد العياري": "Dr. Ahmed Aliari",
 "صاحب عمل / شريك": "Business owner / partner",
 "مدة بقاء الموظف": "Employee tenure",
 "رئيس مجلس إدارة": "Chairman",
 "اختر ما يناسبك:": "Choose what fits you:",
 "مقاولات / عقارات": "Construction / real estate",
 "مدير موارد بشرية": "HR manager",
 "أكاديمية كوماتري": "Comatre Academy",
 "الشركة (اختياري)": "Company (optional)",
 "صباحًا (10 - 12)": "Morning (10 - 12)",
 "عملاؤنا وشركاؤنا": "Our clients and partners",
 "الكورسات المتاحة": "Available courses",
 "ملاحظات (اختياري)": "Notes (optional)",
 "إرسال طلب التسجيل": "Send registration request",
 "اطلب استشارة الآن": "Request a consultation",
 "د. ريهام عز الدين": "Dr. Reham Ezz El-Din",
 "المستشار المطلوب *": "Consultant *",
 "باقة إدارة الصفحات": "Page Management package",
 "عدد سنوات الخبرة *": "Years of experience *",
 "الوظيفة المطلوبة *": "Job applied for *",
 "تعامل مع التأمينات": "Social insurance dealings",
 "واتساب 01505655411": "WhatsApp 01505655411",
 "اسم الشركة / الجهة": "Company / entity name",
 "مدير عمليات / إنتاج": "Operations / production manager",
 "البريد الإلكتروني *": "Email *",
 "المدى المتعارف عليه": "Typical range",
 "استشارات استراتيجية": "Strategy consulting",
 "تعامل مع جهات حكومية": "Government dealings",
 "📄 قدّم سيرتك الذاتية": "📄 Submit your CV",
 "استشاري مطاعم وأغذية": "Restaurants and F&B consultant",
 "اسم الشركة (للشركات)": "Company name (for companies)",
 "باقة المحتوى والريلز": "Content and Reels package",
 "المستشارون المعتمدون": "Our certified consultants",
 "نوع الصناعة / القطاع": "Industry / sector",
 "📅 احجز جلسة استشارية": "📅 Book a consulting session",
 "مدير شركة / مدير عام": "Company manager / general manager",
 "باقات التسويق الرقمي": "Digital marketing packages",
 "إرسال السيرة الذاتية": "Send CV",
 "8 محاضرات · 5000 ج.م": "8 lectures · EGP 5,000",
 "استشارات موارد بشرية": "HR consulting",
 "حجم البيزنس (اختياري)": "Business size (optional)",
 "خبير التطوير والتدريب": "Training and development expert",
 "طريقة الدفع المفضلة *": "Preferred payment method *",
 "كتابة وتصميم البوستات": "Post writing and design",
 "تقديم خدمات استثنائية": "Exceptional service",
 "شاهد التفاصيل والباقات": "See details and packages",
 "موضوع الجلسة (اختياري)": "Session topic (optional)",
 "تكلفة الاستبدال لوحدها": "Replacement cost alone",
 "أهم التحديات (اختياري)": "Main challenges (optional)",
 "كوماتري · قسم التعيينات": "Comatre · Recruitment",
 "عدد المتدربين (للشركات)": "Number of trainees (for companies)",
 "تمكين الأفراد والمنظمات": "Empowering people and organisations",
 "تسويق ومقيّم دولي معتمد": "Marketing and certified international assessor",
 "المحاضرات والسعر قريبًا": "Lectures and price coming soon",
 "تصوير ومونتاج ورفع الريلز": "Filming, editing and posting reels",
 "استشاري تطوير مهني وتدريب": "Career development and training consultant",
 "حاسبة تكلفة التوظيف الغلط": "Cost of the wrong hire calculator",
 "سلاسل الإمداد واللوجستيات": "Supply chain and logistics",
 "تصوير الريلز على يد فريقنا": "Reels filmed by our team",
 "استشاري موارد بشرية وأعمال": "HR and business consultant",
 "جدولة النشر على مدار الشهر": "Scheduling posts through the month",
 "الباقة / الخدمة المطلوبة *": "Package / service requested *",
 "خبير تدريب واستشارات إدارية": "Training and management consulting expert",
 "احسب تكلفة التعيين في دقيقة": "Work out your hiring cost in a minute",
 "باقة الحضور الرقمي المتكامل": "Full Digital Presence package",
 "Comatre للاستشارات والتدريب": "Comatre Consulting & Training",
 "برنامج تدريبي آخر / استفسار": "Another training programme / enquiry",
 "اضغط لقراءة النبذة الكاملة ←": "Tap to read the full profile ←",
 "د. أحمد مختار - استشارات أعمال": "Dr. Ahmed Mokhtar - Business consulting",
 "أفكار وكتابة المحتوى والبوستات": "Content ideas, writing and posts",
 "التطوير المهني والبراند الشخصي": "Career development and personal brand",
 "استشاري تسويق ومقيّم دولي معتمد": "Marketing consultant and certified international assessor",
 "التكلفة التقديرية للتوظيف الغلط": "Estimated cost of the wrong hire",
 "إعلانات ممولة وتقارير أداء دورية": "Paid ads and periodic performance reports",
 "مونتاج الريلز ورفعها على الصفحات": "Editing reels and posting them to your pages",
 "17 شارع طاقة، مدينة نصر، القاهرة": "17 Taha St., Nasr City, Cairo",
 "قعد كام شهر قبل ما يمشي أو يتفصل؟": "How many months did they stay before leaving?",
 "محمد عليان - استشاري مطاعم وأغذية": "Mohamed Aliayan - Restaurants and F&B consultant",
 "بناء حضور قوي في الأسواق الدولية.": "Building a strong presence in international markets.",
 "د. ريهام عز الدين - استشارات أعمال": "Dr. Reham Ezz El-Din - Business consulting",
 "د. محمد يوسف - استشارات استراتيجية": "Dr. Mohamed Youssef - Strategy consulting",
 "المرتب الأساسي اللي بيتقبض كل شهر.": "The base salary paid every month.",
 "استشاري تطوير أعمال وسلاسل الإمداد": "Business development and supply chain consultant",
 "د. رشا فهمي - استشارات موارد بشرية": "Dr. Rasha Fahmy - HR consulting",
 "لمن يحتاج محتوى مرئياً جاهزاً للنشر": "For anyone who needs ready-to-publish video content",
 "حاسبة تكلفة التوظيف الغلط | كوماتري": "Cost of the wrong hire calculator | Comatre",
 "استشاري ومدرب إدارة أعمال الصيدليات": "Pharmacy business management consultant and trainer",
 "لمن يريد فريقاً يدير صفحاته باستمرار": "For anyone who wants a team running their pages continuously",
 "خبير تطوير مؤسسي ومستشار تطوير أعمال": "Institutional development expert and business development consultant",
 "إدارة صفحات العميل على منصات التواصل": "Managing the client's pages across social platforms",
 "أكثر من 37 سنة خبرة في المجال الصيدلي": "More than 37 years of experience in the pharmaceutical field",
 "الميزانية الشهرية التقريبية (اختياري)": "Approximate monthly budget (optional)",
 "د. رشا شوقي - تسويق ومقيّم دولي معتمد": "Dr. Rasha Shawky - Marketing and certified international assessor",
 "الخدمات التدريبية متاحة أيضاً للأفراد": "Training services are also available to individuals",
 "Comatre | كوماترى للاستشارات والتدريب": "Comatre | Consulting & Training",
 "المحاضر: د. أيمن طه · التصنيف: Finance": "Lecturer: Dr. Ayman Taha · Category: Finance",
 "تفاصيل خدمة التعيينات على موقع كوماتري": "Recruitment service details on the Comatre website",
 "خبير تطوير مؤسسي واستشاري سلاسل الإمداد": "Institutional development expert and supply chain consultant",
 "أوافق على استخدام بياناتي للتواصل معي *": "I agree to my data being used to contact me *",
 "الكورسات المتاحة للحجز موجودة في الأسفل": "Courses available to book are listed below",
 "الرقم ده بيتكرر كل مرة توظّف بالطريقة دي": "This number repeats every time you hire this way",
 "المحاضر: د. Lamees Fayez · التصنيف: Data": "Lecturer: Dr. Lamees Fayez · Category: Data",
 "سيظهر اختبار \"أنا لست روبوت\" قبل الإرسال.": "A \"not a robot\" check appears before sending.",
 "أوافق على استخدام بياناتي لترتيب الجلسة *": "I agree to my data being used to arrange the session *",
 "خبير تطوير مؤسسي واستشاري تخطيط استراتيجي": "Institutional development expert and strategic planning consultant",
 "كام شهر لحد ما الموظف يشتغل لوحده بكفاءة؟": "How many months until the employee works independently?",
 "أكثر من 16 سنة في المشتريات وإدارة العقود": "More than 16 years in procurement and contract management",
 "د. محمد طنطاوي - سلاسل الإمداد واللوجستيات": "Dr. Mohamed Tantawy - Supply chain and logistics",
 "أوافق على استخدام بياناتي لترتيب التسجيل *": "I agree to my data being used to arrange registration *",
 "أوافق على استخدام بياناتي لأغراض التوظيف *": "I agree to my data being used for recruitment purposes *",
 "اختر الخدمة أو الباقة المطلوبة قبل الإرسال.": "Choose the service or package before sending.",
 "اختيار أدوات دعم متعددة لضمان تحقيق الأهداف": "Selecting multiple support tools to make sure goals are met",
 "براءة نبيل - التطوير المهني والبراند الشخصي": "Baraa Nabil - Career development and personal brand",
 "لمن يريد تغطية كاملة لإدارة الصفحات والمحتوى": "For anyone who wants full page and content coverage",
 "خطط تسويق ومراكز تقييم معتمدة للأفراد والفرق": "Marketing plans and certified assessment centres for people and teams",
 "التدريب | Comatre كوماترى للاستشارات والتدريب": "Training | Comatre Consulting & Training",
 "محتوى ومنشورات وفيديوهات قصيرة وتصوير احترافي": "Content, posts, short videos and professional photography",
 "التسويق | Comatre كوماترى للاستشارات والتدريب": "Marketing | Comatre Consulting & Training",
 "السيرة الذاتية (PDF أو Word، حتى 5 ميجابايت) *": "CV (PDF or Word, up to 5 MB) *",
 "هياكل تنظيمية، توصيف وظيفي، سياسات وتقييم أداء": "Org structures, job descriptions, policies and performance reviews",
 "إعلان، مكتب توظيف، مقابلات. لو مش عارف اكتب 0.": "Advertising, agency fees, interviews. If unsure, enter 0.",
 "مساعدة الشركات على النمو والتطور وتحقيق النجاح.": "Helping companies grow, develop and succeed.",
 "التعيينات | Comatre كوماترى للاستشارات والتدريب": "Recruitment | Comatre Consulting & Training",
 "Summer Training Course (20 / 30 / 40 / 50 ساعة)": "Summer Training Course (20 / 30 / 40 / 50 hours)",
 "تطوير سلاسل الإمداد والمشتريات وإدارة اللوجستيات": "Developing supply chains, procurement and logistics",
 "نوع المشكلة (اختياري — ممكن تختار أكتر من واحدة)": "Problem type (optional — you can pick more than one)",
 "تحليل البيانات: Excel وPower BI ولوحات المعلومات": "Data analysis: Excel, Power BI and dashboards",
 "المحاضر: د. أحمد مختار · التصنيف: Selling Skills": "Lecturer: Dr. Ahmed Mokhtar · Category: Selling Skills",
 "الاستشارات | Comatre كوماترى للاستشارات والتدريب": "Consultation | Comatre Consulting & Training",
 "بناء الحضور المهني والشخصي وتطوير المسار الوظيفي": "Building professional presence and developing your career path",
 "اختياراتك بتساعدنا نجهّز الاستشارة من أول اجتماع.": "Your answers help us prepare for the first meeting.",
 "تواصل معنا لمعرفة باقي الخدمات الاستشارية المتاحة": "Contact us to learn about our other consulting services",
 "المحاضر: د. أحمد مختار · التصنيف: Pharmacy Management": "Lecturer: Dr. Ahmed Mokhtar · Category: Pharmacy Management",
 "المحاضر: د. ريهام عز الدين · التصنيف: Change Management": "Lecturer: Dr. Reham Ezz El-Din · Category: Change Management",
 "مستشار تطوير أعمال: حلول عملية لتحديات التشغيل والإدارة": "Business development consultant: practical solutions for operations and management challenges",
 "المحاضر: د. ريهام عز الدين · التصنيف: Business Management": "Lecturer: Dr. Reham Ezz El-Din · Category: Business Management",
 "المحاضر: د. ريهام عز الدين · التصنيف: Business Soft Skills": "Lecturer: Dr. Reham Ezz El-Din · Category: Business Soft Skills",
 "مدرب معتمد في الموارد البشرية وريادة الأعمال وبناء القدرات": "Certified trainer in HR, entrepreneurship and capacity building",
 "للأطباء والاستشاريين: باقات متخصصة في التسويق الطبي (أدناه)": "For doctors and consultants: dedicated medical marketing packages (below)",
 "أكثر من 20 سنة في التعلم والتطوير والمبيعات والتميز التجاري": "More than 20 years in learning, development, sales and commercial excellence",
 "حلول الاستشارات والتدريب والتسويق والتوظيف للشركات والأفراد.": "Consulting, training, marketing and recruitment for companies and individuals.",
 "توفير حلول استشارية وتدريبية وتسويقية وتوظيفية عالية الجودة.": "Delivering high-quality consulting, training, marketing and recruitment solutions.",
 "المحاضر: د. ريهام عز الدين · التصنيف: Supply Chain Management": "Lecturer: Dr. Reham Ezz El-Din · Category: Supply Chain Management",
 "استشاري تطوير أعمال: تشخيص الوضع الحالي ووضع حلول عملية للتطوير": "Business development consultant: diagnosing the current situation and building practical improvement plans",
 "أكثر من 15 سنة في الموارد البشرية والتدريب والاستشارات التجارية": "More than 15 years in HR, training and business consulting",
 "خبرة تنفيذية في إدارة المبيعات وسلاسل التوريد في قطاع الصيدليات": "Hands-on experience in sales management and supply chains in the pharmacy sector",
 "تطوير مستمر لأساليب جديدة وفعالة لتلبية احتياجات عملائنا المتغيرة": "Continuously developing new, effective methods to meet our clients' changing needs",
 "دخّل 4 أرقام وشوف بالجنيه الفلوس اللي بتضيع لما موظف مايكملش معاك.": "Enter 4 numbers and see, in pounds, what a hire that doesn't work out costs you.",
 "مدربة معتمدة، أكثر من 10 سنوات في ريادة الأعمال والمبيعات والتسويق": "Certified trainer with more than 10 years in entrepreneurship, sales and marketing",
 "اختر المستشار والوقت المناسب لك، وسيتواصل معك فريقنا لتأكيد الموعد.": "Pick the consultant and a time that suits you, and our team will confirm the appointment.",
 "أكثر من 9 سنوات في تصميم وتنفيذ البرامج التدريبية والمبيعات والقيادة": "More than 9 years designing and delivering training programmes, sales and leadership",
 "إدارة حساباتك على السوشيال ميديا: فيسبوك، إنستجرام، لينكد إن، يوتيوب": "Managing your social accounts: Facebook, Instagram, LinkedIn, YouTube",
 "المحاضر: د. أحمد مختار · التصنيف: Business Human Resources Management": "Lecturer: Dr. Ahmed Mokhtar · Category: Business Human Resources Management",
 "سجّل دخولك لمتابعة كورساتك ومحاضراتك، أو تواصل معنا لو محتاج حساب جديد.": "Log in to follow your courses and lectures, or contact us if you need a new account.",
 "المحاضر: د. أحمد مختار، د. ريهام عز الدين · التصنيف: Business Management": "Lecturers: Dr. Ahmed Mokhtar, Dr. Reham Ezz El-Din · Category: Business Management",
 "الباقات قابلة للتخصيص حسب طبيعة نشاطك، والتفاصيل تُحدد بعد التواصل معنا.": "Packages can be customised to your business, with details agreed after we talk.",
 "استخدام العديد من الموارد والأساليب الخاصة لتوظيف الكفاءات الأكثر ملاءمة": "Using a wide range of resources and methods to hire the best-fit talent",
 "🔒 بياناتك تُستخدم فقط للتواصل معك بخصوص الخدمة. لا يتم أي دفع عبر الموقع.": "🔒 Your data is used only to contact you about the service. No payment is taken on this site.",
 "أنشطة تسويق اجتماعي احترافية مع وضع خطط تسويقية تستند إلى دراسات سوق دقيقة": "Professional social marketing with plans built on solid market research",
 "بياناتك تُستخدم فقط لترتيب الجلسة والتواصل معك، ولا تُشارك مع أي جهة أخرى.": "Your data is used only to arrange the session and contact you, and is not shared with anyone else.",
 "اختر الكورس واترك بياناتك، وسيتواصل معك فريقنا لتأكيد التسجيل وطريقة الدفع.": "Choose the course and leave your details, and our team will confirm registration and payment.",
 "نموذج تجريبي: الحسابات هنا تُحفظ في المتصفح فقط. النسخة الحقيقية تحتاج خادم.": "Demo version: accounts here are saved in the browser only. The live version needs a server.",
 "لدينا فريق مميز ومتخصص في التوظيف واختيار واستقطاب الكفاءات المؤهلة لشركائنا.": "We have a dedicated recruitment team that sources and selects qualified talent for our partners.",
 "سيظهر اختبار \"أنا لست روبوت\" قبل الإرسال. الحجز طلب مبدئي ويُؤكد بالتواصل معك.": "A \"not a robot\" check appears before sending. The booking is a request, confirmed once we contact you.",
 "أكثر من 25 سنة في شركات الأدوية والرعاية الصحية: مهارات البيع والإدارة والتفاوض": "More than 25 years in pharma and healthcare: selling, management and negotiation skills",
 "توفير حلول استشارية عالية الجودة تساعد الشركات على النمو والتطور وتحقيق النجاح.": "High-quality consulting that helps companies grow, develop and succeed.",
 "سيظهر اختبار \"أنا لست روبوت\" قبل الإرسال. التسجيل طلب مبدئي ويُؤكد بالتواصل معك.": "A \"not a robot\" check appears before sending. Registration is a request, confirmed once we contact you.",
 "التزام فريقنا بتقديم دعم يعتمد على مؤشرات الأداء الرئيسية (KPIs) المرتبطة بالأعمال": "Our team supports you with business-linked KPIs",
 "نؤمن بأهمية وجود كوادر مؤهلة ومحترفة. ندعم الأفراد والمنظمات في عدة جوانب تدريبية.": "We believe in qualified, professional people. We support individuals and organisations across training.",
 "إذا كنت تمتلك حصة سوقية كبيرة، تواجه تحديات تسويقية أو تحتاج للوصول إلى عملاء جدد.": "If you hold a large market share, face marketing challenges, or need to reach new customers.",
 "دعم المنظمات في إعداد خطط تدريب متكاملة باستخدام أحدث تقنيات تحليل احتياجات التدريب": "Helping organisations build complete training plans using the latest needs-analysis tools",
 "أكثر من 25 سنة خبرة قيادية واستشارية في الرعاية الصحية والأدوية والصناعة والتكنولوجيا": "More than 25 years of leadership and consulting in healthcare, pharma, industry and technology",
 "تشغيل سلاسل المطاعم وتطوير الفروع والتوسع فيها وتحسين هامش الربح وضبط التكاليف والجودة": "Running restaurant chains, developing and expanding branches, improving margins and controlling costs and quality",
 "استشاري تخطيط استراتيجي وخبير تطوير مؤسسي: استراتيجية الشركة وخطط النمو والتحول المؤسسي": "Strategic planning consultant and institutional development expert: company strategy, growth plans and transformation",
 "فريق التعيينات في كوماتري بيختار ويستقطب الكفاءات لشركائنا. لو عايز تقلل الرقم ده، كلمنا.": "Comatre's recruitment team sources and selects talent for our partners. To bring this number down, talk to us.",
 "بناء صفحتك المهنية أو الشخصية على المنصات: هوية بصرية، غلاف وصورة، وتعريف احترافي بخبراتك": "Building your professional page: visual identity, cover and photo, and a professional profile of your experience",
 "دعم فريق التوظيف إذا كان موجوداً، أو تولي عملية التوظيف بالكامل في حال عدم وجود فريق داخلي": "Supporting your in-house recruitment team, or running the whole hiring process if you have none",
 "مركز التقييم: عند الحاجة لتقييم أحد أعضاء فريقك نستخدم مجموعة من أدوات التقييم والمقيمين المؤهلين": "Assessment centre: when you need to assess a team member, we use a set of assessment tools and qualified assessors",
 "نحن شركة كوماترى للاستشارات والتدريب. نقدم حلولاً استشارية وتدريبية وتسويقية وتوظيفية عالية الجودة.": "We are Comatre Consulting & Training. We deliver high-quality consulting, training, marketing and recruitment solutions.",
 "هل تبحث عن فرصة عمل؟ أرسل سيرتك الذاتية وسيتواصل معك فريق التعيينات في كوماتري عند توفر فرصة مناسبة.": "Looking for a job? Send us your CV and Comatre's recruitment team will contact you when a suitable role opens.",
 "بياناتك تُستخدم فقط لترتيب التسجيل والتواصل معك، ولا تُشارك مع أي جهة أخرى. لا يتم أي دفع عبر الموقع.": "Your data is used only to arrange registration and contact you, and is not shared with anyone else. No payment is taken on this site.",
 "تسويق متخصص للقطاع الطبي: عيادات، مراكز، معامل، صيدليات ومستشفيات (التفاصيل في بطاقة التسويق الطبي أدناه)": "Specialised medical marketing: clinics, centres, labs, pharmacies and hospitals (details in the medical marketing card below)",
 "حلول تسويقية متخصصة للأطباء والاستشاريين والمراكز الطبية: نبني حضوراً مهنياً متخصصاً يعكس الخبرة ويصل إلى المرضى المناسبين.": "Marketing built for doctors, consultants and medical centres: a professional presence that reflects your expertise and reaches the right patients.",
 "كوماتري للاستشارات والتدريب 17 شارع طاقة، مدينة نصر، القاهرة · 01500401712 الحاسبة دي أداة تقدير، والنتيجة بتتغير حسب أرقامك.": "Comatre Consulting & Training, 17 Taha St., Nasr City, Cairo · 01500401712. This calculator is an estimate; the result changes with your numbers.",
 "دخّل 4 أرقام — المرتب، مصاريف التوظيف، شهور التدريب، ومدة بقاء الموظف — وشوف بالجنيه الفلوس اللي بتضيع لما الموظف مايكملش معاك.": "Enter 4 numbers — salary, hiring costs, training months and how long the employee stayed — and see, in pounds, what a hire that doesn't work out costs you.",
 "برامج تدريبية متخصصة: تدريب المدربين (TOT)، الإدارة، المبيعات والتسويق، إدارة الموارد البشرية، التنمية البشرية، الإدارة التجارية، إدارة سلسلة التوريد": "Specialised programmes: training of trainers (TOT), management, sales and marketing, HR management, human development, commercial management, supply chain management",
 "بياناتك (الاسم والهاتف والسن وسنوات الخبرة) وسيرتك الذاتية تُستخدم فقط لأغراض التوظيف في كوماتري، ولا تُشارك مع أي جهة أخرى. يمكنك طلب حذفها في أي وقت عبر بيانات التواصل الموجودة في الموقع.": "Your details (name, phone, age, years of experience) and CV are used only for recruitment at Comatre and are not shared with anyone else. You can ask us to delete them at any time using the contact details on this site.",
 "نحن شركة كوماترى للاستشارات والتدريب. نقدم حلولاً استشارية وتدريبية وتسويقية وتوظيفية عالية الجودة، تساعد الشركات على النمو والتطور وتحقيق النجاح، وتمكّن الأفراد والمنظمات من تطوير قدراتهم. نعمل على بناء حضور قوي في الأسواق الدولية، ونطوّر باستمرار أساليب جديدة وفعالة لتلبية احتياجات عملائنا المتغيرة. خدماتنا: الاستشارات، التسويق، التدريب، والتعيينات.": "We are Comatre Consulting & Training. We deliver high-quality consulting, training, marketing and recruitment solutions that help companies grow, develop and succeed, and that enable individuals and organisations to build their capabilities. We work on building a strong presence in international markets, and we keep developing new, effective methods to meet our clients' changing needs. Our services: Consultation, Marketing, Training and Recruitment.",
 "الخدمة المطلوبة": "Service requested",
 "ابحث": "Search",
 "العربية": "العربية",
 "English": "English",
 "شركة / مؤسسة": "Company / institution",
 "مدير عام": "General manager",
 "مدير إدارة": "Department manager",
 "أخصائي": "Specialist",
 "استشاري": "Consultant",
 "طالب": "Student",
 "الصفحة الرئيسية": "Home",
 "التنقل الرئيسي": "Main navigation",
 "اختر الخدمة أو الباقة": "Choose the service or package",
 "احجز جلسة استشارية": "Book a consulting session",
 "قدّم سيرتك الذاتية": "Submit your CV",
 "سجّل في كورس": "Enrol in a course",
 "أضف تقييم": "Add a review",
 "+ أضف تقييم": "+ Add a review",
 "تقييمات وآراء العملاء": "Client ratings and reviews",
 "لسه مفيش تقييمات منشورة. التقييمات بتتضاف من إدارة كوماتري بعد كل تعامل.": "No reviews published yet. Reviews are added by Comatre's management after each engagement.",
 "من 5 · ": "out of 5 · ",
 " تقييم": " review",
 " تقييمات": " reviews",
 "حفظ التقييم": "Save review",
 "نسخ السطر": "Copy the line",
 "حذف المسودة": "Delete draft",
 "اسم العميل": "Client name",
 "الشركة / المسمى (اختياري)": "Company / role (optional)",
 "نص رأي العميل": "The client's review",
 "أهم التحديات": "Main challenges",
 "نوع المشكلة": "Problem type",
 "حجم البيزنس": "Business size",
 "عدد الموظفين التقريبي": "Approximate number of employees",
 "اكتبها بحرية — برجراف أو نقاط مرقّمة": "Write freely — a paragraph or a numbered list",
 "5 نجوم — ممتاز": "5 stars — excellent",
 "4 نجوم — كويس جدًا": "4 stars — very good",
 "3 نجوم": "3 stars",
 "نجمتين": "2 stars",
 "نجمة": "1 star",
 "التقييم ظاهر عندك على الجهاز ده بس. عشان يظهر لكل الزوار، انسخ السطر ده وحطه في ملف reviews.js (أو ابعته لفريق الموقع):": "This review is visible on this device only. To publish it for all visitors, copy the line below into reviews.js (or send it to the site team):",
 "اكتب اسم العميل ونص الرأي.": "Enter the client name and the review text.",
 "تم استلام طلبك. سيتواصل معك فريقنا قريبًا. شكراً لك.": "We received your request. Our team will contact you soon. Thank you.",
 "تم استلام طلب الحجز. سيتواصل معك فريقنا لتأكيد الموعد. شكراً لك.": "We received your booking request. Our team will contact you to confirm. Thank you.",
 "تم استلام طلب التسجيل. سيتواصل معك فريقنا لتأكيد التسجيل. شكراً لك.": "We received your registration request. Our team will contact you to confirm. Thank you.",
 "جاري الإرسال...": "Sending...",
 "كلمة المرور خاطئة": "Wrong password",
 "أهلاً ": "Welcome ",
 "لوحة المدير": "Manager dashboard",
 "خروج": "Log out",
 "بريد إلكتروني": "Email",
 "كلمة المرور": "Password",
 "تسجيل": "Sign up",
 "إرسال": "Send",
 "رجوع": "Back",
 "إجمالي": "Total",
 "لا توجد بيانات بعد.": "No data yet.",
 "جارٍ التحميل...": "Loading...",
 "رمز اللوحة": "Dashboard code",
 "عرض / تحديث": "View / refresh",
 "حسب الوظيفة": "By job",
 "حسب الشهر": "By month",
 "حسب الخدمة": "By service",
 "حسب الباقة": "By package",
 "نوع الطالب": "Requester type",
 "حسب السن": "By age",
 "حسب سنوات الخبرة": "By experience",
 "إجمالي السير الذاتية": "Total CVs",
 "بوابة العملاء": "Client portal",
 "دخول العملاء": "Client login",
 "نسيت كلمة المرور": "Forgot password",
 "البريد الإلكتروني": "Email",
 "وظايف مطلوبة": "Jobs requested",
 "إجمالي المتقدمين": "Total applicants",
 "مرشحين متأهلين": "Qualified candidates",
 "جديد آخر ٧ أيام": "New in the last 7 days",
 "وظايفك": "Your jobs",
 "السير الذاتية": "CVs",
 "كل السير": "All CVs",
 "المتأهلين بس": "Qualified only",
 "الاسم": "Name",
 "الوظيفة": "Job",
 "السن": "Age",
 "الخبرة": "Experience",
 "الحالة": "Status",
 "التاريخ": "Date",
 "السيرة": "CV",
 "متأهل": "Qualified",
 "قيد المراجعة": "Under review",
 "تحميل": "Download",
 "بالإيميل": "By email",
 "مفيش سير ذاتية في العرض ده لحد الآن.": "No CVs in this view yet.",
 "لسه مفيش وظايف مسجلة.": "No jobs registered yet.",
 "لو محتاج وظيفة جديدة أو تعديل، كلّم فريق التعيينات في كوماتري.": "If you need a new job or a change, contact Comatre's recruitment team.",
 "إدارة كوماتري بتراجع كل السير وبتعرض لك المرشحين المتأهلين بس.": "Comatre's team reviews every CV and shows you qualified candidates only.",
 "التقديم على وظيفة": "Apply for a job",
 "جاري تحميل الوظيفة...": "Loading the job...",
 "الوظيفة غير متاحة": "This job is not available",
 "وصلتنا سيرتك": "We received your CV",
 "عميل كوماتري؟ ادخل بوابة العملاء": "A Comatre client? Open the client portal",
 "TOT معتمد": "Certified TOT",
 "MBTI معتمد": "Certified MBTI",
 "شهادة TOT معتمدة": "Certified TOT certificate",
 "TOT – مدرب معتمد": "TOT – certified trainer",
 "MBA التسويق (2008)": "MBA in Marketing (2008)",
 "ماجستير إدارة أعمال": "MBA",
 "DISC (Thomas) معتمد": "Certified DISC (Thomas)",
 "دبلوم إدارة المبيعات": "Sales Management diploma",
 "دبلوم التسويق الرقمي": "Digital Marketing diploma",
 "استشارية موارد بشرية": "HR consultant",
 "خبير تطوير بشري معتمد": "Certified human development expert",
 "مدير مبيعات (3 سنوات)": "Sales manager (3 years)",
 "دبلوم الجرافيك ديزاين": "Graphic Design diploma",
 "مدرب معتمد محترف (PCT)": "Professional Certified Trainer (PCT)",
 "MBA في تسويق المشروعات.": "MBA in Project Marketing.",
 "دبلوم المبيعات والتسويق": "Sales and Marketing diploma",
 "مدرب تنفيذي معتمد من ICF.": "ICF-certified executive coach.",
 "دبلوم إدارة الأعمال – AUC": "Business Administration diploma – AUC",
 "إستشارى تطوير مهنى وتدريب": "Career development and training consultant",
 "استشاري ريادة أعمال معتمد": "Certified entrepreneurship consultant",
 "التخصص: المطاعم والأغذية.": "Specialisation: restaurants and F&B.",
 "يدير براند سفن تو من 2011.": "Has run the Seven Two brand since 2011.",
 "TOT معتمد – Aventis France": "Certified TOT – Aventis France",
 "مدير سلسلة توريد (3 سنوات)": "Supply chain manager (3 years)",
 "دكتوراه في دراسات اليوروميد": "PhD in Euro-Mediterranean Studies",
 "MBA في التسويق العالمي ESLSCA": "MBA in Global Marketing, ESLSCA",
 "صيدلي مجتمع (مدينة نصر) (2006)": "Community pharmacist (Nasr City) (2006)",
 "مدير عام في سلسلة صيدليات دواء": "General manager at the Dawaa pharmacy chain",
 "مُقيّم دولي معتمد (a&dc) – BSN": "Certified international assessor (a&dc) – BSN",
 "بكالوريوس علوم صيدلانية (1988)": "BSc Pharmaceutical Sciences (1988)",
 "بكالوريوس – كلية التمريض (2014)": "BSc – Faculty of Nursing (2014)",
 "بكالوريوس حقوق – جامعة الزقازيق.": "LLB – Zagazig University.",
 "دبلوم FIATA في الخدمات اللوجستية": "FIATA diploma in logistics",
 "MBA في إدارة الموارد البشرية HRCI": "MBA in Human Resources Management, HRCI",
 "دبلوم في إدارة سلسلة الإمداد (2017)": "Diploma in Supply Chain Management (2017)",
 "CISCM – مدير سلسلة توريد دولي معتمد": "CISCM – Certified International Supply Chain Manager",
 "إستشارى ومدرب إدارة أعمال الصيدليات": "Pharmacy business management consultant and trainer",
 "إستشارى موارد بشرية | إستشارى أعمال": "HR consultant | Business consultant",
 "CICCM – مدير عقود تجارية دولية معتمد": "CICCM – Certified International Commercial Contracts Manager",
 "إستشارى تسويق | مُقَيِّمٌ دولى معتمد": "Marketing consultant | Certified international assessor",
 "دكتوراه مهنية في إدارة سلسلة التوريد": "Professional doctorate in Supply Chain Management",
 "مدير مبيعات (يناير 2016 – ديسمبر 2017)": "Sales manager (Jan 2016 – Dec 2017)",
 "شهادة احترافية في تحليل الأعمال (RITI)": "Professional certificate in Business Analysis (RITI)",
 "خبير تطوير مؤسسي | مستشار تطوير الأعمال": "Institutional development expert | Business development consultant",
 "خبير تطوير مؤسسي – إستشارى سلاسل الإمداد": "Institutional development expert – Supply chain consultant",
 "استشاري مطاعم وأغذية | صاحب براند سفن تو": "Restaurants and F&B consultant | Owner of the Seven Two brand",
 "دبلوم التسويق عبر وسائل التواصل الاجتماعي": "Social Media Marketing diploma",
 "خبير تطوير مؤسسي | إستشارى تخطيط إستراتيجى": "Institutional development expert | Strategic planning consultant",
 "باحث دكتوراه في ريادة الأعمال – جامعة طنطا.": "PhD researcher in Entrepreneurship – Tanta University.",
 "بكالوريوس علوم – جامعة عين شمس (تقدير ممتاز)": "BSc – Ain Shams University (with honours)",
 "المناصب التي شغلتها في سلسلة صيدليات نورماندي": "Roles held at the Normandy pharmacy chain",
 "قامت بتسهيل ورش عمل ناجحة في أكثر من 15 دولة.": "Has facilitated successful workshops in more than 15 countries.",
 "شريك مؤسس واستشاري أعمال في كوماتري (Comatre)": "Co-founder and business consultant at Comatre",
 "استشاري تطوير الأعمال – استشاري سلاسل الإمداد": "Business development consultant – Supply chain consultant",
 "مدير فرع (مدينة نصر) (يونيو 2007 – مايو 2009)": "Branch manager (Nasr City) (Jun 2007 – May 2009)",
 "بكالوريوس الطب البيطري – جامعة القاهرة (1999)": "BSc Veterinary Medicine – Cairo University (1999)",
 "دبلوم التصميم التعليمي (Instructional Design)": "Diploma in Instructional Design",
 "بكالوريوس علوم صيدلانية – جامعة الزقازيق (2016)": "BSc Pharmaceutical Sciences – Zagazig University (2016)",
 "محللة بيانات ذات خبرة عملية في Excel وPower BI.": "Data analyst with hands-on experience in Excel and Power BI.",
 "خبير تدريب وإستشارات إدارية | أخصائى تطوير مؤسسي": "Training and management consulting expert | Institutional development specialist",
 "صاحب براند «سفن تو» (7 Two) – سلسلة مطاعم مصرية.": "Owner of the Seven Two brand – an Egyptian restaurant chain.",
 "خبرة في بيئات متعددة الثقافات وإدارة فرق متنوعة.": "Experience in multicultural environments and leading diverse teams.",
 "مدير وردية (مدينة نصر) (يناير 2007 – يونيو 2007)": "Shift manager (Nasr City) (Jan 2007 – Jun 2007)",
 "مدربة معتمدة محترفة (PCT) وخبير تطوير بشري معتمد.": "Professional Certified Trainer (PCT) and certified human development expert.",
 "Co-Founder و Business Consultant في شركة كوماتري.": "Co-founder and business consultant at Comatre.",
 "الرئيس التنفيذي لـ HEALTHY INTERNATIONAL PHARMACY": "CEO of Healthy International Pharmacy",
 "بكالوريوس العلوم الزراعية – جامعة الإسكندرية (2005)": "BSc Agricultural Sciences – Alexandria University (2005)",
 "بكالوريوس علوم – كيمياء وبيولوجي – جامعة طنطا (جيد)": "BSc – Chemistry and Biology – Tanta University (Good)",
 "مدير مبيعات وسلسلة توريد (يناير 2018 – أكتوبر 2019)": "Sales and supply chain manager (Jan 2018 – Oct 2019)",
 "مدير أول (مدينة نصر – سفير) (يونيو 2009 – مايو 2011)": "Senior manager (Nasr City – Safir) (Jun 2009 – May 2011)",
 "MBA الإدارة الاستراتيجية – الأكاديمية العربية (2019)": "MBA in Strategic Management – Arab Academy (2019)",
 "مدرب معتمد (TOT) – الأكاديمية العربية لإدارة الأعمال": "Certified trainer (TOT) – Arab Academy for Business Administration",
 "أكثر من 25 سنة خبرة في شركات الأدوية والرعاية الصحية.": "More than 25 years of experience in pharma and healthcare companies.",
 "مدير عام شركة Clever Shark للصناعات الغذائية من 2022.": "General manager of Clever Shark Food Industries since 2022.",
 "ماجستير في الميكروبيولوجي – جامعة المنوفية (جيد جدًا)": "MSc in Microbiology – Menoufia University (Very good)",
 "مستشار موارد بشرية لسلسلة صيدليات أبويزيدا (Aboyzada).": "HR consultant to the Aboyzada pharmacy chain.",
 "مؤسس أكاديمية العزبي للصيدليات وأكاديمية مصر للصيدليات.": "Founder of the El-Ezaby Pharmacy Academy and the Egypt Pharmacy Academy.",
 "تدريب مهني في تحليل البيانات – Coursera، Udemy، DataCamp": "Professional training in data analysis – Coursera, Udemy, DataCamp",
 "DBA في علم نفس الأعمال – الكلية الملكية البريطانية (2023)": "DBA in Business Psychology – Royal British College (2023)",
 "مدير منطقة (المعادي ومدينة نصر) (يونيو 2011 – يونيو 2016)": "Area manager (Maadi and Nasr City) (Jun 2011 – Jun 2016)",
 "TOT من منظمة العمل الدولية و MSMEDA والمجلس القومي للمرأة": "TOT from the ILO, MSMEDA and the National Council for Women",
 "مدير مشتريات سلسلة التوريد – جمعية القلب القومية (NHIFA).": "Supply chain procurement manager – National Heart Association (NHIFA).",
 "مصمم ومنفذ لـ ماجستير مصغر في إدارة الصيدليات (MBA مختصر)": "Designer and deliverer of a mini-MBA in pharmacy management",
 "أكثر من 9 سنوات خبرة في تصميم وتنفيذ برامج تدريبية شاملة.": "More than 9 years designing and delivering complete training programmes.",
 "مدير موارد بشرية سابق في صيدليات دواء (Daawaeepharmacies).": "Former HR manager at Dawaa pharmacies.",
 "قامت بتدريب أكثر من 10 آلاف مشارك خلال عامي 2023 و2024 فقط.": "Trained more than 10,000 participants in 2023 and 2024 alone.",
 "ضابط مشتريات سابق – Catholic Relief Services (CRS) – القاهرة.": "Former procurement officer – Catholic Relief Services (CRS) – Cairo.",
 "مشرف تدريب وتطوير سابق في شركة سبيماكو مصر للأدوية (SPIMACO).": "Former training and development supervisor at SPIMACO Egypt.",
 "أكثر من 37 سنة خبرة في المجال الصيدلي (مصر – السعودية – ليبيا)": "More than 37 years of experience in the pharmaceutical field (Egypt – Saudi Arabia – Libya)",
 "ماجستير في التخطيط والتنمية – معهد التخطيط القومي (قيد الإنجاز)": "MSc in Planning and Development – National Institute of Planning (in progress)",
 "أكثر من 16 سنة خبرة في المشتريات وإدارة العقود على مستوى عالمي.": "More than 16 years of procurement and contract management experience at global level.",
 "خبرة سابقة كمدير مبيعات إقليمي في أندلسية ميديكال و مالتي فارما.": "Previous experience as regional sales manager at Andalousia Medical and Multi Pharma.",
 "خبير في إعادة الهيكلة وتحويل العمليات التشغيلية إلى نماذج رقمية.": "Expert in restructuring and turning operations into digital models.",
 "بكالوريوس إدارة الأعمال – الجامعة المصرية للتعلم الإلكتروني (2014)": "BSc Business Administration – Egyptian E-Learning University (2014)",
 "DBA في علم نفس الأعمال – قيد الإنجاز من الكلية الملكية البريطانية.": "DBA in Business Psychology – in progress at the Royal British College.",
 "خبرة في تحليل بيانات الأعمال، أبحاث المنافسين، وإعداد تقارير منظمة.": "Experience in business data analysis, competitor research and structured reporting.",
 "خبرة في تصميم وتنفيذ برامج تدريبية مبتكرة لتمكين الأفراد والمؤسسات.": "Experience designing and delivering innovative training that empowers people and organisations.",
 "بكالوريوس العلوم الصيدلانية – كلية الصيدلة، جامعة الإسكندرية (2006)": "BSc Pharmaceutical Sciences – Faculty of Pharmacy, Alexandria University (2006)",
 "قاد فرقًا تجاوزت 450 موظفًا، وبنى فرق قيادية كاملة في أقل من 4 أشهر.": "Led teams of more than 450 people and built complete leadership teams in under 4 months.",
 "دبلوم دراسات عليا – جامعة الإسكندرية (برامج الإرشاد والتدريب) (2018)": "Postgraduate diploma – Alexandria University (guidance and training programmes) (2018)",
 "حقق نمو 80% خلال عام واحد كمدير عام لشركة Track International Trade.": "Delivered 80% growth in one year as general manager of Track International Trade.",
 "خبير في تخطيط التعاقب الوظيفي (Succession Plan) وتطوير القادة الجدد.": "Expert in succession planning and developing new leaders.",
 "حقق توفير 30% في التكاليف من خلال أنظمة المناقصات الإلكترونية و STEP.": "Achieved 30% cost savings through e-tendering systems and STEP.",
 "مدير مبيعات إقليمي حالي في IDH – يدير 6 مديري مناطق و27 مندوب مبيعات.": "Currently regional sales manager at IDH – managing 6 area managers and 27 sales reps.",
 "أنشأ آليات تقييم فعالة لقياس أثر البرامج التدريبية المالية والاجتماعية.": "Built effective evaluation mechanisms to measure the impact of financial and social training programmes.",
 "أخصائي تدريب واستقطاب في H.O Group و United Company of Pharmacies (UCP).": "Training and recruitment specialist at H.O Group and United Company of Pharmacies (UCP).",
 "التطوير الحقيقي يبدأ بفهم عميق للإنسان، ثم بنظام يدعمه، ثم بقيادة تلهمه.": "Real development starts with a deep understanding of people, then a system that supports them, then leadership that inspires them.",
 "أكثر من 20 سنة خبرة في مجالات التعلم والتطوير، المبيعات، والتميز التجاري.": "More than 20 years in learning and development, sales and commercial excellence.",
 "ماجستير إدارة الأعمال (MBA) – تسويق المشروعات – الأكاديمية العربية (امتياز)": "MBA – Project Marketing – Arab Academy (with distinction)",
 "ماجستير إدارة الأعمال الدولية (MBA) – الأكاديمية العربية – تقدير A+ (3.85/4)": "MBA in International Business – Arab Academy – A+ (3.85/4)",
 "بكالوريوس العلوم الصيدلانية والكيميائية الحيوية – جامعة الأزهر (2007 – 2011)": "BSc Pharmaceutical and Biochemical Sciences – Al-Azhar University (2007 – 2011)",
 "دكتوراه مهنية في إدارة سلسلة التوريد – كلية الدراسات العليا للبحوث الإحصائية.": "Professional doctorate in Supply Chain Management – Graduate College of Statistical Research.",
 "مدير سلسلة توريد سابق – مركز القاهرة الطبي (CMC) – مجموعة كليوباترا للمستشفيات.": "Former supply chain manager – Cairo Medical Center (CMC) – Cleopatra Hospitals Group.",
 "مدرب معتمد في 7 دول (مصر – السعودية – الإمارات – الأردن – العراق – اليمن – ليبيا)": "Certified trainer in 7 countries (Egypt – Saudi Arabia – UAE – Jordan – Iraq – Yemen – Libya)",
 "استشاري للرؤساء التنفيذيين ومجالس الإدارة في تصميم الاستراتيجيات والتحول المؤسسي.": "Consultant to CEOs and boards on strategy design and institutional transformation.",
 "حقق نمو 45% في المبيعات الإقليمية كمدير إقليمي في ConvaTec (الخليج، اليمن، إيران)": "Delivered 45% growth in regional sales as area manager at ConvaTec (Gulf, Yemen, Iran)",
 "حاصلة على ماجستير إدارة أعمال، ولها خبرة عملية في التأمين الصحي والبرامج التدريبية.": "Holds an MBA with hands-on experience in health insurance and training programmes.",
 "التدريب ليس مجرد محتوى يُلقى – إنه تغيير في السلوك يُقاس بعائد حقيقي على الاستثمار.": "Training is not content delivered – it is behaviour change measured by real return on investment.",
 "الأزمة ليست نهاية الطريق – بل هي اللحظة التي يُختبر فيها ويثبت فيها القيادة الحقيقية.": "A crisis is not the end of the road – it is the moment where real leadership is tested and proven.",
 "التطوير الحقيقي يبدأ بفهم عميق للسلوك البشري، ويُقاس بقدرة المؤسسة على التحول والنمو.": "Real development starts with a deep understanding of human behaviour and is measured by an organisation's ability to transform and grow.",
 "أكثر من 15 سنة خبرة في مجالات الموارد البشرية، التدريب والتطوير، الاستشارات التجارية.": "More than 15 years in HR, training and development, and business consulting.",
 "باحث دكتوراه في ريادة الأعمال – جامعة طنطا (أطروحة: إدارة المخاطر للمشروعات الريادية)": "PhD researcher in Entrepreneurship – Tanta University (thesis: risk management for entrepreneurial ventures)",
 "مدرب معتمد في إدارة الموارد البشرية، ريادة الأعمال، وبناء القدرات والكفاءات الأساسية.": "Certified trainer in HR management, entrepreneurship, and capacity and core competency building.",
 "حاصل على دكتوراه في دراسات اليوروميد – كلية الاقتصاد والعلوم السياسية – جامعة القاهرة.": "Holds a PhD in Euro-Mediterranean Studies – Faculty of Economics and Political Science – Cairo University.",
 "مدرب خاص معتمد في مهارات البيع، مهارات الإدارة، التواصل الفعال، التفاوض، وإدارة التغيير": "Certified private trainer in selling skills, management skills, effective communication, negotiation and change management",
 "يدير البراند من 2011، وبيشتغل من 2022 مديرًا عامًا لشركة Clever Shark للصناعات الغذائية.": "Has run the brand since 2011 and has been general manager of Clever Shark Food Industries since 2022.",
 "خبرة في تحويل البيانات الخام إلى رؤى قابلة للتنفيذ لدعم القرارات التشغيلية والاستراتيجية.": "Experience turning raw data into actionable insight for operational and strategic decisions.",
 "شغل مناصب تنفيذية عليا مثل: مدير عام ومدير موارد بشرية ومدير تدريب في كبرى سلاسل الصيدليات.": "Has held senior executive roles including general manager, HR manager and training manager at major pharmacy chains.",
 "مدير تدريب في شركة الأندلس الطبية – مسؤول عن تدريب 450 مندوب مبيعات و 70 مدير مبيعات إقليمي.": "Training manager at Andalous Medical – responsible for training 450 sales reps and 70 regional sales managers.",
 "أكثر من 75 برنامجًا متقدمًا في: استراتيجيات الأعمال، التحول الرقمي، الذكاء الاصطناعي، القيادة": "More than 75 advanced programmes in: business strategy, digital transformation, artificial intelligence, leadership",
 "المشتريات ليست مجرد عملية شراء – إنها بوابة لتحقيق النزاهة، خفض التكاليف، وضمان نجاح المشاريع.": "Procurement is not just buying – it is the gateway to integrity, lower costs and successful projects.",
 "دبلوم إدارة الموارد البشرية (HRM Diploma) – الجامعة الأمريكية بالقاهرة (AUC) – تقدير ممتاز (A-)": "HRM Diploma – American University in Cairo (AUC) – excellent grade (A-)",
 "ماجستير – جامعة الإسكندرية (2023) – أطروحة: الكفاءات الأساسية المؤهلة لسوق العمل لطلاب البكالوريوس": "Master's – Alexandria University (2023) – thesis: core competencies for the labour market for undergraduate students",
 "لا أقدم تدريبًا فقط، بل أنقل خبرة 37 سنة في أرض المعركة الصيدلية – من الصيدلية إلى الإدارة العليا.": "I don't just train – I pass on 37 years of experience in the pharmacy battlefield, from the counter to senior management.",
 "ضابط مشتريات سابق – الهيئة المصرية العامة لمشروعات الصرف (EPADP) بتمويل من البنك الأفريقي للتنمية.": "Former procurement officer – Egyptian Public Authority for Drainage Projects (EPADP), funded by the African Development Bank.",
 "مصمم لنماذج بيعية مبتكرة مثل \"Customer Centric Selling Model\" و \"6 Impact Behaviors Selling Model\".": "Designer of innovative selling models such as the \"Customer Centric Selling Model\" and the \"6 Impact Behaviors Selling Model\".",
 "نجح في تمكين أكثر من 300 فرد (خاصة النساء والشباب) من خلال تزويدهم بمهارات الإدارة المالية الأساسية.": "Empowered more than 300 people (especially women and young people) with essential financial management skills.",
 "مصمم ومنفذ لأكثر من 100 برنامج تدريبي في مهارات البيع، استراتيجيات نمو الأعمال، CRM، وتطوير القيادة.": "Designed and delivered more than 100 training programmes in selling skills, business growth strategy, CRM and leadership development.",
 "التدريب الحقيقي لا يُلقى في قاعات مغلقة – يُمارس في أرض الميدان، ويُقاس بنتائج المبيعات وتطوير الفرق.": "Real training is not delivered in closed rooms – it is practised in the field and measured by sales results and team development.",
 "رئيسة قسم التدريب السابق في سانوفي – إدارة ميزانية التدريب وقياس العائد على الاستثمار التدريبي (ROI).": "Former head of training at Sanofi – managing the training budget and measuring training ROI.",
 "خبرة تتجاوز 15 عامًا في إدارة الموارد البشرية والشؤون الإدارية، عملت في قطاعات متعددة وفي مواقع قيادية.": "Over 15 years in HR and administrative affairs, working across sectors and in leadership roles.",
 "قامت بتدريب أكثر من 50 ألف متدرب عبر 10 برامج مختلفة، مع تحقيق تحسن متوسط 20% في مؤشرات الأداء الرئيسية.": "Trained more than 50,000 participants across 10 programmes, with an average 20% improvement in KPIs.",
 "فروع سفن تو في القاهرة الجديدة (التجمع الأول – الفرع الرئيسي)، المعادي الجديدة، مدينتي، والساحل الشمالي.": "Seven Two branches in New Cairo (First Settlement – flagship), New Maadi, Madinaty and the North Coast.",
 "مديرة التميز التجاري والتدريب السابقة في Abbvie – قيادة استراتيجية التميز التجاري على مستوى السوق المحلي.": "Former commercial excellence and training manager at AbbVie – led the commercial excellence strategy across the local market.",
 "مرشدة ريادة أعمال في Micromentor – تقدم جلسات تدريب فردي لرواد الأعمال في منطقة الشرق الأوسط وشمال أفريقيا.": "Entrepreneurship mentor at MicroMentor – running one-to-one coaching for entrepreneurs across MENA.",
 "ماهرة في تنظيف البيانات، تصميم النماذج البيانية، تطوير لوحات المعلومات (Dashboards)، وتتبع مؤشرات الأداء KPI.": "Skilled in data cleaning, data modelling, dashboard development and KPI tracking.",
 "البيانات ليست مجرد أرقام – إنها قصة تحتاج إلى من يرويها. أنا أساعد الشركات على تحويل بياناتها إلى قرارات ذكية.": "Data is not just numbers – it is a story that needs a storyteller. I help companies turn their data into smart decisions.",
 "أكثر من 25 سنة خبرة قيادية واستشارية في قطاعات متعددة (الرعاية الصحية، الأدوية، الزراعة، الصناعة، التكنولوجيا)": "More than 25 years of leadership and consulting across sectors (healthcare, pharma, agriculture, industry, technology)",
 "مديرة التعلم والتطوير التنظيمي السابقة في فاركو للأدوية – قامت بتطوير وتحليل احتياجات التطوير لجميع المستويات.": "Former learning and organisational development manager at Pharco Pharmaceuticals – analysed and built development needs across all levels.",
 "أكاديميك بابليشنج كونسلتانت في دار النشر العالمية Elsevier – تدريب الباحثين في الجامعات المصرية على النشر العلمي.": "Academic publishing consultant at Elsevier – training researchers at Egyptian universities on scientific publishing.",
 "عملت على مشاريع تحليل بيانات في القطاع الصحي – تنظيف وتحليل بيانات الرعاية الصحية وتصميم نماذج بيانات لإعداد التقارير.": "Worked on healthcare data analysis projects – cleaning and analysing health data and designing data models for reporting.",
 "أكثر من 10 سنوات خبرة في تصميم وتقديم برامج تدريبية في ريادة الأعمال، تطوير الأعمال، المبيعات والتسويق، والتطوير المهني.": "More than 10 years designing and delivering training in entrepreneurship, business development, sales and marketing, and career development.",
 "أؤمن بأن التدريب الحقيقي هو الذي يمكّن الأفراد بأدوات عملية تدفعهم للنجاح والاستقلالية الاقتصادية، مع قياس أثر ملموس ومستدام.": "I believe real training equips people with practical tools that drive success and financial independence, with measurable, lasting impact.",
 "خبير أول في المشتريات – وزارة البيئة المصرية – مشروع جرير القاهرة الكبرى لإدارة تلوث الهواء وتغير المناخ (بتمويل من البنك الدولي)": "Senior procurement expert – Egyptian Ministry of Environment – Greater Cairo Air Pollution and Climate Change Management Project (World Bank funded)",
 "أؤمن بأن التدريب الحقيقي هو الذي يحول المفاهيم المعقدة إلى نتائج ملموسة وقابلة للقياس، ويمكّن الأفراد والمؤسسات من تحقيق نمو مستدام.": "I believe real training turns complex concepts into tangible, measurable results and enables people and organisations to achieve sustainable growth.",
 "أشرف على مشتريات بقيمة أكثر من 250 مليون دولار بنسبة امتثال وخالية من العيوب لمشاريع البنك الدولي، البنك الأفريقي للتنمية، FIDIC، و NEC4.": "Oversaw procurement worth more than $250 million with full compliance on World Bank, African Development Bank, FIDIC and NEC4 projects.",
 "محمد عليان صاحب براند «سفن تو» (7 Two)، سلسلة مطاعم مصرية فرعها الرئيسي في التجمع الأول بالقاهرة الجديدة، وبتقدّم السندوتشات والشاورما والمشاوي.": "Mohamed Aliayan owns the Seven Two brand, an Egyptian restaurant chain whose flagship is in the First Settlement, New Cairo, serving sandwiches, shawarma and grills.",
 "لا أقدم نصائح فقط – أساعد المؤسسات على فهم لماذا وكيف ومن يجب أن يقود التغيير. التحول الحقيقي يحدث عندما تتحرك الاستراتيجية، الناس، المالية، والتكنولوجيا معًا.": "I don't just give advice – I help organisations understand why, how and who should lead change. Real transformation happens when strategy, people, finance and technology move together.",
 "تتركّز خبرتها في التخطيط الاستراتيجي للموارد البشرية، وتطوير المواهب، وتحوّل الموارد البشرية، ومراجعة التأمينات الاجتماعية والإعفاءات، وخطط المزايا والتعويضات، والالتزام.": "Her expertise centres on strategic HR planning, talent development, HR transformation, social insurance and exemption reviews, benefits and compensation plans, and compliance.",
 "مديرة تدريب سابقة في المركز الدولي لتكنولوجيا المعلومات – قادت مشاريع تدريبية مع وزارة الاتصالات، وزارة الداخلية، AMIDEAST، الجامعة الأمريكية بالقاهرة، ومبادرة حياة كريمة.": "Former training manager at the International Information Technology Centre – led training projects with the Ministry of Communications, Ministry of Interior, AMIDEAST, the American University in Cairo and the Hayah Karima initiative.",
 "فيديو تعريفي": "Intro video",
 "اضغط لتشغيل الفيديو": "Tap to play the video",
 "الخبرات الرئيسية": "Key experience",
 "المؤهلات والشهادات": "Qualifications and certificates",
 "أبرز الكورسات مع كوماتري": "Highlighted courses with Comatre",
 "بصمة التدريب": "Training signature",
 "نبذة": "Profile",
 "تشغيل الريل": "Play the reel",
 "إغلاق": "Close",
 "اضغط لتشغيل الريل": "Tap to play the reel",
 "شغل الفيديو": "Play the video",
 "تشغيل الفيديو": "Play the video"
};

  var CSS = ''
    + '.clang{display:inline-flex;align-items:center;justify-content:center;min-width:42px;height:34px;padding:0 11px;border-radius:999px;border:1.5px solid rgba(89,89,91,.28);background:rgba(255,255,255,.9);color:#3c4448;font:inherit;font-size:12.5px;font-weight:800;cursor:pointer;line-height:1;letter-spacing:.4px;box-shadow:0 2px 10px -6px rgba(28,39,51,.45);transition:border-color .2s,color .2s,background .2s;margin:0 2px}'
    + '.clang:hover{border-color:#62ba47;color:#2f7a20;background:#f3f9ef}'
    + '@media(max-width:520px){.clang{font-size:11px;padding:0 9px;min-width:0;height:30px}}'
    + 'html.en body{direction:ltr;text-align:left}'
    + 'html.en .bov{direction:ltr}'
    + 'html.en [style*="text-align:right"]{text-align:left!important}';

  var mode = 'ar';
  try { mode = localStorage.getItem('comatreLang') === 'en' ? 'en' : 'ar'; } catch (e) {}

  function addCSS() {
    if (document.getElementById('clangcss')) return;
    var s = document.createElement('style');
    s.id = 'clangcss';
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  function lookup(txt) {
    var k = txt.replace(/\s+/g, ' ').trim();
    if (!k) return null;
    var v = DICT[k];
    if (v === undefined && k.indexOf(' · ') > -1) {
      var alt = k.replace(/ · /g, ' | ');
      if (DICT[alt] !== undefined) v = DICT[alt];
    }
    if (v === undefined) {
      var q = k.match(/^«([\s\S]+)»$/);
      if (q && DICT[q[1]] !== undefined) v = '«' + DICT[q[1]] + '»';
    }
    if (v !== undefined) return v;
    /* أنماط فيها أرقام */
    var m = k.match(/^(\d+) محاضرات · (.+)$/);
    if (m) return m[1] + ' lectures · ' + m[2];
    return null;
  }

  function applyText(node) {
    var t = node.nodeValue;
    if (!t || !/[\u0600-\u06FF]/.test(t)) return;
    var en = lookup(t);
    if (en === null) return;
    if (node.__ar === undefined) node.__ar = t;
    var lead = t.match(/^\s*/)[0], trail = t.match(/\s*$/)[0];
    node.nodeValue = lead + en + trail;
  }

  function restoreText(node) {
    if (node.__ar !== undefined) { node.nodeValue = node.__ar; }
  }

  var ATTRS = ['placeholder', 'title', 'aria-label', 'alt'];

  function applyAttrs(el) {
    ATTRS.forEach(function (a) {
      var v = el.getAttribute && el.getAttribute(a);
      if (!v || !/[\u0600-\u06FF]/.test(v)) return;
      var en = lookup(v);
      if (en === null) return;
      if (!el.__arAttr) el.__arAttr = {};
      if (el.__arAttr[a] === undefined) el.__arAttr[a] = v;
      el.setAttribute(a, en);
    });
    if (el.tagName === 'INPUT' && (el.type === 'submit' || el.type === 'button') && el.value && /[\u0600-\u06FF]/.test(el.value)) {
      var e2 = lookup(el.value);
      if (e2 !== null) {
        if (!el.__arAttr) el.__arAttr = {};
        if (el.__arAttr.value === undefined) el.__arAttr.value = el.value;
        el.value = e2;
      }
    }
  }

  function restoreAttrs(el) {
    if (!el.__arAttr) return;
    Object.keys(el.__arAttr).forEach(function (a) {
      if (a === 'value') el.value = el.__arAttr[a];
      else el.setAttribute(a, el.__arAttr[a]);
    });
  }

  function walk(root, fnText, fnEl) {
    if (root.nodeType === 3) { fnText(root); return; }
    if (root.nodeType !== 1 && root.nodeType !== 9) return;
    if (root.nodeType === 1 && fnEl) fnEl(root);
    var tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
      acceptNode: function (n) {
        if (n.nodeType === 1 && /^(SCRIPT|STYLE|NOSCRIPT)$/i.test(n.tagName)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var n;
    while ((n = tw.nextNode())) {
      if (n.nodeType === 3) fnText(n);
      else if (fnEl) fnEl(n);
    }
  }

  function translateAll() {
    document.documentElement.setAttribute('dir', 'ltr');
    document.documentElement.setAttribute('lang', 'en');
    document.documentElement.classList.add('en');
    walk(document.body, applyText, applyAttrs);
    if (document.title) { var t = lookup(document.title); if (t) document.title = t; }
    var b = document.getElementById('comatreLang');
    if (b) { b.textContent = 'عربي'; b.setAttribute('aria-label', 'التبديل للعربية'); }
  }

  function restoreAll() {
    document.documentElement.setAttribute('dir', 'rtl');
    document.documentElement.setAttribute('lang', 'ar');
    document.documentElement.classList.remove('en');
    walk(document.body, restoreText, restoreAttrs);
    var b = document.getElementById('comatreLang');
    if (b) { b.textContent = 'English'; b.setAttribute('aria-label', 'Switch to English'); }
  }

  var observer = null;
  function startObserver() {
    if (observer || !window.MutationObserver) return;
    observer = new MutationObserver(function (muts) {
      muts.forEach(function (m) {
        if (m.type === 'childList') {
          Array.prototype.forEach.call(m.addedNodes, function (n) {
            if (n.nodeType === 1) walk(n, applyText, applyAttrs);
            else if (n.nodeType === 3) applyText(n);
          });
        } else if (m.type === 'attributes' && m.target) {
          applyAttrs(m.target);
        }
      });
    });
    observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ATTRS });
  }

  function addButton() {
    if (document.getElementById('comatreLang')) return;
    var nav = document.getElementById('nav');
    var logo = nav && nav.querySelector('.nlogo,.logo');
    if (!nav || !logo) return;
    var b = document.createElement('button');
    b.id = 'comatreLang';
    b.type = 'button';
    b.className = 'clang';
    b.textContent = 'English';
    b.setAttribute('aria-label', 'Switch to English');
    b.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      mode = (mode === 'en') ? 'ar' : 'en';
      try { localStorage.setItem('comatreLang', mode); } catch (e2) {}
      if (mode === 'en') { translateAll(); startObserver(); } else { restoreAll(); }
    });
    logo.parentNode.insertBefore(b, logo.nextSibling);
  }

  function init() {
    addCSS();
    addButton();
    if (mode === 'en') { translateAll(); startObserver(); }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
  window.addEventListener('load', function () { if (!document.getElementById('comatreLang')) addButton(); });

  window.comatreLang = { to: function (m) { mode = m; try { localStorage.setItem('comatreLang', m); } catch (e) {} if (m === 'en') { translateAll(); startObserver(); } else restoreAll(); } };
})();

/* ===== إعدادات الإدارة: رابط في الهيدر يظهر لحسابات الإدارة فقط ===== */
(function () {
  var ADMIN_EMAILS = ['m.elabd@comatre.com', 'a.mokhtar@comatre.com'];
  var CFG = {apiKey:"AIzaSyCziJ5js9cKcMjcOa5F_FELtGUpXQDOro4",authDomain:"comatre-academy.firebaseapp.com",projectId:"comatre-academy",storageBucket:"comatre-academy.firebasestorage.app",messagingSenderId:"240914646087",appId:"1:240914646087:web:94950844f78f6db1c15d62"};

  function style() {
    if (document.getElementById('navSettingsCss')) return;
    var s = document.createElement('style');
    s.id = 'navSettingsCss';
    s.textContent = '#navSettings{display:inline-flex;align-items:center;gap:6px}' +
      '@media(max-width:760px){#navSettings{padding:7px 9px}#navSettings .navset-t{display:none}}';
    document.head.appendChild(s);
  }

  function add() {
    if (document.getElementById('navSettings')) return;
    var box = document.querySelector('header#nav .nact') || document.querySelector('.nact');
    if (!box) return;
    var a = document.createElement('a');
    a.id = 'navSettings';
    a.className = 'nacct';
    a.href = 'settings.html';
    a.title = 'إعدادات الإدارة';
    a.setAttribute('aria-label', 'إعدادات الإدارة');
    a.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg><span class="navset-t">الإعدادات</span>';
    var ref = document.getElementById('myAcct') || box.querySelector('.ncta');
    if (ref && ref.parentNode === box) box.insertBefore(a, ref); else box.appendChild(a);
    style();
  }

  function remove() {
    var a = document.getElementById('navSettings');
    if (a) a.remove();
  }

  /* بنقرأ جلسة الدخول المحفوظة في المتصفح (اللي بتعملها صفحة الأكاديمية) من غير ما نعمل
     نسخة فايربيز تانية، عشان الرابط يظهر في كل الصفحات اللي فيها الهيدر. */
  function emailOf(v) {
    if (!v) return null;
    if (typeof v === 'string') {
      try { var o = JSON.parse(v); return (o && o.email) || null; } catch (e) { return null; }
    }
    return v.email || null;
  }

  function fromIDB(done) {
    var out = [], req;
    try { req = indexedDB.open('firebaseLocalStorageDb'); } catch (e) { return done(out); }
    req.onerror = function () { done(out); };
    req.onsuccess = function () {
      try {
        var db = req.result;
        if (!db.objectStoreNames.contains('firebaseLocalStorage')) return done(out);
        var all = db.transaction('firebaseLocalStorage', 'readonly').objectStore('firebaseLocalStorage').getAll();
        all.onerror = function () { done(out); };
        all.onsuccess = function () {
          var rows = all.result || [];
          for (var i = 0; i < rows.length; i++) {
            var row = rows[i] || {};
            if (String(row.fbase_key || '').indexOf('firebase:authUser') !== 0) continue;
            var em = emailOf(row.value);
            if (em) out.push(String(em).toLowerCase());
          }
          done(out);
        };
      } catch (e) { done(out); }
    };
  }

  function fromStore(store) {
    var out = [];
    try {
      for (var i = 0; i < store.length; i++) {
        var k = store.key(i) || '';
        if (k.indexOf('firebase:authUser') !== 0) continue;
        var em = emailOf(store.getItem(k));
        if (em) out.push(String(em).toLowerCase());
      }
    } catch (e) {}
    return out;
  }

  function check() {
    fromIDB(function (list) {
      var all = list.concat(fromStore(window.localStorage)).concat(fromStore(window.sessionStorage));
      var admin = false;
      for (var i = 0; i < all.length; i++) {
        if (ADMIN_EMAILS.indexOf(all[i]) >= 0) { admin = true; break; }
      }
      if (admin) add(); else remove();
    });
  }

  /* الدخول بيحصل في صفحة الأكاديمية بعد ما الصفحة تكون حملت، فالفحص بيتكرر أول 30 ثانية
     وبعد الرجوع للتاب، وكمان لو الصفحة نادت comatre:auth بعد الدخول. */
  var tries = 0;
  function loop() { check(); tries++; if (tries < 15) setTimeout(loop, 2000); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', loop);
  else loop();
  document.addEventListener('visibilitychange', function () { if (!document.hidden) check(); });
  window.addEventListener('focus', check);
  window.addEventListener('comatre:auth', check);
})();
