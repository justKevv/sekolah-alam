import Image from "next/image";

interface FooterProps {
  showNavigation: boolean;
}

export default function Footer({ showNavigation = false }: FooterProps) {
  return (
    <footer className="w-full bg-teal-950 px-8 lg:px-32 py-14">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-0 lg:justify-between">
          {/* Left Section - Logo and Description */}
          <div className="flex flex-col gap-6 lg:max-w-[486px]">
            <div className="w-[301px] h-[139px] relative">
              <Image
                src="/image 1318.png"
                alt="Sekolah Alam Indonesia Logo"
                width={301}
                height={139}
                className="object-contain"
              />
            </div>
            <p className="text-white text-base font-normal font-formata leading-6 max-w-[486px]">
              Didirikan dengan semangat menghadirkan pendidikan yang membebaskan
              potensi anak, Sekolah Alam Indonesia percaya bahwa setiap anak
              unik. Dengan metode pembelajaran kontekstual, kami menghadirkan
              keseimbangan antara akal, hati, dan fisik — membentuk anak yang
              cerdas, peduli, dan berdaya.
            </p>

            {/* Social Media */}
            <div className="flex flex-col gap-2">
              <div className="text-white text-base font-normal font-formata leading-6">
                FOLLOW US
              </div>
              <div className="flex gap-2">
                <div className="w-14 h-14">
                  <svg
                    width="56"
                    height="56"
                    viewBox="0 0 56 56"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M34.8513 29.8228L35.6492 24.7533H30.7342V21.4581C30.7342 20.0719 31.4204 18.7174 33.6146 18.7174H35.8806V14.4004C34.561 14.19 33.2276 14.0761 31.8912 14.0598C27.8459 14.0598 25.2048 16.4916 25.2048 20.8878V24.7533H20.7207V29.8228H25.2048V42.0847H30.7342V29.8228H34.8513Z"
                      fill="white"
                    />
                  </svg>
                </div>
                <div className="w-14 h-14">
                  <svg
                    width="56"
                    height="56"
                    viewBox="0 0 56 56"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M23.3397 28.0718C23.3397 25.4922 25.4296 23.4006 28.0084 23.4006C30.5872 23.4006 32.6782 25.4922 32.6782 28.0718C32.6782 30.6513 30.5872 32.743 28.0084 32.743C25.4296 32.743 23.3397 30.6513 23.3397 28.0718ZM20.8153 28.0718C20.8153 32.0457 24.0356 35.267 28.0084 35.267C31.9812 35.267 35.2015 32.0457 35.2015 28.0718C35.2015 24.0978 31.9812 20.8765 28.0084 20.8765C24.0356 20.8765 20.8153 24.0978 20.8153 28.0718ZM33.8053 20.5913C33.8052 20.9238 33.9036 21.249 34.0882 21.5256C34.2728 21.8022 34.5353 22.0178 34.8424 22.1452C35.1495 22.2726 35.4875 22.306 35.8136 22.2412C36.1397 22.1765 36.4393 22.0165 36.6745 21.7814C36.9097 21.5463 37.0699 21.2468 37.1349 20.9206C37.1999 20.5945 37.1667 20.2564 37.0396 19.9491C36.9125 19.6418 36.6972 19.3791 36.4208 19.1942C36.1444 19.0093 35.8195 18.9106 35.487 18.9104H35.4863C35.0407 18.9106 34.6133 19.0878 34.2981 19.4029C33.9829 19.7181 33.8057 20.1455 33.8053 20.5913ZM22.349 39.4776C20.9832 39.4153 20.2409 39.1878 19.7476 38.9955C19.0936 38.7408 18.6269 38.4375 18.1363 37.9474C17.6457 37.4573 17.342 36.991 17.0885 36.3368C16.8962 35.8435 16.6687 35.1007 16.6066 33.7346C16.5387 32.2576 16.5251 31.8139 16.5251 28.0719C16.5251 24.3299 16.5398 23.8874 16.6066 22.4092C16.6688 21.043 16.8979 20.3017 17.0885 19.807C17.3431 19.1528 17.6463 18.686 18.1363 18.1952C18.6262 17.7045 19.0924 17.4007 19.7476 17.1471C20.2407 16.9547 20.9832 16.7272 22.349 16.6651C23.8256 16.5971 24.2692 16.5836 28.0084 16.5836C31.7476 16.5836 32.1916 16.5983 33.6695 16.6651C35.0352 16.7273 35.7763 16.9565 36.2709 17.1471C36.9249 17.4007 37.3916 17.7051 37.8822 18.1952C38.3728 18.6853 38.6754 19.1528 38.93 19.807C39.1223 20.3002 39.3498 21.043 39.4119 22.4092C39.4798 23.8874 39.4934 24.3299 39.4934 28.0719C39.4934 31.8139 39.4798 32.2563 39.4119 33.7346C39.3497 35.1007 39.1211 35.8433 38.93 36.3368C38.6754 36.991 38.3722 37.4578 37.8822 37.9474C37.3922 38.4371 36.9249 38.7408 36.2709 38.9955C35.7778 39.1879 35.0352 39.4155 33.6695 39.4776C32.1929 39.5455 31.7493 39.5591 28.0084 39.5591C24.2675 39.5591 23.8252 39.5455 22.349 39.4776ZM22.233 14.1442C20.7417 14.2121 19.7227 14.4486 18.8328 14.795C17.9111 15.1527 17.1309 15.6326 16.3513 16.4113C15.5716 17.1899 15.0931 17.9716 14.7355 18.8935C14.3892 19.7843 14.1527 20.803 14.0848 22.2947C14.0158 23.7888 14 24.2664 14 28.0718C14 31.8771 14.0158 32.3548 14.0848 33.8488C14.1527 35.3406 14.3892 36.3593 14.7355 37.25C15.0931 38.1714 15.5717 38.9539 16.3513 39.7323C17.1308 40.5106 17.9111 40.9898 18.8328 41.3485C19.7244 41.6949 20.7417 41.9314 22.233 41.9994C23.7274 42.0673 24.2042 42.0842 28.0084 42.0842C31.8126 42.0842 32.2902 42.0684 33.7838 41.9994C35.2752 41.9314 36.2935 41.6949 37.184 41.3485C38.1051 40.9898 38.8859 40.5109 39.6655 39.7323C40.4452 38.9536 40.9227 38.1714 41.2813 37.25C41.6276 36.3593 41.8652 35.3405 41.932 33.8488C41.9999 32.3536 42.0157 31.8771 42.0157 28.0718C42.0157 24.2664 41.9999 23.7888 41.932 22.2947C41.8641 20.8029 41.6276 19.7837 41.2813 18.8935C40.9227 17.9722 40.4439 17.1912 39.6655 16.4113C38.8871 15.6314 38.1051 15.1527 37.1851 14.795C36.2935 14.4486 35.2751 14.211 33.7849 14.1442C32.2913 14.0763 31.8138 14.0593 28.0095 14.0593C24.2053 14.0593 23.7274 14.0751 22.233 14.1442Z"
                      fill="white"
                    />
                  </svg>
                </div>
                <div className="w-14 h-14">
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
                      d="M34.049 24.1936C35.9246 25.5282 38.1707 26.2412 40.4719 26.2325V21.6679C40.0195 21.6691 39.5683 21.6206 39.1265 21.5233V25.1598C36.8201 25.1639 34.5708 24.4427 32.696 23.0981V32.4861C32.6904 34.0266 32.2683 35.5368 31.4746 36.8567C30.6808 38.1765 29.545 39.2568 28.1876 39.9829C26.8302 40.709 25.3017 41.0539 23.7643 40.981C22.2269 40.9081 20.7379 40.4202 19.4551 39.5689C20.6416 40.7705 22.1577 41.5927 23.8114 41.9313C25.4651 42.2699 27.182 42.1098 28.7447 41.4711C30.3074 40.8324 31.6456 39.744 32.5899 38.3436C33.5341 36.9432 34.0419 35.2939 34.049 33.6044V24.1936ZM35.7136 19.5377C34.7599 18.503 34.1746 17.1816 34.049 15.7794V15.186H32.772C32.9299 16.0773 33.2734 16.9254 33.7802 17.6752C34.287 18.4249 34.9457 19.0595 35.7136 19.5377ZM22.4119 35.9552C21.9693 35.376 21.698 34.684 21.629 33.958C21.56 33.232 21.696 32.5012 22.0216 31.8488C22.3471 31.1964 22.8491 30.6485 23.4704 30.2676C24.0916 29.8867 24.8073 29.6879 25.5359 29.694C25.9381 29.6939 26.338 29.7555 26.7216 29.8766V25.1598C26.2732 25.1004 25.8209 25.0749 25.3687 25.0837V28.7507C24.4346 28.4552 23.4236 28.5224 22.5368 28.9389C21.65 29.3555 20.9523 30.0909 20.5825 30.9989C20.2128 31.9068 20.198 32.9208 20.5412 33.8392C20.8844 34.7576 21.5603 35.513 22.4347 35.9552H22.4119Z"
                      fill="#EE1D52"
                    />
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M32.6957 23.0677C34.5704 24.4123 36.8198 25.1335 39.1262 25.1294V21.4929C37.8121 21.2148 36.6184 20.5309 35.7133 19.5377C34.9454 19.0595 34.2867 18.4249 33.7799 17.6752C33.2731 16.9254 32.9296 16.0773 32.7717 15.186H29.4121V33.6044C29.409 34.4197 29.1508 35.2135 28.6739 35.8744C28.197 36.5354 27.5253 37.0302 26.7531 37.2895C25.9809 37.5489 25.1469 37.5596 24.3682 37.3203C23.5896 37.081 22.9053 36.6036 22.4116 35.9552C21.6291 35.5601 21.0024 34.9125 20.6327 34.1172C20.263 33.3218 20.1718 32.4249 20.3738 31.5713C20.5758 30.7177 21.0593 29.9571 21.7462 29.4122C22.4331 28.8673 23.2833 28.57 24.1598 28.5681C24.5619 28.5694 24.9616 28.6309 25.3456 28.7507V25.0837C23.6867 25.1236 22.0756 25.6474 20.7099 26.5908C19.3443 27.5342 18.2836 28.8561 17.658 30.3944C17.0325 31.9326 16.8692 33.6202 17.1884 35.25C17.5076 36.8798 18.2953 38.3809 19.4548 39.5689C20.7378 40.4263 22.2292 40.9193 23.7701 40.9954C25.3109 41.0714 26.8435 40.7277 28.2047 40.0009C29.5658 39.2741 30.7044 38.1913 31.4993 36.8679C32.2942 35.5446 32.7156 34.0302 32.7185 32.4861L32.6957 23.0677Z"
                      fill="white"
                    />
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M39.1261 21.4926V20.5112C37.9193 20.5163 36.7359 20.1787 35.7132 19.5374C36.616 20.5335 37.8107 21.2179 39.1261 21.4926ZM32.7716 15.1858C32.7716 15.0108 32.7184 14.8282 32.6956 14.6532V14.0598H28.059V32.4858C28.055 33.5176 27.6421 34.5056 26.9111 35.233C26.1801 35.9604 25.1905 36.3678 24.1597 36.3658C23.5527 36.3688 22.9537 36.2281 22.4115 35.955C22.9052 36.6034 23.5895 37.0807 24.3681 37.32C25.1468 37.5594 25.9808 37.5486 26.753 37.2893C27.5252 37.03 28.1969 36.5351 28.6738 35.8742C29.1507 35.2132 29.4089 34.4194 29.412 33.6042V15.1858H32.7716ZM25.3454 25.0759V24.0336C23.4375 23.7742 21.498 24.1692 19.8431 25.1543C18.1882 26.1393 16.9154 27.6564 16.2322 29.4582C15.549 31.2599 15.4956 33.2402 16.0808 35.0762C16.666 36.9122 17.8552 38.4957 19.4547 39.5687C18.304 38.3779 17.5247 36.8774 17.212 35.2506C16.8993 33.6238 17.0668 31.941 17.694 30.4079C18.3213 28.8748 19.381 27.5577 20.7438 26.6176C22.1067 25.6774 23.7136 25.1549 25.3683 25.1139L25.3454 25.0759Z"
                      fill="#69C9D0"
                    />
                  </svg>
                </div>
                <div className="w-14 h-14">
                  <svg
                    width="56"
                    height="56"
                    viewBox="0 0 56 56"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M43.5751 20.2975C43.2095 18.923 42.1279 17.8386 40.7518 17.467C38.2636 16.8 28.2803 16.8 28.2803 16.8C28.2803 16.8 18.3021 16.8 15.8089 17.467C14.4378 17.8335 13.3562 18.9179 12.9855 20.2975C12.3203 22.792 12.3203 28 12.3203 28C12.3203 28 12.3203 33.208 12.9855 35.7026C13.3511 37.0771 14.4327 38.1615 15.8089 38.5331C18.3021 39.2 28.2803 39.2 28.2803 39.2C28.2803 39.2 38.2636 39.2 40.7518 38.5331C42.1228 38.1666 43.2044 37.0822 43.5751 35.7026C44.2403 33.208 44.2403 28 44.2403 28C44.2403 28 44.2403 22.792 43.5751 20.2975Z"
                      fill="white"
                    />
                    <path
                      d="M25.0914 32.8008L33.3837 28L25.0914 23.1993V32.8008Z"
                      fill="#053338"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Middle and Right Sections - Close Together */}
          <div className="flex flex-col mt-40 lg:flex-row gap-12 lg:gap-20">
            {/* Middle Section - Navigation */}
            <div className="flex flex-col gap-6">
              <div className="text-white text-lg font-medium font-formata leading-6">
                Tentang
              </div>

              <div className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity">
                <div className="text-white text-lg font-medium font-formata leading-6">
                  Konsep
                </div>
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 10 10"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g clipPath="url(#clip0_konsep)">
                    <path
                      d="M0.357422 2.75L4.75028 7.14286C4.78234 7.17702 4.82107 7.20425 4.86407 7.22287C4.90707 7.24148 4.95342 7.25108 5.00028 7.25108C5.04713 7.25108 5.09349 7.24148 5.13649 7.22287C5.17949 7.20425 5.21822 7.17702 5.25028 7.14286L9.64314 2.75"
                      stroke="white"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>
                  <defs>
                    <clipPath id="clip0_konsep">
                      <rect width="10" height="10" fill="white" />
                    </clipPath>
                  </defs>
                </svg>
              </div>

              <div className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity">
                <div className="text-white text-lg font-medium font-formata leading-6">
                  Sekolah
                </div>
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 10 10"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g clipPath="url(#clip0_sekolah)">
                    <path
                      d="M0.357422 2.75L4.75028 7.14286C4.78234 7.17702 4.82107 7.20425 4.86407 7.22287C4.90707 7.24148 4.95342 7.25108 5.00028 7.25108C5.04713 7.25108 5.09349 7.24148 5.13649 7.22287C5.17949 7.20425 5.21822 7.17702 5.25028 7.14286L9.64314 2.75"
                      stroke="white"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>
                  <defs>
                    <clipPath id="clip0_sekolah">
                      <rect width="10" height="10" fill="white" />
                    </clipPath>
                  </defs>
                </svg>
              </div>

              <div className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity">
                <div className="text-white text-lg font-medium font-formata leading-6">
                  Layanan
                </div>
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 10 10"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g clipPath="url(#clip0_layanan)">
                    <path
                      d="M0.357422 2.75L4.75028 7.14286C4.78234 7.17702 4.82107 7.20425 4.86407 7.22287C4.90707 7.24148 4.95342 7.25108 5.00028 7.25108C5.04713 7.25108 5.09349 7.24148 5.13649 7.22287C5.17949 7.20425 5.21822 7.17702 5.25028 7.14286L9.64314 2.75"
                      stroke="white"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>
                  <defs>
                    <clipPath id="clip0_layanan">
                      <rect width="10" height="10" fill="white" />
                    </clipPath>
                  </defs>
                </svg>
              </div>

              <div className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity">
                <div className="text-white text-lg font-medium font-formata leading-6">
                  Unit Usaha
                </div>
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 10 10"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g clipPath="url(#clip0_unit)">
                    <path
                      d="M0.357422 2.75L4.75028 7.14286C4.78234 7.17702 4.82107 7.20425 4.86407 7.22287C4.90707 7.24148 4.95342 7.25108 5.00028 7.25108C5.04713 7.25108 5.09349 7.24148 5.13649 7.22287C5.17949 7.20425 5.21822 7.17702 5.25028 7.14286L9.64314 2.75"
                      stroke="white"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>
                  <defs>
                    <clipPath id="clip0_unit">
                      <rect width="10" height="10" fill="white" />
                    </clipPath>
                  </defs>
                </svg>
              </div>
            </div>

            {/* Right Section - Contact Info */}
            <div className="flex flex-col gap-6 lg:items-end">
              <div className="text-custom-hijau-SAI-300 text-lg font-medium font-formata leading-6 lg:text-right">
                Contact Info
              </div>

              <div className="flex flex-col gap-2 lg:items-end">
                <div className="text-white text-base font-light font-formata leading-5 lg:text-right">
                  Whatsapp
                </div>
                <div className="text-white text-base font-normal font-formata leading-6 lg:text-right">
                  +62 856 48 55 22 11
                </div>
              </div>

              <div className="flex flex-col gap-2 lg:items-end">
                <div className="text-white text-base font-light font-formata leading-5 lg:text-right">
                  E-mail
                </div>
                <div className="text-white text-base font-normal font-formata leading-6 lg:text-right">
                  admin@sekolahalam.id
                </div>
              </div>

              <div className="flex flex-col gap-2 lg:items-end max-w-[288px]">
                <div className="text-white text-base font-light font-formata leading-5 lg:text-right">
                  Office
                </div>
                <div className="text-white text-base font-normal font-formata leading-6 lg:text-right">
                  Komplek Ruko Mutiara Gandul. Cinere, Depok City 16512
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-6">
          <p className="text-white text-base font-normal font-formata leading-6">
            © 2025 Sekolah Alam Indonesia. All Right Reserved
          </p>
        </div>
      </div>

      {showNavigation && (
        <div className="mt-12 w-full px-0 py-2 bg-white rounded-2xl shadow-[0px_4px_0px_0px_rgba(82,164,65,1.00)] shadow-[0px_9px_4px_0px_rgba(0,0,0,0.25)] outline outline-1 outline-offset-[-1px] outline-zinc-400 flex justify-center items-center gap-20 overflow-hidden">
          <div className="size- flex justify-start items-center gap-6">
            <div
              data-state="Focused"
              data-trailing-icon="false"
              className="self-stretch p-2 inline-flex flex-col justify-between items-center"
            >
              <div className="self-stretch h-1 opacity-0 bg-custom-jingga-SAI-500 rounded-[20px]" />
              <div className="size- inline-flex justify-start items-center gap-2">
                <div className="justify-center text-custom-jingga-SAI-500 text-base font-normal font-['Formata'] leading-6">
                  KB TK
                </div>
              </div>
              <div data-svg-wrapper>
                <svg
                  width="6"
                  height="6"
                  viewBox="0 0 6 6"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect
                    width="6"
                    height="6"
                    rx="3"
                    fill="var(--Primary-Jingga-SAI-Jingga-SAI-500, #F76418)"
                  />
                </svg>
              </div>
            </div>
            <div
              data-state="Default"
              data-trailing-icon="false"
              className="self-stretch px-2 pt-2 inline-flex flex-col justify-between items-start"
            >
              <div className="self-stretch h-1 opacity-0 bg-Primary-Jingga-SAI-Jingga-SAI-500 rounded-[20px]" />
              <div className="size- inline-flex justify-start items-center gap-2">
                <div className="justify-center text-zinc-600 text-base font-normal font-['Formata'] leading-6">
                  Sekolah Dasar
                </div>
              </div>
              <div className="w-1 h-1.5 opacity-0 bg-zinc-600" />
            </div>
            <div
              data-state="Default"
              data-trailing-icon="false"
              className="self-stretch px-2 pt-2 inline-flex flex-col justify-between items-start"
            >
              <div className="self-stretch h-1 opacity-0 bg-Primary-Jingga-SAI-Jingga-SAI-500 rounded-[20px]" />
              <div className="size- inline-flex justify-start items-center gap-2">
                <div className="justify-center text-zinc-600 text-base font-normal font-['Formata'] leading-6">
                  Sekolah Lanjutan
                </div>
              </div>
              <div className="w-1 h-1.5 opacity-0 bg-zinc-600" />
            </div>
            <div
              data-state="Default"
              data-trailing-icon="false"
              className="self-stretch px-2 pt-2 inline-flex flex-col justify-between items-start"
            >
              <div className="self-stretch h-1 opacity-0 bg-Primary-Jingga-SAI-Jingga-SAI-500 rounded-[20px]" />
              <div className="size- inline-flex justify-start items-center gap-2">
                <div className="justify-center text-zinc-600 text-base font-normal font-['Formata'] leading-6">
                  SAI Bless
                </div>
              </div>
              <div className="w-1 h-1.5 opacity-0 bg-zinc-600" />
            </div>
            <div
              data-state="Default"
              data-trailing-icon="false"
              className="self-stretch px-2 pt-2 inline-flex flex-col justify-between items-start"
            >
              <div className="self-stretch h-1 opacity-0 bg-Primary-Jingga-SAI-Jingga-SAI-500 rounded-[20px]" />
              <div className="size- inline-flex justify-start items-center gap-2">
                <div className="justify-center text-zinc-600 text-base font-normal font-['Formata'] leading-6">
                  Inclusive Special Treatment
                </div>
              </div>
              <div className="w-1 h-1.5 opacity-0 bg-zinc-600" />
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
