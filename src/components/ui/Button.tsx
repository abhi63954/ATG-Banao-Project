type ButtonProps = {
  children: React.ReactNode;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: () => void;
};

export default function Button({
  children,
  className = "",
  type = "button",
  disabled = false,
  onClick,
}: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center gap-[10px] h-[44px] px-[28px] py-[12px] rounded-[5px] bg-gradient-to-r from-[#FF9898] to-[#8054FF]
                  text-sm font-medium text-white font-poppins cursor-pointer hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-[#8054FF]/50 ${className}`}
      type={type}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
