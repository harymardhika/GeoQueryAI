import React from 'react';

export const WelcomeMessage: React.FC = () => {
  return (
    <div className="text-center m-auto text-gray-400">
      <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-cyan-500 mx-auto mb-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
      </svg>
      <h2 className="text-2xl font-bold text-gray-200">Welcome to GeoQuery AI</h2>
      <p className="mt-2 max-w-xl mx-auto">
        Ask me anything about your surroundings. I use Google Maps to give you the most accurate, up-to-date, and location-aware answers.
      </p>
      <div className="mt-6 text-sm text-gray-500">
        <p className="font-semibold mb-2">Example questions:</p>
        <ul className="space-y-1">
          <li>"What are some good coffee shops nearby?"</li>
          <li>"Find a highly-rated park with a playground for kids."</li>
          <li>"Are there any Italian restaurants open now?"</li>
        </ul>
      </div>
    </div>
  );
};
