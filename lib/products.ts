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
      en: ["Dairy & livestock", "Product catalog", "Farm visits"],
      id: ["Susu & peternakan", "Katalog produk", "Kunjungan farm"],
    },
    short: {
      en: "A warm, rustic website for dairy farms and livestock businesses to showcase fresh milk, dairy products, and the farm behind them.",
      id: "Website hangat bernuansa pedesaan untuk peternakan sapi perah dan usaha ternak, menampilkan susu segar, olahan susu, dan suasana farm di baliknya.",
    },
    description: {
      en: "A bold headline over pasture photography sets the scene, with a top bar for contact details and a clear call to action. Pages present your products (fresh milk, yogurt, cheese, butter), how the herd is raised, the farm team, and a shop or order section. Great for dairy farms, cattle ranches, and agro-tourism farms that welcome visitors and want to sell directly to consumers and resellers.",
      id: "Judul besar di atas foto padang rumput langsung membangun suasana, dilengkapi top bar berisi kontak dan tombol ajakan yang jelas. Halaman menampilkan produk (susu segar, yogurt, keju, mentega), cara ternak dirawat, tim farm, dan bagian toko atau pemesanan. Cocok untuk peternakan sapi perah, ranch, dan agrowisata yang menerima kunjungan serta ingin menjual langsung ke konsumen dan reseller.",
    },
  }),
  companyProfile({
    key: "pertanian2",
    folder: "agriculture2",
    industry: { en: "Agriculture", id: "Pertanian" },
    featured: false,
    concepts: {
      en: ["Natural green","Harvest catalog","Farmer partnership"],
      id: ["Hijau alami","Katalog hasil panen","Kemitraan petani"],
    },
    short: {
      en: "A fresh, natural website for farms, plantations, and agricultural suppliers to showcase their harvests and open partnerships.",
      id: "Website segar dan alami untuk usaha tani, perkebunan, dan pemasok hasil pertanian untuk menampilkan hasil panen dan membuka kemitraan.",
    },
    description: {
      en: "Designed with natural green tones and field photography, this company profile highlights your products, harvest seasons, land area, and quality certifications. A catalog page and partnership form make it easy for buyers and distributors to reach you.",
      id: "Didesain dengan warna hijau alami dan foto lahan, company profile ini menonjolkan produk, musim panen, luas lahan, dan sertifikasi mutu. Halaman katalog dan formulir kemitraan memudahkan pembeli dan distributor menghubungi Anda.",
    },
  }),
  companyProfile({
    key: "kesehatan",
    folder: "kesehatan",
    industry: { en: "Healthcare", id: "Kesehatan" },
    featured: true,
    concepts: {
      en: ["Clean & calm","Doctor schedule","Online booking"],
      id: ["Bersih & menenangkan","Jadwal dokter","Booking online"],
    },
    short: {
      en: "A clean and reassuring website for clinics, pharmacies, and health centers, complete with doctor schedules and services.",
      id: "Website bersih dan menenangkan untuk klinik, apotek, dan layanan kesehatan, lengkap dengan jadwal dokter dan layanan.",
    },
    description: {
      en: "Soft colors, clear typography, and a calm layout build patient trust. Pages cover services, doctor profiles and practice schedules, facilities, and health articles, with a WhatsApp booking button so patients can register easily.",
      id: "Warna lembut, tipografi yang jelas, dan tata letak yang tenang membangun kepercayaan pasien. Halaman berisi layanan, profil dan jadwal praktik dokter, fasilitas, serta artikel kesehatan, dengan tombol booking WhatsApp agar pasien mudah mendaftar.",
    },
  }),
  companyProfile({
    key: "kesehatan1",
    folder: "kesehatan1",
    industry: { en: "Healthcare", id: "Kesehatan" },
    featured: false,
    concepts: {
      en: ["Clean & calm","Doctor schedule","Online booking"],
      id: ["Bersih & menenangkan","Jadwal dokter","Booking online"],
    },
    short: {
      en: "A clean and reassuring website for clinics, pharmacies, and health centers, complete with doctor schedules and services.",
      id: "Website bersih dan menenangkan untuk klinik, apotek, dan layanan kesehatan, lengkap dengan jadwal dokter dan layanan.",
    },
    description: {
      en: "Soft colors, clear typography, and a calm layout build patient trust. Pages cover services, doctor profiles and practice schedules, facilities, and health articles, with a WhatsApp booking button so patients can register easily.",
      id: "Warna lembut, tipografi yang jelas, dan tata letak yang tenang membangun kepercayaan pasien. Halaman berisi layanan, profil dan jadwal praktik dokter, fasilitas, serta artikel kesehatan, dengan tombol booking WhatsApp agar pasien mudah mendaftar.",
    },
  }),
  companyProfile({
    key: "kesehatan2",
    folder: "kesehatan2",
    industry: { en: "Healthcare", id: "Kesehatan" },
    featured: false,
    concepts: {
      en: ["Clean & calm","Doctor schedule","Online booking"],
      id: ["Bersih & menenangkan","Jadwal dokter","Booking online"],
    },
    short: {
      en: "A clean and reassuring website for clinics, pharmacies, and health centers, complete with doctor schedules and services.",
      id: "Website bersih dan menenangkan untuk klinik, apotek, dan layanan kesehatan, lengkap dengan jadwal dokter dan layanan.",
    },
    description: {
      en: "Soft colors, clear typography, and a calm layout build patient trust. Pages cover services, doctor profiles and practice schedules, facilities, and health articles, with a WhatsApp booking button so patients can register easily.",
      id: "Warna lembut, tipografi yang jelas, dan tata letak yang tenang membangun kepercayaan pasien. Halaman berisi layanan, profil dan jadwal praktik dokter, fasilitas, serta artikel kesehatan, dengan tombol booking WhatsApp agar pasien mudah mendaftar.",
    },
  }),
  companyProfile({
    key: "salon",
    folder: "salon",
    industry: { en: "Salon", id: "Salon" },
    featured: true,
    concepts: {
      en: ["Stylish","Price list","Before–after gallery"],
      id: ["Stylish","Daftar harga","Galeri before–after"],
    },
    short: {
      en: "A stylish website for salons, barbershops, and beauty studios to show treatments, prices, and results.",
      id: "Website stylish untuk salon, barbershop, dan studio kecantikan untuk menampilkan treatment, harga, dan hasil kerja.",
    },
    description: {
      en: "A trendy visual style that matches the salon's brand. Customers can browse treatments and price lists, see before–after results, get to know the stylists, and book an appointment directly via WhatsApp.",
      id: "Tampilan visual yang trendi dan sesuai brand salon. Pelanggan bisa melihat treatment dan daftar harga, hasil before–after, mengenal para stylist, dan langsung booking jadwal lewat WhatsApp.",
    },
  }),
  companyProfile({
    key: "salon1",
    folder: "salon1",
    industry: { en: "Salon", id: "Salon" },
    featured: false,
    concepts: {
      en: ["Stylish","Price list","Before–after gallery"],
      id: ["Stylish","Daftar harga","Galeri before–after"],
    },
    short: {
      en: "A stylish website for salons, barbershops, and beauty studios to show treatments, prices, and results.",
      id: "Website stylish untuk salon, barbershop, dan studio kecantikan untuk menampilkan treatment, harga, dan hasil kerja.",
    },
    description: {
      en: "A trendy visual style that matches the salon's brand. Customers can browse treatments and price lists, see before–after results, get to know the stylists, and book an appointment directly via WhatsApp.",
      id: "Tampilan visual yang trendi dan sesuai brand salon. Pelanggan bisa melihat treatment dan daftar harga, hasil before–after, mengenal para stylist, dan langsung booking jadwal lewat WhatsApp.",
    },
  }),
  companyProfile({
    key: "salon2",
    folder: "salon2",
    industry: { en: "Salon", id: "Salon" },
    featured: false,
    concepts: {
      en: ["Stylish","Price list","Before–after gallery"],
      id: ["Stylish","Daftar harga","Galeri before–after"],
    },
    short: {
      en: "A stylish website for salons, barbershops, and beauty studios to show treatments, prices, and results.",
      id: "Website stylish untuk salon, barbershop, dan studio kecantikan untuk menampilkan treatment, harga, dan hasil kerja.",
    },
    description: {
      en: "A trendy visual style that matches the salon's brand. Customers can browse treatments and price lists, see before–after results, get to know the stylists, and book an appointment directly via WhatsApp.",
      id: "Tampilan visual yang trendi dan sesuai brand salon. Pelanggan bisa melihat treatment dan daftar harga, hasil before–after, mengenal para stylist, dan langsung booking jadwal lewat WhatsApp.",
    },
  }),
  companyProfile({
    key: "fnb",
    folder: "fnb",
    industry: { en: "F&B", id: "F&B" },
    featured: true,
    concepts: {
      en: ["Appetizing","Digital menu","Outlet locations"],
      id: ["Menggugah selera","Menu digital","Lokasi outlet"],
    },
    short: {
      en: "An appetizing website for restaurants, cafés, and food brands, with a digital menu and outlet locations.",
      id: "Website yang menggugah selera untuk restoran, kafe, dan brand makanan, dengan menu digital dan lokasi outlet.",
    },
    description: {
      en: "Large food photos and warm colors make visitors hungry at first glance. The site includes a digital menu with prices, promos, outlet locations on Google Maps, and links to delivery apps and reservations.",
      id: "Foto makanan berukuran besar dan warna hangat membuat pengunjung lapar sejak pandangan pertama. Website dilengkapi menu digital beserta harga, promo, lokasi outlet di Google Maps, serta tautan ke aplikasi pesan antar dan reservasi.",
    },
  }),
  companyProfile({
    key: "fnb1",
    folder: "fnb1",
    industry: { en: "F&B", id: "F&B" },
    featured: false,
    concepts: {
      en: ["Appetizing","Digital menu","Outlet locations"],
      id: ["Menggugah selera","Menu digital","Lokasi outlet"],
    },
    short: {
      en: "An appetizing website for restaurants, cafés, and food brands, with a digital menu and outlet locations.",
      id: "Website yang menggugah selera untuk restoran, kafe, dan brand makanan, dengan menu digital dan lokasi outlet.",
    },
    description: {
      en: "Large food photos and warm colors make visitors hungry at first glance. The site includes a digital menu with prices, promos, outlet locations on Google Maps, and links to delivery apps and reservations.",
      id: "Foto makanan berukuran besar dan warna hangat membuat pengunjung lapar sejak pandangan pertama. Website dilengkapi menu digital beserta harga, promo, lokasi outlet di Google Maps, serta tautan ke aplikasi pesan antar dan reservasi.",
    },
  }),
  companyProfile({
    key: "fnb2",
    folder: "fnb2",
    industry: { en: "F&B", id: "F&B" },
    featured: false,
    concepts: {
      en: ["Appetizing","Digital menu","Outlet locations"],
      id: ["Menggugah selera","Menu digital","Lokasi outlet"],
    },
    short: {
      en: "An appetizing website for restaurants, cafés, and food brands, with a digital menu and outlet locations.",
      id: "Website yang menggugah selera untuk restoran, kafe, dan brand makanan, dengan menu digital dan lokasi outlet.",
    },
    description: {
      en: "Large food photos and warm colors make visitors hungry at first glance. The site includes a digital menu with prices, promos, outlet locations on Google Maps, and links to delivery apps and reservations.",
      id: "Foto makanan berukuran besar dan warna hangat membuat pengunjung lapar sejak pandangan pertama. Website dilengkapi menu digital beserta harga, promo, lokasi outlet di Google Maps, serta tautan ke aplikasi pesan antar dan reservasi.",
    },
  }),
  companyProfile({
    key: "bengkel",
    folder: "bengkel",
    industry: { en: "Auto Repair", id: "Bengkel" },
    featured: true,
    concepts: {
      en: ["Sturdy & bold","Service list","Service booking"],
      id: ["Kokoh & tegas","Daftar layanan","Booking servis"],
    },
    short: {
      en: "A sturdy, bold website for car and motorcycle workshops, showing services, prices, and service booking.",
      id: "Website kokoh dan tegas untuk bengkel mobil dan motor, menampilkan layanan, harga, dan booking servis.",
    },
    description: {
      en: "Bold colors and an industrial style communicate reliability. Customers can see the service list and price estimates, workshop facilities, mechanic experience, and book a service slot without waiting in line.",
      id: "Warna tegas dan gaya industrial menunjukkan bengkel yang bisa diandalkan. Pelanggan bisa melihat daftar layanan dan estimasi harga, fasilitas bengkel, pengalaman mekanik, dan booking jadwal servis tanpa antre.",
    },
  }),
  companyProfile({
    key: "bengkel1",
    folder: "bengkel1",
    industry: { en: "Auto Repair", id: "Bengkel" },
    featured: false,
    concepts: {
      en: ["Sturdy & bold","Service list","Service booking"],
      id: ["Kokoh & tegas","Daftar layanan","Booking servis"],
    },
    short: {
      en: "A sturdy, bold website for car and motorcycle workshops, showing services, prices, and service booking.",
      id: "Website kokoh dan tegas untuk bengkel mobil dan motor, menampilkan layanan, harga, dan booking servis.",
    },
    description: {
      en: "Bold colors and an industrial style communicate reliability. Customers can see the service list and price estimates, workshop facilities, mechanic experience, and book a service slot without waiting in line.",
      id: "Warna tegas dan gaya industrial menunjukkan bengkel yang bisa diandalkan. Pelanggan bisa melihat daftar layanan dan estimasi harga, fasilitas bengkel, pengalaman mekanik, dan booking jadwal servis tanpa antre.",
    },
  }),
  companyProfile({
    key: "bengkel2",
    folder: "bengkel2",
    industry: { en: "Auto Repair", id: "Bengkel" },
    featured: false,
    concepts: {
      en: ["Sturdy & bold","Service list","Service booking"],
      id: ["Kokoh & tegas","Daftar layanan","Booking servis"],
    },
    short: {
      en: "A sturdy, bold website for car and motorcycle workshops, showing services, prices, and service booking.",
      id: "Website kokoh dan tegas untuk bengkel mobil dan motor, menampilkan layanan, harga, dan booking servis.",
    },
    description: {
      en: "Bold colors and an industrial style communicate reliability. Customers can see the service list and price estimates, workshop facilities, mechanic experience, and book a service slot without waiting in line.",
      id: "Warna tegas dan gaya industrial menunjukkan bengkel yang bisa diandalkan. Pelanggan bisa melihat daftar layanan dan estimasi harga, fasilitas bengkel, pengalaman mekanik, dan booking jadwal servis tanpa antre.",
    },
  }),
  companyProfile({
    key: "keuangan",
    folder: "keuangan",
    industry: { en: "Finance", id: "Keuangan" },
    featured: true,
    concepts: {
      en: ["Trustworthy","Professional","Legal & licenses"],
      id: ["Terpercaya","Profesional","Legalitas & izin"],
    },
    short: {
      en: "A professional, trustworthy website for accounting firms, consultants, cooperatives, and financial services.",
      id: "Website profesional dan terpercaya untuk kantor akuntan, konsultan, koperasi, dan jasa keuangan.",
    },
    description: {
      en: "A formal design with calm colors to build credibility. Pages cover services, the team and their certifications, licenses and legal standing, client lists, and a consultation form for prospective clients.",
      id: "Desain formal dengan warna yang tenang untuk membangun kredibilitas. Halaman berisi layanan, tim beserta sertifikasinya, izin dan legalitas usaha, daftar klien, serta formulir konsultasi untuk calon klien.",
    },
  }),
  companyProfile({
    key: "keuangan1",
    folder: "keuangan1",
    industry: { en: "Finance", id: "Keuangan" },
    featured: false,
    concepts: {
      en: ["Trustworthy","Professional","Legal & licenses"],
      id: ["Terpercaya","Profesional","Legalitas & izin"],
    },
    short: {
      en: "A professional, trustworthy website for accounting firms, consultants, cooperatives, and financial services.",
      id: "Website profesional dan terpercaya untuk kantor akuntan, konsultan, koperasi, dan jasa keuangan.",
    },
    description: {
      en: "A formal design with calm colors to build credibility. Pages cover services, the team and their certifications, licenses and legal standing, client lists, and a consultation form for prospective clients.",
      id: "Desain formal dengan warna yang tenang untuk membangun kredibilitas. Halaman berisi layanan, tim beserta sertifikasinya, izin dan legalitas usaha, daftar klien, serta formulir konsultasi untuk calon klien.",
    },
  }),
  companyProfile({
    key: "keuangan2",
    folder: "keuangan2",
    industry: { en: "Finance", id: "Keuangan" },
    featured: false,
    concepts: {
      en: ["Trustworthy","Professional","Legal & licenses"],
      id: ["Terpercaya","Profesional","Legalitas & izin"],
    },
    short: {
      en: "A professional, trustworthy website for accounting firms, consultants, cooperatives, and financial services.",
      id: "Website profesional dan terpercaya untuk kantor akuntan, konsultan, koperasi, dan jasa keuangan.",
    },
    description: {
      en: "A formal design with calm colors to build credibility. Pages cover services, the team and their certifications, licenses and legal standing, client lists, and a consultation form for prospective clients.",
      id: "Desain formal dengan warna yang tenang untuk membangun kredibilitas. Halaman berisi layanan, tim beserta sertifikasinya, izin dan legalitas usaha, daftar klien, serta formulir konsultasi untuk calon klien.",
    },
  }),
  companyProfile({
    key: "hiburan",
    folder: "hiburan",
    industry: { en: "Entertainment", id: "Hiburan" },
    featured: true,
    concepts: {
      en: ["Lively","Event schedule","Ticketing"],
      id: ["Meriah","Jadwal acara","Tiket"],
    },
    short: {
      en: "A lively website for event organizers, karaoke, game centers, and entertainment venues.",
      id: "Website meriah untuk event organizer, karaoke, game center, dan tempat hiburan.",
    },
    description: {
      en: "Bright colors and dynamic animations capture the excitement of your venue. Visitors can check upcoming event schedules, view the photo and video gallery, see ticket prices, and book directly.",
      id: "Warna cerah dan animasi dinamis menangkap keseruan tempat Anda. Pengunjung bisa melihat jadwal acara terdekat, galeri foto dan video, harga tiket, dan langsung memesan.",
    },
  }),
  companyProfile({
    key: "hiburan1",
    folder: "hiburan1",
    industry: { en: "Entertainment", id: "Hiburan" },
    featured: false,
    concepts: {
      en: ["Lively","Event schedule","Ticketing"],
      id: ["Meriah","Jadwal acara","Tiket"],
    },
    short: {
      en: "A lively website for event organizers, karaoke, game centers, and entertainment venues.",
      id: "Website meriah untuk event organizer, karaoke, game center, dan tempat hiburan.",
    },
    description: {
      en: "Bright colors and dynamic animations capture the excitement of your venue. Visitors can check upcoming event schedules, view the photo and video gallery, see ticket prices, and book directly.",
      id: "Warna cerah dan animasi dinamis menangkap keseruan tempat Anda. Pengunjung bisa melihat jadwal acara terdekat, galeri foto dan video, harga tiket, dan langsung memesan.",
    },
  }),
  companyProfile({
    key: "hiburan2",
    folder: "hiburan2",
    industry: { en: "Entertainment", id: "Hiburan" },
    featured: false,
    concepts: {
      en: ["Lively","Event schedule","Ticketing"],
      id: ["Meriah","Jadwal acara","Tiket"],
    },
    short: {
      en: "A lively website for event organizers, karaoke, game centers, and entertainment venues.",
      id: "Website meriah untuk event organizer, karaoke, game center, dan tempat hiburan.",
    },
    description: {
      en: "Bright colors and dynamic animations capture the excitement of your venue. Visitors can check upcoming event schedules, view the photo and video gallery, see ticket prices, and book directly.",
      id: "Warna cerah dan animasi dinamis menangkap keseruan tempat Anda. Pengunjung bisa melihat jadwal acara terdekat, galeri foto dan video, harga tiket, dan langsung memesan.",
    },
  }),
  companyProfile({
    key: "hukum",
    folder: "hukum",
    industry: { en: "Law Firm", id: "Hukum" },
    featured: true,
    concepts: {
      en: ["Authoritative","Practice areas","Free consultation"],
      id: ["Berwibawa","Bidang praktik","Konsultasi gratis"],
    },
    short: {
      en: "An authoritative website for law firms, legal consultants, and notaries to present practice areas and attract clients.",
      id: "Website berwibawa untuk kantor hukum, konsultan hukum, dan notaris untuk menampilkan bidang praktik dan menjaring klien.",
    },
    description: {
      en: "Dark, formal colors and firm typography convey integrity and experience. Pages cover practice areas, lawyer profiles and credentials, case experience, legal articles, and a consultation form so prospective clients can reach out with confidence.",
      id: "Warna gelap yang formal dan tipografi tegas menunjukkan integritas dan pengalaman. Halaman berisi bidang praktik, profil dan kredensial advokat, pengalaman menangani perkara, artikel hukum, serta formulir konsultasi agar calon klien yakin untuk menghubungi.",
    },
  }),
  companyProfile({
    key: "hukum1",
    folder: "hukum1",
    industry: { en: "Law Firm", id: "Hukum" },
    featured: false,
    concepts: {
      en: ["Authoritative","Practice areas","Free consultation"],
      id: ["Berwibawa","Bidang praktik","Konsultasi gratis"],
    },
    short: {
      en: "An authoritative website for law firms, legal consultants, and notaries to present practice areas and attract clients.",
      id: "Website berwibawa untuk kantor hukum, konsultan hukum, dan notaris untuk menampilkan bidang praktik dan menjaring klien.",
    },
    description: {
      en: "Dark, formal colors and firm typography convey integrity and experience. Pages cover practice areas, lawyer profiles and credentials, case experience, legal articles, and a consultation form so prospective clients can reach out with confidence.",
      id: "Warna gelap yang formal dan tipografi tegas menunjukkan integritas dan pengalaman. Halaman berisi bidang praktik, profil dan kredensial advokat, pengalaman menangani perkara, artikel hukum, serta formulir konsultasi agar calon klien yakin untuk menghubungi.",
    },
  }),
  companyProfile({
    key: "jus",
    folder: "jus",
    industry: { en: "Juice Bar", id: "Toko Jus" },
    featured: true,
    concepts: {
      en: ["Fresh & colorful","Drink menu","Order via WhatsApp"],
      id: ["Segar & berwarna","Menu minuman","Pesan via WhatsApp"],
    },
    short: {
      en: "A fresh, colorful website for juice bars, smoothie shops, and healthy drink brands, with a menu and easy ordering.",
      id: "Website segar dan penuh warna untuk toko jus, smoothie, dan brand minuman sehat, dengan menu dan pemesanan yang mudah.",
    },
    description: {
      en: "Bright fruit colors and close-up drink photos make the site feel as fresh as the product. Visitors can browse the menu with prices and ingredients, see promos and bundles, find the store location, and order directly via WhatsApp or delivery apps.",
      id: "Warna buah yang cerah dan foto minuman close-up membuat website terasa sesegar produknya. Pengunjung bisa melihat menu beserta harga dan bahan, promo dan paket, lokasi toko, lalu langsung memesan lewat WhatsApp atau aplikasi pesan antar.",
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
      en: ["Classy", "Serif typography", "Neutral colors"],
      id: ["Berkelas", "Tipografi serif", "Warna netral"],
    },
    short: {
      en: "A classy personal website with refined typography and neutral colors for professionals and executives.",
      id: "Website pribadi berkelas dengan tipografi halus dan warna netral untuk profesional dan eksekutif.",
    },
    description: {
      en: "The elegant style uses plenty of white space, serif typography, and a neutral palette for a premium impression. Suitable for consultants, lawyers, architects, and professionals who want to look credible and exclusive.",
      id: "Gaya elegan memakai banyak ruang kosong, tipografi serif, dan palet warna netral untuk kesan premium. Cocok untuk konsultan, pengacara, arsitek, dan profesional yang ingin tampil kredibel dan eksklusif.",
    },
  }),
  personalPage({
    key: "gembira",
    label: { en: "Cheerful", id: "Gembira" },
    preview: "/templates/personal-page-gembira/index.html",
    image: "/templates/image/personal-page-gembira.png",
    concepts: {
      en: ["Bold colors", "Playful animations", "Expressive"],
      id: ["Warna berani", "Animasi playful", "Ekspresif"],
    },
    short: {
      en: "A cheerful personal website with bold colors and playful animations for creators and creative workers.",
      id: "Website pribadi yang ceria dengan warna berani dan animasi playful untuk kreator dan pekerja kreatif.",
    },
    description: {
      en: "The cheerful style shows your personality through bold colors, illustrations, and playful micro-animations. Ideal for designers, content creators, illustrators, and anyone who wants to stand out and be memorable.",
      id: "Gaya gembira menampilkan kepribadian Anda lewat warna berani, ilustrasi, dan animasi kecil yang playful. Ideal untuk desainer, content creator, ilustrator, dan siapa pun yang ingin tampil beda dan mudah diingat.",
    },
  }),
  personalPage({
    key: "simple",
    label: { en: "Simple", id: "Simple" },
    preview: "/templates/personal-page-simple/index.html",
    image: "/templates/image/personal-page-simple.png",
    concepts: {
      en: ["Minimalist", "Content focused", "Fast"],
      id: ["Minimalis", "Fokus konten", "Ringan"],
    },
    short: {
      en: "A clean, minimalist personal website that keeps the focus on your profile and work.",
      id: "Website pribadi minimalis dan bersih yang menjaga fokus pada profil dan karya Anda.",
    },
    description: {
      en: "The simple style removes distractions so visitors go straight to what matters: who you are, what you have done, and how to contact you. Loads quickly, easy to update, and suitable for job seekers, students, and developers.",
      id: "Gaya simple menghilangkan gangguan agar pengunjung langsung melihat yang penting: siapa Anda, apa yang sudah Anda kerjakan, dan cara menghubungi Anda. Cepat dibuka, mudah diperbarui, dan cocok untuk pencari kerja, mahasiswa, dan developer.",
    },
  }),
];

