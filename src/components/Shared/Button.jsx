const Button = ({ children, variant = "primary", className = "", ...props }) => {
  const baseStyles = "px-6 py-3 rounded-lg font-semibold transition-all duration-300";
  
  const variants = {
    primary: "bg-cafe-red text-white hover:bg-red-700 hover:shadow-lg",
    outline: "border-2 border-cafe-red text-cafe-red hover:bg-cafe-red hover:text-white",
    black: "bg-black text-white hover:bg-gray-900"
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;