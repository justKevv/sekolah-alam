import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import PageHeader from "@/components/page-header/PageHeader";
import Image from "next/image";

export default function Page() {
  return (
    <div className="w-full min-h-screen flex flex-col">
      <Navbar />

      <PageHeader
        title="Alumni"
        textColor="text-[#04262A]"
        backgroundColor="bg-custom-pink-SAI-2"
        decorationColor="custom-pink-SAI-3"
      />

      <div className="w-full flex px-40 justify-center items-start">
        <div className="w-full max-w-fit px-4 sm:px-6 md:px-8 lg:px-16 xl:px-20 pt-10 pb-20 flex flex-col justify-start items-start gap-6">
          <div className="w-full text-neutral-600 text-base sm:text-lg font-normal font-formata leading-relaxed">
            Rumpun Alumni Sekolah Alam Indonesia (RUPA SAI), wadah resmi yang menjadi wajah para alumni SAI — mereka yang lahir dan tumbuh dalam proses pendidikan dan pengalaman unik di Sekolah Alam Indonesia.
            <br/><br/>
            RUPA adalah cerminan dari perjalanan panjang para alumni yang telah melewati proses belajar yang menyatukan pengetahuan, kreativitas, dan kecintaan terhadap alam. Melalui pengalaman pendidikan di SAI, para alumni tidak hanya dibekali ilmu, tetapi juga nilai-nilai karakter yang kuat serta semangat kolaborasi dan kepedulian sosial.
            <br/><br/>
            Sebagai komunitas yang solid, RUPA menjadi tempat para alumni untuk terus menjaga hubungan, berbagi inspirasi, dan berkontribusi dalam berbagai kegiatan yang mendukung perkembangan pribadi dan kemajuan sekolah. Alumni SAI adalah bukti hidup bahwa pendidikan yang berbasis pada alam dan kreativitas mampu mencetak individu yang tangguh, inovatif, dan peduli terhadap lingkungan serta sesama.
            <br/><br/>
            Mari bersama-sama kita rawat dan kembangkan semangat kebersamaan ini dalam Rumpun Alumni SAI, sebagai wujud nyata kontribusi untuk masa depan yang lebih baik.
          </div>

          <div className="w-full pt-6 relative flex flex-col justify-center items-start gap-4 md:gap-6">
            <Image width={1024} height={684}
              className="w-full h-auto max-h-[644px] rounded-2xl object-cover"
              src="/alumni.png"
              alt="Lokus SAI Main"
            />

            <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6">
              <img className="w-full h-32 sm:h-40 md:h-44 rounded-2xl object-cover" src="https://placehold.co/282x172" alt="Gallery 1" />
              <img className="w-full h-32 sm:h-40 md:h-44 rounded-2xl object-cover" src="https://placehold.co/282x172" alt="Gallery 2" />
              <img className="w-full h-32 sm:h-40 md:h-44 rounded-2xl object-cover" src="https://placehold.co/282x172" alt="Gallery 3" />
              <img className="w-full h-32 sm:h-40 md:h-44 rounded-2xl object-cover" src="https://placehold.co/282x172" alt="Gallery 4" />
            </div>

            {/* Left navigation button */}
            <button
              aria-label="Previous image"
              className="absolute left-2 md:left-0 top-[50%] -translate-y-1/2 size-8 md:size-10 bg-white/70 hover:bg-white/90 rounded-full flex justify-center items-center transition-all shadow-lg"
            >
              <div className="size-6 flex items-center justify-center">
                <div className="w-1.5 h-3 border-l-2 border-b-2 border-Primary-Biru-SAI-Biru-SAI-950 rotate-45" />
              </div>
            </button>

            {/* Right navigation button */}
            <button
              aria-label="Next image"
              className="absolute right-2 md:right-0 top-[50%] -translate-y-1/2 size-8 md:size-10 bg-white/70 hover:bg-white/90 rounded-full flex justify-center items-center transition-all shadow-lg"
            >
              <div className="size-6 flex items-center justify-center">
                <div className="w-1.5 h-3 border-r-2 border-t-2 border-Primary-Biru-SAI-Biru-SAI-950 rotate-45" />
              </div>
            </button>
          </div>
          
          <div className="self-stretch inline-flex flex-col justify-start items-start gap-6">
            <div className="self-stretch justify-start text-neutral-600 text-2xl font-medium font-formata leading-7">Beyond Borders Journey</div>
            <div className="self-stretch justify-start text-neutral-600 text-lg font-normal font-formata leading-7">Our alumni are now shining on the world stage - this is the journey.</div>
          </div>
          
          <div className="self-stretch inline-flex flex-col justify-start items-center gap-4">
            <div className="self-stretch rounded-2xl outline-1 outline-offset-[-1px] outline-stone-300 flex flex-col justify-start items-start overflow-hidden">
              <div className="self-stretch inline-flex justify-start items-center">
                <div data-property-1="Frame 19995" className="w-48 p-4 bg-zinc-300 border-b border-stone-300 flex justify-start items-center gap-2.5">
                  <div className="justify-start text-neutral-600 text-lg font-medium font-formata leading-6">Foto</div>
                </div>
                <div data-property-1="Frame 19995" className="flex-1 p-4 bg-zinc-300 border-b border-stone-300 flex justify-start items-center gap-2.5">
                  <div className="justify-start text-neutral-600 text-lg font-medium font-formata leading-6">Nama</div>
                </div>
                <div data-property-1="Frame 19995" className="flex-1 p-4 bg-zinc-300 border-b border-stone-300 flex justify-start items-center gap-2.5">
                  <div className="justify-start text-neutral-600 text-lg font-medium font-formata leading-6">Journey</div>
                </div>
              </div>
              <div className="self-stretch inline-flex justify-start items-start">
                <div data-property-1="Frame 19997" className="w-48 p-4 bg-white border-b border-zinc-300 flex justify-start items-center gap-2.5">
                  <div className="size-20 relative bg-stone-300 rounded-[125px] overflow-hidden">
                    <div className="w-16 h-20 left-[8.75px] top-[6px] absolute">
                      <div data-svg-wrapper className="left-[4.57px] top-[52.71px] absolute">
                        <svg width="54" height="22" viewBox="0 0 54 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M46.501 4.97852C48.7848 5.57232 52.5302 7.12551 53.5811 9.22656L53.8096 21.1035H44.7432L43.8516 19.2305V21.1035H11.4199V19.2305L10.5273 21.1035H0L0.227539 9.82031C0.410216 9.318 0.63935 8.81604 0.958984 8.35938C2.05528 6.66925 5.57291 5.48098 7.53711 4.97852L27.2695 0H27.3154L46.501 4.97852Z" fill="#DFDFDF"/>
                        </svg>
                      </div>
                      <div className="w-14 h-6 left-[4.57px] top-[48.05px] absolute" />
                      <div data-svg-wrapper className="left-[25.40px] top-[38.91px] absolute">
                        <svg width="13" height="20" viewBox="0 0 13 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10.1864 19.3222H2.60368C1.14195 19.3222 0 18.1346 0 16.7185V4.43087C0 1.9642 2.00985 0 4.43084 0H8.35925C10.8259 0 12.7901 2.00988 12.7901 4.43087V16.7185C12.7901 18.1346 11.6025 19.3222 10.1864 19.3222Z" fill="#DFDFDF"/>
                        </svg>
                      </div>
                      <div data-svg-wrapper className="left-[13.70px] top-[31.60px] absolute">
                        <svg width="5" height="9" viewBox="0 0 5 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M4.64115 8.57741C4.64115 8.57741 1.62634 8.66877 0.347324 4.05519C-0.931689 -0.604069 1.62634 -0.512709 3.08807 0.720625L4.64115 8.57741Z" fill="#DFDFDF"/>
                        </svg>
                      </div>
                      <div data-svg-wrapper className="left-[44.47px] top-[31.60px] absolute">
                        <svg width="5" height="9" viewBox="0 0 5 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0 8.57741C0 8.57741 3.01481 8.66877 4.29382 4.05519C5.57284 -0.604069 3.01481 -0.512709 1.55308 0.720625L0 8.57741Z" fill="#DFDFDF"/>
                        </svg>
                      </div>
                      <div data-svg-wrapper className="left-[16.21px] top-[12.40px] absolute">
                        <svg width="31" height="40" viewBox="0 0 31 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M30.1198 18.4227C30.1198 28.7988 25.4428 39.1749 15.5276 39.3577C5.14468 39.5405 0 28.7531 0 18.4227C0 8.0466 0.561237 -0.13543 15.0599 0.00169872C30.3536 0.184537 30.1198 8.0466 30.1198 18.4227Z" fill="#DFDFDF"/>
                        </svg>
                      </div>
                      <div data-svg-wrapper className="left-[15.07px] top-[5.94px] absolute">
                        <svg width="33" height="30" viewBox="0 0 33 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M16.3531 0.0858071C19.4136 -1.05615 32.2315 9.40561 32.7062 19.2253C32.8987 23.209 31.2353 28.4251 30.6506 29.229C30.879 27.95 31.4272 24.0673 30.7877 18.4488C29.463 6.52655 22.3827 13.6525 16.4444 13.5611C10.3235 13.4698 2.87778 6.66358 2.00988 18.2661C1.41605 26.2142 2.32963 29.6401 2.32963 29.6401C1.37037 27.2648 0.548147 24.2957 0.0456783 21.0982C0 20.6414 0 20.1389 0 19.6821C0 8.85618 13.2926 1.22777 16.3531 0.0858071Z" fill="#DFDFDF"/>
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
                <div data-property-1="Frame 19996" className="flex-1 self-stretch p-4 bg-white border-b border-zinc-300 flex justify-start items-center gap-2.5">
                  <div className="justify-start text-neutral-600 text-lg font-medium font-formata leading-6">Amy Maharati</div>
                </div>
                <div data-property-1="Frame 19996" className="flex-1 self-stretch p-4 bg-white border-b border-zinc-300 flex justify-start items-center gap-2.5">
                  <div className="justify-start text-neutral-600 text-lg font-normal font-['Formata'] leading-7">Jaguar Engineer, Mercedes</div>
                </div>
              </div>
              <div className="self-stretch inline-flex justify-start items-start">
                <div data-property-1="Frame 19997" className="w-48 p-4 bg-white border-b border-zinc-300 flex justify-start items-center gap-2.5">
                  <div className="size-20 relative bg-stone-300 rounded-[125px] overflow-hidden">
                    <div className="w-16 h-20 left-[8.75px] top-[6px] absolute">
                      <div data-svg-wrapper className="left-[4.57px] top-[52.71px] absolute">
                        <svg width="54" height="22" viewBox="0 0 54 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M46.501 4.97852C48.7848 5.57232 52.5302 7.12551 53.5811 9.22656L53.8096 21.1035H44.7432L43.8516 19.2305V21.1035H11.4199V19.2305L10.5273 21.1035H0L0.227539 9.82031C0.410216 9.318 0.63935 8.81604 0.958984 8.35938C2.05528 6.66925 5.57291 5.48098 7.53711 4.97852L27.2695 0H27.3154L46.501 4.97852Z" fill="#DFDFDF"/>
                        </svg>
                      </div>
                      <div className="w-14 h-6 left-[4.57px] top-[48.05px] absolute" />
                      <div data-svg-wrapper className="left-[25.40px] top-[38.91px] absolute">
                        <svg width="13" height="20" viewBox="0 0 13 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10.1864 19.3222H2.60368C1.14195 19.3222 0 18.1346 0 16.7185V4.43087C0 1.9642 2.00985 0 4.43084 0H8.35925C10.8259 0 12.7901 2.00988 12.7901 4.43087V16.7185C12.7901 18.1346 11.6025 19.3222 10.1864 19.3222Z" fill="#DFDFDF"/>
                        </svg>
                      </div>
                      <div data-svg-wrapper className="left-[13.70px] top-[31.60px] absolute">
                        <svg width="5" height="9" viewBox="0 0 5 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M4.64115 8.57741C4.64115 8.57741 1.62634 8.66877 0.347324 4.05519C-0.931689 -0.604069 1.62634 -0.512709 3.08807 0.720625L4.64115 8.57741Z" fill="#DFDFDF"/>
                        </svg>
                      </div>
                      <div data-svg-wrapper className="left-[44.47px] top-[31.60px] absolute">
                        <svg width="5" height="9" viewBox="0 0 5 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0 8.57741C0 8.57741 3.01481 8.66877 4.29382 4.05519C5.57284 -0.604069 3.01481 -0.512709 1.55308 0.720625L0 8.57741Z" fill="#DFDFDF"/>
                        </svg>
                      </div>
                      <div data-svg-wrapper className="left-[16.21px] top-[12.40px] absolute">
                        <svg width="31" height="40" viewBox="0 0 31 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M30.1198 18.4227C30.1198 28.7988 25.4428 39.1749 15.5276 39.3577C5.14468 39.5405 0 28.7531 0 18.4227C0 8.0466 0.561237 -0.13543 15.0599 0.00169872C30.3536 0.184537 30.1198 8.0466 30.1198 18.4227Z" fill="#DFDFDF"/>
                        </svg>
                      </div>
                      <div data-svg-wrapper className="left-[15.07px] top-[5.94px] absolute">
                        <svg width="33" height="30" viewBox="0 0 33 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M16.3531 0.0858071C19.4136 -1.05615 32.2315 9.40561 32.7062 19.2253C32.8987 23.209 31.2353 28.4251 30.6506 29.229C30.879 27.95 31.4272 24.0673 30.7877 18.4488C29.463 6.52655 22.3827 13.6525 16.4444 13.5611C10.3235 13.4698 2.87778 6.66358 2.00988 18.2661C1.41605 26.2142 2.32963 29.6401 2.32963 29.6401C1.37037 27.2648 0.548147 24.2957 0.0456783 21.0982C0 20.6414 0 20.1389 0 19.6821C0 8.85618 13.2926 1.22777 16.3531 0.0858071Z" fill="#DFDFDF"/>
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
                <div data-property-1="Frame 19996" className="flex-1 self-stretch p-4 bg-white border-b border-zinc-300 flex justify-start items-center gap-2.5">
                  <div className="justify-start text-neutral-600 text-lg font-medium font-formata leading-6">Nisa</div>
                </div>
                <div data-property-1="Frame 19996" className="flex-1 self-stretch p-4 bg-white border-b border-zinc-300 flex justify-start items-center gap-2.5">
                  <div className="justify-start text-neutral-600 text-lg font-normal font-['Formata'] leading-7">Guru di Sidrah Forest School Australia</div>
                </div>
              </div>
              <div className="self-stretch inline-flex justify-start items-start">
                <div data-property-1="Frame 19997" className="w-48 p-4 bg-white border-b border-zinc-300 flex justify-start items-center gap-2.5">
                  <div className="size-20 relative bg-stone-300 rounded-[125px] overflow-hidden">
                    <div className="w-16 h-20 left-[8.75px] top-[6px] absolute">
                      <div data-svg-wrapper className="left-[4.57px] top-[52.71px] absolute">
                        <svg width="54" height="22" viewBox="0 0 54 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M46.501 4.97852C48.7848 5.57232 52.5302 7.12551 53.5811 9.22656L53.8096 21.1035H44.7432L43.8516 19.2305V21.1035H11.4199V19.2305L10.5273 21.1035H0L0.227539 9.82031C0.410216 9.318 0.63935 8.81604 0.958984 8.35938C2.05528 6.66925 5.57291 5.48098 7.53711 4.97852L27.2695 0H27.3154L46.501 4.97852Z" fill="#DFDFDF"/>
                        </svg>
                      </div>
                      <div className="w-14 h-6 left-[4.57px] top-[48.05px] absolute" />
                      <div data-svg-wrapper className="left-[25.40px] top-[38.91px] absolute">
                        <svg width="13" height="20" viewBox="0 0 13 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10.1864 19.3222H2.60368C1.14195 19.3222 0 18.1346 0 16.7185V4.43087C0 1.9642 2.00985 0 4.43084 0H8.35925C10.8259 0 12.7901 2.00988 12.7901 4.43087V16.7185C12.7901 18.1346 11.6025 19.3222 10.1864 19.3222Z" fill="#DFDFDF"/>
                        </svg>
                      </div>
                      <div data-svg-wrapper className="left-[13.70px] top-[31.60px] absolute">
                        <svg width="5" height="9" viewBox="0 0 5 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M4.64115 8.57741C4.64115 8.57741 1.62634 8.66877 0.347324 4.05519C-0.931689 -0.604069 1.62634 -0.512709 3.08807 0.720625L4.64115 8.57741Z" fill="#DFDFDF"/>
                        </svg>
                      </div>
                      <div data-svg-wrapper className="left-[44.47px] top-[31.60px] absolute">
                        <svg width="5" height="9" viewBox="0 0 5 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0 8.57741C0 8.57741 3.01481 8.66877 4.29382 4.05519C5.57284 -0.604069 3.01481 -0.512709 1.55308 0.720625L0 8.57741Z" fill="#DFDFDF"/>
                        </svg>
                      </div>
                      <div data-svg-wrapper className="left-[16.21px] top-[12.40px] absolute">
                        <svg width="31" height="40" viewBox="0 0 31 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M30.1198 18.4227C30.1198 28.7988 25.4428 39.1749 15.5276 39.3577C5.14468 39.5405 0 28.7531 0 18.4227C0 8.0466 0.561237 -0.13543 15.0599 0.00169872C30.3536 0.184537 30.1198 8.0466 30.1198 18.4227Z" fill="#DFDFDF"/>
                        </svg>
                      </div>
                      <div data-svg-wrapper className="left-[15.07px] top-[5.94px] absolute">
                        <svg width="33" height="30" viewBox="0 0 33 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M16.3531 0.0858071C19.4136 -1.05615 32.2315 9.40561 32.7062 19.2253C32.8987 23.209 31.2353 28.4251 30.6506 29.229C30.879 27.95 31.4272 24.0673 30.7877 18.4488C29.463 6.52655 22.3827 13.6525 16.4444 13.5611C10.3235 13.4698 2.87778 6.66358 2.00988 18.2661C1.41605 26.2142 2.32963 29.6401 2.32963 29.6401C1.37037 27.2648 0.548147 24.2957 0.0456783 21.0982C0 20.6414 0 20.1389 0 19.6821C0 8.85618 13.2926 1.22777 16.3531 0.0858071Z" fill="#DFDFDF"/>
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
                <div data-property-1="Frame 19996" className="flex-1 self-stretch p-4 bg-white border-b border-zinc-300 flex justify-start items-center gap-2.5">
                  <div className="justify-start text-neutral-600 text-lg font-medium font-formata leading-6">Shofi</div>
                </div>
                <div data-property-1="Frame 19996" className="flex-1 self-stretch p-4 bg-white border-b border-zinc-300 flex justify-start items-center gap-2.5">
                  <div className="justify-start text-neutral-600 text-lg font-normal font-['Formata'] leading-7">Melbourne, Australia</div>
                </div>
              </div>
              <div className="self-stretch inline-flex justify-start items-start">
                <div data-property-1="Frame 19997" className="w-48 p-4 bg-white border-b border-zinc-300 flex justify-start items-center gap-2.5">
                  <div className="size-20 relative bg-stone-300 rounded-[125px] overflow-hidden">
                    <div className="w-16 h-20 left-[8.75px] top-[6px] absolute">
                      <div data-svg-wrapper className="left-[4.57px] top-[52.71px] absolute">
                        <svg width="54" height="22" viewBox="0 0 54 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M46.501 4.97852C48.7848 5.57232 52.5302 7.12551 53.5811 9.22656L53.8096 21.1035H44.7432L43.8516 19.2305V21.1035H11.4199V19.2305L10.5273 21.1035H0L0.227539 9.82031C0.410216 9.318 0.63935 8.81604 0.958984 8.35938C2.05528 6.66925 5.57291 5.48098 7.53711 4.97852L27.2695 0H27.3154L46.501 4.97852Z" fill="#DFDFDF"/>
                        </svg>
                      </div>
                      <div className="w-14 h-6 left-[4.57px] top-[48.05px] absolute" />
                      <div data-svg-wrapper className="left-[25.40px] top-[38.91px] absolute">
                        <svg width="13" height="20" viewBox="0 0 13 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10.1864 19.3222H2.60368C1.14195 19.3222 0 18.1346 0 16.7185V4.43087C0 1.9642 2.00985 0 4.43084 0H8.35925C10.8259 0 12.7901 2.00988 12.7901 4.43087V16.7185C12.7901 18.1346 11.6025 19.3222 10.1864 19.3222Z" fill="#DFDFDF"/>
                        </svg>
                      </div>
                      <div data-svg-wrapper className="left-[13.70px] top-[31.60px] absolute">
                        <svg width="5" height="9" viewBox="0 0 5 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M4.64115 8.57741C4.64115 8.57741 1.62634 8.66877 0.347324 4.05519C-0.931689 -0.604069 1.62634 -0.512709 3.08807 0.720625L4.64115 8.57741Z" fill="#DFDFDF"/>
                        </svg>
                      </div>
                      <div data-svg-wrapper className="left-[44.47px] top-[31.60px] absolute">
                        <svg width="5" height="9" viewBox="0 0 5 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0 8.57741C0 8.57741 3.01481 8.66877 4.29382 4.05519C5.57284 -0.604069 3.01481 -0.512709 1.55308 0.720625L0 8.57741Z" fill="#DFDFDF"/>
                        </svg>
                      </div>
                      <div data-svg-wrapper className="left-[16.21px] top-[12.40px] absolute">
                        <svg width="31" height="40" viewBox="0 0 31 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M30.1198 18.4227C30.1198 28.7988 25.4428 39.1749 15.5276 39.3577C5.14468 39.5405 0 28.7531 0 18.4227C0 8.0466 0.561237 -0.13543 15.0599 0.00169872C30.3536 0.184537 30.1198 8.0466 30.1198 18.4227Z" fill="#DFDFDF"/>
                        </svg>
                      </div>
                      <div data-svg-wrapper className="left-[15.07px] top-[5.94px] absolute">
                        <svg width="33" height="30" viewBox="0 0 33 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M16.3531 0.0858071C19.4136 -1.05615 32.2315 9.40561 32.7062 19.2253C32.8987 23.209 31.2353 28.4251 30.6506 29.229C30.879 27.95 31.4272 24.0673 30.7877 18.4488C29.463 6.52655 22.3827 13.6525 16.4444 13.5611C10.3235 13.4698 2.87778 6.66358 2.00988 18.2661C1.41605 26.2142 2.32963 29.6401 2.32963 29.6401C1.37037 27.2648 0.548147 24.2957 0.0456783 21.0982C0 20.6414 0 20.1389 0 19.6821C0 8.85618 13.2926 1.22777 16.3531 0.0858071Z" fill="#DFDFDF"/>
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
                <div data-property-1="Frame 19996" className="flex-1 self-stretch p-4 bg-white border-b border-zinc-300 flex justify-start items-center gap-2.5">
                  <div className="justify-start text-neutral-600 text-lg font-medium font-formata leading-6">Yahya</div>
                </div>
                <div data-property-1="Frame 19996" className="flex-1 self-stretch p-4 bg-white border-b border-zinc-300 flex justify-start items-center gap-2.5">
                  <div className="justify-start text-neutral-600 text-lg font-normal font-['Formata'] leading-7">Urban Planner, Prancis</div>
                </div>
              </div>
              <div className="self-stretch inline-flex justify-start items-start">
                <div data-property-1="Frame 19997" className="w-48 p-4 bg-white border-b border-zinc-300 flex justify-start items-center gap-2.5">
                  <div className="size-20 relative bg-stone-300 rounded-[125px] overflow-hidden">
                    <div className="w-16 h-20 left-[8.75px] top-[6px] absolute">
                      <div data-svg-wrapper className="left-[4.57px] top-[52.71px] absolute">
                        <svg width="54" height="22" viewBox="0 0 54 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M46.501 4.97852C48.7848 5.57232 52.5302 7.12551 53.5811 9.22656L53.8096 21.1035H44.7432L43.8516 19.2305V21.1035H11.4199V19.2305L10.5273 21.1035H0L0.227539 9.82031C0.410216 9.318 0.63935 8.81604 0.958984 8.35938C2.05528 6.66925 5.57291 5.48098 7.53711 4.97852L27.2695 0H27.3154L46.501 4.97852Z" fill="#DFDFDF"/>
                        </svg>
                      </div>
                      <div className="w-14 h-6 left-[4.57px] top-[48.05px] absolute" />
                      <div data-svg-wrapper className="left-[25.40px] top-[38.91px] absolute">
                        <svg width="13" height="20" viewBox="0 0 13 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10.1864 19.3222H2.60368C1.14195 19.3222 0 18.1346 0 16.7185V4.43087C0 1.9642 2.00985 0 4.43084 0H8.35925C10.8259 0 12.7901 2.00988 12.7901 4.43087V16.7185C12.7901 18.1346 11.6025 19.3222 10.1864 19.3222Z" fill="#DFDFDF"/>
                        </svg>
                      </div>
                      <div data-svg-wrapper className="left-[13.70px] top-[31.60px] absolute">
                        <svg width="5" height="9" viewBox="0 0 5 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M4.64115 8.57741C4.64115 8.57741 1.62634 8.66877 0.347324 4.05519C-0.931689 -0.604069 1.62634 -0.512709 3.08807 0.720625L4.64115 8.57741Z" fill="#DFDFDF"/>
                        </svg>
                      </div>
                      <div data-svg-wrapper className="left-[44.47px] top-[31.60px] absolute">
                        <svg width="5" height="9" viewBox="0 0 5 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0 8.57741C0 8.57741 3.01481 8.66877 4.29382 4.05519C5.57284 -0.604069 3.01481 -0.512709 1.55308 0.720625L0 8.57741Z" fill="#DFDFDF"/>
                        </svg>
                      </div>
                      <div data-svg-wrapper className="left-[16.21px] top-[12.40px] absolute">
                        <svg width="31" height="40" viewBox="0 0 31 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M30.1198 18.4227C30.1198 28.7988 25.4428 39.1749 15.5276 39.3577C5.14468 39.5405 0 28.7531 0 18.4227C0 8.0466 0.561237 -0.13543 15.0599 0.00169872C30.3536 0.184537 30.1198 8.0466 30.1198 18.4227Z" fill="#DFDFDF"/>
                        </svg>
                      </div>
                      <div data-svg-wrapper className="left-[15.07px] top-[5.94px] absolute">
                        <svg width="33" height="30" viewBox="0 0 33 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M16.3531 0.0858071C19.4136 -1.05615 32.2315 9.40561 32.7062 19.2253C32.8987 23.209 31.2353 28.4251 30.6506 29.229C30.879 27.95 31.4272 24.0673 30.7877 18.4488C29.463 6.52655 22.3827 13.6525 16.4444 13.5611C10.3235 13.4698 2.87778 6.66358 2.00988 18.2661C1.41605 26.2142 2.32963 29.6401 2.32963 29.6401C1.37037 27.2648 0.548147 24.2957 0.0456783 21.0982C0 20.6414 0 20.1389 0 19.6821C0 8.85618 13.2926 1.22777 16.3531 0.0858071Z" fill="#DFDFDF"/>
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
                <div data-property-1="Frame 19996" className="flex-1 self-stretch p-4 bg-white border-b border-zinc-300 flex justify-start items-center gap-2.5">
                  <div className="justify-start text-neutral-600 text-lg font-medium font-formata leading-6">Faris</div>
                </div>
                <div data-property-1="Frame 19996" className="flex-1 self-stretch p-4 bg-white border-b border-zinc-300 flex justify-start items-center gap-2.5">
                  <div className="justify-start text-neutral-600 text-lg font-normal font-['Formata'] leading-7">Mahasiswa Al Azhar, Kairo</div>
                </div>
              </div>
            </div>
            <div data-color="Orange" data-state="Default" className="size- p-4 bg-custom-jingga-SAI-500 rounded-[56px] inline-flex justify-center items-center gap-2.5 overflow-hidden">
              <div className="text-center justify-start text-white text-base font-medium font-formata leading-5">Lebih Banyak</div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
