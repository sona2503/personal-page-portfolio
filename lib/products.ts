export type Lang = "en" | "id";

type Localized = Record<Lang, string>;
type LocalizedList = Record<Lang, string[]>;

export type ProductGroup = "company-profile" | "personal-page" | "app";

export type Product = {
  slug: string;
  group: ProductGroup;
  name: Localized;
  image: string; // screenshot di public/templates/image/ atau gambar sementara
  concepts: LocalizedList; // sub header card
  short: Localized; // penjelasan di card
  description: Localized; // penjelasan lengkap di halaman detail
  features: LocalizedList;
  tech: string[];
  url?: string;
  preview?: string; // path template HTML di folder public, contoh "/templates/agriculture/index.html"
  featured?: boolean; // tampil di section Produk halaman utama
};

// Gambar sementara dari picsum.photos (seed = gambar selalu sama)
const tempImage = (seed: string) => `https://picsum.photos/seed/${seed}/800/500`;

/* ------------------------------------------------------------------ */
/* COMPANY PROFILE: satu card per template                             */
/* ------------------------------------------------------------------ */

type Variant = {
  key: string;
  label: Localized;
  concepts: LocalizedList;
  short: Localized;
  description: Localized;
  preview?: string;
  image?: string; // screenshot template; kalau kosong pakai gambar sementara
};

type CompanyTemplate = {
  key: string; // dipakai untuk slug: company-profile-<key>
  folder: string; // public/templates/<folder>/index.html & public/templates/image/<folder>.png
  industry: Localized; // ditulis di dalam kurung: "Company Profile (Pertanian)"
  featured?: boolean; // tampil di section Produk halaman utama
  concepts: LocalizedList;
  short: Localized;
  description: Localized;
};

// Template bisa dibangun ulang dengan stack berikut sesuai kebutuhan klien
const BUILD_STACK = ["React", "Vue", "Laravel", ".NET"];

const companyProfileFeatures: LocalizedList = {
  en: ["Responsive on all devices", "Service & gallery pages", "WhatsApp and Google Maps integration", "Basic SEO"],
  id: ["Responsif di semua perangkat", "Halaman layanan & galeri", "Integrasi WhatsApp dan Google Maps", "SEO dasar"],
};

const companyProfile = (t: CompanyTemplate): Product => ({
  slug: `company-profile-${t.key}`,
  group: "company-profile",
  featured: t.featured,
  name: {
    en: `Company Profile (${t.industry.en})`,
    id: `Company Profile (${t.industry.id})`,
  },
  image: `/templates/image/${t.folder}.png`,
  preview: `/templates/${t.folder}/index.html`,
  concepts: t.concepts,
  short: t.short,
  description: t.description,
  features: companyProfileFeatures,
  tech: BUILD_STACK,
});

