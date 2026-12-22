export type Gta6Cheat = {
  name: string;
  effect: string;
  unlock: string;
  code: string;
};

export type Gta6CheatGroup = {
  id: string;
  title: string;
  cheats: Gta6Cheat[];
};

export const GTA6_CHEATS_TITLE = "چیت GTA 6 برای PS5 و Xbox | همه ۶۱ رمز";
export const GTA6_CHEATS_DESCRIPTION =
  "لیست کامل چیت‌ها و رمزهای GTA 6 برای PS5 و Xbox Series X|S. روش فعال‌سازی با تلفن، شرط باز شدن هر کد و هشدار ذخیره و تروفی.";

export const GTA6_CHEAT_FAQS = [
  {
    question: "آیا GTA 6 چیت دارد؟",
    answer:
      "بله. ۶۱ چیت در پنج دسته بازیکن، مبارزه، اسپاون وسیله، محیط و فیلتر تصویر گزارش شده است. هیچ‌کدام قبل از تمام کردن داستان اصلی کار نمی‌کنند.",
  },
  {
    question: "چیت GTA 6 را چطور وارد کنیم؟",
    answer:
      "در حالت آزاد، D-pad بالا را بزنید تا تلفن باز شود. روی PS5 دکمه‌های L1 و R1 و روی Xbox دکمه‌های LB و RB را نگه دارید، سپس ترتیب جهت‌ها را با D-pad وارد کنید. کدها روی هر دو کنسول یکسان هستند.",
  },
  {
    question: "آیا چیت GTA 6 با شماره تلفن فعال می‌شود؟",
    answer:
      "خیر. برخلاف GTA 5، در GTA 6 شماره تلفن برای چیت وجود ندارد. همه رمزها ترتیب دکمه روی D-pad هستند.",
  },
  {
    question: "چرا چیت GTA 6 کار نمی‌کند؟",
    answer:
      "یا داستان را تمام نکرده‌اید، یا چالش همان چیت هنوز انجام نشده است. بعد از تیتراژ، منوی Cheats در بخش Progress شرط هر کد را نشان می‌دهد.",
  },
  {
    question: "آیا چیت ذخیره و تروفی را قطع می‌کند؟",
    answer:
      "بله. بعد از فعال کردن هر چیت، ذخیره بازی و دریافت تروفی یا Achievement تا پایان همان نشست غیرفعال می‌شود. قبل از استفاده ذخیره جداگانه بگیرید.",
  },
  {
    question: "آیا چیت ضدگلوله یا کم کردن Wanted در GTA 6 وجود دارد؟",
    answer:
      "خیر. در فهرست ۶۱تایی، چیت سلامتی بی‌نهایت یا پایین آوردن Wanted Level گزارش نشده است. نزدیک‌ترین گزینه‌ها Body Armor و No Fall Damage هستند.",
  },
] as const;

