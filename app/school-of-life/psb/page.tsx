import Navbar from "@/components/navbar";
import Image from "next/image";

export default function Page() {
  return (
    <div className="w-full min-h-screen flex flex-col">
      <Navbar />

      <div className="relative w-full min-h-screen flex justify-center pt-16 md:pt-24 lg:pt-30 pb-4 md:pb-6 px-4 md:px-6">
        <div
          className="fixed inset-0 bg-cover bg-center bg-no-repeat -z-10"
          style={{ backgroundImage: `url('/psb.svg')` }}
        ></div>

        <div className="w-full max-w-sm md:max-w-md lg:max-w-md bg-white rounded-lg md:rounded-[20px] z-10 shadow-[0px_8px_16px_0px_rgba(0,0,0,0.15)]">
          <div className="p-4 md:p-6 flex flex-col justify-start items-center gap-4 md:gap-6">
            <Image width={1555} height={532} alt="sekolah-alam"
              className="w-full h-24 md:h-32 object-cover"
              src="/sekolah-alam.png"
            />

            {/* Step 1 */}
            <div className="flex flex-col items-center gap-4 w-full">
              <div className="size-7 md:size-8 flex items-center justify-center bg-[#4285F4] rounded-lg md:rounded-2xl outline-2 outline-offset-[-2px] outline-[#4285F4]">
                <div className="text-white text-sm md:text-lg font-medium font-formata">
                  1
                </div>
              </div>
              <div className="flex flex-col justify-center items-center gap-1 md:gap-2 w-full">
                <h3 className="text-center text-neutral-800 text-lg md:text-2xl font-normal font-formata">
                  Pendaftaran Siswa Baru
                </h3>
                <h3 className="text-center text-neutral-800 text-lg md:text-2xl font-normal font-formata">
                  Tahun Ajaran 2025/2026
                </h3>
              </div>
              <button className="w-full h-10 md:h-12 bg-[#4285F4] rounded-2xl md:rounded-3xl shadow-[0px_2px_5px_0px_rgba(0,0,0,0.16)] flex items-center justify-center">
                <span className="text-white text-xs md:text-sm font-medium font-formata">
                  Daftar Siswa Baru
                </span>
              </button>
            </div>

            <div className="w-full h-2 md:h-3 text-center text-neutral-800 text-xs font-normal font-['Roboto'] break-words">
              -----------------------------------------------
            </div>

            {/* Step 2 */}
            <div className="flex flex-col items-center gap-4 w-full">
              <div className="size-7 md:size-8 flex items-center justify-center bg-[#F37021] rounded-lg md:rounded-2xl outline-2 outline-offset-[-2px] outline-[#F37021]">
                <div className="text-white text-sm md:text-lg font-medium font-formata">
                  2
                </div>
              </div>
              <div className="flex flex-col justify-center items-center gap-1 md:gap-2 w-full">
                <h3 className="text-center text-neutral-800 text-lg md:text-2xl font-normal font-formata">
                  Konfirmasi Pembayaran
                </h3>
                <h3 className="text-center text-neutral-800 text-lg md:text-2xl font-normal font-formata">
                  Biaya Pendaftaran Siswa Baru
                </h3>
              </div>
              <button className="w-full h-10 md:h-12 bg-[#F37021] rounded-2xl md:rounded-3xl shadow-[0px_2px_5px_0px_rgba(0,0,0,0.16)] flex items-center justify-center">
                <span className="text-white text-xs md:text-sm font-medium font-formata">
                  Konfirmasi Pembayaran
                </span>
              </button>
            </div>

            <div className="w-full h-2 md:h-3 text-center text-neutral-800 text-xs font-normal font-['Roboto'] break-words">
              -----------------------------------------------
            </div>

            {/* Step 3 */}
            <div className="flex flex-col items-center gap-4 w-full">
              <div className="size-7 md:size-8 flex items-center justify-center bg-[#00C851] rounded-lg md:rounded-2xl outline-2 outline-offset-[-2px] outline-[#00C851]">
                <div className="text-white text-sm md:text-lg font-medium font-formata">
                  3
                </div>
              </div>
              <div className="flex flex-col justify-center items-center gap-1 md:gap-2 w-full">
                <h3 className="text-center text-neutral-800 text-lg md:text-2xl font-normal font-formata">
                  Pengisian Form Kelengkapan
                </h3>
                <h3 className="text-center text-neutral-800 text-lg md:text-2xl font-normal font-formata">
                  Pendaftaran Siswa Baru
                </h3>
              </div>
              <p className="text-center text-neutral-800 text-xs md:text-sm font-normal font-formata leading-4 md:leading-5">
                Pastikan telah memiliki Kode Unik yang di dapatkan melalui
                e-mail. Jika belum memiliki silahkan menghubungi bagian
                Administrasi PSB Sekolah Alam Indonesia.
              </p>
            </div>

            {/* Form Section */}
            <div className="w-full space-y-4 md:space-y-6">
              {/* Email Input */}
              <div className="flex flex-col gap-2">
                <label className="flex items-center gap-2 text-neutral-500 text-sm md:text-base font-normal font-formata">
                  <span className="text-sm md:text-base font-black font-['Font_Awesome_5_Free']">
                    ✉
                  </span>
                  Email
                </label>
                <input
                  type="email"
                  className="w-full h-8 md:h-9 bg-white rounded-sm outline-1 outline-gray-300 px-3 text-sm"
                />
              </div>

              {/* Kode Unik Input */}
              <div className="flex flex-col gap-2">
                <label className="flex items-center gap-2 text-neutral-500 text-sm md:text-base font-normal font-formata">
                  <span className="text-sm md:text-base font-black font-['Font_Awesome_5_Free']">
                    🔐
                  </span>
                  Kode Unik
                </label>
                <input
                  type="text"
                  className="w-full h-8 md:h-9 bg-white rounded-sm outline-1 outline-gray-300 px-3 text-sm"
                />
              </div>

              {/* Submit Button */}
              <button className="w-full h-10 md:h-12 bg-[#00C851] rounded-sm shadow-[0px_2px_5px_0px_rgba(0,0,0,0.16)] flex items-center justify-center">
                <span className="text-white text-xs md:text-sm font-medium font-formata">
                  Masuk
                </span>
              </button>

              {/* Help Section */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-1 md:gap-2 text-center">
                <span className="text-neutral-800 text-sm md:text-base font-normal font-formata">
                  Butuh Bantuan?
                </span>
                <a
                  href="#"
                  className="text-blue-600 text-sm md:text-base font-normal font-formata hover:underline"
                >
                  Hubungi Administrasi PSB
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
