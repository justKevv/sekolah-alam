import Image from "next/image";

export default function Footer() {
  return (
    <footer className="w-full z-20">
      <div className="w-full h-[581px] relative bg-[#04262A] flex items-center justify-center px-40">
        {/* Centered Container */}
        <div className="w-full h-[581px] relative flex">
          {/* Left Section Container */}
          <div className="flex-1 flex flex-col justify-start items-start">
            {/* Logo */}
            <div className="w-64 h-28 left-[81px] top-[53px] absolute">
              <Image
                src="/image 1318.png"
                alt="Sekolah Alam Indonesia Logo"
                width={255}
                height={118}
                className="object-contain w-full h-full"
              />
            </div>

            {/* Contact Info - Left Side */}
            <div className="w-72 left-[81px] top-[216px] absolute inline-flex flex-col justify-start items-start gap-10">
              <div className="w-40 flex flex-col justify-start items-start gap-1">
                <div className="text-white text-base font-light font-formata leading-5">
                  Whatsapp
                </div>
                <div className="text-white text-base font-normal font-formata leading-6">
                  +62 856 48 55 22 11
                </div>
              </div>

              <div className="flex flex-col justify-start items-start gap-1">
                <div className="text-white text-base font-light font-formata leading-5">
                  E-mail
                </div>
                <div className="text-white text-base font-normal font-formata leading-6">
                  admin@sekolahalam.id
                </div>
              </div>

              <div className="flex flex-col justify-start items-start gap-1">
                <div className="text-white text-base font-light font-formata leading-5">
                  Office
                </div>
                <div className="text-white text-base font-normal font-formata leading-6">
                  Komplek Ruko Mutiara Gandul. Cinere, Depok City 16512
                </div>
              </div>
            </div>
          </div>

          {/* Right Section Container - Navigation, Social Media, and Copyright */}
          <div className="relative w-full flex-1">
            {/* Navigation Menu */}
            <div className="w-[925px] right-[81px] top-[216px] absolute inline-flex justify-start items-start gap-6 flex-wrap content-start">
              <div className="justify-center text-white text-base font-medium font-formata leading-5">
                About
              </div>

              <div className="inline-flex flex-col justify-center items-start gap-6">
                <div className="justify-center text-white text-base font-medium font-formata leading-5">
                  Belief & Thinking
                </div>
                <div className="flex flex-col justify-start items-start gap-4">
                  <div className="justify-center text-white text-xs font-normal font-formata leading-4">
                    Fundamental Concept
                  </div>
                  <div className="justify-center text-white text-xs font-normal font-formata leading-4">
                    School Curriculum
                  </div>
                  <div className="justify-center text-white text-xs font-normal font-formata leading-4">
                    Quality Standard
                  </div>
                </div>
              </div>

              <div className="inline-flex flex-col justify-start items-start gap-6">
                <div className="justify-center text-white text-base font-medium font-formata leading-5">
                  School of Life
                </div>
                <div className="flex flex-col justify-start items-start gap-4">
                  <div className="justify-center text-white text-xs font-normal font-formata leading-4">
                    PSB
                  </div>
                  <div className="justify-center text-white text-xs font-normal font-formata leading-4">
                    Sekolah
                  </div>
                </div>
              </div>

              <div className="inline-flex flex-col justify-start items-start gap-6">
                <div className="justify-center text-white text-base font-medium font-formata leading-5">
                  Impactful Action
                </div>
                <div className="flex flex-col justify-start items-start gap-4">
                  <div className="justify-center text-white text-xs font-normal font-formata leading-4">
                    Program
                  </div>
                  <div className="justify-center text-white text-xs font-normal font-formata leading-4">
                    Kegiatan
                  </div>
                  <div className="justify-center text-white text-xs font-normal font-formata leading-4">
                    Karya
                  </div>
                  <div className="justify-center text-white text-xs font-normal font-formata leading-4">
                    Wakaf
                  </div>
                </div>
              </div>

              <div className="inline-flex flex-col justify-start items-start gap-6">
                <div className="justify-center text-white text-base font-medium font-formata leading-5">
                  Insight & Solution
                </div>
                <div className="flex flex-col justify-start items-start gap-4">
                  <div className="justify-center text-white text-xs font-normal font-formata leading-4">
                    Inspirasi
                  </div>
                  <div className="justify-center text-white text-xs font-normal font-formata leading-4">
                    Layanan
                  </div>
                </div>
              </div>

              <div className="inline-flex flex-col justify-start items-start gap-6">
                <div className="justify-center text-white text-base font-medium font-formata leading-5">
                  Collaboration
                </div>
                <div className="flex flex-col justify-start items-start gap-4">
                  <div className="justify-center text-white text-xs font-normal font-formata leading-4">
                    Lokus SAI
                  </div>
                  <div className="justify-center text-white text-xs font-normal font-formata leading-4">
                    Sahabat SAI
                  </div>
                  <div className="justify-center text-white text-xs font-normal font-formata leading-4">
                    Alumni
                  </div>
                  <div className="justify-center text-white text-xs font-normal font-formata leading-4">
                    Unit Usaha
                  </div>
                </div>
              </div>

              <div className="inline-flex flex-col justify-start items-start gap-6">
                <div className="justify-center text-white text-base font-medium font-formata leading-5">
                  Let&apos;s Jump
                </div>
                <div className="flex flex-col justify-start items-start gap-4">
                  <div className="justify-center text-white text-xs font-normal font-formata leading-4">
                    Guru yang Menginspirasi
                  </div>
                  <div className="justify-center text-white text-xs font-normal font-formata leading-4">
                    Orang Tua Peduli
                  </div>
                  <div className="justify-center text-white text-xs font-normal font-formata leading-4">
                    Inklusi Pendidikan
                  </div>
                  <div className="justify-center text-white text-xs font-normal font-formata leading-4">
                    Relawan
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="right-[758px] top-[404px] absolute inline-flex flex-col justify-start items-start gap-2">
              <div className="justify-center text-white text-xs font-normal font-formata leading-4">
                FOLLOW US
              </div>
              <div className="inline-flex justify-start items-center gap-2">
                {/* Facebook */}
                <div className="relative w-14 h-14">
                  <svg
                    width="56"
                    height="56"
                    viewBox="0 0 56 56"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M34.8513 29.8226L35.6492 24.7531H30.7342V21.4579C30.7342 20.0717 31.4204 18.7172 33.6146 18.7172H35.8806V14.4002C34.561 14.1897 33.2276 14.0759 31.8912 14.0596C27.8459 14.0596 25.2048 16.4914 25.2048 20.8876V24.7531H20.7207V29.8226H25.2048V42.0845H30.7342V29.8226H34.8513Z"
                      fill="white"
                    />
                  </svg>
                </div>

                {/* Instagram */}
                <div className="relative w-14 h-14">
                  <svg
                    width="56"
                    height="56"
                    viewBox="0 0 56 56"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M23.3397 28.072C23.3397 25.4925 25.4296 23.4008 28.0084 23.4008C30.5872 23.4008 32.6782 25.4925 32.6782 28.072C32.6782 30.6515 30.5872 32.7432 28.0084 32.7432C25.4296 32.7432 23.3397 30.6515 23.3397 28.072ZM20.8153 28.072C20.8153 32.0459 24.0356 35.2672 28.0084 35.2672C31.9812 35.2672 35.2015 32.0459 35.2015 28.072C35.2015 24.0981 31.9812 20.8768 28.0084 20.8768C24.0356 20.8768 20.8153 24.0981 20.8153 28.072ZM33.8053 20.5915C33.8052 20.9241 33.9036 21.2492 34.0882 21.5258C34.2728 21.8024 34.5353 22.018 34.8424 22.1454C35.1495 22.2728 35.4875 22.3062 35.8136 22.2415C36.1397 22.1767 36.4393 22.0167 36.6745 21.7816C36.9097 21.5466 37.0699 21.247 37.1349 20.9209C37.1999 20.5947 37.1667 20.2566 37.0396 19.9493C36.9125 19.642 36.6972 19.3793 36.4208 19.1944C36.1444 19.0096 35.8195 18.9108 35.487 18.9107H35.4863C35.0407 18.9109 34.6133 19.088 34.2981 19.4032C33.9829 19.7183 33.8057 20.1457 33.8053 20.5915ZM22.349 39.4778C20.9832 39.4156 20.2409 39.188 19.7476 38.9958C19.0936 38.7411 18.6269 38.4377 18.1363 37.9476C17.6457 37.4576 17.342 36.9912 17.0885 36.337C16.8962 35.8438 16.6687 35.101 16.6066 33.7348C16.5387 32.2578 16.5251 31.8141 16.5251 28.0721C16.5251 24.3301 16.5398 23.8877 16.6066 22.4094C16.6688 21.0433 16.8979 20.3019 17.0885 19.8073C17.3431 19.153 17.6463 18.6863 18.1363 18.1955C18.6262 17.7047 19.0924 17.4009 19.7476 17.1474C20.2407 16.955 20.9832 16.7274 22.349 16.6653C23.8256 16.5974 24.2692 16.5838 28.0084 16.5838C31.7476 16.5838 32.1916 16.5985 33.6695 16.6653C35.0352 16.7275 35.7763 16.9568 36.2709 17.1474C36.9249 17.4009 37.3916 17.7054 37.8822 18.1955C38.3728 18.6856 38.6754 19.153 38.93 19.8073C39.1223 20.3005 39.3498 21.0433 39.4119 22.4094C39.4798 23.8877 39.4934 24.3301 39.4934 28.0721C39.4934 31.8141 39.4798 32.2566 39.4119 33.7348C39.3497 35.101 39.1211 35.8435 38.93 36.337C38.6754 36.9912 38.3722 37.458 37.8822 37.9476C37.3922 38.4373 36.9249 38.7411 36.2709 38.9958C35.7778 39.1881 35.0352 39.4157 33.6695 39.4778C32.1929 39.5457 31.7493 39.5593 28.0084 39.5593C24.2675 39.5593 23.8252 39.5457 22.349 39.4778ZM22.233 14.1444C20.7417 14.2124 19.7227 14.4489 18.8328 14.7953C17.9111 15.153 17.1309 15.6329 16.3513 16.4115C15.5716 17.1902 15.0931 17.9718 14.7355 18.8938C14.3892 19.7845 14.1527 20.8033 14.0848 22.295C14.0158 23.789 14 24.2667 14 28.072C14 31.8773 14.0158 32.355 14.0848 33.8491C14.1527 35.3409 14.3892 36.3595 14.7355 37.2503C15.0931 38.1716 15.5717 38.9542 16.3513 39.7325C17.1308 40.5108 17.9111 40.99 18.8328 41.3488C19.7244 41.6951 20.7417 41.9317 22.233 41.9996C23.7274 42.0675 24.2042 42.0845 28.0084 42.0845C31.8126 42.0845 32.2902 42.0687 33.7838 41.9996C35.2752 41.9317 36.2935 41.6951 37.184 41.3488C38.1051 40.99 38.8859 40.5111 39.6655 39.7325C40.4452 38.9539 40.9227 38.1716 41.2813 37.2503C41.6276 36.3595 41.8652 35.3408 41.932 33.8491C41.9999 32.3539 42.0157 31.8773 42.0157 28.072C42.0157 24.2667 41.9999 23.789 41.932 22.295C41.8641 20.8031 41.6276 19.7839 41.2813 18.8938C40.9227 17.9724 40.4439 17.1914 39.6655 16.4115C38.8871 15.6317 38.1051 15.153 37.1851 14.7953C36.2935 14.4489 35.2751 14.2112 33.7849 14.1444C32.2913 14.0765 31.8138 14.0596 28.0095 14.0596C24.2053 14.0596 23.7274 14.0754 22.233 14.1444Z"
                      fill="white"
                    />
                  </svg>
                </div>

                {/* TikTok */}
                <div className="relative w-14 h-14">
                  <svg
                    width="56"
                    height="56"
                    viewBox="0 0 56 56"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M34.049 24.1931C35.9246 25.5277 38.1707 26.2407 40.4719 26.232V21.6674C40.0195 21.6686 39.5683 21.6201 39.1265 21.5228V25.1593C36.8201 25.1634 34.5708 24.4422 32.696 23.0976V32.4856C32.6904 34.0261 32.2683 35.5363 31.4746 36.8562C30.6808 38.176 29.545 39.2563 28.1876 39.9824C26.8302 40.7085 25.3017 41.0534 23.7643 40.9805C22.2269 40.9076 20.7379 40.4197 19.4551 39.5684C20.6416 40.77 22.1577 41.5922 23.8114 41.9308C25.4651 42.2694 27.182 42.1093 28.7447 41.4706C30.3074 40.8319 31.6456 39.7435 32.5899 38.3431C33.5341 36.9427 34.0419 35.2934 34.049 33.604V24.1931ZM35.7136 19.5372C34.7599 18.5025 34.1746 17.1812 34.049 15.779V15.1855H32.772C32.9299 16.0769 33.2734 16.9249 33.7802 17.6747C34.287 18.4244 34.9457 19.059 35.7136 19.5372ZM22.4119 35.9548C21.9693 35.3755 21.698 34.6835 21.629 33.9575C21.56 33.2315 21.696 32.5007 22.0216 31.8483C22.3471 31.1959 22.8491 30.648 23.4704 30.2671C24.0916 29.8862 24.8073 29.6874 25.5359 29.6936C25.9381 29.6934 26.338 29.755 26.7216 29.8761V25.1593C26.2732 25.0999 25.8209 25.0745 25.3687 25.0833V28.7502C24.4346 28.4547 23.4236 28.5219 22.5368 28.9384C21.65 29.355 20.9523 30.0904 20.5825 30.9984C20.2128 31.9063 20.198 32.9204 20.5412 33.8387C20.8844 34.7571 21.5603 35.5125 22.4347 35.9548H22.4119Z"
                      fill="#EE1D52"
                    />
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M32.6948 23.0672C34.5695 24.4118 36.8188 25.133 39.1252 25.1289V21.4924C37.8111 21.2143 36.6174 20.5304 35.7124 19.5372C34.9445 19.059 34.2857 18.4244 33.7789 17.6747C33.2721 16.9249 32.9286 16.0769 32.7708 15.1855H29.4111V33.6039C29.408 34.4192 29.1499 35.213 28.673 35.8739C28.1961 36.5349 27.5244 37.0297 26.7521 37.2891C25.9799 37.5484 25.1459 37.5591 24.3672 37.3198C23.5886 37.0805 22.9043 36.6032 22.4106 35.9547C21.6281 35.5596 21.0014 34.9121 20.6317 34.1167C20.262 33.3213 20.1708 32.4244 20.3728 31.5708C20.5748 30.7172 21.0583 29.9566 21.7452 29.4117C22.4321 28.8668 23.2824 28.5695 24.1588 28.5676C24.561 28.5689 24.9606 28.6304 25.3446 28.7502V25.0833C23.6857 25.1231 22.0746 25.6469 20.709 26.5903C19.3433 27.5337 18.2826 28.8556 17.6571 30.3939C17.0315 31.9322 16.8683 33.6198 17.1874 35.2495C17.5066 36.8793 18.2943 38.3804 19.4538 39.5684C20.7368 40.4258 22.2282 40.9188 23.7691 40.9949C25.3099 41.0709 26.8426 40.7272 28.2037 40.0004C29.5648 39.2736 30.7035 38.1908 31.4984 36.8674C32.2933 35.5441 32.7146 34.0297 32.7176 32.4856L32.6948 23.0672Z"
                      fill="white"
                    />
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M39.1261 21.4924V20.511C37.9193 20.5161 36.7359 20.1784 35.7132 19.5372C36.616 20.5333 37.8107 21.2177 39.1261 21.4924ZM32.7716 15.1855C32.7716 15.0105 32.7184 14.828 32.6956 14.653V14.0596H28.059V32.4856C28.055 33.5173 27.6421 34.5053 26.9111 35.2327C26.1801 35.9602 25.1905 36.3676 24.1597 36.3655C23.5527 36.3686 22.9537 36.2278 22.4115 35.9547C22.9052 36.6031 23.5895 37.0805 24.3681 37.3198C25.1468 37.5591 25.9808 37.5483 26.753 37.289C27.5252 37.0297 28.1969 36.5348 28.6738 35.8739C29.1507 35.213 29.4089 34.4192 29.412 33.6039V15.1855H32.7716ZM25.3454 25.0756V24.0334C23.4375 23.7739 21.498 24.1689 19.8431 25.154C18.1882 26.1391 16.9154 27.6561 16.2322 29.4579C15.549 31.2597 15.4956 33.2399 16.0808 35.076C16.666 36.912 17.8552 38.4955 19.4547 39.5684C18.304 38.3776 17.5247 36.8772 17.212 35.2503C16.8993 33.6235 17.0668 31.9408 17.694 30.4077C18.3213 28.8746 19.381 27.5575 20.7438 26.6173C22.1067 25.6772 23.7136 25.1547 25.3683 25.1137L25.3454 25.0756Z"
                      fill="#69C9D0"
                    />
                  </svg>
                </div>

                {/* YouTube */}
                <div className="relative w-14 h-14">
                  <svg
                    width="56"
                    height="56"
                    viewBox="0 0 56 56"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M43.5751 20.2973C43.2095 18.9227 42.1279 17.8384 40.7518 17.4667C38.2636 16.7998 28.2803 16.7998 28.2803 16.7998C28.2803 16.7998 18.3021 16.7998 15.8089 17.4667C14.4378 17.8333 13.3562 18.9176 12.9855 20.2973C12.3203 22.7918 12.3203 27.9998 12.3203 27.9998C12.3203 27.9998 12.3203 33.2078 12.9855 35.7023C13.3511 37.0769 14.4327 38.1613 15.8089 38.5329C18.3021 39.1998 28.2803 39.1998 28.2803 39.1998C28.2803 39.1998 38.2636 39.1998 40.7518 38.5329C42.1228 38.1663 43.2044 37.082 43.5751 35.7023C44.2403 33.2078 44.2403 27.9998 44.2403 27.9998C44.2403 27.9998 44.2403 22.7918 43.5751 20.2973Z"
                      fill="white"
                    />
                    <path
                      d="M25.0914 32.8005L33.3837 27.9998L25.0914 23.1991V32.8005Z"
                      fill="#053338"
                    />
                  </svg>
                </div>
              </div>
            </div>

            {/* Copyright */}
            <div className="right-[81px] top-[449px] absolute justify-center text-white text-base font-normal font-formata leading-6">
              © 2025 Sekolah Alam Indonesia. All Right Reserved
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
