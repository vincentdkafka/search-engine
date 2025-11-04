interface Props {
  query: string;
  setQuery: (v: string) => void;
  onSearch: () => void;
}

export default function SearchBox({ query, setQuery, onSearch }: Props) {
  return (
    <form
      className="flex max-w-2xl mx-auto mt-4 gap-2"
      onSubmit={(e) => { e.preventDefault(); onSearch(); }}
    >
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="flex-1 p-2 border rounded"
        placeholder="Search Google"
      />
      
      <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">Search</button>
    </form>
  );
}
