"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/navbar";
import PageHeader from "@/components/page-header/PageHeader";
import Footer from "@/components/footer";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import slugify from "slugify";

export default function Page() {
  const [activeTab, setActiveTab] = useState("Berita");
  const pathname = usePathname();

  useEffect(() => {
    const savedTab = localStorage.getItem("activeTab");
    if (savedTab) {
      setActiveTab(savedTab);
    }
  }, []);

  const handleTabChange = (tabName: string) => {
    setActiveTab(tabName);
    localStorage.setItem("activeTab", tabName);
  };

  const articlesByCategory = {
    Berita: [
      {
        title: "Sekolah Alam Raih Penghargaan Pendidikan Terbaik 2025",
        date: "25 Januari 2026, 10:30",
        image: "https://placehold.co/262x179",
        content:
          "Sekolah Alam Indonesia telah meraih penghargaan prestisius sebagai Sekolah Terbaik dalam kategori Inovasi Pendidikan Lingkungan. Penghargaan ini mencerminkan komitmen kami terhadap pendidikan berkualitas yang menggabungkan akademik dengan pembelajaran alam.",
      },
      {
        title: "Program Magang Siswa di Sekolah Alam Dimulai Semester Depan",
        date: "24 Januari 2026, 14:15",
        image: "https://placehold.co/262x179",
        content:
          "Program magang untuk siswa kelas menengah akan dimulai pada semester depan. Kesempatan emas ini memungkinkan siswa untuk belajar langsung di dunia nyata dan mengaplikasikan ilmu yang telah dipelajari di kelas.",
      },
    ],
    Artikel: [
      {
        title: "Mengajar Tanpa Dinding: Ruang Kelas yang Hidup di Alam Terbuka",
        date: "24 Januari 2026, 13:02",
        image: "https://placehold.co/262x179",
        content:
          'Siang tadi, saya mendapat pesan melalui WhatsApp dari Sanchia, salah satu lulusan pertama SAI Studio Alam yang kini belajar di University of British Columbia, Kanada. Dia mengingatkan kita pada satu hal penting:\n\n🌳 Belajar Langsung dari Kehidupan\nBayangkan anak-anak duduk melingkar di bawah pohon rindang, mencatat bentuk daun sambil mendengarkan burung bernyanyi. Di sana mereka bukan hanya belajar tentang biologi, tetapi juga tentang rasa ingin tahu, ketekunan, dan rasa hormat terhadap ciptaan Tuhan.\n\nKetika pelajaran matematika dibawa ke kebun sekolah, angka bukan lagi sekadar simbol di buku — melainkan jumlah biji yang mereka tanam, panjang bedeng yang mereka ukur, dan hasil panen yang mereka hitung bersama. Setiap konsep menjadi pengalaman nyata, bukan hafalan semata.\n\n☀️ Ruang Kelas yang Bernapas\nDi ruang kelas alam terbuka, udara segar dan sinar matahari menggantikan lampu neon dan pendingin ruangan. Anak-anak bebas bergerak, berlari, berdiskusi, atau bahkan diam merenung. Guru tidak hanya menjadi pengajar, tetapi juga fasilitator perjalanan belajar — menemani anak memahami dunia lewat pengamatan langsung. Penelitian menunjukkan, belajar di alam meningkatkan fokus, kreativitas, dan keseimbangan emosional anak. Di Sekolah Alam, ini bukan teori — ini adalah realitas harian.\n\n🌱 Membentuk Karakter Lewat Alam\nSetiap hujan yang turun mengajarkan kesabaran. Setiap benih yang tumbuh memberi pelajaran tentang harapan. Setiap hewan kecil yang ditemukan menumbuhkan empati dan rasa peduli.\n\nDi alam terbuka, anak-anak belajar nilai kehidupan tanpa perlu diceramahi. Mereka tumbuh menjadi pribadi yang tangguh, rendah hati, dan sadar akan keterhubungan dengan lingkungan.\n\n🌈 Menumbuhkan Cinta Belajar\n"Bu, kapan kita ke kebun lagi?" — kalimat sederhana ini sering terdengar di antara tawa anak-anak. Bagi mereka, belajar bukan beban, tapi petualangan. Setiap kegiatan, mulai dari menanam sayur, mengamati serangga, hingga membuat kompos, menjadi pengalaman belajar yang menyenangkan dan bermakna.\n\nKami ingin setiap anak menemukan kegembiraan belajar, bukan karena nilai, tetapi karena rasa ingin tahu yang tumbuh dari hati.\n\n🌻 Penutup: Alam, Guru Terbaik Kita\nSekolah Alam Indonesia percaya bahwa pendidikan terbaik adalah yang dekat dengan kehidupan. Dengan mengajar tanpa dinding, kami tidak hanya membuka ruang belajar — kami membuka hati, membuka pikiran, dan membuka masa depan. Karena sejatinya, alam tidak hanya menjadi tempat kita belajar, tapi juga guru yang mengajarkan makna menjadi manusia.',
      },
      {
        title: "Mendidik Anak Berkarakter Luhur Sejak Dini di Sekolah Alam",
        date: "24 Januari 2026, 13:02",
        image: "https://placehold.co/262x179",
        content:
          "Karakter adalah fondasi utama dalam pendidikan. Di Sekolah Alam, kami percaya bahwa membentuk karakter anak harus dimulai sejak dini. Melalui berbagai kegiatan di alam, anak-anak belajar tentang tanggung jawab, kejujuran, dan kepedulian terhadap sesama.",
      },
      {
        title: "Menanam Nilai Tanggung Jawab dan Empati Lewat Kegiatan Harian",
        date: "24 Januari 2026, 13:02",
        image: "https://placehold.co/262x179",
        content:
          "Setiap hari, siswa kami terlibat dalam kegiatan yang mengajarkan tanggung jawab dan empati. Mulai dari merawat tanaman, memberi makan hewan, hingga membersihkan lingkungan bersama. Kegiatan-kegiatan ini bukan hanya tugas rutin, tetapi pembelajaran berharga tentang pentingnya berbagi dan peduli.",
      },
    ],
    Opini: [
      {
        title: "Pentingnya Pendidikan Karakter di Era Digital",
        date: "23 Januari 2026, 11:45",
        image: "https://placehold.co/262x179",
        content:
          "Di era digital yang penuh tantangan ini, pendidikan karakter menjadi semakin penting. Teknologi membawa peluang dan risiko bagi generasi muda. Oleh karena itu, kami di Sekolah Alam berkomitmen untuk mengembangkan karakter yang kuat sambil tetap mengikuti perkembangan zaman.",
      },
      {
        title: "Mengapa Alam adalah Guru Terbaik Anak-Anak",
        date: "22 Januari 2026, 09:20",
        image: "https://placehold.co/262x179",
        content:
          "Alam adalah guru yang paling luar biasa. Ia mengajarkan hukum alam, kesabaran, keberanian, dan cinta. Ketika anak-anak belajar langsung dari alam, mereka memahami pelajaran dengan cara yang tidak bisa diajarkan di dalam kelas tradisional. Alam mengubah teori menjadi pengalaman hidup.",
      },
    ],
    Blog: [
      {
        title: "Sekolah Alam dan Akademik",
        date: "21 Januari 2026, 16:00",
        image: "https://placehold.co/262x179",
        content:
          "Banyak orang bertanya, apakah Sekolah Alam dapat memenuhi standar akademik? Jawabannya adalah ya. Kami tidak mengorbankan akademik demi alam, tetapi mengintegrasikan keduanya. Siswa kami mencapai prestasi akademik yang sama atau bahkan lebih baik dibanding sekolah tradisional.",
      },
      {
        title: "Tips Mendampingi Anak Belajar di Rumah",
        date: "20 Januari 2026, 15:30",
        image: "https://placehold.co/262x179",
        content:
          "Orang tua memainkan peran penting dalam pendidikan anak. Di rumah, Anda dapat mendampingi anak dengan cara yang menyenangkan. Ciptakan lingkungan belajar yang positif, berikan apresiasi atas usaha mereka, dan jadilah contoh pembelajaran seumur hidup.",
      },
      {
        title: "Testimonial Orang Tua Siswa Sekolah Alam",
        date: "19 Januari 2026, 13:00",
        image: "https://placehold.co/262x179",
        content:
          "Para orang tua siswa kami berbagi pengalaman luar biasa. Mereka melihat perubahan positif dalam karakter anak-anak mereka. Anak-anak menjadi lebih percaya diri, peduli terhadap lingkungan, dan memiliki semangat belajar yang tinggi. Testimoni ini membuktikan efektivitas metode pembelajaran kami.",
      },
    ],
  };

  const tabs = [
    { name: "Berita" },
    { name: "Artikel" },
    { name: "Opini" },
    { name: "Blog" },
  ];

  const ArticleCard = ({
    title,
    date,
    image,
    link,
    content,
  }: {
    title: string;
    date: string;
    image: string;
    link: string;
    content: string;
  }) => {
    const handleCardClick = () => {
      localStorage.setItem("articleTitle", title);
      localStorage.setItem("articleContent", content);
    };

    return (
      <Link
        data-state="Default"
        className="w-80 h-82 px-2.5 pt-2.5 pb-4 bg-white rounded-2xl outline-1 outline-offset-[-1px] outline-stone-300 hover:outline-custom-jingga-SAI-400 transition-all duration-200 inline-flex flex-col justify-start items-start gap-1"
        href={`${pathname}/${activeTab.toLowerCase()}${link}`}
        onClick={handleCardClick}
      >
        <Image
          width={262}
          height={179}
          className="w-full h-44 rounded-lg object-cover hover:outline-custom-jingga-SAI-400"
          unoptimized
          src={image}
          alt={title}
        />
        <div className="self-stretch p-2.5 flex flex-col justify-center items-start gap-2.5">
          <div className="self-stretch justify-start text-neutral-700 text-lg font-medium font-formata leading-6">
            {title}
          </div>
          <div className="self-stretch inline-flex justify-start items-start gap-2">
            <div data-svg-wrapper className="relative">
              <svg
                width="13"
                height="12"
                viewBox="0 0 13 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M8.01054 7.7727C7.91304 7.7727 7.68013 7.7727 7.30638 7.72936L7.42013 7.46936C7.54031 7.21587 7.63467 6.95092 7.7018 6.67853C7.7237 6.5781 7.72085 6.47384 7.69348 6.37476C7.66611 6.27568 7.61506 6.18474 7.54471 6.10978C7.3633 5.95888 7.14049 5.86636 6.90554 5.84436C6.47763 5.78478 5.94138 5.8877 5.62721 5.84436C5.39158 5.79957 5.15056 5.79044 4.91221 5.81728C4.82013 5.86061 4.74971 6.07186 5.00429 6.13686C5.13971 6.16936 5.47554 6.2127 5.60013 6.22895C5.86013 6.26145 6.28263 6.26686 6.65096 6.32645C6.84054 6.35895 7.15471 6.49436 7.13304 6.58103C7.07888 6.77603 6.90013 7.17686 6.86763 7.27436L6.72679 7.68061H6.44513C5.28054 7.72395 5.24263 7.77812 5.15055 7.98395C5.05846 8.18978 6.38013 8.2602 6.43429 8.26561H6.52638L6.03888 9.67395C6.02323 9.71849 6.02585 9.76741 6.04614 9.81003C6.06644 9.85266 6.10277 9.88552 6.14721 9.90145C6.19031 9.91718 6.23789 9.91518 6.27952 9.89589C6.32115 9.8766 6.35344 9.84159 6.36929 9.79853L7.04096 8.27103C7.31178 8.25263 7.58128 8.21826 7.84804 8.16811C7.91667 8.16056 7.98403 8.14418 8.04846 8.11936C8.14596 8.0652 8.16763 8.0002 8.16221 7.94603C8.16254 7.90358 8.14729 7.86248 8.11933 7.83053C8.09137 7.79858 8.05267 7.778 8.01054 7.7727Z"
                  fill="black"
                />
                <path
                  d="M8.53637 1.51654C8.47519 1.92723 8.51994 2.34674 8.66637 2.73529C8.76427 2.92579 8.92846 3.07391 9.12801 3.15174C9.32756 3.22956 9.54868 3.23171 9.7497 3.15779C9.88645 3.12466 10.0127 3.0577 10.1168 2.96305C10.2209 2.8684 10.2996 2.74911 10.3455 2.61612C10.4341 2.31217 10.4672 1.99472 10.443 1.67904V1.49487V0.888207C10.4511 0.768275 10.433 0.648018 10.39 0.535777C10.347 0.423536 10.2801 0.321999 10.1939 0.238207C9.90511 0.0423133 9.5529 -0.0370294 9.20804 0.0161234C9.18482 0.0153976 9.1617 0.0193446 9.14004 0.0277299C9.11838 0.0361152 9.09863 0.0487677 9.08195 0.064936C9.06528 0.0811044 9.05203 0.100459 9.04298 0.12185C9.03393 0.14324 9.02928 0.166231 9.02929 0.189457C9.01599 0.156056 8.99127 0.128462 8.95952 0.111596C8.92778 0.0947309 8.89107 0.0896902 8.85595 0.0973734C8.82054 0.107288 8.78814 0.125841 8.76167 0.151368C8.7352 0.176894 8.71548 0.208595 8.70429 0.243623C8.672 0.433207 8.6593 0.625607 8.66637 0.81779L8.59054 1.14821C8.5623 1.26927 8.54419 1.39247 8.53637 1.51654ZM8.98595 1.29446C8.98595 1.29446 9.07262 0.286957 9.07262 0.24904C9.08628 0.280914 9.10891 0.308126 9.13777 0.327361C9.16662 0.346597 9.20044 0.357024 9.23512 0.357373C9.72262 0.357373 9.92845 0.449457 9.98262 0.63904C10.0002 0.983676 9.97657 1.32918 9.9122 1.66821C9.91368 1.87791 9.89004 2.08704 9.84179 2.29112C9.80387 2.42112 9.75512 2.55112 9.6197 2.58362C9.56685 2.60756 9.50932 2.61941 9.45131 2.6183C9.3933 2.61718 9.33627 2.60314 9.28438 2.57719C9.23248 2.55125 9.18703 2.51405 9.15133 2.46831C9.11564 2.42256 9.0906 2.36944 9.07804 2.31279C8.99194 1.98065 8.96083 1.63665 8.98595 1.29446Z"
                  fill="black"
                />
                <path
                  d="M4.63106 1.34854C4.63106 1.40271 4.66898 1.45688 4.88023 1.47854C5.18356 1.47854 5.31356 1.57604 5.73065 1.59771H6.41315H7.09023C7.46398 1.59771 7.69148 1.56521 8.07065 1.53813C8.2494 1.53813 8.39023 1.19146 8.1519 1.13188C7.74023 1.11563 7.45856 1.04521 7.04148 1.04521H5.95815C5.6232 1.0441 5.28852 1.064 4.95606 1.10479C4.72856 1.12104 4.62565 1.26729 4.63106 1.34854Z"
                  fill="black"
                />
                <path
                  d="M12.4579 1.62498C12.2751 1.42612 12.0345 1.2897 11.77 1.23498C11.5193 1.16868 11.2596 1.14307 11.0008 1.15915C10.6162 1.21331 10.7192 1.47873 10.9196 1.47873C11.1011 1.47691 11.2823 1.49141 11.4612 1.52206C11.7314 1.54135 11.9846 1.66117 12.1708 1.85789C12.297 2.11106 12.369 2.38781 12.3821 2.6704C12.4362 3.0929 12.4796 3.63998 12.5067 4.24123C11.7104 4.24123 10.1125 4.17623 8.31957 4.14373H6.48332H4.64707C2.7079 4.15998 1.02332 4.22498 0.492488 4.24664C0.489051 3.42941 0.572576 2.61412 0.741655 1.81456C0.79494 1.71674 0.873066 1.63469 0.968161 1.57669C1.06326 1.51868 1.17196 1.48676 1.28332 1.48414C1.50829 1.4294 1.74 1.40751 1.97124 1.41915C2.00186 1.41388 2.03 1.39899 2.05159 1.37665C2.07319 1.35432 2.0871 1.32568 2.09133 1.2949C2.09555 1.26412 2.08986 1.2328 2.07509 1.20546C2.06032 1.17813 2.03722 1.15622 2.00916 1.1429C1.6736 1.07021 1.32637 1.07021 0.990822 1.1429C0.857909 1.17487 0.734103 1.23691 0.628929 1.32425C0.523755 1.41158 0.440016 1.52187 0.384155 1.64665C0.172905 2.14498 -0.0437615 4.89664 0.00498851 7.33414C0.0429052 9.10539 0.254155 10.6925 0.644155 11.1691C0.931238 11.5158 1.67874 11.7108 2.62124 11.7866C4.08915 11.8841 6.03916 11.7216 7.04665 11.7216C8.31191 11.7617 9.57843 11.7201 10.8383 11.5971C11.4063 11.5477 11.9587 11.3857 12.4633 11.1204C12.6103 10.9958 12.7082 10.823 12.7396 10.6329C12.9324 9.52057 13.0195 8.39247 12.9996 7.26373C12.9996 4.83706 12.7992 2.02581 12.4579 1.62498ZM12.3225 9.99914C12.2923 10.2369 12.2322 10.4698 12.1437 10.6925C11.5376 10.9462 10.8887 11.0822 10.2317 11.0933C8.96415 11.1962 7.56665 11.1475 7.04665 11.1475C6.04999 11.1475 4.11624 11.3154 2.65915 11.2287C1.91165 11.1854 1.29416 11.1096 1.06666 10.8387C0.698322 10.4108 0.541238 8.95373 0.492488 7.34498C0.456478 6.41914 0.452865 5.49232 0.481655 4.56623C1.02332 4.56623 2.6754 4.65289 4.64707 4.69081H6.48332H8.31957C10.1233 4.65831 11.7267 4.60956 12.5175 4.58789C12.5175 5.12956 12.5446 5.74164 12.5175 6.33748C12.5283 7.56089 12.4632 8.7838 12.3225 9.99914Z"
                  fill="black"
                />
                <path
                  d="M2.42571 1.50022C2.38402 1.93396 2.42632 2.37166 2.5503 2.78939C2.64819 2.97989 2.81239 3.12801 3.01193 3.20583C3.21148 3.28366 3.4326 3.28581 3.63363 3.21189C3.77158 3.18004 3.89915 3.11361 4.00434 3.01885C4.10953 2.92409 4.18886 2.80411 4.23488 2.67022C4.32701 2.36325 4.36009 2.0416 4.33238 1.7223V1.14814V0.93147C4.33975 0.811608 4.32132 0.691561 4.27834 0.57943C4.23535 0.467298 4.16881 0.365692 4.08321 0.28147C3.79542 0.0831787 3.44296 0.00184048 3.09738 0.0539699C3.04997 0.0539699 3.00451 0.0728025 2.97098 0.106325C2.93746 0.139847 2.91863 0.185313 2.91863 0.23272C2.90534 0.199319 2.88061 0.171725 2.84887 0.15486C2.81712 0.137994 2.78041 0.132953 2.7453 0.140637C2.70988 0.150551 2.67749 0.169105 2.65101 0.194631C2.62454 0.220157 2.60482 0.251858 2.59363 0.286887C2.55296 0.464788 2.52938 0.646167 2.52321 0.828553L2.46363 1.11564V1.25647L2.42571 1.50022ZM2.86988 1.34314C2.86988 1.34314 2.95655 0.341053 2.95655 0.29772C2.96874 0.331029 2.99086 0.359796 3.01992 0.380137C3.04897 0.400478 3.08357 0.411415 3.11905 0.41147C3.60655 0.41147 3.81238 0.503553 3.86654 0.693137C3.88235 1.03799 3.85689 1.38349 3.79071 1.7223C3.79119 1.93195 3.76756 2.14097 3.72029 2.34522C3.6878 2.4698 3.63905 2.5998 3.50363 2.6323C3.45078 2.65624 3.39325 2.66809 3.33524 2.66698C3.27723 2.66586 3.2202 2.65182 3.1683 2.62587C3.11641 2.59993 3.07095 2.56273 3.03526 2.51699C2.99956 2.47124 2.97452 2.41811 2.96196 2.36147C2.87488 2.0295 2.84376 1.68534 2.86988 1.34314Z"
                  fill="black"
                />
              </svg>
            </div>
            <div className="justify-start text-neutral-700 text-xs font-normal font-formata leading-3">
              {date}
            </div>
          </div>
        </div>
      </Link>
    );
  };

  const articles =
    articlesByCategory[activeTab as keyof typeof articlesByCategory] || [];

  return (
    <div className="w-full min-h-screen flex flex-col">
      <Navbar />

      <PageHeader
        title="Inspirasi"
        backgroundColor="bg-custom-jingga-SAI-500"
        decorationColor="custom-jingga-SAI-400"
      />

      <div className="w-full px-60 pt-10 pb-20 inline-flex flex-col justify-center items-start gap-6">
        <div className="size- inline-flex justify-start items-start gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.name}
              onClick={() => handleTabChange(tab.name)}
              className={`${
                activeTab === tab.name
                  ? "self-stretch px-10 py-2.5 bg-custom-hijau-SAI-400 rounded-3xl outline-1 outline-offset-[-1px] outline-custom-hijau-SAI-900"
                  : "size- px-10 py-2.5 bg-white rounded-3xl outline-1 outline-offset-[-1px] outline-neutral-500"
              } flex justify-center items-center gap-2.5 cursor-pointer transition-all duration-200`}
            >
              <div
                className={`justify-center ${
                  activeTab === tab.name
                    ? "text-custom-hijau-SAI-950 text-base font-medium font-formata leading-5"
                    : "text-neutral-500 text-base font-normal font-formata leading-6"
                }`}
              >
                {tab.name}
              </div>
            </button>
          ))}
        </div>

        <div className="self-stretch inline-flex flex-wrap justify-start items-start gap-6">
          {articles.map((article, colIndex) => (
            <ArticleCard
              key={colIndex}
              title={article.title}
              date={article.date}
              image={article.image}
              content={article.content}
              link={`/${slugify(article.title, { lower: true, remove: /[*+~.()'"!:@]/g })}`}
            />
          ))}
        </div>

        <div className="self-stretch flex flex-col justify-start items-center gap-2.5">
          <div className="size- px-8 py-3.5 bg-orange-500 rounded-3xl shadow-[0px_2px_5px_0px_rgba(0,0,0,0.16)] inline-flex justify-center items-center gap-2.5 overflow-hidden">
            <div className="w-40 h-3.5 text-center justify-center text-white text-xs font-medium font-formata leading-4">
              Lebih Banyak
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
