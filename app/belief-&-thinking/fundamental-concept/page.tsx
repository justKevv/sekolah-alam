"use client";

import { JSX, useState } from "react";
import Navbar from "@/components/navbar";
import PageHeader from "@/components/page-header/PageHeader";
import Footer from "@/components/footer";
import Image from "next/image";

const menuItems = [
  { id: "konsep-dasar", label: "Konsep Dasar" },
  { id: "prinsip", label: "Prinsip" },
  { id: "pendekatan", label: "Pendekatan" },
  { id: "model", label: "Model" },
  { id: "sinergi", label: "Sinergi Guru & Orang Tua" },
];

// Content for each section
const sectionContent: Record<string, JSX.Element> = {
  "konsep-dasar": (
    <div className="flex flex-col gap-4 sm:gap-5 md:gap-6">
      <div className="text-neutral-600 text-base sm:text-lg md:text-xl lg:text-2xl font-medium font-formata leading-6 sm:leading-7">
        Sekolah Alam Indonesia: Sekolah Kehidupan
      </div>
      <div className="px-3 sm:px-4 md:px-5 lg:px-6 flex flex-col gap-2">
        <div className="p-4 sm:p-5 md:p-6 bg-neutral-100 rounded-xl sm:rounded-2xl flex flex-col gap-4 sm:gap-5 md:gap-6">
          <div className="text-right text-neutral-600 text-sm sm:text-base md:text-lg font-normal font-formata leading-6 sm:leading-7">
            اِذْ قَالَ رَبُّكَ لِلْمَلٰۤىِٕكَةِ ِانِّيْ جَاعِلٌ فِى الْاَرْضِ
            خَلِيْفَةًۗ قَالُوْٓا اَتَجْعَلُ فِيْهَا مَنْ يُّفْسِدُ فِيْهَا
            وَيَسْفِكُ الدِّمَاۤءَۚ وَنَحْنُ نُسَبِّحُ بِحَمْدِكَ وَنُقَدِّسُ
            لَكَۗ قَالَ اِنِّيْٓ اَعْلَمُ مَا لَا تَعْلَمُوْنَ
          </div>
          <div>
            <span className="text-neutral-600 text-sm sm:text-base md:text-lg font-normal font-formata leading-6 sm:leading-7">
              (Ingatlah) ketika Tuhanmu berfirman kepada para malaikat,
              &ldquo;Aku hendak menjadikan khalifah di bumi.&rdquo; Mereka
              berkata, &ldquo;Apakah Engkau hendak menjadikan orang yang merusak
              dan menumpahkan darah di sana, sedangkan kami bertasbih memuji-Mu
              dan menyucikan nama-Mu?&rdquo; Dia berfirman, &ldquo;Sesungguhnya
              Aku mengetahui apa yang tidak kamu ketahui.&rdquo;
              <br />
              <br />
            </span>
            <span className="text-neutral-600 text-sm sm:text-base md:text-lg font-medium font-formata leading-5 sm:leading-6">
              (QS. Al Baqarah: 30)
            </span>
          </div>
        </div>
      </div>
      <div className="px-3 sm:px-4 md:px-5 lg:px-6 flex flex-col gap-2">
        <div className="p-4 sm:p-5 md:p-6 bg-neutral-100 rounded-xl sm:rounded-2xl flex flex-col gap-4 sm:gap-5 md:gap-6">
          <div className="text-right text-neutral-600 text-sm sm:text-base md:text-lg font-normal font-formata leading-6 sm:leading-7">
            الَّذِيْنَ يَذْكُرُوْنَ اللّٰهَ قِيَامًا وَّقُعُوْدًا وَّعَلٰى
            جُنُوْبِهِمْ وَيَتَفَكَّرُوْنَ فِيْ خَلْقِ السَّمٰوٰتِ وَالْاَرْضِۚ
            رَبَّنَا مَا خَلَقْتَ هٰذَا بَاطِلًاۚ سُبْحٰنَكَ فَقِنَا عَذَابَ
            النَّارِ
          </div>
          <div>
            <span className="text-neutral-600 text-sm sm:text-base md:text-lg font-normal font-formata leading-6 sm:leading-7">
              (yaitu) orang-orang yang mengingat Allah sambil berdiri, duduk,
              atau dalam keadaan berbaring, dan memikirkan tentang penciptaan
              langit dan bumi (seraya berkata), &ldquo;Ya Tuhan kami, tidaklah
              Engkau menciptakan semua ini sia-sia. Maha Suci Engkau.
              Lindungilah kami dari azab neraka.&rdquo;
              <br />
              <br />
            </span>
            <span className="text-neutral-600 text-sm sm:text-base md:text-lg font-medium font-formata leading-5 sm:leading-6">
              (QS. Ali Imran: 191)
            </span>
          </div>
        </div>
      </div>
      <div className="text-neutral-600 text-sm sm:text-base md:text-lg font-normal font-formata leading-6 sm:leading-7">
        Anak adalah titipan amanah dari Sang Pencipta. Dalam proses tumbuh
        kembangnya menjadi manusia dewasa, kelak ia akan memahami bahwa, tujuan
        penciptaan dirinya, keberadaan dirinya, mengapa ia ada dan spesifik
        berada di ruang waktu masa ini adalah dalam rangka pengabdiannya sebagai
        hamba (Abdullah) —untuk beribadah— dan juga sebagai pengelola bumi
        (Khalifah) agar makin indah dan lestari. Karena alam semesta juga
        merupakan amanah dari Ilahi.
        <br />
        <br />
        Sehingga dalam menjalankan peran kehidupannya, setiap anak yang memang
        terlahir unik dan memiliki potensi perlu didampingi dan diberikan
        pendidikan yang baik. Sekolah Alam Indonesia (SAI) percaya bahwa proses
        pendidikan seharusnya tidak hanya menuangkan informasi kepada anak
        dengan pengetahuan, namun mengasah daya pikir, lekat dengan fitrah dan
        menempa potensi anak melalui pengalaman nyata.
        <br />
        <br />
        Anak-anak didorong untuk keluar dari bilik-bilik ruang, menjelajahi
        dunia, menyerap pelajaran dari alam, bertemu masyarakat dengan ragam
        dinamika, untuk kemudian mereka refleksikan, mereka berikan makna.
        <br />
        <br />
        SAI menempatkan anak sebagai subjek pembelajaran, bukan objek. Oleh
        karena itu, pembelajaran dikembangkan melalui pendekatan yang aktif,
        tematik, terintegrasi, dan beragam metode—mulai dari permainan, proyek,
        petualangan, magang, hingga riset.
      </div>
      <div className="text-neutral-600 text-base sm:text-lg md:text-xl lg:text-2xl font-medium font-formata leading-6 sm:leading-7">
        Sekolah Berbasis Komunitas
      </div>
      <div className="text-neutral-600 text-sm sm:text-base md:text-lg font-normal font-formata leading-6 sm:leading-7">
        Anak dalam tumbuh kembangnya akan meniru dan meneladani orang dewasa di
        sekitarnya. Ketika atmosfer lingkungan sekolah dan rumah selaras, maka
        akan berdampak langsung pada keyakinan dan sikap si anak. Nilai
        kehidupan akan terbangun lebih kokoh pada dirinya. Maka sangat
        diperlukan, sinergi antara orang tua dan guru. Menjadi landasan Sekolah
        Alam Indonesia yang merupakan sekolah komunitas. Seperti dalam sebuah
        ungkapan, <i>"It takes a village to raise a child."</i>
      </div>
      <div className="text-neutral-600 text-base sm:text-lg md:text-xl lg:text-2xl font-medium font-formata leading-6 sm:leading-7">
        Kurikulum Inti (3 Ranah) Sekolah Alam Indonesia
      </div>
      <div className="relative w-full max-w-2xl mx-auto">
        <Image
          alt="Sinergi Guru dan Orang Tua"
          width={1920}
          height={1080}
          className="w-full h-auto"
          src="/Segitiga rev.png"
        />
      </div>
      <div className="text-neutral-600 text-sm sm:text-base md:text-lg font-normal font-formata leading-6 sm:leading-7">
        Terdapat 3 (tiga) ranah yang menjadi fokus Sekolah Alam Indonesia.
        Secara mendasar terbagi menjadi: Akhlak (menjadi pondasi), selanjutnya
        Leadership (bagian tengah) dan Thinking Skill (pada bagian puncak). Pada
        beberapa jenjang, seperti KBTK, terdapat penyesuaian yakni Motorik yang
        menjadi puncak pada bagan piramida tersebut. Penuntasan motorik di usia
        KBTK sebenarnya dalam rangka menyiapkan anak untuk belajar di jenjang
        berikutnya.
        <br />
        <br />
        Kurikulum Inti dirancang dalam rangka mewujudkan Leading Generation yang
        memiliki akhlak yang mulia, leadership yang kokoh dan thinking skill
        yang matang, terasah dari real life experience within community di
        Sekolah Alam Indonesia.
      </div>
    </div>
  ),
  prinsip: (
    <div className="flex flex-col gap-4 sm:gap-5 md:gap-6">
      <div className="relative w-full">
        <Image
          alt="7 Green Principles"
          width={1013}
          height={714}
          className="w-full h-auto"
          src="/image 1340.png"
        />
      </div>
      <div className="text-neutral-600 text-sm sm:text-base md:text-lg font-normal font-formata leading-6 sm:leading-7">
        7 Green Principles (7GP) adalah 7 (tujuh) Prinsip yang menjadi landasan
        peran Sekolah Alam Indonesia (SAI). Setiap kegiatan, program, maupun
        pembelajaran mengacu pada 7GP agar nantinya ia akan menjadi kultur yang
        mengalir pada anak-anak didik, orang tua, guru serta harapannya dapat
        menginspirasi masyarakat sekitar.
        <br />
        <br />
        7GP menjadi pengingat untuk fokus memberikan dampak perubahan nyata,
        bukan hanya terjebak pada prestasi semu berupa piala atau tatapan kagum
        manusia. Betapapun kelam sejarah sebelumnya, alam masih tetap setia
        menunggu kita. Bangsa-bangsa nun jauh di sana menanti uluran tangan
        kita. Bahkan yang membutuhkan seringkali sebenarnya sudah sangat dekat
        dengan kita.
        <br />
        <br />
        Kita menyadari bahwa manusia telah diberikan amanah oleh Tuhan untuk
        menjaga dan merawat bumi dalam rangka untuk kebaikan sesama.
        <br />
        <br />
        Pepatah nusantara, memayu hayuning bawono: membuat dunia menjadi indah
        dan lestari. Mari kita bergerak bersama…
      </div>
    </div>
  ),
  pendekatan: (
    <div className="flex flex-col gap-4 sm:gap-5 md:gap-6">
      <div className="text-neutral-600 text-sm sm:text-base md:text-lg font-normal font-formata leading-6 sm:leading-7">
        Dalam dunia pendidikan, pendekatan adalah sudut pandang atau filosofi
        umum yang menjadi titik tolak dalam proses pembelajaran, berfungsi
        sebagai panduan atau kerangka teori untuk memilih strategi dan metode
        pengajaran agar tujuan pendidikan tercapai secara efektif.
        <br />
        Pendekatan di Sekolah Alam Indonesia mengutamakan peran aktif siswa
        dalam membangun pengetahuannya sendiri (Student-Centered) dan keberadaan
        seorang guru menjadi fasilitator yang mendampingi dan memberikan beragam
        paparan pengalaman kepada siswa dalam proses tumbuh kembang dirinya.
        <br />
        <br />
        Sekolah Alam Indonesia mengemas beberapa pandangan teori pendidikan
        dalam pendekatan yang diberi nama DARE. DARE adalah menjadi landasan
        untuk memastikan proses belajar berlangsung mendalam (deep), aktif
        (active), kontekstual, dan berdampak. DARE merupakan akronim dari:
        <br />
        <br />
        <span className="font-medium">D</span> – Deep Thinking: ruang untuk
        berpikir kritis, reflektif, dan bermakna
        <br />
        <span className="font-medium">A</span> – Active Learning: kegiatan
        konkret, eksploratif, dan partisipatif
        <br />
        <span className="font-medium">R</span> – Real Life Experience: terhubung
        dengan kehidupan nyata
        <br />
        <span className="font-medium">E</span> – Evidence Based: menghasilkan
        bukti proses dan capaian belajar yang nyata
        <br />
        <br />
        DARE bukan hanya tentang metode belajar, tapi tentang desain pengalaman
        belajar yang transformatif—bagi siswa, guru, dan komunitas.
      </div>

      <div className="text-neutral-600 text-base sm:text-lg md:text-xl lg:text-2xl font-medium font-formata leading-6 sm:leading-7">
        Deep Learning dengan MEKAR Learning Flow
      </div>

      <div className="text-neutral-600 text-sm sm:text-base md:text-lg font-normal font-formata leading-6 sm:leading-7">
        Agar pembelajaran DARE tidak berhenti pada aktivitas yang sibuk namun
        dangkal, SAI merancang MEKAR Learning Flow sebagai alur belajar yang
        utuh dan progresif.
        <br />
        <br />
        MEKAR adalah akronim dari:
        <br />
        <br />
        <span className="font-medium">Menyapa</span> – membangun koneksi, fokus,
        dan rasa aman
        <br />
        <span className="font-medium">Eksplorasi</span> – memicu rasa ingin tahu
        dan asesmen awal
        <br />
        <span className="font-medium">Ketahui</span> – menerima pengetahuan
        dengan cara yang aktif dan kontekstual
        <br />
        <span className="font-medium">Aksi</span> – menerapkan pengetahuan dalam
        situasi nyata
        <br />
        <span className="font-medium">Refleksi</span> – menyadari makna dan
        pertumbuhan dari proses belajar
        <br />
        MEKAR memastikan bahwa proyek atau kegiatan pembelajaran bukan sekadar
        ramai, tapi mengajak siswa tumbuh secara sadar—dari rasa ingin tahu
        hingga aksi nyata yang bermakna.
      </div>

      <div className="px-3 sm:px-4 md:px-5 lg:px-6">
        <div className="p-4 sm:p-5 md:p-6 bg-neutral-100 rounded-xl sm:rounded-2xl">
          <div className="text-neutral-600 text-sm sm:text-base md:text-lg font-normal font-formata leading-6 sm:leading-7">
            &ldquo;Deep learning is not about knowing more, but growing
            deeper.&rdquo;
            <br />
            <br />
            <span className="font-medium">- Michael Fullan</span>
          </div>
        </div>
      </div>
    </div>
  ),
  model: (
    <div className="flex flex-col gap-4 sm:gap-5 md:gap-6">
      <div className="text-neutral-600 text-base sm:text-lg md:text-xl lg:text-2xl font-medium font-formata leading-6 sm:leading-7">
        PROJECT BASED LEARNING (PjBL): STUDENT VOICE, STUDENT CHOICE
      </div>
      <div className="text-neutral-600 text-sm sm:text-base md:text-lg font-normal font-formata leading-6 sm:leading-7">
        Project Based Learning (PjBL) merupakan model pembelajaran yang
        menekankan pada keterlibatan aktif siswa dalam proses belajar melalui
        pengerjaan proyek nyata yang relevan dengan kehidupan. PjBL tidak
        sekadar menghafal materi, tetapi menuntut siswa untuk berpikir kritis,
        menyelesaikan masalah, dan menghasilkan solusi atau produk yang dapat
        dipresentasikan kepada publik. Dalam proses ini, siswa menjadi pelaku
        utama dalam pembelajaran, sedangkan guru berperan sebagai fasilitator.
        <br />
        <br />
        Proyek dalam PjBL biasanya dimulai dengan pertanyaan terbuka yang
        mendasar atau masalah nyata yang menuntut investigasi mendalam.
        Misalnya, pertanyaan seperti &ldquo;Bagaimana kita bisa mengurangi
        sampah plastik di lingkungan sekolah?&rdquo; akan mendorong siswa untuk
        berpikir kreatif (dan beragam), melakukan observasi, wawancara, riset
        data, hingga membuat kampanye atau inovasi sebagai solusinya. Proses ini
        menggabungkan aspek kognitif, afektif, dan psikomotorik yang memperkaya
        pengalaman belajar siswa.
        <br />
        <br />
        Salah satu kekuatan PjBL adalah memberikan ruang bagi siswa untuk
        belajar secara kolaboratif. Mereka bekerja dalam tim, berdiskusi,
        membagi tugas, dan saling menilai kontribusi masing-masing. Hal ini
        melatih kemampuan komunikasi dan kerja sama, yang sangat dibutuhkan di
        dunia kerja modern.
        <br />
        <br />
        Hasil akhir dari pembelajaran ini bukan hanya berupa nilai, melainkan
        produk nyata seperti poster, buku, video, presentasi, laporan, atau
        bahkan inovasi teknologi sederhana. Proses refleksi dan revisi juga
        menjadi bagian penting dalam pendekatan ini, agar siswa belajar dari
        kesalahan dan terus meningkatkan kualitas kerjanya.
        <br />
        <br />
        Secara keseluruhan, Project Based Learning membawa perubahan paradigma
        dari pembelajaran yang bersifat pasif ke arah yang lebih aktif,
        bermakna, dan berorientasi pada pemecahan masalah nyata (real life
        experience). Pendekatan ini sangat relevan untuk diterapkan di berbagai
        jenjang pendidikan karena mampu mengembangkan kompetensi abad 21 seperti
        komunikasi, kreativitas, kolaborasi, dan berpikir kritis yang sering
        dikenal dengan 4C.
      </div>
    </div>
  ),
  sinergi: (
    <div className="flex flex-col gap-4 sm:gap-5 md:gap-6">
      <div className="relative w-full">
        <Image
          alt="Sinergi Guru dan Orang Tua"
          width={927}
          height={658}
          className="w-full h-auto"
          src="/image 1341.png"
        />
      </div>
      <div className="text-neutral-600 text-sm sm:text-base md:text-lg font-normal font-formata leading-6 sm:leading-7">
        Hakikatnya tanggung jawab pendidikan ada pada orangtua. Guru di kelas
        merupakan mitra orangtua untuk melengkapi proses pendidikan sang anak.
        SAI meyakini bahwa perilaku anak akan dibentuk oleh keyakinan dan sikap
        siswa. Keyakinan dan sikap siswa terbentuk terutama oleh keteladanan
        serta kebiasaan yang dibangun dari rumah, kemudian hal tersebut semakin
        diperkuat dengan atmosfer lingkungan sekolah dan juga desain KBM di
        kelas, untuk kemudian terbangun perilaku yang diharapkan.
        <br />
        <br />
        Dari hal inilah yang menjadi landasan Community-Based Education Sekolah
        Alam Indonesia (SAI). Bagaimana anak dapat merasakan atmosfer belajar
        yang saling melengkapi antara lingkungan rumah dengan lingkungan
        sekolah. Dalam tumbuh kembangnya ia menemukan beragam inspirasi, baik
        dari sosok teladan maupun bukti aksi nyata dari figur-figur tersebut,
        yang dapat dijadikan referensi ketika ia dewasa kelak.
        <br />
        <br />
        Kami juga berupaya menjaga nilai, agar pendidikan bukan menjadi sesuatu
        yang bersifat transaksional, namun menjadi sebuah kesadaran bersama,
        gerakan bersama. Bagaimana agar setiap elemen yang ada pada tubuh
        komunitas tersebut menjadi aktif dan berarti. Meaningful. Bahwa
        anak-anak kita, perlu kita perhatikan. Layaknya anak kita sendiri, apa
        yang ia butuhkan, apa yang perlu dijaga, dan kepada Siapa ia menundukkan
        batinnya, menjadi perhatian bersama sesama anggota Komunitas Sekolah
        Alam Indonesia.
        <br />
        <br />
        <span className="font-medium">&ldquo;Anakmu anakku&rdquo;</span>
        , menjadi pijakan dasar model Community-Based Education ala Sekolah Alam
        Indonesia.
        <br />
        <br />
        Bagaimana memanggul bersama, agar it&apos;s happen.
      </div>

      <div className="text-neutral-600 text-base sm:text-lg md:text-xl lg:text-2xl font-medium font-formata leading-6 sm:leading-7">
        Journey Bersama: Anak dan Orangtua
      </div>

      <div className="text-neutral-600 text-sm sm:text-base md:text-lg font-normal font-formata leading-6 sm:leading-7">
        Journey/Staging dari level mulai dari memilih istri, pra sekolah, SAI
        KBTK, SAI SD, SAI SL hingga SAI BLESS (orangtua pada anak) → gambarkan
        journey anak, dengan journey orangtua
        <br />
        <br />
        Peran orangtua sebagai bagian komunitas
      </div>
    </div>
  ),
};

