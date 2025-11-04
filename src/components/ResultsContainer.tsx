interface Props {
  results: any[];
  currentPage: number;
  totalResults: number | null;
  onPageChange: (page: number) => void;
}

export default function ResultsContainer({ results, currentPage, totalResults, onPageChange }: Props) {
  const totalPages = totalResults ? Math.ceil(totalResults / 10) : 0;

  return (
    <div className=" bg-white rounded-3xl max-w-3xl mx-auto mt-4">
      {results.length === 0 && <p className="text-gray-500">No results yet</p>}

      {results.map((item) => (
        <div key={item.cacheId || item.link} className="border-b p-4">
          <a href={item.link} target="_blank" className="text-blue-600 font-semibold">{item.title}</a>
          <p className="text-sm text-gray-700">{item.snippet}</p>
        </div>
      ))}

 
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-4 py-4">
          <button
            disabled={currentPage === 1}
            onClick={() => onPageChange(currentPage - 1)}
            className={`px-4 py-2 rounded ${currentPage === 1 ? 'bg-gray-200 text-gray-400' : 'bg-blue-500 text-white hover:bg-blue-600'}`}
          >
            Previous
          </button>

          <span className="text-sm text-gray-700">
            Page {currentPage} of {totalPages > 10 ? '10+' : totalPages}
          </span>

          <button
            disabled={currentPage >= totalPages || currentPage >= 10} 
            onClick={() => onPageChange(currentPage + 1)}
            className={`px-4 py-2 rounded ${currentPage >= totalPages ? 'bg-gray-200 text-gray-400' : 'bg-blue-500 text-white hover:bg-blue-600'}`}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
