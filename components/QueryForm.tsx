import React from 'react';

interface QueryFormProps {
  query: string;
  setQuery: (query: string) => void;
  handleSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
  isLoading: boolean;
  isLocationReady: boolean;
}

export const QueryForm: React.FC<QueryFormProps> = ({ query, setQuery, handleSubmit, isLoading, isLocationReady }) => {
  const isDisabled = isLoading || !isLocationReady;
  
  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-3">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={isLocationReady ? "Ask a location-based question..." : "Waiting for location..."}
        className="flex-grow p-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:outline-none transition-shadow duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        disabled={isDisabled}
      />
      <button
        type="submit"
        className="p-3 bg-cyan-600 text-white rounded-lg hover:bg-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-gray-900 disabled:bg-gray-600 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center w-12 h-12 flex-shrink-0"
        disabled={isDisabled}
      >
        {isLoading ? (
          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        )}
      </button>
    </form>
  );
};
