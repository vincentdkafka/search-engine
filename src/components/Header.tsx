interface HeaderProps {
  onHomeClick?: () => void;
}

export default function Header({ onHomeClick }: HeaderProps) {
  return (
    <header className="bg-white shadow p-4 sticky top-0 z-10">
      <h1
        onClick={onHomeClick}
        className="text-2xl font-bold cursor-pointer select-none hover:text-blue-600 transition"
      >
        Bifrost
      </h1>
    </header>
  );
}
