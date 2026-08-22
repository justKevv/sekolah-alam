type LanguageSwitcherProps = {
  language: string;
  active: boolean;
  textColor: string;
  activeTextColor: string;
  svgStrokeColor: string;
  svgStrokeColorActive: string;
  onToggle: () => void;
};

export default function LanguageSwitcher({
  language,
  active,
  textColor,
  activeTextColor,
  svgStrokeColor,
  svgStrokeColorActive,
  onToggle,
}: LanguageSwitcherProps) {
  const strokeColor = active ? svgStrokeColorActive : svgStrokeColor;

  return (
    <button
      type="button"
      className="h-10 inline-flex items-center gap-2 cursor-pointer focus:outline-none transition-colors duration-300"
      onClick={onToggle}
      aria-pressed={language === "EN"}
    >
      <div className="self-stretch h-1 opacity-0 bg-Primary-Jingga-SAI-Jingga-SAI-500 rounded-[20px]" />
      <div className="inline-flex justify-start items-center gap-2">
        <svg
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M7 13.5C10.5899 13.5 13.5 10.5899 13.5 7C13.5 3.41015 10.5899 0.5 7 0.5C3.41015 0.5 0.5 3.41015 0.5 7C0.5 10.5899 3.41015 13.5 7 13.5Z"
            stroke={strokeColor}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M0.5 7H13.5"
            stroke={strokeColor}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9.5 7C9.3772 9.37699 8.50168 11.6533 7 13.5C5.49832 11.6533 4.6228 9.37699 4.5 7C4.6228 4.62301 5.49832 2.34665 7 0.5C8.50168 2.34665 9.3772 4.62301 9.5 7V7Z"
            stroke={strokeColor}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span
          className={`text-base font-normal font-formata leading-normal transition-colors duration-300 ${active ? textColor : activeTextColor}`}
        >
          {language}
        </span>
      </div>
      <div className="w-1 h-1.5 opacity-0 bg-white" />
    </button>
  );
}
