import React from 'react';
import type { GroundingChunk } from '../types';

interface ResponseDisplayProps {
  response: string | null;
  sources: GroundingChunk[];
  isLoading: boolean;
  error: string | null;
}

const LoadingSkeleton: React.FC = () => (
  <div className="space-y-4 animate-pulse">
    <div className="h-6 bg-gray-700 rounded w-3/4"></div>
    <div className="h-4 bg-gray-700 rounded w-full"></div>
    <div className="h-4 bg-gray-700 rounded w-5/6"></div>
    <div className="pt-4 mt-6 border-t border-gray-600">
        <div className="h-5 bg-gray-600 rounded w-1/3 mb-3"></div>
        <div className="h-8 bg-gray-700 rounded w-1/2"></div>
    </div>
  </div>
);

const ErrorMessage: React.FC<{ message: string }> = ({ message }) => (
  <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg" role="alert">
    <strong className="font-bold">Error: </strong>
    <span className="block sm:inline">{message}</span>
  </div>
);

const SourceLink: React.FC<{ source: GroundingChunk }> = ({ source }) => (
    <a
      href={source.maps.uri}
      target="_blank"
      rel="noopener noreferrer"
      className="block bg-gray-700/50 hover:bg-gray-700 p-3 rounded-lg transition-colors duration-200"
    >
      <div className="font-semibold text-cyan-400 flex items-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z" clipRule="evenodd" />
        </svg>
        {source.maps.title}
      </div>
       {source.maps.placeAnswerSources?.reviewSnippets?.[0] && (
         <p className="text-sm text-gray-400 mt-1 pl-7 italic">
           "{source.maps.placeAnswerSources.reviewSnippets[0].text}"
         </p>
       )}
    </a>
);


export const ResponseDisplay: React.FC<ResponseDisplayProps> = ({ response, sources, isLoading, error }) => {
  if (isLoading) {
    return <LoadingSkeleton />;
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }

  if (!response) {
    return null;
  }

  // A simple markdown-like renderer for newlines
  const formattedResponse = response.split('\n').map((line, index) => (
    <p key={index} className="mb-2">{line || <br />}</p>
  ));

  return (
    <div className="text-gray-200 prose prose-invert max-w-none prose-p:text-gray-200">
      <div className="whitespace-pre-wrap">{formattedResponse}</div>
      {sources.length > 0 && (
        <div className="mt-8 pt-6 border-t border-gray-600/50">
          <h3 className="text-lg font-semibold text-gray-300 mb-4">Sources from Google Maps</h3>
          <div className="space-y-3">
            {sources.map((source, index) => (
              <SourceLink key={index} source={source} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
