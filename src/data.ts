/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Scene, TimelineMarker } from './types';

export const DEFAULTSCENES: Scene[] = [
  {
    id: 1,
    audioId: 1,
    audioStart: 0,
    audioEnd: 8,
    title: "در همین لحظه",
    subTitle: "میلیاردها دلار پول در جریان است",
    description: "",
    keyPoints: []
  },
  {
    id: 2,
    audioId: 1,
    audioStart: 8,
    title: "تو میخری",
    subTitle: "آنها ثروتمند میشوند",
    description: "",
    keyPoints: []
  },
  {
    id: 3,
    audioId: 2,
    audioStart: 0,
    audioEnd: 8,
    title: "تو کار میکنی",
    subTitle: "آنها سود میبرند",
    description: "",
    keyPoints: []
  },
  {
    id: 4,
    audioId: 2,
    audioStart: 8,
    title: "تو ارزش میسازی",
    subTitle: "آنها مالک میشوند",
    description: "",
    keyPoints: []
  },
  {
    id: 5,
    audioId: 3,
    audioStart: 0,
    audioEnd: 8,
    title: "اما اگر قوانین بازی عوض شود؟",
    subTitle: "تصور کن همه چیز متفاوت باشد",
    description: "",
    keyPoints: []
  },
  {
    id: 6,
    audioId: 3,
    audioStart: 8,
    title: "پلتفرمی که تو را مالک میکند",
    subTitle: "با هر خریدی که انجام میدهی",
    description: "",
    keyPoints: []
  },
  {
    id: 7,
    audioId: 4,
    audioStart: 0,
    audioEnd: 8,
    title: "مثلاً آمازون",
    subTitle: "با هر خرید، بخشی از سهام آمازون مال تو شود",
    description: "",
    keyPoints: []
  },
  {
    id: 8,
    audioId: 4,
    audioStart: 8,
    title: "نه وعده و وعید تبلیغاتی",
    subTitle: "واقعی، تضمین شده، شفاف و هفتگی",
    description: "",
    keyPoints: []
  },
  {
    id: 9,
    audioId: 5,
    audioStart: 0,
    audioEnd: 8,
    title: "بلاکچین",
    subTitle: "تکنولوژی ای که همه چیز را تغییر داد",
    description: "",
    keyPoints: []
  },
  {
    id: 10,
    audioId: 5,
    audioStart: 8,
    title: "جامعه آن را بیتکوین میشناسد",
    subTitle: "اما این فقط یک نگاه سطحی است",
    description: "",
    keyPoints: []
  },
  {
    id: 11,
    audioId: 6,
    audioStart: 0,
    audioEnd: 8,
    title: "بلاکچین را ساده کنیم",
    subTitle: "زنجیره ای از بلاک های به هم پیوسته",
    description: "",
    keyPoints: []
  },
  {
    id: 12,
    audioId: 6,
    audioStart: 8,
    title: "اطلاعات رمزنگاری، پردازش و ذخیره میشود",
    subTitle: "به صورت شفاف و غیرمتمرکز",
    description: "",
    keyPoints: []
  },
  {
    id: 13,
    audioId: 7,
    audioStart: 0,
    audioEnd: 8,
    title: "اطلاعات قابل تغییر نیست",
    subTitle: "هک ناپذیر و تغییر ناپذیر",
    description: "",
    keyPoints: []
  },
  {
    id: 14,
    audioId: 7,
    audioStart: 8,
    title: "ساتوشی ناکاموتو",
    subTitle: "اولین کسی که از این تکنولوژی استفاده کرد — سال ۲۰۰۹",
    description: "",
    keyPoints: []
  },
  {
    id: 15,
    audioId: 8,
    audioStart: 0,
    audioEnd: 8,
    title: "بیتکوین",
    subTitle: "اولین دارایی دیجیتال غیرمتمرکز جهان",
    description: "",
    keyPoints: []
  },
  {
    id: 16,
    audioId: 8,
    audioStart: 8,
    title: "بیتکوین فقط پول را غیرمتمرکز کرد",
    subTitle: "یک قرارداد هوشمند اختصاصی برای دارایی",
    description: "",
    keyPoints: []
  },
  {
    id: 17,
    audioId: 9,
    audioStart: 0,
    audioEnd: 8,
    title: "اتریوم",
    subTitle: "ایده ای جدیدتر و قدرتمندتر",
    description: "",
    keyPoints: []
  },
  {
    id: 18,
    audioId: 9,
    audioStart: 8,
    title: "قرارداد های هوشمند نسل جدید",
    subTitle: "هر ایده ای را بدون دخالت انسان اجرا کن",
    description: "",
    keyPoints: []
  },
  {
    id: 19,
    audioId: 10,
    audioStart: 0,
    audioEnd: 8,
    title: "بدون دخالت انسان",
    subTitle: "نه میشود تغییرش داد، نه میشود از بینش برد",
    description: "",
    keyPoints: []
  },
  {
    id: 20,
    audioId: 10,
    audioStart: 8,
    title: "قرارداد هوشمند چیست؟",
    subTitle: "برنامه ای که همه چیز را خودکار اجرا میکند",
    description: "",
    keyPoints: []
  },
  {
    id: 21,
    audioId: 11,
    audioStart: 0,
    audioEnd: 8,
    title: "مثال واقعی",
    subTitle: "قراردادی برای مالکین سهام یک شرکت",
    description: "",
    keyPoints: []
  },
  {
    id: 22,
    audioId: 11,
    audioStart: 8,
    title: "به جای کلی قرارداد پیچیده",
    subTitle: "یک اسمارت کانترکت کافی است",
    description: "",
    keyPoints: []
  },
  {
    id: 23,
    audioId: 12,
    audioStart: 0,
    audioEnd: 8,
    title: "تأیید با کیف پول دیجیتال",
    subTitle: "طرفین از طریق ولت خود تأیید میکنند",
    description: "",
    keyPoints: []
  },
  {
    id: 24,
    audioId: 12,
    audioStart: 8,
    title: "سود در تاریخ مشخص پرداخت میشود",
    subTitle: "قرارداد هوشمند به طور خودکار عمل میکند",
    description: "",
    keyPoints: []
  },
  {
    id: 25,
    audioId: 13,
    audioStart: 0,
    audioEnd: 8,
    title: "بدون بانک، بدون وکیل، بدون واسطه",
    subTitle: "مستقیم از ولت شرکت به ولت سهامداران",
    description: "",
    keyPoints: []
  },
  {
    id: 26,
    audioId: 13,
    audioStart: 8,
    title: "ایده های زیادی شکل گرفتند",
    subTitle: "استارتاپ ها و پروژه های دیجیتال بر پایه بلاکچین",
    description: "",
    keyPoints: []
  },
  {
    id: 27,
    audioId: 14,
    audioStart: 0,
    audioEnd: 8,
    title: "چطور رمزارز به دست بیاوریم؟",
    subTitle: "سه روش اصلی وجود دارد",
    description: "",
    keyPoints: []
  },
  {
    id: 28,
    audioId: 14,
    audioStart: 8,
    title: "روش اول: خرید از صرافی",
    subTitle: "سادهترین راه، اما چند ده هزار دلار هزینه دارد",
    description: "",
    keyPoints: []
  },
  {
    id: 29,
    audioId: 15,
    audioStart: 0,
    audioEnd: 8,
    title: "روش دوم: ماینینگ",
    subTitle: "استخراج با دستگاه های ماینر",
    description: "",
    keyPoints: []
  },
  {
    id: 30,
    audioId: 15,
    audioStart: 8,
    title: "اثبات کار (Proof of Work)",
    subTitle: "مصرف برق بالا، سرعت پردازش بالا، استخراج بیتکوین",
    description: "",
    keyPoints: []
  },
  {
    id: 31,
    audioId: 16,
    audioStart: 0,
    audioEnd: 8,
    title: "روش سوم: اثبات سهام (Proof of Stake)",
    subTitle: "قفل کردن اتریوم در کیف پول و استخراج رمزارز",
    description: "",
    keyPoints: []
  },
  {
    id: 32,
    audioId: 16,
    audioStart: 8,
    title: "این دو روش قدیمی شده اند",
    subTitle: "هزینه بالا، نقطه ورود خوبی نیستند",
    description: "",
    keyPoints: []
  },
  {
    id: 33,
    audioId: 17,
    audioStart: 0,
    audioEnd: 8,
    title: "از سال ۲۰۲۱",
    subTitle: "روشی جدید ظهور کرد",
    description: "",
    keyPoints: []
  },
  {
    id: 34,
    audioId: 17,
    audioStart: 8,
    title: "اثبات خرید و فروش کالا و خدمات",
    subTitle: "پلتفرمی جدید در بستر اتریوم",
    description: "",
    keyPoints: []
  },
  {
    id: 35,
    audioId: 18,
    audioStart: 0,
    audioEnd: 8,
    title: "نیازی به دستگاه ماینر نیست",
    subTitle: "نیازی به سرمایه گذاری سنگین نیست",
    description: "",
    keyPoints: []
  },
  {
    id: 36,
    audioId: 18,
    audioStart: 8,
    title: "کافی است اطلاعات خرید و فروشت را ثبت کنی",
    subTitle: "روی بلاکچین اتریوم",
    description: "",
    keyPoints: []
  },
  {
    id: 37,
    audioId: 19,
    audioStart: 0,
    audioEnd: 8,
    title: "و رمزارز ARC استخراج کنی",
    subTitle: "Asset Right Coin",
    description: "",
    keyPoints: []
  },
  {
    id: 38,
    audioId: 19,
    audioStart: 8,
    title: "ARC مخفف Asset Right Coin است",
    subTitle: "یعنی مالکیت یا حق شما از یک دارایی",
    description: "",
    keyPoints: []
  },
  {
    id: 39,
    audioId: 20,
    audioStart: 0,
    audioEnd: 8,
    title: "ARC فقط یک دارایی نیست",
    subTitle: "سهام مالکیت از تمام فروشگاه های غیرمتمرکز پلتفرم",
    description: "",
    keyPoints: []
  },
  {
    id: 40,
    audioId: 20,
    audioStart: 8,
    title: "ارزش هر واحد ARC امروز",
    subTitle: "صد هزار دلار و هر هفته در حال افزایش",
    description: "",
    keyPoints: []
  },
  {
    id: 41,
    audioId: 21,
    audioStart: 0,
    audioEnd: 8,
    title: "این پلتفرم چگونه کار میکند؟",
    subTitle: "فقط کاری کن که هر هفته انجام میدهی",
    description: "",
    keyPoints: []
  },
  {
    id: 42,
    audioId: 21,
    audioStart: 8,
    title: "خرید، فروش، مشارکت در توسعه",
    subTitle: "همان خریدهای روتین روزانه ات",
    description: "",
    keyPoints: []
  },
  {
    id: 43,
    audioId: 22,
    audioStart: 0,
    audioEnd: 8,
    title: "و ARC استخراج کن",
    subTitle: "بدون هیچ هزینه اضافی",
    description: "",
    keyPoints: []
  },
  {
    id: 44,
    audioId: 22,
    audioStart: 8,
    title: "ارزش ARC از کجا میآید؟",
    subTitle: "از همان حاشیه سود خرید کالاها",
    description: "",
    keyPoints: []
  },
  {
    id: 45,
    audioId: 23,
    audioStart: 0,
    audioEnd: 8,
    title: "قبلاً این سود میرفت توی جیب واسطه ها",
    subTitle: "اما حالا وارد خزانه میشود",
    description: "",
    keyPoints: []
  },
  {
    id: 46,
    audioId: 23,
    audioStart: 8,
    title: "خزانه ای شیشه ای و شفاف",
    subTitle: "قفل شده و تضمین شده در بلاکچین",
    description: "",
    keyPoints: []
  },
  {
    id: 47,
    audioId: 24,
    audioStart: 0,
    audioEnd: 8,
    title: "هر هفته ARC ضرب میشود",
    subTitle: "بر اساس موجودی خزانه آن هفته",
    description: "",
    keyPoints: []
  },
  {
    id: 48,
    audioId: 24,
    audioStart: 8,
    title: "به صورت عادلانه تقسیم میشود",
    subTitle: "بین کسانی که در آن هفته مشارکت داشتند",
    description: "",
    keyPoints: []
  },
  {
    id: 49,
    audioId: 25,
    audioStart: 0,
    audioEnd: 8,
    title: "هر ARC نماینده ثروت واقعی است",
    subTitle: "مالکیت همگانی که همه در آن نفع دارند",
    description: "",
    keyPoints: []
  },
  {
    id: 50,
    audioId: 25,
    audioStart: 8,
    title: "یک مثال عددی",
    subTitle: "بیایید دقیق حساب کنیم",
    description: "",
    keyPoints: []
  },
  {
    id: 51,
    audioId: 26,
    audioStart: 0,
    audioEnd: 8,
    title: "۱۰۰۰ دلار خرید از فروشگاه های پلتفرم",
    subTitle: "چقدر ARC استخراج میکنی؟",
    description: "",
    keyPoints: []
  },
  {
    id: 52,
    audioId: 26,
    audioStart: 8,
    title: "۰.۰۰۲ واحد ARC استخراج میکنی",
    subTitle: "دوهزارم از یک واحد",
    description: "",
    keyPoints: []
  },
  {
    id: 53,
    audioId: 27,
    audioStart: 0,
    audioEnd: 8,
    title: "ارزش امروز آن: ۲۰۰ دلار",
    subTitle: "بر اساس قیمت صد هزار دلاری هر واحد",
    description: "",
    keyPoints: []
  },
  {
    id: 54,
    audioId: 27,
    audioStart: 8,
    title: "این تخفیف نیست",
    subTitle: "این سهام است",
    description: "",
    keyPoints: []
  },
  {
    id: 55,
    audioId: 28,
    audioStart: 0,
    audioEnd: 8,
    title: "هر کس بیشتر خرید کند",
    subTitle: "ارزش سهام تو بیشتر میشود",
    description: "",
    keyPoints: []
  },
  {
    id: 56,
    audioId: 28,
    audioStart: 8,
    title: "اوایل ۲۰۲۱",
    subTitle: "بابت هر خرید ۱۰۰۰ دلاری، یک واحد ARC",
    description: "",
    keyPoints: []
  },
  {
    id: 57,
    audioId: 29,
    audioStart: 0,
    audioEnd: 8,
    title: "آن موقع قیمت هر واحد: ۲۰۰ دلار",
    subTitle: "چون هنوز پشتوانه زیادی نداشت",
    description: "",
    keyPoints: []
  },
  {
    id: 58,
    audioId: 29,
    audioStart: 8,
    title: "امروز خزانه بزرگتر شده",
    subTitle: "و ارزش هزاران برابر شده",
    description: "",
    keyPoints: []
  },
  {
    id: 59,
    audioId: 30,
    audioStart: 0,
    audioEnd: 8,
    title: "درست مثل بیتکوین",
    subTitle: "روز های اول چند دلار، امروز چند ده هزار دلار",
    description: "",
    keyPoints: []
  },
  {
    id: 60,
    audioId: 30,
    audioStart: 8,
    title: "کسی که سال ۲۰۲۱ خرید ۱۰۰۰ دلاری کرد",
    subTitle: "امروز ۱۰۰,۰۰۰ دلار دارد",
    description: "",
    keyPoints: []
  },
  {
    id: 61,
    audioId: 31,
    audioStart: 0,
    audioEnd: 8,
    title: "با همین نسبت دارایی تو هم رشد میکند",
    subTitle: "در طول ۵ سال آینده",
    description: "",
    keyPoints: []
  },
  {
    id: 62,
    audioId: 31,
    audioStart: 8,
    title: "دسته بندی محصولات پلتفرم",
    subTitle: "چه چیزهایی میتوانی بخری؟",
    description: "",
    keyPoints: []
  },
  {
    id: 63,
    audioId: 32,
    audioStart: 0,
    audioEnd: 8,
    title: "مد و فشن",
    subTitle: "پوشاک و اکسسوری با استخراج ARC",
    description: "",
    keyPoints: []
  },
  {
    id: 64,
    audioId: 32,
    audioStart: 8,
    title: "هنر و صنایع دستی",
    subTitle: "آثار هنری منحصر به فرد در اکوسیستم",
    description: "",
    keyPoints: []
  },
  {
    id: 65,
    audioId: 33,
    audioStart: 0,
    audioEnd: 8,
    title: "سلامتی و تندرستی",
    subTitle: "محصولات سلامت با پشتوانه بلاکچین",
    description: "",
    keyPoints: []
  },
  {
    id: 66,
    audioId: 33,
    audioStart: 8,
    title: "آرایشی و زیبایی",
    subTitle: "محصولات زیبایی در شبکه غیرمتمرکز",
    description: "",
    keyPoints: []
  },
  {
    id: 67,
    audioId: 34,
    audioStart: 0,
    audioEnd: 8,
    title: "مکمل غذایی و ارگانیک",
    subTitle: "تغذیه سالم، دارایی واقعی",
    description: "",
    keyPoints: []
  },
  {
    id: 68,
    audioId: 34,
    audioStart: 8,
    title: "سرویس های خدماتی",
    subTitle: "خدمات روزمره با استخراج ARC",
    description: "",
    keyPoints: []
  },
  {
    id: 69,
    audioId: 35,
    audioStart: 0,
    audioEnd: 8,
    title: "NFTها و اسناد دارایی",
    subTitle: "مالکیت دیجیتال در بلاکچین",
    description: "",
    keyPoints: []
  },
  {
    id: 70,
    audioId: 35,
    audioStart: 8,
    title: "پلتفرم بین المللی است",
    subTitle: "در هر شهر و کشوری فروشنده های خود را پیدا میکند",
    description: "",
    keyPoints: []
  },
  {
    id: 71,
    audioId: 36,
    audioStart: 0,
    audioEnd: 8,
    title: "هر روز در حال گسترش است",
    subTitle: "شبکه ای که روز به روز بزرگتر میشود",
    description: "",
    keyPoints: []
  },
  {
    id: 72,
    audioId: 36,
    audioStart: 8,
    title: "خبر اول",
    subTitle: "میخواهی سهام بیشتری استخراج کنی؟",
    description: "",
    keyPoints: []
  },
  {
    id: 73,
    audioId: 37,
    audioStart: 0,
    audioEnd: 8,
    title: "منطقی نیست هر ماه چندین هزار دلار خرید شخصی کنی",
    subTitle: "راه بهتری وجود دارد",
    description: "",
    keyPoints: []
  },
  {
    id: 74,
    audioId: 37,
    audioStart: 8,
    title: "مشارکت در توسعه و بازاریابی",
    subTitle: "ایده را با دیگران به اشتراک بگذار",
    description: "",
    keyPoints: []
  },
  {
    id: 75,
    audioId: 38,
    audioStart: 0,
    audioEnd: 8,
    title: "با هر خرید اطرافیانت",
    subTitle: "تو هم ARC جدید استخراج میکنی",
    description: "",
    keyPoints: []
  },
  {
    id: 76,
    audioId: 38,
    audioStart: 8,
    title: "چون در توسعه پلتفرم مشارکت کردی",
    subTitle: "دقیقاً همان کاری که بیتکوین در روز های اول کرد",
    description: "",
    keyPoints: []
  },
  {
    id: 77,
    audioId: 39,
    audioStart: 0,
    audioEnd: 8,
    title: "ساتوشی و اطرافیانش",
    subTitle: "با تبلیغات کلامی و ایمیل مارکتینگ بیتکوین را توسعه دادند",
    description: "",
    keyPoints: []
  },
  {
    id: 78,
    audioId: 39,
    audioStart: 8,
    title: "اما اینجا نیازی به سرمایه گذاری نیست",
    subTitle: "فقط با خرید روزمره و مشارکت در توسعه",
    description: "",
    keyPoints: []
  },
  {
    id: 79,
    audioId: 40,
    audioStart: 0,
    audioEnd: 8,
    title: "مالک عملکرد خودت میشوی",
    subTitle: "نه کارمند، نه مشتری — مالک",
    description: "",
    keyPoints: []
  },
  {
    id: 80,
    audioId: 40,
    audioStart: 8,
    title: "خبر دوم",
    subTitle: "قیمت صد هزار دلاری برای امروز نیست",
    description: "",
    keyPoints: []
  },
  {
    id: 81,
    audioId: 41,
    audioStart: 0,
    audioEnd: 8,
    title: "این قیمت برای سال ۲۰۳۱ است",
    subTitle: "پنج سال دیگر",
    description: "",
    keyPoints: []
  },
  {
    id: 82,
    audioId: 41,
    audioStart: 8,
    title: "ما در ماه های اول فعالیت این پلتفرم هستیم",
    subTitle: "فرصت بزرگ، همین الان",
    description: "",
    keyPoints: []
  },
  {
    id: 83,
    audioId: 42,
    audioStart: 0,
    audioEnd: 8,
    title: "میتوانیم به میزان زیادی ARC استخراج کنیم",
    subTitle: "پیش از آنکه دیر شود",
    description: "",
    keyPoints: []
  },
  {
    id: 84,
    audioId: 42,
    audioStart: 8,
    title: "همه ما فرصت های زیادی داشتیم",
    subTitle: "که دیر متوجه شدیم و از دست دادیم",
    description: "",
    keyPoints: []
  },
  {
    id: 85,
    audioId: 43,
    audioStart: 0,
    audioEnd: 8,
    title: "ذهن انسان حسرت را به لذت ترجیح میدهد",
    subTitle: "این حسرت را با نداشتن بیتکوین حس کرده ایم",
    description: "",
    keyPoints: []
  },
  {
    id: 86,
    audioId: 43,
    audioStart: 8,
    title: "یک سفر زمانی کوتاه",
    subTitle: "تا موقعیت را دریابی و از آن نفع ببری",
    description: "",
    keyPoints: []
  },
  {
    id: 87,
    audioId: 44,
    audioStart: 0,
    audioEnd: 8,
    title: "پنج سال دیگر میرسد",
    subTitle: "چه بخواهیم و چه نخواهیم",
    description: "",
    keyPoints: []
  },
  {
    id: 88,
    audioId: 44,
    audioStart: 8,
    title: "قیمت ARC هم مثل انواع رمزارزها سر به فلک میکشد",
    subTitle: "این روند برای همه رمزارزهای معتبر اثبات شده",
    description: "",
    keyPoints: []
  },
  {
    id: 89,
    audioId: 45,
    audioStart: 0,
    audioEnd: 8,
    title: "هنوز فرصت هست",
    subTitle: "با ثبت خرید کالا و خدمات در این اکوسیستم",
    description: "",
    keyPoints: []
  },
  {
    id: 90,
    audioId: 45,
    audioStart: 8,
    title: "پشتوانه خوبی برای آینده ات بساز",
    subTitle: "برای اطلاعات بیشتر با معرف این محتوا تماس بگیر",
    description: "",
    keyPoints: []
  }
];

export const DEFAULTMARKERS: TimelineMarker[] = DEFAULTSCENES.map((scene, index) => ({
  sceneId: scene.id,
  startTime: index * 12
}));