// Setiap template punya blok sendiri agar isinya unik.
// Template yang belum dianalisa masih memakai teks umum per bidang.
const companyProfiles: Product[] = [
  companyProfile({
    key: "pertanian",
    folder: "agriculture",
    industry: { en: "Organic Farming", id: "Pertanian Organik" },
    featured: true,
    concepts: {
      en: ["Organic vegetables", "8 farming services", "50+ years of experience"],
      id: ["Sayur organik", "8 layanan pertanian", "Pengalaman 50+ tahun"],
    },
    short: {
      en: "A website for organic vegetable farms and agricultural service providers, from planting and plowing to harvesting and selling fresh produce every day.",
      id: "Website untuk kebun sayur organik dan penyedia jasa pertanian, mulai dari tanam dan bajak lahan hingga panen dan penjualan sayur segar setiap hari.",
    },
    description: {
      en: "Opens with a five-slide hero carousel that carries the farm's message: organic food, fresh produce every day, and good food for all. The services section lists eight numbered services (planting, mulching, plowing, mowing, seeding, fresh vegetables, watering, and vegetable selling), followed by a 'Why Choose Us' section that highlights decades of experience with a video, and an image grid of field work such as fertilizing and harvesting. Customer testimonials, the latest blog posts, and a newsletter signup round out the homepage, with separate About, Services, Testimonials, Blog, and Contact pages. Ideal for organic farms, vegetable suppliers, and agricultural service businesses that want to sell to households, restaurants, and markets.",
      id: "Dibuka dengan slider hero lima slide yang membawa pesan utama kebun: pangan organik, hasil panen segar setiap hari, dan makanan sehat untuk semua. Bagian layanan menampilkan delapan layanan bernomor (tanam, mulsa, bajak lahan, pangkas rumput, semai benih, sayur segar, penyiraman, dan penjualan sayur), disusul bagian 'Kenapa Memilih Kami' yang menonjolkan pengalaman puluhan tahun lengkap dengan video, serta galeri foto pekerjaan lapangan seperti pemupukan dan panen. Testimoni pelanggan, artikel blog terbaru, dan form langganan newsletter melengkapi halaman utama, ditambah halaman Tentang Kami, Layanan, Testimoni, Blog, dan Kontak. Cocok untuk kebun organik, pemasok sayur, dan usaha jasa pertanian yang ingin menjual ke rumah tangga, restoran, dan pasar.",
    },
  }),
  companyProfile({
    key: "pertanian1",
    folder: "agriculture1",
    industry: { en: "Dairy Farm", id: "Peternakan Sapi Perah" },
    featured: false,
    concepts: {
      en: ["Milk & meat products", "Breeding & veterinary", "Farm statistics"],
      id: ["Produk susu & daging", "Breeding & dokter hewan", "Statistik farm"],
    },
    short: {
      en: "A warm, rustic website for dairy and cattle farms that sell fresh milk and meat while offering livestock selection, breeding, and veterinary care.",
      id: "Website hangat bernuansa pedesaan untuk peternakan sapi perah dan sapi potong yang menjual susu segar dan daging, sekaligus menawarkan pemilihan bibit ternak, breeding, dan perawatan dokter hewan.",
    },
    description: {
      en: "A hero carousel of grazing cattle opens with a clear invitation to explore the farm, backed by a top bar with phone and social links. An About section tells the farm's history, followed by reasons to choose you and animated counters for years of experience, awards, total animals, and happy clients. Services cover animal selection, breeding & veterinary, and care & milking, making the site useful for fellow farmers and investors, not only shoppers. A product section shows milk, meat, dairy, and organic items with regular and sale prices, while an eight-photo gallery, team profiles (founder, veterinarian, farmer), testimonials, and footer business hours build trust. Ideal for dairy farms, cattle ranches, and livestock cooperatives that sell to households, retailers, and other breeders.",
      id: "Slider hero berisi foto sapi di padang rumput langsung mengajak pengunjung menjelajahi farm, didukung top bar berisi nomor telepon dan media sosial. Bagian Tentang Kami menceritakan sejarah peternakan, disusul alasan memilih Anda dan counter animasi untuk tahun pengalaman, penghargaan, jumlah ternak, dan klien. Layanan mencakup pemilihan bibit ternak, breeding & dokter hewan, serta perawatan dan pemerahan, sehingga website ini juga relevan untuk sesama peternak dan investor, bukan hanya pembeli. Bagian produk menampilkan susu, daging, olahan susu, dan produk organik lengkap dengan harga normal dan harga promo, sementara galeri delapan foto, profil tim (pendiri, dokter hewan, peternak), testimoni, dan jam operasional di footer membangun kepercayaan. Cocok untuk peternakan sapi perah, peternakan sapi potong, dan koperasi ternak yang menjual ke rumah tangga, toko, dan peternak lain.",
    },
  }),
    companyProfile({
    key: "pertanian2",
    folder: "agriculture2",
    industry: { en: "Landscaping & Gardening", id: "Jasa Taman & Landscape" },
    featured: false,
    concepts: {
      en: ["6 garden services", "Free quote form", "Project portfolio"],
      id: ["6 layanan taman", "Form penawaran gratis", "Portofolio proyek"],
    },
    short: {
      en: "A fresh, green website for landscaping and garden service businesses that turns visitors into quote requests, from garden design to routine maintenance.",
      id: "Website hijau dan segar untuk jasa landscape dan perawatan taman yang mengubah pengunjung menjadi permintaan penawaran, mulai dari desain taman hingga perawatan rutin.",
    },
    description: {
      en: "The hero invites homeowners to turn their home into a garden, backed by three promises: no hidden cost, a dedicated team, and 24/7 availability. An About section and animated counters show experience, completed gardens, staff, and awards, followed by reasons to choose you. Six services are presented as cards: landscaping, plant pruning, irrigation & drainage, garden maintenance, green technology, and urban gardening. A built-in free quote form with a service-type dropdown, plus a 'Get A Quote' button in the menu, turns interest into leads. A filterable project portfolio (completed and ongoing), team profiles of landscape and garden designers, and testimonials prove your work. Ideal for landscape contractors, garden designers, plant nurseries offering installation, and residential or office garden maintenance services.",
      id: "Hero mengajak pemilik rumah menjadikan rumahnya seperti taman, didukung tiga janji: tanpa biaya tersembunyi, tim berdedikasi, dan siap 24/7. Bagian Tentang Kami dan counter animasi menampilkan pengalaman, jumlah taman yang selesai dikerjakan, staf, dan penghargaan, disusul alasan memilih Anda. Enam layanan ditampilkan sebagai kartu: landscape, pemangkasan tanaman, irigasi & drainase, perawatan taman, teknologi hijau, dan urban gardening. Form penawaran gratis dengan pilihan jenis layanan, ditambah tombol 'Minta Penawaran' di menu, mengubah minat pengunjung menjadi calon klien. Portofolio proyek dengan filter (selesai dan berjalan), profil tim desainer landscape dan taman, serta testimoni membuktikan hasil kerja Anda. Cocok untuk kontraktor landscape, desainer taman, nursery tanaman yang juga menerima pemasangan, dan jasa perawatan taman rumah maupun kantor.",
    },
  }),
  companyProfile({
    key: "kesehatan",
    folder: "kesehatan",
    industry: { en: "Hospital & Clinic", id: "Rumah Sakit & Klinik" },
    featured: true,
    concepts: {
      en: ["Online appointment", "Medical packages", "Find a doctor"],
      id: ["Janji temu online", "Paket medis", "Cari dokter"],
    },
    short: {
      en: "A trustworthy website for hospitals and clinics where patients can book appointments by department and doctor, compare medical packages, and find the right specialist.",
      id: "Website terpercaya untuk rumah sakit dan klinik, tempat pasien bisa membuat janji temu berdasarkan poli dan dokter, membandingkan paket medis, dan menemukan dokter spesialis yang tepat.",
    },
    description: {
      en: "The hero promises the best healthcare in your city with two direct actions: find a doctor or book an appointment. An About section highlights qualified doctors, emergency services, accurate testing, and a free ambulance, followed by six services: emergency care, operation & surgery, outdoor checkups, ambulance service, medicine & pharmacy, and blood testing. Patients can book an appointment by choosing a department and doctor, or search for specialists by department. A pricing section presents medical packages such as pregnancy care, health checkups, dental care, and surgery, each with an 'Apply Now' button. Doctor profiles, patient testimonials, and a medical blog complete the site. Ideal for hospitals, multi-specialty clinics, maternity clinics, and dental centers that want fewer phone calls and more online bookings.",
      id: "Hero menjanjikan layanan kesehatan terbaik di kota Anda dengan dua aksi langsung: cari dokter atau buat janji temu. Bagian Tentang Kami menonjolkan dokter berkualifikasi, layanan gawat darurat, pemeriksaan akurat, dan ambulans gratis, disusul enam layanan: IGD, operasi & bedah, pemeriksaan rawat jalan, layanan ambulans, obat & farmasi, serta tes darah. Pasien bisa membuat janji temu dengan memilih poli dan dokter, atau mencari dokter spesialis berdasarkan poli. Bagian harga menampilkan paket medis seperti perawatan kehamilan, medical check-up, perawatan gigi, dan operasi, masing-masing dengan tombol 'Daftar Sekarang'. Profil dokter, testimoni pasien, dan blog kesehatan melengkapi website. Cocok untuk rumah sakit, klinik multi-spesialis, klinik bersalin, dan klinik gigi yang ingin mengurangi antrean telepon dan menambah pendaftaran online.",
    },
  }),
    companyProfile({
    key: "kesehatan1",
    folder: "kesehatan1",
    industry: { en: "Specialist Clinic", id: "Klinik Spesialis" },
    featured: false,
    concepts: {
      en: ["Specialist departments", "Practice hours", "Book a doctor"],
      id: ["Poli spesialis", "Jam praktik", "Booking dokter"],
    },
    short: {
      en: "A clean, modern website for specialist clinics that presents each department, shows practice hours up front, and lets patients book their preferred doctor.",
      id: "Website bersih dan modern untuk klinik spesialis yang menampilkan setiap poli, menunjukkan jam praktik sejak awal, dan memudahkan pasien booking dokter pilihannya.",
    },
    description: {
      en: "A top bar shows the clinic address, practice hours, phone number, and an Appointment button, so patients know when to come before they scroll. The hero rotates through specialties such as cardiology, neurology, and pulmonary care, with counters for expert doctors, medical staff, and total patients. The About section explains why patients can trust the clinic, highlighting quality care, qualified doctors, and medical research. Six specialist services are presented as cards: cardiology, pulmonary, neurology, orthopedics, dental surgery, and laboratory, followed by four reasons to choose you, including 24-hour support. Doctor profiles by department, a simple appointment form to choose a doctor, call and email options, and patient testimonials complete the page. Ideal for specialist clinics, main clinics (klinik utama), dental clinics, and laboratories that want patients to find the right department quickly.",
      id: "Top bar menampilkan alamat klinik, jam praktik, nomor telepon, dan tombol Janji Temu, sehingga pasien tahu kapan bisa datang sebelum menggulir halaman. Hero bergantian menampilkan poli spesialis seperti jantung, saraf, dan paru, dilengkapi counter jumlah dokter ahli, tenaga medis, dan total pasien. Bagian Tentang Kami menjelaskan alasan pasien bisa percaya, menonjolkan pelayanan berkualitas, dokter berkualifikasi, dan riset medis. Enam layanan spesialis ditampilkan sebagai kartu: jantung, paru, saraf, ortopedi, bedah gigi, dan laboratorium, disusul empat alasan memilih Anda termasuk layanan 24 jam. Profil dokter per poli, form janji temu sederhana untuk memilih dokter, opsi telepon dan email, serta testimoni pasien melengkapi halaman. Cocok untuk klinik spesialis, klinik utama, klinik gigi, dan laboratorium yang ingin pasien cepat menemukan poli yang tepat.",
    },
  }),
  companyProfile({
    key: "salon",
    folder: "salon",
    industry: { en: "Spa & Beauty Center", id: "Spa & Kecantikan" },
    featured: true,
    concepts: {
      en: ["8 spa treatments", "Monthly packages", "Filterable gallery"],
      id: ["8 perawatan spa", "Paket bulanan", "Galeri dengan filter"],
    },
    short: {
      en: "An elegant, relaxing website for spas and beauty centers to showcase treatments, sell monthly packages, and take appointment bookings.",
      id: "Website elegan dan menenangkan untuk spa dan pusat kecantikan untuk menampilkan perawatan, menjual paket bulanan, dan menerima booking janji temu.",
    },
    description: {
      en: "The hero carousel features massage, facial, and cellulite treatments, each with a 'Book Now' button, and a 'Book Appointment' button stays in the menu. Eight treatments, including skin care, facial therapy, body massage, aromatherapy, mineral baths, and stone therapy, are shown with an order button each. An About section with special offers and a video introduces the center, followed by an appointment form and a clear weekly schedule of opening hours. Counters display clients and happy customers, and a gallery of around 25 photos can be filtered by treatment. Four monthly packages from Basic to VIP list the included massages and body care, encouraging repeat visits. Therapist profiles, testimonials, contact details with Google Maps, and a newsletter complete the site. Ideal for day spas, beauty clinics, massage and reflexology centers, and wellness studios that want more bookings and loyal members.",
      id: "Slider hero menampilkan perawatan pijat, facial, dan selulit, masing-masing dengan tombol 'Pesan Sekarang', dan tombol 'Booking Janji Temu' selalu ada di menu. Delapan perawatan, termasuk perawatan kulit, terapi wajah, pijat badan, aromaterapi, mandi mineral, dan terapi batu panas, ditampilkan lengkap dengan tombol pesan. Bagian Tentang Kami dengan penawaran spesial dan video memperkenalkan tempat Anda, disusul form janji temu dan jadwal jam buka mingguan yang jelas. Counter menampilkan jumlah klien dan pelanggan puas, sementara galeri sekitar 25 foto bisa difilter per jenis perawatan. Empat paket bulanan dari Basic hingga VIP merinci pijat dan perawatan tubuh yang termasuk, mendorong pelanggan untuk kembali. Profil terapis, testimoni, kontak dengan Google Maps, dan newsletter melengkapi website. Cocok untuk day spa, klinik kecantikan, tempat pijat dan refleksi, serta studio wellness yang ingin menambah booking dan pelanggan setia.",
    },
  }),
   companyProfile({
    key: "salon1",
    folder: "salon1",
    industry: { en: "Women's Beauty Salon", id: "Salon Kecantikan Wanita" },
    featured: false,
    concepts: {
      en: ["Clear price list", "Discount promo", "Hair & beauty blog"],
      id: ["Daftar harga jelas", "Promo diskon", "Blog tips kecantikan"],
    },
    short: {
      en: "A feminine, elegant website for women's beauty salons with a clear price list for every service, a discount promo, and a team of hair, nail, and beauty specialists.",
      id: "Website feminin dan elegan untuk salon kecantikan wanita dengan daftar harga yang jelas untuk setiap layanan, promo diskon, dan tim spesialis rambut, kuku, dan kecantikan.",
    },
    description: {
      en: "The hero welcomes visitors with a beauty salon made for women, followed by an About section with years of experience, happy customer counters, and a direct call-out for a free 24/7 phone consultation. Six services are presented: haircut, makeup, manicure, pedicure, massage, and skin care. A pricing section lists the price of each service side by side with an eye-catching discount promo, so customers know the cost before they come. A photo gallery, profiles of specialists for hair, nails, beauty, and spa, client testimonials, and a blog with hair care tips and trending hairstyles build trust and keep customers coming back. Ideal for women's salons, hair studios, nail art and makeup studios, and bridal makeup services that want to display transparent prices and promotions.",
      id: "Hero menyambut pengunjung dengan salon kecantikan khusus wanita, disusul bagian Tentang Kami berisi tahun pengalaman, counter pelanggan puas, dan ajakan konsultasi gratis lewat telepon 24/7. Enam layanan ditampilkan: potong rambut, makeup, manicure, pedicure, pijat, dan perawatan kulit. Bagian harga menampilkan tarif setiap layanan berdampingan dengan promo diskon yang mencolok, sehingga pelanggan tahu biayanya sebelum datang. Galeri foto, profil spesialis rambut, kuku, kecantikan, dan spa, testimoni pelanggan, serta blog berisi tips perawatan rambut dan tren gaya rambut membangun kepercayaan dan membuat pelanggan kembali. Cocok untuk salon wanita, studio rambut, studio nail art dan makeup, serta jasa makeup pengantin yang ingin menampilkan harga dan promo secara transparan.",
    },
  }),
  companyProfile({
    key: "salon2",
    folder: "salon2",
    industry: { en: "Physiotherapy & Chiropractic", id: "Fisioterapi & Kiropraktik" },
    featured: false,
    concepts: {
      en: ["Physio, chiro & massage", "New patient promo", "Visit info up front"],
      id: ["Fisio, kiropraktik & pijat", "Promo pasien baru", "Info kunjungan langsung"],
    },
    short: {
      en: "A calm, clean website for physiotherapy and chiropractic clinics that puts location, hours, and contact up front and attracts new patients with a first-visit discount.",
      id: "Website tenang dan bersih untuk klinik fisioterapi dan kiropraktik yang menampilkan lokasi, jam buka, dan kontak sejak awal, serta menarik pasien baru dengan diskon kunjungan pertama.",
    },
    description: {
      en: "The hero offers solutions for pain and recovery with a 'Get Started' button, immediately followed by four quick info blocks: clinic location, phone number, email, and opening hours, so patients know how to reach you right away. The services section presents physical therapy, chiropractic therapy, and massage therapy, each with its own image and detail link, and the menu groups them under a Services dropdown. A 'Why Choose Us' section uses counters for happy customers, years of experience, and satisfaction rate, followed by special offer cards for each therapy. Patient testimonials and a first-visit discount banner with a contact button turn visitors into new patients. Ideal for physiotherapy clinics, chiropractors, sports injury and rehabilitation centers, and therapeutic massage practices.",
      id: "Hero menawarkan solusi untuk nyeri dan pemulihan dengan tombol 'Mulai Sekarang', langsung disusul empat blok info cepat: lokasi klinik, nomor telepon, email, dan jam buka, sehingga pasien langsung tahu cara menghubungi Anda. Bagian layanan menampilkan fisioterapi, terapi kiropraktik, dan terapi pijat, masing-masing dengan gambar dan tautan detail, dan menu mengelompokkannya dalam dropdown Layanan. Bagian 'Kenapa Memilih Kami' memakai counter jumlah pasien puas, tahun pengalaman, dan tingkat kepuasan, disusul kartu penawaran khusus untuk setiap terapi. Testimoni pasien dan banner diskon kunjungan pertama dengan tombol kontak mengubah pengunjung menjadi pasien baru. Cocok untuk klinik fisioterapi, praktik kiropraktik, pusat rehabilitasi dan cedera olahraga, serta tempat pijat terapi.",
    },
  }),
  companyProfile({
    key: "fnb",
    folder: "fnb",
    industry: { en: "Coffee Shop & Café", id: "Coffee Shop & Kafe" },
    featured: true,
    concepts: {
      en: ["Hot & cold menu", "Table reservation", "Weekly promos"],
      id: ["Menu panas & dingin", "Reservasi meja", "Promo mingguan"],
    },
    short: {
      en: "A warm, classic website for coffee shops and cafés that tells your brand story, shows the coffee menu with prices, and takes table reservations online.",
      id: "Website hangat bernuansa klasik untuk coffee shop dan kafe yang menceritakan kisah brand, menampilkan menu kopi beserta harga, dan menerima reservasi meja secara online.",
    },
    description: {
      en: "The hero celebrates a long-standing coffee tradition, followed by an About section split into Our Story and Our Vision so customers connect with the brand behind the cup. Four services highlight what sets you apart: fast door delivery, fresh coffee beans, quality coffee, and online table booking. A menu and pricing section separates hot and cold coffee, each item with a photo, description, and price. Two ready-made promotions, a weekend special and a discount for online reservations, encourage visits, and a booking form lets guests reserve a table by party size. Customer testimonials, opening hours, contact details, and a newsletter signup complete the site. Ideal for coffee shops, cafés, roasteries, and local coffee brands that want to sell their story as well as their menu.",
      id: "Hero merayakan tradisi kopi yang sudah lama berjalan, disusul bagian Tentang Kami yang dibagi menjadi Kisah Kami dan Visi Kami agar pelanggan mengenal brand di balik secangkir kopi. Empat layanan menonjolkan keunggulan Anda: pesan antar cepat, biji kopi segar, kopi berkualitas, dan reservasi meja online. Bagian menu dan harga memisahkan kopi panas dan kopi dingin, masing-masing dengan foto, deskripsi, dan harga. Dua promo siap pakai, yaitu promo spesial akhir pekan dan diskon reservasi online, mendorong pelanggan untuk datang, dan form booking memudahkan tamu memesan meja sesuai jumlah orang. Testimoni pelanggan, jam buka, kontak, dan form newsletter melengkapi website. Cocok untuk coffee shop, kafe, roastery, dan brand kopi lokal yang ingin menjual cerita sekaligus menunya.",
    },
  }),
  companyProfile({
    key: "fnb1",
    folder: "fnb1",
    industry: { en: "Café & Bakery Lounge", id: "Kafe & Bakery Lounge" },
    featured: false,
    concepts: {
      en: ["Tabbed menu", "Coffee, pastry & dessert", "One-page elegant"],
      id: ["Menu per kategori", "Kopi, pastry & dessert", "One-page elegan"],
    },
    short: {
      en: "An elegant one-page website for cafés and bakery lounges with a tabbed menu of signature coffee, fresh pastries, and gourmet desserts, all with prices.",
      id: "Website one-page yang elegan untuk kafe dan bakery lounge dengan menu bertab berisi kopi andalan, pastry segar, dan dessert premium, lengkap dengan harga.",
    },
    description: {
      en: "A single-page layout with smooth scrolling keeps everything one tap away: Intro, About, Menu, and Gallery, plus a phone link always visible in the top bar. The hero welcomes guests with your café name, an inviting tagline, and social media links. An Our Story section introduces the place and its people. The menu is organized into tabs such as signature coffee blends, freshly baked pastries, and gourmet treats, each item listed with its name and price so customers can decide before they visit. An eight-photo gallery captures the ambience, testimonials add social proof, and the footer shows location, contacts, social links including Tripadvisor, and separate weekday and weekend opening hours. Ideal for cafés, bakeries, patisseries, and dessert lounges that sell on atmosphere and a well-curated menu.",
      id: "Tata letak satu halaman dengan scroll yang halus membuat semua bagian mudah dijangkau: Intro, Tentang, Menu, dan Galeri, ditambah nomor telepon yang selalu terlihat di top bar. Hero menyambut tamu dengan nama kafe, tagline yang mengundang, dan tautan media sosial. Bagian Kisah Kami memperkenalkan tempat dan orang-orang di baliknya. Menu disusun dalam tab, seperti racikan kopi andalan, pastry yang baru dipanggang, dan dessert premium, setiap item lengkap dengan nama dan harga sehingga pelanggan bisa memilih sebelum datang. Galeri delapan foto menangkap suasana tempat, testimoni menambah kepercayaan, dan footer menampilkan lokasi, kontak, media sosial termasuk Tripadvisor, serta jam buka hari kerja dan akhir pekan. Cocok untuk kafe, bakery, toko kue, dan dessert lounge yang mengandalkan suasana dan menu yang terkurasi.",
    },
  }),
  companyProfile({
    key: "fnb2",
    folder: "fnb2",
    industry: { en: "Restaurant & Catering", id: "Restoran & Katering" },
    featured: false,
    concepts: {
      en: ["Breakfast to dinner menu", "Party packages", "Book a table"],
      id: ["Menu sarapan–makan malam", "Paket acara & pesta", "Reservasi meja"],
    },
    short: {
      en: "A complete, appetizing website for restaurants that serve all-day dining, take table reservations, and sell party packages for birthdays, private events, and weddings.",
      id: "Website lengkap dan menggugah selera untuk restoran yang buka sepanjang hari, menerima reservasi meja, dan menjual paket acara untuk ulang tahun, acara privat, hingga pernikahan.",
    },
    description: {
      en: "The hero invites guests to enjoy healthy, delicious food with 'Book a Table' and 'Watch Video' buttons, and a reservation button stays in the menu at all times. An About section with your phone number and a 'Why Choose Us' block tells your story, followed by counters for key numbers. The menu is organized into tabs for starters, breakfast, lunch, and dinner, each dish shown with a photo, description, and price. A party package section offers custom, private, birthday, and wedding packages, opening a second revenue stream from events and catering. Chef profiles, guest testimonials, an eight-photo gallery, a table reservation form, and a contact section with an embedded map, opening hours, and a contact form complete the site. Ideal for family restaurants, all-day dining, banquet restaurants, and caterers that want both daily diners and event bookings.",
      id: "Hero mengajak tamu menikmati makanan sehat dan lezat dengan tombol 'Reservasi Meja' dan 'Tonton Video', dan tombol reservasi selalu ada di menu. Bagian Tentang Kami lengkap dengan nomor telepon dan blok 'Kenapa Memilih Kami' menceritakan kisah restoran, disusul counter angka-angka penting. Menu disusun dalam tab hidangan pembuka, sarapan, makan siang, dan makan malam, setiap hidangan lengkap dengan foto, deskripsi, dan harga. Bagian paket acara menawarkan paket custom, acara privat, ulang tahun, dan pernikahan, membuka sumber pendapatan kedua dari acara dan katering. Profil chef, testimoni tamu, galeri delapan foto, form reservasi meja, serta bagian kontak dengan peta, jam buka, dan form pesan melengkapi website. Cocok untuk restoran keluarga, all-day dining, restoran dengan ruang acara, dan usaha katering yang ingin melayani tamu harian sekaligus pesanan acara.",
    },
  }),
  companyProfile({
    key: "bengkel",
    folder: "bengkel",
    industry: { en: "Welding & Metal Works", id: "Bengkel Las & Konstruksi Logam" },
    featured: true,
    concepts: {
      en: ["Welding & metal services", "Quote request form", "Certified welders"],
      id: ["Jasa las & logam", "Form minta penawaran", "Welder bersertifikat"],
    },
    short: {
      en: "A sturdy, industrial website for welding shops and metal fabricators that showcases expertise, completed projects, and turns visitors into quote requests.",
      id: "Website kokoh bernuansa industrial untuk bengkel las dan fabrikasi logam yang menonjolkan keahlian, proyek yang sudah selesai, dan mengubah pengunjung menjadi permintaan penawaran.",
    },
    description: {
      en: "A top bar shows address, email, and phone, and a 'Get A Quote' button stays in the menu. The hero carousel presents your metalcraft solutions, followed by an About section with a checklist of certified experts and fast, reliable service, plus four strengths: quality welding, affordable pricing, skilled welders, and quality tools. A 'Why Choose Us' section uses counters for satisfied clients and completed projects with progress bars for experience and work done. Services such as metal works, steel welding, pipe welding, and custom welding are presented as cards. An on-time project section shows office address and working hours next to an online request form with name, email, phone, service type, and message. Welder team profiles, client testimonials, a newsletter, business hours, and a footer gallery complete the site. Ideal for welding shops, steel and metal fabricators, canopy, fence, and trellis makers, and pipe installation contractors.",
      id: "Top bar menampilkan alamat, email, dan telepon, dan tombol 'Minta Penawaran' selalu ada di menu. Slider hero menampilkan solusi pengerjaan logam Anda, disusul bagian Tentang Kami dengan daftar keunggulan seperti tim ahli bersertifikat dan layanan cepat serta andal, ditambah empat kekuatan: hasil las berkualitas, harga terjangkau, welder terampil, dan peralatan berkualitas. Bagian 'Kenapa Memilih Kami' memakai counter jumlah klien puas dan proyek selesai, dengan progress bar pengalaman dan pekerjaan rampung. Layanan seperti pengerjaan logam, las baja, las pipa, dan las custom ditampilkan sebagai kartu. Bagian proyek tepat waktu menampilkan alamat kantor dan jam kerja di samping form permintaan online berisi nama, email, telepon, jenis layanan, dan pesan. Profil tim welder, testimoni klien, newsletter, jam operasional, dan galeri di footer melengkapi website. Cocok untuk bengkel las, fabrikasi baja dan logam, pembuat kanopi, pagar, dan teralis, serta kontraktor instalasi pipa.",
    },
  }),
  companyProfile({
    key: "bengkel1",
    folder: "bengkel1",
    industry: { en: "Industrial & Engineering Contractor", id: "Kontraktor Industri & Engineering" },
    featured: false,
    concepts: {
      en: ["Multi-sector engineering", "Project portfolio", "Company track record"],
      id: ["Engineering multi-sektor", "Portofolio proyek", "Rekam jejak perusahaan"],
    },
    short: {
      en: "A solid, corporate website for industrial and engineering contractors that presents your sectors, completed projects, and track record to win B2B clients and tenders.",
      id: "Website korporat yang kokoh untuk kontraktor industri dan engineering yang menampilkan bidang usaha, proyek yang sudah selesai, dan rekam jejak perusahaan untuk menjaring klien B2B dan tender.",
    },
    description: {
      en: "The hero carousel leads with years of experience and your position as a reliable industrial solutions provider, while a 'Get A Quote' button stays in the menu. The About section lists the sectors you serve, such as power & energy, civil, chemical, mechanical, and oil & gas engineering, with direct email and phone contacts. Counters for years of experience, team members, happy clients, and projects done prove your capacity, followed by reasons to choose you: experienced workers, reliable services, and 24/7 support, plus a company video. Services cover civil & gas engineering, power & energy engineering, and plumbing & water treatment. A project portfolio shows recent work across auto, civil, gas, power, energy, and water engineering, and management profiles and client testimonials build trust. Ideal for engineering contractors, MEP and plumbing contractors, energy and oil & gas service companies, and industrial maintenance firms preparing for company profile reviews and tenders.",
      id: "Slider hero menonjolkan tahun pengalaman dan posisi Anda sebagai penyedia solusi industri yang andal, sementara tombol 'Minta Penawaran' selalu ada di menu. Bagian Tentang Kami menampilkan sektor yang dilayani, seperti energi & kelistrikan, sipil, kimia, mekanikal, serta minyak & gas, lengkap dengan kontak email dan telepon langsung. Counter tahun pengalaman, jumlah anggota tim, klien, dan proyek selesai membuktikan kapasitas perusahaan, disusul alasan memilih Anda: tenaga kerja berpengalaman, layanan andal, dan dukungan 24/7, ditambah video profil perusahaan. Layanan mencakup engineering sipil & gas, energi & kelistrikan, serta plumbing & pengolahan air. Portofolio proyek menampilkan pekerjaan terbaru di bidang otomotif, sipil, gas, kelistrikan, energi, dan air, sementara profil manajemen dan testimoni klien membangun kepercayaan. Cocok untuk kontraktor engineering, kontraktor MEP dan plumbing, perusahaan jasa energi dan migas, serta jasa perawatan industri yang menyiapkan company profile untuk penilaian klien dan tender.",
    },
  }),
  companyProfile({
    key: "bengkel2",
    folder: "bengkel2",
    industry: { en: "Building Contractor", id: "Kontraktor Bangunan" },
    featured: false,
    concepts: {
      en: ["Build, renovate & design", "Request a quote", "Project portfolio"],
      id: ["Bangun, renovasi & desain", "Minta penawaran", "Portofolio proyek"],
    },
    short: {
      en: "A trustworthy website for building contractors that presents construction, renovation, and architecture services, shows completed projects, and collects quote requests.",
      id: "Website terpercaya untuk kontraktor bangunan yang menampilkan layanan konstruksi, renovasi, dan arsitektur, memamerkan proyek yang sudah selesai, dan menerima permintaan penawaran.",
    },
    description: {
      en: "A detailed top bar shows email, social links, a 24/7 phone line, and the office location, with an 'Inquire Now' button always within reach. The hero states that you build great projects, offers 'Our Services' and 'Request A Quote' buttons, and highlights three promises: quality construction, professional liability, and dedication to clients. An introduction with your founding year and a 'how we work' video builds credibility, followed by a banner for personalized, high-quality service. Three core services, architecture, renovation, and construction, are presented with detail links, and counters show completed projects and happy customers. A latest projects gallery, client testimonials, and a blog for company news complete the page, while a quote request popup lets visitors choose the service they need. Ideal for general contractors, house builders and renovators, architecture and design-build firms, and developers that want more project inquiries.",
      id: "Top bar yang lengkap menampilkan email, media sosial, telepon 24/7, dan alamat kantor, dengan tombol 'Tanya Sekarang' yang selalu mudah dijangkau. Hero menegaskan bahwa Anda membangun proyek-proyek hebat, dilengkapi tombol 'Layanan Kami' dan 'Minta Penawaran', serta tiga janji: konstruksi berkualitas, tanggung jawab profesional, dan dedikasi kepada klien. Perkenalan berisi tahun berdiri dan video cara kerja membangun kredibilitas, disusul banner layanan yang personal dan berkualitas. Tiga layanan utama, yaitu arsitektur, renovasi, dan konstruksi, ditampilkan dengan tautan detail, dan counter menampilkan jumlah proyek selesai dan pelanggan puas. Galeri proyek terbaru, testimoni klien, dan blog untuk kabar perusahaan melengkapi halaman, sementara popup permintaan penawaran memudahkan pengunjung memilih layanan yang dibutuhkan. Cocok untuk kontraktor umum, jasa bangun dan renovasi rumah, biro arsitektur dan design-build, serta developer yang ingin menambah permintaan proyek.",
    },
  }),
  companyProfile({
    key: "keuangan",
    folder: "keuangan",
    industry: { en: "Financial Planning & Investment", id: "Perencana Keuangan & Investasi" },
    featured: true,
    concepts: {
      en: ["6 financial services", "Trust stats & badges", "Free consultation"],
      id: ["6 layanan keuangan", "Statistik & badge kepercayaan", "Konsultasi gratis"],
    },
    short: {
      en: "A modern, confident website for financial planners and investment advisors that builds trust with numbers, presents wealth services, and invites prospects to a free consultation.",
      id: "Website modern dan meyakinkan untuk perencana keuangan dan penasihat investasi yang membangun kepercayaan lewat angka, menampilkan layanan pengelolaan kekayaan, dan mengajak calon klien konsultasi gratis.",
    },
    description: {
      en: "The hero invites visitors to grow their wealth with confidence and immediately backs the promise with key figures: assets managed, client satisfaction, years of experience, and annual returns, followed by trust badges for security, registration, and awards. A Solutions menu groups wealth management, retirement plans, tax advisory, and risk analysis. Six service cards cover investment planning, wealth management, retirement plans, tax advisory, risk management, and savings goals. A 'Why Us' section highlights personalised strategy, transparent pricing, and 24/7 expert support with animated counters. Five-star client testimonials, a call to action to book a free consultation, a blog of financial insights on investing, credit, and saving, and a newsletter keep prospects engaged. Ideal for financial planners, investment advisors, wealth managers, tax consultants, and insurance or pension agencies that want to look credible and convert visitors into consultations.",
      id: "Hero mengajak pengunjung menumbuhkan kekayaan dengan percaya diri dan langsung memperkuat janji itu dengan angka kunci: aset yang dikelola, kepuasan klien, tahun pengalaman, dan imbal hasil tahunan, disusul badge kepercayaan untuk keamanan, legalitas, dan penghargaan. Menu Solusi mengelompokkan pengelolaan kekayaan, dana pensiun, konsultasi pajak, dan analisis risiko. Enam kartu layanan mencakup perencanaan investasi, pengelolaan kekayaan, dana pensiun, konsultasi pajak, manajemen risiko, dan target tabungan. Bagian 'Kenapa Kami' menonjolkan strategi personal, biaya transparan, dan dukungan ahli 24/7 dengan counter animasi. Testimoni klien bintang lima, ajakan untuk booking konsultasi gratis, blog wawasan keuangan seputar investasi, kredit, dan tabungan, serta newsletter menjaga calon klien tetap terhubung. Cocok untuk perencana keuangan, penasihat investasi, wealth manager, konsultan pajak, serta agen asuransi atau dana pensiun yang ingin tampil kredibel dan mengubah pengunjung menjadi klien konsultasi.",
    },
  }),
  companyProfile({
    key: "keuangan1",
    folder: "keuangan1",
    industry: { en: "Business Consulting & Audit", id: "Konsultan Bisnis & Audit" },
    featured: false,
    concepts: {
      en: ["Planning & audit services", "Case studies", "Call back request"],
      id: ["Layanan perencanaan & audit", "Studi kasus klien", "Minta ditelepon balik"],
    },
    short: {
      en: "A clean, professional website for business consultants, audit firms, and accounting offices that showcases services and client case studies, and lets prospects request a call back.",
      id: "Website bersih dan profesional untuk konsultan bisnis, kantor audit, dan kantor akuntan yang menampilkan layanan dan studi kasus klien, serta memudahkan calon klien meminta ditelepon balik.",
    },
    description: {
      en: "The hero welcomes visitors with a clear promise to help their business grow, while the top bar shows the office address, email, and social links, and a 'Contact Now' button stays in the menu. Two opening highlights, business planning and financial projections, introduce your core expertise, followed by a 'What we do for you' section and a trust statement about the number of clients served. Services such as strategic planning, trading & investment, and audit & assurance are presented with a link to the full list. A Completed Cases section with its own case detail page turns past engagements into proof of results, supported by client testimonials and a news section for business and audit insights. A 'Request for Call Back' form lets prospects choose a service and ask to be contacted. Ideal for business consultants, public accounting firms (KAP), tax consultants, and management advisory firms that sell expertise and need to show proven results.",
      id: "Hero menyambut pengunjung dengan janji yang jelas untuk membantu bisnis mereka bertumbuh, sementara top bar menampilkan alamat kantor, email, dan media sosial, dan tombol 'Hubungi Sekarang' selalu ada di menu. Dua sorotan pembuka, perencanaan bisnis dan proyeksi keuangan, memperkenalkan keahlian utama Anda, disusul bagian 'Apa yang kami kerjakan untuk Anda' dan pernyataan kepercayaan tentang jumlah klien yang telah dilayani. Layanan seperti perencanaan strategis, perdagangan & investasi, serta audit & assurance ditampilkan dengan tautan ke daftar lengkap. Bagian Kasus Selesai dengan halaman detail kasus tersendiri mengubah pengalaman menangani klien menjadi bukti hasil kerja, didukung testimoni klien dan bagian berita untuk wawasan bisnis dan audit. Form 'Minta Ditelepon Balik' memudahkan calon klien memilih layanan dan meminta dihubungi. Cocok untuk konsultan bisnis, Kantor Akuntan Publik (KAP), konsultan pajak, dan firma konsultan manajemen yang menjual keahlian dan perlu menunjukkan hasil nyata.",
    },
  }),
  companyProfile({
    key: "keuangan2",
    folder: "keuangan2",
    industry: { en: "Financial & Accounting Services", id: "Jasa Keuangan & Akuntansi" },
    featured: false,
    concepts: {
      en: ["4 core services", "Expert team profiles", "Simple & lightweight"],
      id: ["4 layanan inti", "Profil tim ahli", "Ringkas & ringan"],
    },
    short: {
      en: "A simple, lightweight website for small accounting and financial service firms that introduces four core services and the experts behind them.",
      id: "Website sederhana dan ringan untuk kantor jasa akuntansi dan keuangan skala kecil yang memperkenalkan empat layanan inti dan para ahli di baliknya.",
    },
    description: {
      en: "A straightforward one-page structure with a short menu (Home, About, Services, Team, Contact) keeps the focus on what matters. The hero introduces your financial services with 'Read More' and 'Contact Us' buttons, followed by a welcome section about the firm. Four service cards cover accounting, financial advisory, investment, and financial services, then a projects section highlights past work. Counters show years in business, projects delivered, satisfied customers, and services offered. A team section presents four experts with photos and social links, so clients know who will handle their finances, and client testimonials add social proof. The footer brings together contact details, an Instagram feed, and a newsletter button. Ideal for small accounting offices, bookkeeping services, tax and financial advisors, and cooperatives that need a professional online presence quickly and at low cost.",
      id: "Struktur satu halaman yang lugas dengan menu singkat (Beranda, Tentang, Layanan, Tim, Kontak) menjaga fokus pada hal yang penting. Hero memperkenalkan jasa keuangan Anda dengan tombol 'Selengkapnya' dan 'Hubungi Kami', disusul bagian sambutan tentang perusahaan. Empat kartu layanan mencakup akuntansi, konsultasi keuangan, investasi, dan jasa keuangan, lalu bagian proyek menampilkan pekerjaan sebelumnya. Counter menampilkan lama berdiri, jumlah proyek, pelanggan puas, dan layanan yang tersedia. Bagian tim menampilkan empat ahli lengkap dengan foto dan media sosial, sehingga klien tahu siapa yang akan menangani keuangan mereka, dan testimoni klien menambah kepercayaan. Footer merangkum kontak, feed Instagram, dan tombol newsletter. Cocok untuk kantor akuntansi kecil, jasa pembukuan, konsultan pajak dan keuangan, serta koperasi yang butuh tampilan online profesional dengan cepat dan biaya rendah.",
    },
  }),
  companyProfile({
    key: "hiburan",
    folder: "hiburan",
    industry: { en: "Yoga Studio & Training", id: "Studio Yoga & Pelatihan" },
    featured: true,
    concepts: {
      en: ["Class & course schedule", "Instructor profiles", "Join a class"],
      id: ["Jadwal kelas & kursus", "Profil instruktur", "Daftar kelas"],
    },
    short: {
      en: "A calm, inspiring website for yoga studios and teacher training centers that shows upcoming courses, introduces instructors, and lets students join a class online.",
      id: "Website tenang dan inspiratif untuk studio yoga dan pusat pelatihan instruktur yang menampilkan jadwal kursus, memperkenalkan instruktur, dan memudahkan peserta mendaftar kelas secara online.",
    },
    description: {
      en: "A top bar shows phone, email, opening times, and a 'Join Us' button, while the hero opens with a motivating quote and a 'Discover More' button. An intro section explains your training programs, followed by six practice areas: asana, meditation, mudra, bandhas, philosophy, and pranayama. A 'Why Choose Us' section uses counters for students, years of experience, branches, and expert staff. The Upcoming Courses schedule lists each program with start date, duration, instructor, and a 'Join Now' button, making it easy to sell intensive courses and certifications. A gallery of student moments, instructor profiles, a class booking form, and testimonials from past participants build trust, and the footer shows weekday and weekend hours. Extra pages for class details, pricing, and FAQ are ready to use. Ideal for yoga and pilates studios, meditation centers, teacher training programs, and wellness retreats.",
      id: "Top bar menampilkan telepon, email, jam buka, dan tombol 'Gabung', sementara hero dibuka dengan kutipan penyemangat dan tombol 'Selengkapnya'. Bagian perkenalan menjelaskan program pelatihan Anda, disusul enam bidang latihan: asana, meditasi, mudra, bandha, filosofi, dan pranayama. Bagian 'Kenapa Memilih Kami' memakai counter jumlah peserta, tahun pengalaman, cabang, dan staf ahli. Jadwal Kursus Mendatang menampilkan setiap program lengkap dengan tanggal mulai, durasi, instruktur, dan tombol 'Daftar Sekarang', sehingga mudah menjual kursus intensif dan sertifikasi. Galeri momen peserta, profil instruktur, form pendaftaran kelas, dan testimoni alumni membangun kepercayaan, dan footer menampilkan jam buka hari kerja dan akhir pekan. Halaman tambahan untuk detail kelas, harga, dan FAQ sudah siap dipakai. Cocok untuk studio yoga dan pilates, pusat meditasi, program pelatihan instruktur, dan wellness retreat.",
    },
  }),
  companyProfile({
    key: "hiburan1",
    folder: "hiburan1",
    industry: { en: "Villa & Resort", id: "Villa & Resort" },
    featured: false,
    concepts: {
      en: ["Facilities with reviews", "Photo gallery", "Travel blog"],
      id: ["Fasilitas & ulasan tamu", "Galeri suasana", "Blog wisata"],
    },
    short: {
      en: "An elegant, airy website for villas and resorts that showcases rooms, dining, spa, and leisure facilities with guest reviews and a gallery that sells the experience.",
      id: "Website elegan dan lapang untuk villa dan resort yang menampilkan kamar, restoran, spa, dan fasilitas rekreasi lengkap dengan ulasan tamu dan galeri yang menjual pengalaman menginap.",
    },
    description: {
      en: "A top bar keeps address, phone, email, and social links in view, and the hero welcomes guests to your resort with buttons to explore the property. A 'You Can Visit' section presents key facilities such as food & wines, resort & spa, hotel rooms, and leisure club, each with an image and a review count that builds instant trust. A photo slider captures the atmosphere with a link to more photos, followed by a blog for travel stories and reasons to stay, guest testimonials, and a newsletter for returning visitors. The footer links rooms, restaurant, location, and hosts so guests find details quickly. Ideal for villas, boutique resorts, guesthouses, glamping sites, and hotels with restaurants that want to sell the experience and drive direct bookings.",
      id: "Top bar menampilkan alamat, telepon, email, dan media sosial, dan hero menyambut tamu di resort Anda dengan tombol untuk menjelajahi properti. Bagian 'Yang Bisa Anda Kunjungi' menampilkan fasilitas utama seperti restoran & wine, resort & spa, kamar hotel, dan klub rekreasi, masing-masing dengan foto dan jumlah ulasan yang langsung membangun kepercayaan. Slider foto menangkap suasana tempat dengan tautan ke galeri lengkap, disusul blog untuk cerita perjalanan dan alasan menginap, testimoni tamu, serta newsletter untuk tamu yang ingin kembali. Footer menautkan kamar, restoran, lokasi, dan pengelola agar tamu cepat menemukan informasi. Cocok untuk villa, resort butik, guesthouse, glamping, dan hotel dengan restoran yang ingin menjual pengalaman dan menambah booking langsung.",
    },
  }),
  companyProfile({
    key: "hiburan2",
    folder: "hiburan2",
    industry: { en: "Tour & Travel", id: "Tour & Travel" },
    featured: false,
    concepts: {
      en: ["Trip packages with prices", "Story & video", "Instagram feed"],
      id: ["Paket trip & harga", "Cerita & video", "Feed Instagram"],
    },
    short: {
      en: "An inspiring, nature-themed website for tour and travel agencies that sells trip packages with prices and turns your travel stories into bookings.",
      id: "Website inspiratif bernuansa alam untuk agen tour dan travel yang menjual paket perjalanan lengkap dengan harga dan mengubah cerita perjalanan menjadi pemesanan.",
    },
    description: {
      en: "The hero invites visitors to enjoy the wonders of nature, with a 'Watch the video' link that shows the experience before they read a word. An Our Story section introduces the people behind the trips, followed by a 'Your Journey Starts Here' section with trip package cards, each showing a photo, price, and link to its own trip page. A team section presents your guides and staff, happy customer testimonials add social proof, and a blog shares travel stories and destination tips. A 'Join and Trip With Us' call to action with a contact button and an Instagram grid keep visitors engaged, and the footer adds quick links and a newsletter. Ideal for tour and travel agencies, open trip organizers, adventure and nature tour operators, and local destination guides.",
      id: "Hero mengajak pengunjung menikmati keindahan alam, dilengkapi tautan 'Tonton video' yang memperlihatkan pengalaman perjalanan sebelum mereka membaca apa pun. Bagian Kisah Kami memperkenalkan orang-orang di balik setiap perjalanan, disusul bagian 'Perjalanan Anda Dimulai di Sini' berisi kartu paket trip, masing-masing dengan foto, harga, dan tautan ke halaman detail trip. Bagian tim menampilkan pemandu dan staf Anda, testimoni pelanggan menambah kepercayaan, dan blog berbagi cerita perjalanan serta tips destinasi. Ajakan 'Ayo Trip Bersama Kami' dengan tombol kontak dan grid Instagram menjaga pengunjung tetap tertarik, dan footer menambahkan tautan cepat serta newsletter. Cocok untuk agen tour dan travel, penyelenggara open trip, operator wisata alam dan petualangan, serta pemandu destinasi lokal.",
    },
  }),
  companyProfile({
    key: "hukum",
    folder: "hukum",
    industry: { en: "Law Firm & Advocates", id: "Kantor Hukum & Advokat" },
    featured: true,
    concepts: {
      en: ["6 practice areas", "Free legal advice form", "Attorney profiles"],
      id: ["6 bidang praktik", "Form konsultasi gratis", "Profil advokat"],
    },
    short: {
      en: "An authoritative website for law firms and advocates that presents practice areas, introduces the attorneys, and turns visitors into free consultation requests.",
      id: "Website berwibawa untuk kantor hukum dan advokat yang menampilkan bidang praktik, memperkenalkan para advokat, dan mengubah pengunjung menjadi permintaan konsultasi gratis.",
    },
    description: {
      en: "The hero speaks directly to clients who need to defend their rights, followed by a welcome section with core specialties in real estate, insurance, and business law. Highlights for lawyers, clients, successful cases, and awards, along with a firm video, establish credibility from the start. A practice area section covers real estate, insurance, business, personal injury, medical negligence, and criminal defense, and a dedicated 'Won Cases' page showcases results. A consultation call to action leads to client testimonials and a 'Free Legal Advice' form with name, email, subject, and message fields. Attorney profiles with their positions, a legal blog, and a 'Need Legal Services?' call-to-action with phone and email complete the page, while the footer lists office address and opening hours. Ideal for law firms, advocates and legal consultants, notaries, and corporate legal advisory firms that want to build trust and receive more consultation requests.",
      id: "Hero langsung menyapa klien yang perlu membela hak-haknya, disusul bagian sambutan dengan spesialisasi utama di hukum properti, asuransi, dan bisnis. Sorotan untuk jumlah advokat, klien, perkara yang dimenangkan, dan penghargaan, ditambah video profil kantor, membangun kredibilitas sejak awal. Bagian bidang praktik mencakup hukum properti, asuransi, bisnis, cedera pribadi, malapraktik medis, dan pidana, dan halaman khusus 'Perkara Dimenangkan' menampilkan hasil kerja. Ajakan konsultasi mengarah ke testimoni klien dan form 'Konsultasi Hukum Gratis' berisi nama, email, subjek, dan pesan. Profil advokat beserta jabatannya, blog hukum, dan ajakan 'Butuh Bantuan Hukum?' dengan telepon dan email melengkapi halaman, sementara footer menampilkan alamat kantor dan jam operasional. Cocok untuk kantor hukum, advokat dan konsultan hukum, notaris, serta firma konsultan hukum korporat yang ingin membangun kepercayaan dan menerima lebih banyak permintaan konsultasi.",
    },
  }),
  companyProfile({
    key: "hukum1",
    folder: "hukum1",
    industry: { en: "Multi-Practice Legal Consultant", id: "Konsultan Hukum Multi-Bidang" },
    featured: false,
    concepts: {
      en: ["Family to cyber law", "Consultant per case", "Legal FAQ"],
      id: ["Hukum keluarga hingga siber", "Konsultan per kasus", "FAQ hukum"],
    },
    short: {
      en: "A bold, client-friendly website for legal consultants covering family, civil, business, criminal, and cyber law, with free consultation calls to action at every step.",
      id: "Website tegas dan ramah klien untuk konsultan hukum yang menangani hukum keluarga, perdata, bisnis, pidana, hingga siber, dengan ajakan konsultasi gratis di setiap langkah.",
    },
    description: {
      en: "A top bar shows office hours, a free consultation phone line, and a 'Get Appointment' button, while each hero slide carries a strong promise to fight for the client's justice with a free consultation button. A strip of four trust points highlights legal approval, expert attorneys, case success, and quick support. Six practice area cards cover civil, family, business, education, criminal, and cyber law, followed by reasons to choose you: best practices, efficiency and trust, and results clients deserve. Attorney profiles are presented by focus, such as business, criminal, divorce, and immigration, so clients find the right consultant quickly. An FAQ answers common legal questions before clients call, and client reviews, a legal blog, a newsletter, and a Case Studies page complete the site. Ideal for legal consultants, advocates handling family and divorce cases, business and startup legal advisors, and firms offering cyber and immigration law services.",
      id: "Top bar menampilkan jam kantor, nomor telepon konsultasi gratis, dan tombol 'Buat Janji', sementara setiap slide hero membawa janji kuat untuk memperjuangkan keadilan klien dengan tombol konsultasi gratis. Strip empat poin kepercayaan menonjolkan legalitas resmi, advokat ahli, keberhasilan perkara, dan respons cepat. Enam kartu bidang praktik mencakup hukum perdata, keluarga, bisnis, pendidikan, pidana, dan siber, disusul alasan memilih Anda: praktik hukum terbaik, efisiensi dan kepercayaan, serta hasil yang layak diterima klien. Profil advokat ditampilkan sesuai fokusnya, seperti bisnis, pidana, perceraian, dan imigrasi, sehingga klien cepat menemukan konsultan yang tepat. FAQ menjawab pertanyaan hukum yang umum sebelum klien menghubungi, dan ulasan klien, blog hukum, newsletter, serta halaman Studi Kasus melengkapi website. Cocok untuk konsultan hukum, advokat yang menangani perkara keluarga dan perceraian, penasihat hukum bisnis dan startup, serta firma yang melayani hukum siber dan imigrasi.",
    },
  }),
  companyProfile({
    key: "jus",
    folder: "jus",
    industry: { en: "Juice Bar", id: "Toko Jus" },
    featured: true,
    concepts: {
      en: ["Juice catalog with prices", "Order now buttons", "Simple & fast"],
      id: ["Katalog jus & harga", "Tombol pesan langsung", "Simpel & cepat"],
    },
    short: {
      en: "A fresh, simple website for juice bars and healthy drink sellers with a product catalog, prices, and an order button on every item.",
      id: "Website segar dan simpel untuk toko jus dan penjual minuman sehat, dengan katalog produk, harga, dan tombol pesan di setiap item.",
    },
    description: {
      en: "A colorful banner slider welcomes visitors to your juice center, with a short menu that includes a dedicated 'Order Juice' link so customers can go straight to buying. An About section tells the story behind your drinks. The Our Juices section displays each product as a card with a photo, name, price, short description, and an 'Order Now' button, making it easy to turn browsing into orders. Customer testimonials build trust, and a contact section with social links, phone, email, and a message form lets customers ask questions or place custom orders. The lightweight one-page structure loads fast on mobile. Ideal for juice bars, smoothie and healthy drink stalls, fresh fruit sellers, and small beverage brands that need a simple online catalog quickly and at low cost.",
      id: "Banner slider yang penuh warna menyambut pengunjung di toko jus Anda, dengan menu singkat yang menyertakan tautan 'Pesan Jus' agar pelanggan bisa langsung membeli. Bagian Tentang Kami menceritakan kisah di balik minuman Anda. Bagian Jus Kami menampilkan setiap produk sebagai kartu berisi foto, nama, harga, deskripsi singkat, dan tombol 'Pesan Sekarang', sehingga pengunjung yang melihat-lihat mudah berubah menjadi pembeli. Testimoni pelanggan membangun kepercayaan, dan bagian kontak dengan media sosial, telepon, email, serta form pesan memudahkan pelanggan bertanya atau memesan dalam jumlah khusus. Struktur satu halaman yang ringan membuat website cepat dibuka di HP. Cocok untuk toko jus, kedai smoothie dan minuman sehat, penjual buah segar, dan brand minuman kecil yang butuh katalog online sederhana dengan cepat dan biaya rendah.",
    },
  }),
  companyProfile({
    key: "yayasan-lingkungan",
    folder: "yayasan-lingkungan",
    industry: { en: "Environmental Foundation", id: "Yayasan Lingkungan" },
    featured: true,
    concepts: {
      en: ["Donation call to action", "Fundraising progress", "Volunteer recruitment"],
      id: ["Ajakan donasi", "Progres penggalangan dana", "Rekrut relawan"],
    },
    short: {
      en: "A green, purpose-driven website for environmental foundations and NGOs that tells your mission, shows project funding progress, and invites people to donate and volunteer.",
      id: "Website hijau yang penuh makna untuk yayasan dan LSM lingkungan yang menyampaikan misi, menampilkan progres pendanaan program, dan mengajak orang berdonasi serta menjadi relawan.",
    },
    description: {
      en: "The hero calls for a green and healthy life with a 'Join Us Now' button and a video, while a 'Make a Donation' button stays in the menu at all times. A mission section with a statement from your leader explains why the organization exists, followed by three focus programs such as clean water, renewable energy, and animal protection. A 'Why You Should Join Us' call to action and impact counters for cases handled and volunteers worldwide turn concern into action, supported by an awareness section that highlights the urgency of the issue. Project cards show how much has been raised against each target, so donors can see progress and give where it matters most. A latest news section keeps supporters updated on your work. Ideal for environmental foundations, conservation and wildlife NGOs, community green movements, and CSR programs that need to raise funds and recruit volunteers.",
      id: "Hero mengajak hidup hijau dan sehat dengan tombol 'Gabung Sekarang' dan video, sementara tombol 'Donasi Sekarang' selalu ada di menu. Bagian misi beserta pernyataan dari pimpinan menjelaskan alasan organisasi berdiri, disusul tiga program utama seperti air bersih, energi terbarukan, dan perlindungan satwa. Ajakan 'Kenapa Anda Perlu Bergabung' dan counter dampak berisi jumlah kasus yang ditangani dan relawan di berbagai tempat mengubah kepedulian menjadi aksi, didukung bagian kesadaran yang menonjolkan urgensi masalah. Kartu proyek menampilkan dana yang sudah terkumpul dibandingkan targetnya, sehingga donatur bisa melihat progres dan menyalurkan bantuan ke program yang paling membutuhkan. Bagian berita terbaru membuat para pendukung tetap mengikuti kegiatan Anda. Cocok untuk yayasan lingkungan, LSM konservasi dan perlindungan satwa, gerakan hijau berbasis komunitas, serta program CSR yang perlu menggalang dana dan merekrut relawan.",
    },
  }),
];