export default function FundamentalConceptPage() {
  const [activeSection, setActiveSection] = useState("konsep-dasar");

  return (
    <div className="w-full min-h-screen flex flex-col">
      <Navbar
        color="bg-custom-navbar-white"
        opacity={40}
        activeTextColor="text-custom-navbar-text-grey"
        svgStrokeColor="#5B5B5B"
      />

      <PageHeader title="Fundamental Concept" />

      <div className="w-full flex justify-center px-4 sm:px-6 md:px-8 lg:px-20">
        <div className="max-w-[1440px] w-full mx-auto flex flex-col lg:flex-row justify-center pt-6 sm:pt-8 md:pt-10 pb-12 sm:pb-16 md:pb-20">
          {/* Sidebar Menu - Responsive */}
          <div className="px-4 sm:px-6 pb-6 sm:pb-8 md:pl-10 md:pr-15 md:pb-6">
            <div className="w-full lg:w-52 px-3 sm:px-4 py-4 sm:py-5 md:py-6 bg-[#EFF1EE] rounded-xl sm:rounded-2xl flex flex-col justify-start items-start gap-3 sm:gap-4 md:gap-6">
              <div className="self-stretch flex flex-col justify-start items-start gap-2 md:gap-3">
                {menuItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveSection(item.id)}
                    className={`w-full p-2 sm:p-3 rounded-lg inline-flex justify-start items-center gap-2 sm:gap-2.5 transition-colors cursor-pointer hover:bg-custom-hijau-SAI-400/20 ${
                      activeSection === item.id
                        ? "bg-custom-hijau-SAI-400"
                        : "bg-transparent"
                    }`}
                  >
                    <div
                      className={`flex-1 text-left text-xs sm:text-sm md:text-base font-formata leading-4 sm:leading-5 ${
                        activeSection === item.id
                          ? "text-custom-hijau-SAI-950 font-medium"
                          : "text-[#61715B] font-normal"
                      }`}
                    >
                      {item.label}
                    </div>
                    {activeSection === item.id && (
                      <div data-svg-wrapper className="relative shrink-0">
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 14 14"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <g clipPath="url(#clip0_40000001_1108)">
                            <path
                              d="M3.84961 0.5L9.99961 6.65C10.0474 6.69489 10.0856 6.74911 10.1116 6.80931C10.1377 6.8695 10.1511 6.9344 10.1511 7C10.1511 7.0656 10.1377 7.1305 10.1116 7.19069C10.0856 7.25089 10.0474 7.30511 9.99961 7.35L3.84961 13.5"
                              stroke="#000001"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </g>
                          <defs>
                            <clipPath id="clip0_40000001_1108">
                              <rect width="14" height="14" fill="white" />
                            </clipPath>
                          </defs>
                        </svg>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Content Area - Responsive */}
          <div className="px-4 sm:px-6 md:pr-20 w-full lg:flex-1">
            <div className="flex flex-col justify-start items-start">
              <div className="text-neutral-400 text-xs sm:text-sm md:text-base lg:text-lg font-medium font-formata leading-5 sm:leading-6 mb-4 sm:mb-5 md:mb-6 lg:mb-8">
                {menuItems.find((item) => item.id === activeSection)?.label}
              </div>

              {sectionContent[activeSection]}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
