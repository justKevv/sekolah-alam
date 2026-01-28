import Image from "next/image";

export default function Footer() {
  return (
    <footer className="w-full bg-[#04262A] text-white px-8 py-16 lg:px-20 lg:py-24 font-formata relative z-20">
      <div className="max-w-[1440px] mx-auto">
        
        {/* Main Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 items-start text-sm leading-6">
          
          {/* Column 1: About & Insight */}
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <h3 className="text-base font-bold">About</h3>
              <ul className="flex flex-col gap-2 font-normal opacity-80">
                <li><a href="#" className="hover:underline">Visi Misi</a></li>
                <li><a href="#" className="hover:underline">Values</a></li>
                <li><a href="#" className="hover:underline">Journey</a></li>
                <li><a href="#" className="hover:underline">Leaders</a></li>
              </ul>
            </div>
            <div className="flex flex-col gap-3">
              <h3 className="text-base font-bold">Insight</h3>
              <ul className="flex flex-col gap-2 font-normal opacity-80">
                <li><a href="#" className="hover:underline">Berita</a></li>
                <li><a href="#" className="hover:underline">Artikel</a></li>
                <li><a href="#" className="hover:underline">Opini</a></li>
                <li><a href="#" className="hover:underline">Blog</a></li>
              </ul>
            </div>
          </div>

          {/* Column 2: Impactful Action & Belief & Thinking */}
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <h3 className="text-base font-bold">Impactful Action</h3>
              <ul className="flex flex-col gap-2 font-normal opacity-80">
                <li><a href="#" className="hover:underline">Program Pembelajaran</a></li>
                <li><a href="#" className="hover:underline">Kegiatan Komunitas</a></li>
                <li><a href="#" className="hover:underline">Karya-Karya SAI</a></li>
                <li><a href="#" className="hover:underline">Wakaf, ZIS</a></li>
              </ul>
            </div>
            <div className="flex flex-col gap-3">
              <h3 className="text-base font-bold">Belief & Thinking</h3>
              <ul className="flex flex-col gap-2 font-normal opacity-80">
                <li><a href="#" className="hover:underline">Konsep Pendidikan</a></li>
                <li><a href="#" className="hover:underline">Kurikulum Sekolah</a></li>
                <li><a href="#" className="hover:underline">Manajemen Sekolah</a></li>
                <li><a href="#" className="hover:underline">Standar Kualitas</a></li>
              </ul>
            </div>
          </div>

          {/* Column 3: School of Life */}
          <div className="flex flex-col gap-3">
            <h3 className="text-base font-bold">School of Life</h3>
            <ul className="flex flex-col gap-2 font-normal opacity-80">
              <li><a href="#" className="hover:underline">Penerimaan Siswa Baru</a></li>
              <li><a href="#" className="hover:underline">Uni SAI Cipedak</a></li>
              <li><a href="#" className="hover:underline">Uni SAI Meruyung</a></li>
              <li><a href="#" className="hover:underline">Uni SAI Cibinong</a></li>
              <li><a href="#" className="hover:underline">Uni SAI Studio Alam</a></li>
              <li><a href="#" className="hover:underline">Uni SAI Sukabumi</a></li>
              <li><a href="#" className="hover:underline">Uni SAI Rangkas Bitung</a></li>
              <li><a href="#" className="hover:underline">Uni SAI Palembang</a></li>
              <li><a href="#" className="hover:underline">Uni SAI Bengkulu</a></li>
              <li><a href="#" className="hover:underline">Uni SAI Pekanbaru</a></li>
            </ul>
          </div>

          {/* Column 4: Solution & Collaboration */}
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <h3 className="text-base font-bold">Solution</h3>
              <ul className="flex flex-col gap-2 font-normal opacity-80">
                <li><a href="#" className="hover:underline">Research Center</a></li>
                <li><a href="#" className="hover:underline">SAI Edu Academy</a></li>
                <li><a href="#" className="hover:underline">SAI Creative</a></li>
                <li><a href="#" className="hover:underline">SAI Green School</a></li>
                <li><a href="#" className="hover:underline">SAI Conservation</a></li>
              </ul>
            </div>
            <div className="flex flex-col gap-3">
              <h3 className="text-base font-bold">Collaboration</h3>
              <ul className="flex flex-col gap-2 font-normal opacity-80">
                <li><a href="#" className="hover:underline">Lokus SAI</a></li>
                <li><a href="#" className="hover:underline">Sahabat SAI</a></li>
                <li><a href="#" className="hover:underline">Alumni</a></li>
              </ul>
            </div>
          </div>

          {/* Column 5: Unit Usaha & Let's Jump */}
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <h3 className="text-base font-bold">Unit Usaha</h3>
              <ul className="flex flex-col gap-2 font-normal opacity-80">
                <li><a href="#" className="hover:underline">SAI Mart</a></li>
                <li><a href="#" className="hover:underline">SAI Healthy Food</a></li>
                <li><a href="#" className="hover:underline">SAI Support</a></li>
                <li><a href="#" className="hover:underline">SAI Edu Living</a></li>
              </ul>
            </div>
            <div className="flex flex-col gap-3">
              <h3 className="text-base font-bold">Let&apos;s Jump</h3>
              <ul className="flex flex-col gap-2 font-normal opacity-80">
                <li><a href="#" className="hover:underline">Guru Inspirator</a></li>
                <li><a href="#" className="hover:underline">Orang Tua Peduli</a></li>
                <li><a href="#" className="hover:underline">Inklusi Pendidikan</a></li>
                <li><a href="#" className="hover:underline">Kerelawanan</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Section: Everything aligned left */}
        <div className="mt-16 pt-8 border-t border-white/10 text-sm leading-6 flex flex-col md:flex-row items-start gap-12">
          
          {/* Block 1: Address & Copyright */}
          <div className="flex flex-col gap-4 max-w-sm">
            <div className="opacity-80">
              Komplek Ruko Mutiara Gandul. Cinere, Depok City 16512
            </div>
            <div className="opacity-60">
              © 2025 Sekolah Alam Indonesia. All Right Reserved
            </div>
          </div>

          {/* Block 2: Contact & Socials (Now Left Aligned next to Address) */}
          <div className="flex flex-col gap-4">
            <div className="flex flex-row gap-4 opacity-80">
              <span>E: info@sekolahalam.id</span>
              <span>W: +62 856 48 55 22 11</span>
            </div>
            
            <div className="flex items-center gap-4">
              <span className="opacity-80">Follow:</span>
              <div className="flex gap-6">
                {/* Facebook */}
                <a href="#" className="w-7 h-7 relative hover:opacity-80 transition-opacity">
                  <svg id='Facebook_F_24' width='100%' height='100%' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg' xmlnsXlink='http://www.w3.org/1999/xlink'><rect width='24' height='24' stroke='none' fill='#000000' opacity='0'/>
                    <g transform="matrix(0.71 0 0 0.71 12 12)">
                    <path style={{stroke: 'none', strokeWidth: '1', strokeDasharray: 'none', strokeLinecap: 'butt', strokeDashoffset: '0', strokeLinejoin: 'miter', strokeMiterlimit: '4', fill: 'rgb(255,255,255)', fillRule: 'nonzero', opacity: '1'}} transform="translate(-15.5, -16)" d="M 19.253906 2 C 15.311906 2 13 4.0821719 13 8.8261719 L 13 13 L 8 13 L 8 18 L 13 18 L 13 30 L 18 30 L 18 18 L 22 18 L 23 13 L 18 13 L 18 9.671875 C 18 7.884875 18.582766 7 20.259766 7 L 23 7 L 23 2.2050781 C 22.526 2.1410781 21.144906 2 19.253906 2 z" strokeLinecap="round" />
                    </g>
                  </svg>
                </a>
                {/* YouTube */}
                <a href="#" className="w-7 h-7 relative hover:opacity-80 transition-opacity">
                  <svg id='YouTube_24' width='100%' height='100%' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg' xmlnsXlink='http://www.w3.org/1999/xlink'><rect width='24' height='24' stroke='none' fill='#000000' opacity='0'/>
                    <g transform="matrix(0.38 0 0 0.38 12 12)">
                    <path style={{stroke: 'none', strokeWidth: '1', strokeDasharray: 'none', strokeLinecap: 'butt', strokeDashoffset: '0', strokeLinejoin: 'miter', strokeMiterlimit: '4', fill: 'rgb(255,255,255)', fillRule: 'nonzero', opacity: '1'}} transform="translate(-32, -32)" d="M 56.456 17.442 C 56.117000000000004 16.002 55.035000000000004 14.847 53.59 14.389 C 49.761 13.174 41.454 12 32 12 C 22.546 12 14.239 13.174 10.408999999999999 14.389 C 8.963999999999999 14.847 7.881999999999999 16.002 7.542999999999999 17.442 C 6.903 20.161 6 25.203 6 32 C 6 38.797 6.9030000000000005 43.839 7.5440000000000005 46.558 C 7.883000000000001 47.998 8.965 49.153 10.41 49.611 C 14.239 50.826 22.546 52 32 52 C 41.454 52 49.760999999999996 50.826 53.591 49.611 C 55.036 49.153 56.118 47.998 56.457 46.558 C 57.097 43.839 58 38.797 58 32 C 58 25.203 57.097 20.161 56.456 17.442 z M 27 40 L 27 24 L 41.857 32 L 27 40 z" strokeLinecap="round" />
                    </g>
                  </svg>
                </a>
                {/* Instagram */}
                <a href="#" className="w-7 h-7 relative hover:opacity-80 transition-opacity">
                   <svg id='Instagram_24' width='100%' height='100%' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg' xmlnsXlink='http://www.w3.org/1999/xlink'><rect width='24' height='24' stroke='none' fill='#000000' opacity='0'/>
                    <g transform="matrix(0.77 0 0 0.77 12 12)">
                    <path style={{stroke: 'none', strokeWidth: '1', strokeDasharray: 'none', strokeLinecap: 'butt', strokeDashoffset: '0', strokeLinejoin: 'miter', strokeMiterlimit: '4', fill: 'rgb(255,255,255)', fillRule: 'nonzero', opacity: '1'}} transform="translate(-13, -13)" d="M 7.546875 0 C 3.390625 0 0 3.390625 0 7.546875 L 0 18.453125 C 0 22.609375 3.390625 26 7.546875 26 L 18.453125 26 C 22.609375 26 26 22.609375 26 18.453125 L 26 7.546875 C 26 3.390625 22.609375 0 18.453125 0 Z M 7.546875 2 L 18.453125 2 C 21.527344 2 24 4.46875 24 7.546875 L 24 18.453125 C 24 21.527344 21.53125 24 18.453125 24 L 7.546875 24 C 4.472656 24 2 21.53125 2 18.453125 L 2 7.546875 C 2 4.472656 4.46875 2 7.546875 2 Z M 20.5 4 C 19.671875 4 19 4.671875 19 5.5 C 19 6.328125 19.671875 7 20.5 7 C 21.328125 7 22 6.328125 22 5.5 C 22 4.671875 21.328125 4 20.5 4 Z M 13 6 C 9.144531 6 6 9.144531 6 13 C 6 16.855469 9.144531 20 13 20 C 16.855469 20 20 16.855469 20 13 C 20 9.144531 16.855469 6 13 6 Z M 13 8 C 15.773438 8 18 10.226563 18 13 C 18 15.773438 15.773438 18 13 18 C 10.226563 18 8 15.773438 8 13 C 8 10.226563 10.226563 8 13 8 Z" strokeLinecap="round" />
                    </g>
                   </svg>
                </a>
                {/* Facebook Messenger */}
                <a href="#" className="w-7 h-7 relative hover:opacity-80 transition-opacity">
                  <svg id='Facebook_Messenger_24' width='100%' height='100%' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg' xmlnsXlink='http://www.w3.org/1999/xlink'><rect width='24' height='24' stroke='none' fill='#000000' opacity='0'/>
                    <g transform="matrix(0.97 0 0 0.97 12 12)">
                    <path style={{stroke: 'none', strokeWidth: '1', strokeDasharray: 'none', strokeLinecap: 'butt', strokeDashoffset: '0', strokeLinejoin: 'miter', strokeMiterlimit: '4', fill: 'rgb(255,255,255)', fillRule: 'nonzero', opacity: '1'}} transform="translate(-12, -12.31)" d="M 12 2 C 6.486 2 2 6.262 2 11.5 C 2 14.045 3.088 16.488 5 18.272 L 5 22.618 L 9.08 20.578999999999997 C 10.039 20.858 11.02 21 12 21 C 17.514 21 22 16.738 22 11.5 C 22 6.2620000000000005 17.514 2 12 2 z M 13.167 14.417 L 10.25 12.084 L 5 14.417 L 10.833 8.584 L 13.75 10.917 L 19 8.583 L 13.167 14.417 z" strokeLinecap="round" />
                    </g>
                  </svg>
                </a>
                {/* Pinterest */}
                <a href="#" className="w-7 h-7 relative hover:opacity-80 transition-opacity">
                  <svg id='Social_Pinterest_24' width='100%' height='100%' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg' xmlnsXlink='http://www.w3.org/1999/xlink'><rect width='24' height='24' stroke='none' fill='#000000' opacity='0'/>
                    <g transform="matrix(0.93 0 0 0.93 12 12)">
                    <path style={{stroke: 'none', strokeWidth: '1', strokeDasharray: 'none', strokeLinecap: 'butt', strokeDashoffset: '0', strokeLinejoin: 'miter', strokeMiterlimit: '4', fill: 'rgb(255,255,255)', fillRule: 'nonzero', opacity: '1'}} transform="translate(-12, -11.95)" d="M 7.13 22.36 C 7.1510351857662755 22.52196611148564 7.27076558540385 22.65366955108697 7.43 22.689999999999998 L 7.529999999999999 22.689999999999998 C 7.675718151271974 22.687071946449986 7.8105307425402675 22.612176062412047 7.89 22.49 C 8.851814596862974 21.298957379351712 9.59036017788641 19.943827872886693 10.07 18.489999999999995 C 10.17 18.16 10.47 16.97 10.69 16.119999999999997 C 10.707190726588498 16.035646649102897 10.768243860847049 15.966961873062028 10.85 15.939999999999998 C 10.92521472769209 15.900868335857885 11.01478527230791 15.900868335857886 11.09 15.939999999999998 C 11.806258797051482 16.511170458457265 12.693902907930392 16.824663815077194 13.61 16.83 C 17.52 16.83 20.35 13.259999999999998 20.35 8.339999999999998 C 20.35 4.839999999999998 17.41 1.2099999999999982 12.490000000000002 1.2099999999999982 C 7 1.29 3.65 5.23 3.65 9.05 C 3.65 11.4 4.65 13.200000000000001 6.27 13.870000000000001 C 6.453946359783721 13.95520128840008 6.666053640216278 13.95520128840008 6.85 13.870000000000001 C 7.030437995127731 13.775416476644187 7.161552909334785 13.607880752935175 7.21 13.41 C 7.21 13.27 7.41 12.59 7.45 12.41 C 7.56941234999652 12.09334501599071 7.482026816664758 11.735858743269867 7.23 11.51 C 6.71992120162398 10.897230831061384 6.4561353847452745 10.11656740002846 6.49 9.320000000000002 C 6.478081931946322 7.827010556012398 7.0769603056028725 6.394030622237194 8.147696188786918 5.353509508243526 C 9.218432071970962 4.312988394249859 10.667963051971384 3.7553624129192578 12.159999999999997 3.8100000000000005 C 15.09 3.8100000000000005 16.91 5.48 16.91 8.170000000000002 C 16.91 11.670000000000002 15.38 14.3 13.35 14.3 C 12.832363505731 14.314730102989266 12.335936131054204 14.094095714244022 12 13.7 C 11.697227458589225 13.312401051858615 11.593589473373289 12.805315195623498 11.72 12.329999999999998 C 11.850000000000001 11.79 12.020000000000001 11.219999999999999 12.190000000000001 10.679999999999998 C 12.504866284737963 9.81736053645203 12.700015563791851 8.915636281513372 12.77 7.999999999999997 C 12.812510877745098 7.4786592058937424 12.63233766333315 6.96368793625785 12.27408101680334 6.58256384420486 C 11.91582437027353 6.20143975215187 11.412971415953118 5.989787438029934 10.89 6 C 9.45 6 8.33 7.43 8.33 9.31 C 8.327292571235434 9.920251790026578 8.43223316005946 10.526199060978222 8.64 11.100000000000003 C 8.669260687989327 11.194452387714232 8.669260687989327 11.295547612285771 8.64 11.39 L 7.17 17.7 C 6.881885079453548 19.238812482695685 6.868342968191261 20.816468444751912 7.129999999999999 22.360000000000007 Z" strokeLinecap="round" />
                    </g>
                  </svg>
                </a>
                {/* Whatsapp */}
                <a href="#" className="w-7 h-7 relative hover:opacity-80 transition-opacity">
                  <svg id='WhatsApp_24' width='100%' height='100%' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg' xmlnsXlink='http://www.w3.org/1999/xlink'><rect width='24' height='24' stroke='none' fill='#000000' opacity='0'/>
                    <g transform="matrix(0.83 0 0 0.83 12 12)">
                    <path style={{stroke: 'none', strokeWidth: '1', strokeDasharray: 'none', strokeLinecap: 'butt', strokeDashoffset: '0', strokeLinejoin: 'miter', strokeMiterlimit: '4', fill: 'rgb(255,255,255)', fillRule: 'evenodd', opacity: '1'}} transform="translate(-16, -16.05)" d="M 24.503906 7.503906 C 22.246094 5.246094 19.246094 4 16.050781 4 C 9.464844 4 4.101563 9.359375 4.101563 15.945313 C 4.097656 18.050781 4.648438 20.105469 5.695313 21.917969 L 4 28.109375 L 10.335938 26.445313 C 12.078125 27.398438 14.046875 27.898438 16.046875 27.902344 L 16.050781 27.902344 C 22.636719 27.902344 27.996094 22.542969 28 15.953125 C 28 12.761719 26.757813 9.761719 24.503906 7.503906 Z M 16.050781 25.882813 L 16.046875 25.882813 C 14.265625 25.882813 12.515625 25.402344 10.992188 24.5 L 10.628906 24.285156 L 6.867188 25.269531 L 7.871094 21.605469 L 7.636719 21.230469 C 6.640625 19.648438 6.117188 17.820313 6.117188 15.945313 C 6.117188 10.472656 10.574219 6.019531 16.054688 6.019531 C 18.707031 6.019531 21.199219 7.054688 23.074219 8.929688 C 24.949219 10.808594 25.980469 13.300781 25.980469 15.953125 C 25.980469 21.429688 21.523438 25.882813 16.050781 25.882813 Z M 21.496094 18.445313 C 21.199219 18.296875 19.730469 17.574219 19.457031 17.476563 C 19.183594 17.375 18.984375 17.328125 18.785156 17.625 C 18.585938 17.925781 18.015625 18.597656 17.839844 18.796875 C 17.667969 18.992188 17.492188 19.019531 17.195313 18.871094 C 16.894531 18.722656 15.933594 18.40625 14.792969 17.386719 C 13.90625 16.597656 13.304688 15.617188 13.132813 15.320313 C 12.957031 15.019531 13.113281 14.859375 13.261719 14.710938 C 13.398438 14.578125 13.5625 14.363281 13.710938 14.1875 C 13.859375 14.015625 13.910156 13.890625 14.011719 13.691406 C 14.109375 13.492188 14.058594 13.316406 13.984375 13.167969 C 13.910156 13.019531 13.3125 11.546875 13.0625 10.949219 C 12.820313 10.367188 12.574219 10.449219 12.390625 10.4375 C 12.21875 10.429688 12.019531 10.429688 11.820313 10.429688 C 11.621094 10.429688 11.296875 10.503906 11.023438 10.804688 C 10.75 11.101563 9.980469 11.824219 9.980469 13.292969 C 9.980469 14.761719 11.050781 16.183594 11.199219 16.382813 C 11.347656 16.578125 13.304688 19.59375 16.300781 20.886719 C 17.011719 21.195313 17.566406 21.378906 18 21.515625 C 18.714844 21.742188 19.367188 21.710938 19.882813 21.636719 C 20.457031 21.550781 21.648438 20.914063 21.898438 20.214844 C 22.144531 19.519531 22.144531 18.921875 22.070313 18.796875 C 21.996094 18.671875 21.796875 18.597656 21.496094 18.445313 Z" strokeLinecap="round" />
                    </g>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}