/* ------------------------------------------------------------------ */
/* APLIKASI BISNIS                                                     */
/* ------------------------------------------------------------------ */

const apps: Product[] = [
  {
    slug: "kasir",
    group: "app",
    name: { en: "Cashier App", id: "Aplikasi Kasir" },
    image: tempImage("kasir-app"),
    concepts: {
      en: ["Small shop", "Grocery", "Café", "Laundry"],
      id: ["Warung", "Toko kelontong", "Kafe", "Laundry"],
    },
    short: {
      en: "A simple cashier app for recording sales, printing receipts, and viewing daily income without complicated setup.",
      id: "Aplikasi kasir sederhana untuk mencatat penjualan, mencetak struk, dan melihat pendapatan harian tanpa pengaturan yang rumit.",
    },
    description: {
      en: "The cashier app is designed for small businesses that want to move from manual notes to digital records. Transactions are fast, receipts can be printed or sent via WhatsApp, and daily and monthly sales reports are generated automatically.",
      id: "Aplikasi kasir dirancang untuk usaha kecil yang ingin beralih dari catatan manual ke pencatatan digital. Transaksi cepat, struk bisa dicetak atau dikirim lewat WhatsApp, dan laporan penjualan harian maupun bulanan tersusun otomatis.",
    },
    features: {
      en: ["Fast transactions", "Receipt printing", "Daily sales report", "Product management"],
      id: ["Transaksi cepat", "Cetak struk", "Laporan penjualan harian", "Kelola produk"],
    },
    tech: ["Laravel", "React", "MySQL"],
  },
  {
    slug: "pos",
    group: "app",
    name: { en: "POS System", id: "Sistem POS" },
    image: tempImage("pos-system"),
    concepts: {
      en: ["Restaurant", "Retail", "Multi-outlet", "Franchise"],
      id: ["Restoran", "Retail", "Multi-outlet", "Franchise"],
    },
    short: {
      en: "A complete point-of-sale system with inventory, multiple outlets, and real-time reports for growing businesses.",
      id: "Sistem point of sale lengkap dengan stok, banyak outlet, dan laporan real-time untuk usaha yang sedang berkembang.",
    },
    description: {
      en: "The POS system goes beyond a cashier: it connects sales, stock, and staff across outlets. Owners can monitor every branch from one dashboard, control stock movement, set promotions, and compare outlet performance in real time.",
      id: "Sistem POS lebih dari sekadar kasir: penjualan, stok, dan karyawan di semua outlet saling terhubung. Pemilik bisa memantau setiap cabang dari satu dashboard, mengontrol pergerakan stok, mengatur promo, dan membandingkan performa outlet secara real-time.",
    },
    features: {
      en: ["Multi-outlet", "Inventory & stock opname", "Promos & discounts", "Real-time dashboard"],
      id: ["Multi-outlet", "Stok & stock opname", "Promo & diskon", "Dashboard real-time"],
    },
    tech: ["Laravel", "React", "MySQL"],
  },
  {
    slug: "presensi",
    group: "app",
    name: { en: "Attendance App", id: "Aplikasi Presensi" },
    image: tempImage("presensi-app"),
    concepts: {
      en: ["GPS", "Selfie", "QR Code", "Shift"],
      id: ["GPS", "Selfie", "QR Code", "Shift"],
    },
    short: {
      en: "Employee attendance with GPS, selfie, or QR code, complete with shift schedules and monthly recaps.",
      id: "Presensi karyawan dengan GPS, selfie, atau QR code, lengkap dengan jadwal shift dan rekap bulanan.",
    },
    description: {
      en: "The attendance app replaces paper sign-in sheets and fingerprint machines. Employees check in from their phones with location and selfie verification or by scanning a QR code at the office. HR gets automatic recaps of lateness, leave, and overtime ready for payroll.",
      id: "Aplikasi presensi menggantikan absen kertas dan mesin fingerprint. Karyawan absen dari HP dengan verifikasi lokasi dan selfie atau scan QR code di kantor. HRD mendapat rekap keterlambatan, cuti, dan lembur secara otomatis, siap untuk penggajian.",
    },
    features: {
      en: ["Location verification", "Shift scheduling", "Leave & permits", "Monthly recap"],
      id: ["Verifikasi lokasi", "Pengaturan shift", "Cuti & izin", "Rekap bulanan"],
    },
    tech: ["Laravel", "React", "MySQL"],
  },
  {
    slug: "crm",
    group: "app",
    name: { en: "CRM", id: "CRM" },
    image: tempImage("crm-system"),
    concepts: {
      en: ["Leads", "Sales pipeline", "Follow-up", "Customer loyalty"],
      id: ["Prospek", "Pipeline penjualan", "Follow-up", "Loyalitas pelanggan"],
    },
    short: {
      en: "Manage leads and customers in one place, track the sales pipeline, and never miss a follow-up.",
      id: "Kelola prospek dan pelanggan dalam satu tempat, pantau pipeline penjualan, dan jangan lewatkan follow-up.",
    },
    description: {
      en: "The CRM helps sales teams work in an organized way. Every lead is recorded with its history of interactions, the sales pipeline shows which deals are close to closing, and reminders make sure no customer is forgotten. Loyalty programs help keep existing customers coming back.",
      id: "CRM membantu tim penjualan bekerja lebih teratur. Setiap prospek tercatat lengkap dengan riwayat interaksinya, pipeline penjualan menunjukkan deal mana yang hampir closing, dan pengingat memastikan tidak ada pelanggan yang terlupakan. Program loyalitas membantu pelanggan lama terus kembali.",
    },
    features: {
      en: ["Customer database", "Sales pipeline", "Follow-up reminders", "Sales reports"],
      id: ["Database pelanggan", "Pipeline penjualan", "Pengingat follow-up", "Laporan penjualan"],
    },
    tech: ["Laravel", "React", "MySQL"],
  },
  {
    slug: "erp",
    group: "app",
    name: { en: "ERP", id: "ERP" },
    image: tempImage("erp-system"),
    concepts: {
      en: ["Finance", "Inventory", "Purchasing", "HR", "Production"],
      id: ["Keuangan", "Inventori", "Pembelian", "SDM", "Produksi"],
    },
    short: {
      en: "An integrated system connecting finance, inventory, purchasing, HR, and production so the whole company runs on the same data.",
      id: "Sistem terintegrasi yang menghubungkan keuangan, inventori, pembelian, SDM, dan produksi agar seluruh perusahaan bekerja dengan data yang sama.",
    },
    description: {
      en: "The ERP brings every division into one system. A purchase automatically updates stock and accounting journals, production uses real-time material data, and management gets consolidated financial reports. Modules can be chosen and developed gradually according to company needs.",
      id: "ERP menyatukan semua divisi dalam satu sistem. Pembelian otomatis memperbarui stok dan jurnal akuntansi, produksi memakai data bahan baku secara real-time, dan manajemen mendapat laporan keuangan yang terkonsolidasi. Modul bisa dipilih dan dikembangkan bertahap sesuai kebutuhan perusahaan.",
    },
    features: {
      en: ["Automatic accounting journals", "Inventory & purchasing", "HR & payroll", "Consolidated reports"],
      id: ["Jurnal akuntansi otomatis", "Inventori & pembelian", "SDM & penggajian", "Laporan terkonsolidasi"],
    },
    tech: ["Laravel", "React", "MySQL"],
  },
];

export const products: Product[] = [
  ...companyProfiles,
  ...personalPages,
  ...apps.map((p) => ({ ...p, featured: true })),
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