/* ------------------------------------------------------------------ */
/* PERSONAL PAGE: satu card per gaya                                   */
/* ------------------------------------------------------------------ */

const personalPageFeatures: LocalizedList = {
  en: ["Portfolio & CV", "Two languages", "Dark mode", "Contact form"],
  id: ["Portofolio & CV", "Dua bahasa", "Mode gelap", "Formulir kontak"],
};

const personalPage = (v: Variant): Product => ({
  slug: `personal-page-${v.key}`,
  group: "personal-page",
  name: { en: `${v.label.en} Personal Page`, id: `Personal Page ${v.label.id}` },
  image: v.image ?? tempImage(`personal-page-${v.key}`),
  concepts: v.concepts,
  short: v.short,
  description: v.description,
  features: personalPageFeatures,
  tech: ["Next.js", "Tailwind CSS"],
  preview: v.preview,
  featured: true,
});

const personalPages: Product[] = [
  personalPage({
    key: "elegan",
    label: { en: "Elegant", id: "Elegan" },
    preview: "/templates/personal-page-elegan/index.html",
    image: "/templates/image/personal-page-elegan.png",
    concepts: {
      en: ["Work & education timeline", "Selected works", "Hire me & CV download"],
      id: ["Timeline kerja & pendidikan", "Karya pilihan", "Hire me & unduh CV"],
    },
    short: {
      en: "An elegant one-page personal website for designers, developers, and creative professionals that presents your story, career timeline, services, and best work.",
      id: "Website pribadi satu halaman yang elegan untuk desainer, developer, dan profesional kreatif yang menampilkan cerita, perjalanan karier, layanan, dan karya terbaik Anda.",
    },
    description: {
      en: "The hero introduces you by name with a one-line headline of what you do and where you are based, inviting visitors to scroll further. An About Me section tells your story with 'Hire Me' and 'Download CV' buttons, so recruiters and clients can act right away. A combined work and education timeline shows your career path at a glance. A Capabilities section presents up to six services such as brand identity, illustration, web design, product strategy, UI/UX, and mobile design. Selected Works displays six projects with category labels and links to each project, followed by testimonials from clients or colleagues. A Get In Touch section closes the page with email, phone, and social links. Ideal for designers, front-end developers, freelancers, and creative professionals who want a refined portfolio that feels calm and confident.",
      id: "Hero memperkenalkan Anda dengan nama dan satu kalimat tentang profesi serta domisili Anda, lalu mengajak pengunjung menggulir lebih jauh. Bagian Tentang Saya menceritakan kisah Anda, dilengkapi tombol 'Rekrut Saya' dan 'Unduh CV' agar perekrut dan klien bisa langsung bertindak. Timeline gabungan pengalaman kerja dan pendidikan menampilkan perjalanan karier dalam sekali lihat. Bagian Keahlian menampilkan hingga enam layanan seperti identitas brand, ilustrasi, desain web, strategi produk, UI/UX, dan desain mobile. Karya Pilihan menampilkan enam proyek lengkap dengan label kategori dan tautan ke setiap proyek, disusul testimoni dari klien atau rekan kerja. Bagian Hubungi Saya menutup halaman dengan email, telepon, dan media sosial. Cocok untuk desainer, front-end developer, freelancer, dan profesional kreatif yang menginginkan portofolio rapi dengan kesan tenang dan percaya diri.",
    },
  }),
  personalPage({
    key: "gembira",
    label: { en: "Cheerful", id: "Gembira" },
    preview: "/templates/personal-page-gembira/index.html",
    image: "/templates/image/personal-page-gembira.png",
    concepts: {
      en: ["Friendly greeting", "Portfolio with details", "Discuss a project"],
      id: ["Sapaan yang akrab", "Portofolio & detail proyek", "Ajak diskusi proyek"],
    },
    short: {
      en: "A friendly, upbeat resume website for designers, digital creators, and freelancers that greets visitors personally and turns them into project inquiries.",
      id: "Website resume yang ramah dan ceria untuk desainer, kreator digital, dan freelancer yang menyapa pengunjung secara personal dan mengubahnya menjadi tawaran proyek.",
    },
    description: {
      en: "The hero opens with a warm, personal greeting and your role, plus a 'Contact me' button so visitors can reach you right away. A short About Me section and a years-of-experience counter set the tone, followed by an Experiences list showing your roles and companies. A portfolio section invites visitors to look around your work, with each project linking to its own detail page and a button for more works. Up to three services, such as UX design, digital art, and social media marketing, explain how you can help. Client testimonials add credibility, and the page closes with a 'Discuss your project now' call to action, your email, and a 'Download CV' button. A blog and extra pages are ready for sharing ideas and case studies. Ideal for product and UI/UX designers, digital artists, social media specialists, and freelancers who want a personal, approachable portfolio that wins projects.",
      id: "Hero dibuka dengan sapaan hangat dan personal beserta profesi Anda, ditambah tombol 'Hubungi Saya' agar pengunjung bisa langsung menghubungi. Bagian Tentang Saya yang singkat dan counter tahun pengalaman membangun kesan awal, disusul daftar Pengalaman berisi peran dan perusahaan tempat Anda bekerja. Bagian portofolio mengajak pengunjung melihat karya Anda, setiap proyek tertaut ke halaman detailnya sendiri, dilengkapi tombol untuk melihat karya lainnya. Hingga tiga layanan, seperti desain UX, seni digital, dan social media marketing, menjelaskan bagaimana Anda bisa membantu. Testimoni klien menambah kredibilitas, dan halaman ditutup dengan ajakan 'Diskusikan proyek Anda sekarang', email, dan tombol 'Unduh CV'. Blog dan halaman tambahan sudah siap untuk berbagi ide dan studi kasus. Cocok untuk desainer produk dan UI/UX, seniman digital, spesialis media sosial, dan freelancer yang ingin portofolio personal dan mudah didekati untuk mendapatkan proyek.",
    },
  }),
  personalPage({
    key: "simple",
    label: { en: "Simple", id: "Simple" },
    preview: "/templates/personal-page-simple/index.html",
    image: "/templates/image/personal-page-simple.png",
    concepts: {
      en: ["Filterable portfolio", "6 services", "Contact form"],
      id: ["Portofolio dengan filter", "6 layanan", "Form kontak"],
    },
    short: {
      en: "A clean one-page website for freelance web developers and designers that presents services, a filterable portfolio, and an easy way for clients to send a message.",
      id: "Website satu halaman yang bersih untuk freelancer web developer dan desainer yang menampilkan layanan, portofolio dengan filter, dan cara mudah bagi klien untuk mengirim pesan.",
    },
    description: {
      en: "Everything lives on one scrolling page with a simple menu: Home, About, Services, Portfolio, Testimonials, Blog, and Contact. The hero greets visitors by name and lists your roles, such as web developer, web designer, creative designer, and graphic designer. An About section with your photo and a 'Download CV' link tells your story. Six services, including web development, responsive design, creative design, support, web ideas, and graphic design, explain what clients can hire you for. The portfolio can be filtered by category, so visitors quickly find work that matches their needs. Client testimonials, a blog for sharing tips and updates, and a contact section with a 'Send Message' button close the page. Ideal for freelance web developers, graphic and web designers, and small creative studios that want a tidy, service-focused portfolio.",
      id: "Semua isi ada dalam satu halaman dengan menu sederhana: Beranda, Tentang, Layanan, Portofolio, Testimoni, Blog, dan Kontak. Hero menyapa pengunjung dengan nama Anda dan menampilkan peran Anda, seperti web developer, web designer, creative designer, dan graphic designer. Bagian Tentang dengan foto dan tautan 'Unduh CV' menceritakan kisah Anda. Enam layanan, termasuk pengembangan web, desain responsif, desain kreatif, dukungan teknis, ide web, dan desain grafis, menjelaskan jasa apa saja yang bisa klien pesan. Portofolio bisa difilter per kategori, sehingga pengunjung cepat menemukan karya yang sesuai kebutuhannya. Testimoni klien, blog untuk berbagi tips dan kabar terbaru, serta bagian kontak dengan tombol 'Kirim Pesan' menutup halaman. Cocok untuk freelancer web developer, desainer grafis dan web, serta studio kreatif kecil yang ingin portofolio rapi dan berfokus pada layanan.",
    },
  }),
];

