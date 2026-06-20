export function Loader() {
  return (
    <div className="flex items-center gap-1.5 px-1 py-3">
      <div className="h-2 w-2 animate-bounce rounded-full bg-[#C6FF3B] shadow-[0_0_6px_#C6FF3B]" />
      <div className="h-2 w-2 animate-bounce rounded-full bg-[#C6FF3B] shadow-[0_0_6px_#C6FF3B] [animation-delay:150ms]" />
      <div className="h-2 w-2 animate-bounce rounded-full bg-[#C6FF3B] shadow-[0_0_6px_#C6FF3B] [animation-delay:300ms]" />
    </div>
  );
}
