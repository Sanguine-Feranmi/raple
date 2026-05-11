const iconMap = {
  google:   <span className="font-bold text-[#4285F4] text-base">G</span>,
  apple:    <span className="text-base">🍎</span>,
  facebook: <span className="font-bold text-[#1877F2] text-base">f</span>,
};

export default function SocialButton({ label, icon, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="border border-gray-200 rounded-lg py-2.5 text-sm font-medium text-gray-700 flex items-center justify-center gap-2 hover:bg-gray-50 active:bg-gray-100 transition-colors cursor-pointer w-full"
    >
      {iconMap[icon]}
      {label}
    </button>
  );
}