/* ------------------------------------------------------------------ */
/* APLIKASI BISNIS                                                     */
/* ------------------------------------------------------------------ */


export const products: Product[] = [
  ...companyProfiles,
  ...personalPages,
];

// Untuk halaman utama: satu template per bidang usaha dulu, baru personal page dan aplikasi
export const featuredProducts = products.filter((p) => p.featured);

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const productsCopy = {
  en: {
    eyebrow: "Products",
    title: "Featured products",
    subtitle: "Websites and systems I can build for your business.",
    seeAll: "See all products",
    groups: {
      all: "All",
      "company-profile": "Company Profile",
      "personal-page": "Personal Page",
      app: "Business Apps",
    },
    detail: "Detail",
    preview: "Preview",
    livePreview: "Live preview",
    openNewTab: "Open in new tab",
    previewNote: "Template preview. Content, colors, and logo will be customized for your business.",
    back: "Back to products",
    concepts: "Concepts",
    features: "Features",
    tech: "Available in",
    visit: "Visit website",
    cta: "Ask about this product",
    notFound: "Product not found.",
  },
  id: {
    eyebrow: "Produk",
    title: "Produk unggulan",
    subtitle: "Website dan sistem yang bisa saya buat untuk usaha Anda.",
    seeAll: "Selengkapnya",
    groups: {
      all: "Semua",
      "company-profile": "Company Profile",
      "personal-page": "Personal Page",
      app: "Aplikasi Bisnis",
    },
    detail: "Detail",
    preview: "Preview",
    livePreview: "Lihat template",
    openNewTab: "Buka di tab baru",
    previewNote: "Pratinjau template. Isi, warna, dan logo akan disesuaikan dengan usaha Anda.",
    back: "Kembali ke produk",
    concepts: "Konsep",
    features: "Fitur",
    tech: "Tersedia dalam",
    visit: "Kunjungi situs",
    cta: "Tanya produk ini",
    notFound: "Produk tidak ditemukan.",
  },
} as const;