export const GTA6_CHEAT_GROUPS: Gta6CheatGroup[] = [
  {
    id: "player",
    title: "چیت‌های بازیکن",
    cheats: [
      {
        name: "$250,000",
        effect: "۲۵۰ هزار دلار به حساب اضافه می‌کند. تنها چیت پول بازی است.",
        unlock:
          "پس از اتمام داستان. IGN شرط کسب ۲۵۰ هزار دلار از فروش اجناس را هم ذکر کرده است.",
        code: "Up, Right, Down, Left, Up, Left, Down, Right",
      },
      {
        name: "Drunk",
        effect: "شما و همراهتان را مست می‌کند.",
        unlock: "خرج کردن ۲٬۵۰۰ دلار برای الکل",
        code: "Up, Left, Right, Up, Up, Left, Right, Up, Left, Right",
      },
      {
        name: "Raise Heat Level",
        effect: "سطح Heat را در نقشه بالا می‌برد.",
        unlock: "۲۵ بار فرار از Wanted سه‌ستاره",
        code: "Left, Down, Right, Down, Up, Down, Up",
      },
      {
        name: "Raise Wanted Level",
        effect: "سطح Wanted را در نقشه بالا می‌برد.",
        unlock: "۵۰ بار فرار از Wanted سه‌ستاره",
        code: "Left, Down, Right, Down, Up, Right, Up",
      },
      {
        name: "Unlimited Focus",
        effect: "Focus تمام نمی‌شود.",
        unlock:
          "پس از اتمام داستان. IGN شرط ۱۰۰ هدشات را هم ذکر کرده است.",
        code: "Down, Up, Up, Down, Up, Down, Up, Down, Up, Right",
      },
      {
        name: "No Fall Damage",
        effect: "آسیب سقوط حذف می‌شود.",
        unlock: "۲۰ بار زنده‌ماندن بعد از سقوط آزاد از ۴۰ فوت",
        code: "Down, Up, Up, Up, Up, Up, Up, Up, Down",
      },
      {
        name: "Parachute",
        effect: "چتر نجات به تجهیزات اضافه می‌شود.",
        unlock: "۵۰ پرش یا BASE jump از ارتفاع ۳۰۰ فوت یا بیشتر",
        code: "Right, Up, Left, Up, Right, Up, Left, Up, Right",
      },
      {
        name: "Body Armor",
        effect: "زره بدن به تجهیزات اضافه می‌شود.",
        unlock: "۱۰۰ تمرین ورزشی",
        code: "Down, Up, Left, Up, Up, Up, Up, Up, Down, Down",
      },
      {
        name: "Repair Vehicle",
        effect: "وسیله فعلی را کامل تعمیر می‌کند.",
        unlock:
          "مقام اول در ۱۰ مسابقه Gellhorn Raceway، Thrillbilly Mud Club و Boone Speedway",
        code: "Right, Down, Down, Right, Down, Right, Right, Down",
      },
      {
        name: "Unlimited Nitrous",
        effect: "نیتروس و سوخت وسایل تمام نمی‌شود.",
        unlock: "۵۰ پرش نمایشی",
        code: "Right, Down, Down, Right, Down, Right, Right, Left",
      },
    ],
  },
  {
    id: "combat",
    title: "چیت‌های مبارزه",
    cheats: [
      {
        name: "Max Ammo",
        effect: "مهمات همه سلاح‌ها را پر می‌کند.",
        unlock: "۲۵ مدال برنز یا بالاتر در میدان تیر",
        code: "Down, Up, Right, Down, Left, Left, Up, Up, Down, Left",
      },
      {
        name: "Infinite Ammo",
        effect: "مهمات تمام نمی‌شود.",
        unlock: "۲۵ مدال نقره یا بالاتر در میدان تیر",
        code: "Down, Up, Right, Down, Left, Left, Up, Down, Down, Down",
      },
      {
        name: "No Reload",
        effect: "مهمات تمام نمی‌شود و نیازی به خشاب‌گذاری نیست.",
        unlock: "۲۵ مدال طلا در میدان تیر",
        code: "Down, Up, Right, Down, Left, Left, Up, Down, Down, Up",
      },
      {
        name: "All Explosive Weapons",
        effect: "همه سلاح‌های انفجاری با مهمات کامل اضافه می‌شود.",
        unlock: "پرتاب ۱۰۰ نارنجک",
        code: "Right, Up, Left, Up, Right, Up, Left, Up, Left",
      },
      {
        name: "Incendiary Ammo",
        effect: "همه مهمات آتش‌زا می‌شود.",
        unlock: "سوزاندن ۱۰۰ دشمن با آتش",
        code: "Down, Up, Right, Down, Left, Down, Up, Right, Down, Down",
      },
      {
        name: "Exploding Bottles",
        effect: "بطری‌ها با آسیب دیدن منفجر می‌شوند.",
        unlock: "پرتاب ۱۰۰ مولوتوف",
        code: "Down, Up, Left, Left, Right, Down, Down, Up, Left",
      },
      {
        name: "Explosive Shotgun",
        effect: "شاتگان Mason & Keen Shortstraw با گلوله انفجاری اضافه می‌شود.",
        unlock: "زدن ۱۰۰ دشمن با آسیب انفجاری",
        code: "Down, Up, Right, Down, Left, Down, Up, Right, Down, Left",
      },
      {
        name: "Hauners H-AT",
        effect: "سلاح Hauners H-AT به تجهیزات اضافه می‌شود.",
        unlock: "منفجر کردن ۱۰۰ وسیله",
        code: "Right, Up, Left, Up, Right, Up, Left, Up, Up",
      },
      {
        name: "Attack Force",
        effect: "گلوله و ضربه نزدیک هدف را پرتاب می‌کند.",
        unlock:
          "پس از اتمام داستان. IGN شرط کشتن یا ناک‌اوت ۱۰۰ دشمن با مبارزه تن‌به‌تن را هم ذکر کرده است.",
        code: "Down, Up, Left, Left, Right, Down, Down, Up, Down",
      },
      {
        name: "Exploding Balls",
        effect: "توپ‌های ورزشی با برخورد منفجر می‌شوند.",
        unlock: "زدن ۲۰ دشمن با آسیب انفجاری",
        code: "Down, Up, Left, Left, Right, Down, Down, Up, Right",
      },
      {
        name: "Vehicle Force",
        effect: "برخورد وسیله هدف را پرتاب می‌کند.",
        unlock: "کشتن ۲۵ دشمن با وسیله نقلیه",
        code: "Down, Up, Left, Left, Right, Down, Left, Up, Down",
      },
    ],
  },
  {
    id: "vehicles",
    title: "چیت‌های اسپاون وسیله",
    cheats: [
      {
        name: "Interstate Ambulance",
        effect: "آمبولانس Interstate را ظاهر می‌کند.",
        unlock: "پیدا کردن Interstate Ambulance در منوی Progress",
        code: "Left, Up, Right, Down, Left, Right, Right, Right",
      },
      {
        name: "Airboat 09",
        effect: "قایق Airboat 09 را ظاهر می‌کند.",
        unlock: "۵ چالش بقا",
        code: "Left, Up, Right, Down, Left, Down, Up, Right",
      },
      {
        name: "Bravado Banshee",
        effect: "ماشین Bravado Banshee را ظاهر می‌کند.",
        unlock: "تمام چالش‌های مبارزه",
        code: "Left, Up, Right, Down, Left, Right, Up, Left",
      },
      {
        name: "Nagasaki Carbon RS",
        effect: "موتور Nagasaki Carbon RS را ظاهر می‌کند.",
        unlock: "تمام چالش‌های اکتشاف",
        code: "Left, Up, Right, Down, Left, Left, Up, Up",
      },
      {
        name: "Maibatsu Boomazoom",
        effect: "وسیله Maibatsu Boomazoom را ظاهر می‌کند.",
        unlock: "۵ چالش خرید",
        code: "Left, Up, Right, Down, Left, Left, Up, Left",
      },
      {
        name: "Tuff BMX",
        effect: "دوچرخه Tuff BMX را ظاهر می‌کند.",
        unlock: "۵ چالش تناسب اندام",
        code: "Left, Up, Right, Down, Left, Left, Up, Right",
      },
      {
        name: "'65 Vapid Dominator",
        effect: "ماشین کلاسیک Vapid Dominator مدل ۶۵ را ظاهر می‌کند.",
        unlock: "تمام چالش‌های تناسب اندام",
        code: "Left, Up, Right, Down, Left, Right, Left, Right",
      },
      {
        name: "Progen Emerus",
        effect: "ماشین Progen Emerus را ظاهر می‌کند.",
        unlock: "تمام چالش‌های وسیله نقلیه",
        code: "Left, Up, Right, Down, Left, Right, Up, Right",
      },
      {
        name: "Inflatable Flamingo",
        effect: "فلامینگو بادی را ظاهر می‌کند.",
        unlock: "نابود کردن ۵۰ فلامینگو",
        code: "Left, Up, Right, Down, Left, Down, Up, Down",
      },
      {
        name: "Hauners P-996 Lazer",
        effect: "جت Hauners P-996 Lazer را ظاهر می‌کند.",
        unlock: "تمام چالش‌های بازی",
        code: "Left, Up, Right, Down, Left, Up, Up, Down",
      },
      {
        name: "Vapid Stanier G2 Taxi",
        effect: "تاکسی Vapid Stanier G2 را ظاهر می‌کند.",
        unlock: "۵ چالش ورزشی",
        code: "Left, Up, Right, Down, Left, Right, Right, Left",
      },
      {
        name: "MTL Pumper",
        effect: "ماشین آتش‌نشانی MTL Pumper را ظاهر می‌کند.",
        unlock: "پیدا کردن MTL Pumper در منوی Progress",
        code: "Left, Up, Right, Down, Left, Right, Right, Up",
      },
      {
        name: "HVY Bulldozer",
        effect: "بولدوزر HVY را ظاهر می‌کند.",
        unlock: "پیدا کردن HVY Bulldozer در منوی Progress",
        code: "Left, Up, Right, Down, Left, Right, Right, Down",
      },
      {
        name: "Lapwing Mallard",
        effect: "هواپیمای Lapwing Mallard را ظاهر می‌کند.",
        unlock: "۵ چالش وسیله نقلیه",
        code: "Left, Up, Right, Down, Left, Up, Up, Up",
      },
      {
        name: "Brimstone Golfer",
        effect: "ماشین گلف Brimstone Golfer را ظاهر می‌کند.",
        unlock: "تمام چالش‌های ورزشی",
        code: "Left, Up, Right, Down, Left, Right, Up, Down",
      },
      {
        name: "Nagasaki Sea Sparrow",
        effect: "بالگرد Nagasaki Sea Sparrow را ظاهر می‌کند.",
        unlock: "۵ چالش اکتشاف",
        code: "Left, Up, Right, Down, Left, Up, Up, Right",
      },
      {
        name: "Maibatsu Sanchez",
        effect: "موتور Maibatsu Sanchez را ظاهر می‌کند.",
        unlock: "۵ چالش جنایی",
        code: "Left, Up, Right, Down, Left, Left, Right, Up",
      },
      {
        name: "Hauners Rhino Tank",
        effect: "تانک Hauners Rhino را ظاهر می‌کند.",
        unlock: "تمام چالش‌های بقا",
        code: "Left, Up, Right, Down, Left, Right, Left, Up",
      },
      {
        name: "Speeder 700 GT",
        effect: "قایق Speeder 700 GT را ظاهر می‌کند.",
        unlock: "۵ چالش مبارزه",
        code: "Left, Up, Right, Down, Left, Down, Up, Up",
      },
      {
        name: "Truffade Thrax",
        effect: "ماشین Truffade Thrax را ظاهر می‌کند.",
        unlock: "تمام چالش‌های خرید",
        code: "Left, Up, Right, Down, Left, Right, Up, Up",
      },
      {
        name: "Western Zombie Bobber",
        effect: "موتور Western Zombie Bobber را ظاهر می‌کند.",
        unlock: "تمام چالش‌های جنایی",
        code: "Left, Up, Right, Down, Left, Left, Up, Down",
      },
    ],
  },
  {
    id: "environment",
    title: "چیت‌های محیط",
    cheats: [
      {
        name: "Move Time Forward",
        effect: "ساعت بازی را جلو می‌برد.",
        unlock: "پیدا کردن ۱۰ ساعت کلکسیونی",
        code: "Down, Right, Up, Down, Right, Up, Up",
      },
      {
        name: "Pause Time of Day",
        effect: "زمان روز را متوقف می‌کند.",
        unlock: "پیدا کردن ۲۰ ساعت کلکسیونی",
        code: "Down, Right, Up, Down, Right, Up, Left",
      },
      {
        name: "Cycle Weather",
        effect: "وضعیت آب‌وهوا را تغییر می‌دهد.",
        unlock:
          "آشکار کردن کل نقشه. بعضی راهنماها اتمام داستان را هم کافی دانسته‌اند.",
        code: "Down, Right, Up, Down, Right, Up, Right",
      },
    ],
  },
  {
    id: "filters",
    title: "چیت‌های فیلتر تصویر",
    cheats: [
      {
        name: "Golden Hour",
        effect: "فیلتر طلایی با نسبت تصویر عریض اعمال می‌کند.",
        unlock: "۴ ساعت دست گرفتن با همراه",
        code: "Down, Down, Up, Right, Right, Up, Left, Left, Up, Up",
      },
      {
        name: "Powdered Sugar",
        effect: "دنیا را سفید با درخشش نشان می‌دهد.",
        unlock: "اسکن همه زباله‌های فضایی با WAiNK",
        code: "Down, Down, Up, Right, Right, Up, Left, Left, Up, Right",
      },
      {
        name: "Pinhole",
        effect: "فیلتر دوربین پین‌هول اعمال می‌کند.",
        unlock: "پاکسازی ۲۵ عملیات باند با همراه",
        code: "Down, Down, Up, Right, Right, Up, Left, Left, Up, Down",
      },
      {
        name: "Neon Jungle",
        effect: "درخشش نئونی به دنیا اضافه می‌کند.",
        unlock: "پیدا کردن هر ۱۶ وسیله Girlypop",
        code: "Down, Down, Up, Right, Right, Up, Left, Left, Up, Left",
      },
      {
        name: "Yesteryear",
        effect: "فیلتر تلویزیون CRT سیاه‌وسفید اعمال می‌کند.",
        unlock: "پیدا کردن Ridgway",
        code: "Down, Down, Up, Right, Right, Up, Left, Left, Right, Up",
      },
      {
        name: "Cataclysm",
        effect: "دنیا را با دود تیره پر می‌کند.",
        unlock: "پیدا کردن Martha's Vamos در منوی Progress",
        code: "Down, Down, Up, Right, Right, Up, Left, Left, Right, Right",
      },
      {
        name: "Videotape",
        effect: "فیلتر نوار ویدیویی اعمال می‌کند.",
        unlock: "۵۰ فعالیت با همراه",
        code: "Down, Down, Up, Right, Right, Up, Left, Left, Right, Down",
      },
      {
        name: "Dark Mirror",
        effect: "دنیا را وارونه و سیاه می‌کند.",
        unlock: "فروش وسیله به ارزش ۵۰۰ هزار دلار",
        code: "Down, Down, Up, Right, Right, Up, Left, Left, Right, Left",
      },
      {
        name: "Migraine",
        effect: "فیلتر تار و اعوجاج اعمال می‌کند.",
        unlock: "۶ دقیقه زنده‌ماندن با Wanted شش‌ستاره",
        code: "Down, Down, Up, Right, Right, Up, Left, Left, Down, Up",
      },
      {
        name: "Dollhouse",
        effect: "فیلتر پررنگ با نسبت تصویر باریک اعمال می‌کند.",
        unlock: "۸ ساعت وقت گذراندن با همراه",
        code: "Down, Down, Up, Right, Right, Up, Left, Left, Down, Right",
      },
      {
        name: "Bubblegum",
        effect: "دنیا را بنفش و زرد با درخشش نشان می‌دهد.",
        unlock: "پیدا کردن هر ۲۴ کارت کلکسیونی فلامینگوهای Vice City",
        code: "Down, Down, Up, Right, Right, Up, Left, Left, Down, Down",
      },
      {
        name: "Fast Forward",
        effect: "تاری حرکت اضافه می‌کند و حرکت ابرها را تند می‌کند.",
        unlock: "۵۰ مدیتیشن",
        code: "Down, Down, Up, Right, Right, Up, Left, Left, Down, Left",
      },
      {
        name: "Fisheye",
        effect: "فیلتر چشم‌ماهی اعمال می‌کند.",
        unlock: "گرفتن ۱۰۰ ماهی",
        code: "Down, Down, Up, Right, Right, Up, Left, Left, Left, Up",
      },
      {
        name: "Faded Glory",
        effect: "فیلتر تلویزیون CRT رنگی اعمال می‌کند.",
        unlock: "۵۰ سرقت فروشگاه با همراه",
        code: "Down, Down, Up, Right, Right, Up, Left, Left, Left, Right",
      },
      {
        name: "Pixel Art",
        effect: "فیلتر پیکسلی اعمال می‌کند.",
        unlock: "فروش کلکسیون به ارزش ۲۵۰ هزار دلار",
        code: "Down, Down, Up, Right, Right, Up, Left, Left, Left, Down",
      },
      {
        name: "Hellscape",
        effect: "دنیا را قرمز و نارنجی با موج گرما نشان می‌دهد.",
        unlock: "دزدیدن ۱۰۰ وسیله پلیس",
        code: "Down, Down, Up, Right, Right, Up, Left, Left, Left, Left",
      },
    ],
  },
];

export function getAllGta6Cheats() {
  return GTA6_CHEAT_GROUPS.flatMap((group) => group.cheats);
}

const DIRECTION_FA: Record<string, string> = {
  Up: "بالا",
  Down: "پایین",
  Left: "چپ",
  Right: "راست",
};

export function formatGta6CheatCode(code: string) {
  return code
    .split(",")
    .map((part) => DIRECTION_FA[part.trim()] ?? part.trim())
    .join("، ");
}
