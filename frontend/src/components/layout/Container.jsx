export default function Container({ children, className = "" }) {
  return (
    <div
      className={`
        w-full
        max-w-[1600px]
        mx-auto
        px-4
        sm:px-5
        md:px-6
        lg:px-8
        ${className}
      `}
    >
      {children}
    </div>
  );
}
