import React, { useState, useEffect, useCallback } from 'react';
import { getGroundedResponse } from './services/geminiService';
import type { GroundingChunk } from './types';
import { QueryForm } from './components/QueryForm';
import { ResponseDisplay } from './components/ResponseDisplay';
import { LocationStatus } from './components/LocationStatus';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { WelcomeMessage } from './components/WelcomeMessage';

type Location = {
  latitude: number;
  longitude: number;
};

const App: React.FC = () => {
  const [query, setQuery] = useState<string>('');
  const [response, setResponse] = useState<string | null>(null);
  const [sources, setSources] = useState<GroundingChunk[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [location, setLocation] = useState<Location | null>(null);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [isGettingLocation, setIsGettingLocation] = useState<boolean>(true);

  useEffect(() => {
    setIsGettingLocation(true);
    setLocationError(null);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
        setIsGettingLocation(false);
      },
      (err: GeolocationPositionError) => {
        console.error('Geolocation error:', err);
        let message;
        switch (err.code) {
          case err.PERMISSION_DENIED:
            message = "Location permission denied. Please enable it in your browser settings to use this app.";
            break;
          case err.POSITION_UNAVAILABLE:
            message = "Your location could not be determined. Please check your network connection and try again.";
            break;
          case err.TIMEOUT:
            message = "Getting your location timed out. Please try refreshing the page.";
            break;
          default:
            message = `An unexpected error occurred while fetching your location: ${err.message}`;
            break;
        }
        setLocationError(message);
        setIsGettingLocation(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  }, []);

  const handleSubmit = useCallback(async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!query.trim() || isLoading) return;

    if (!location) {
      setError('Could not get your location. Please ensure location services are enabled and try again.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setResponse(null);
    setSources([]);

    try {
      const result = await getGroundedResponse(query, location);
      const responseText = result.text;
      const groundingMetadata = result.candidates?.[0]?.groundingMetadata;

      if (responseText) {
        setResponse(responseText);
      } else {
         setError("Received an empty response from the AI. Please try a different query.");
      }

      if (groundingMetadata?.groundingChunks) {
        setSources(groundingMetadata.groundingChunks);
      }
      
    } catch (err: any) {
      console.error('Gemini API error:', err);
      setError(`An error occurred: ${err.message || 'Please try again.'}`);
    } finally {
      setIsLoading(false);
    }
  }, [query, isLoading, location]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col font-sans">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-6 w-full max-w-4xl flex flex-col">
        <LocationStatus isGettingLocation={isGettingLocation} location={location} locationError={locationError} />
        
        <div className="bg-gray-800 shadow-2xl rounded-lg p-6 md:p-8 flex-grow flex flex-col">
          {response || isLoading || error ? (
            <ResponseDisplay
              response={response}
              sources={sources}
              isLoading={isLoading}
              error={error}
            />
          ) : (
            <WelcomeMessage />
          )}
        </div>
      </main>
      <div className="sticky bottom-0 left-0 right-0 bg-gray-900/80 backdrop-blur-sm p-4 border-t border-gray-700">
          <div className="container mx-auto max-w-4xl">
              <QueryForm
                query={query}
                setQuery={setQuery}
                handleSubmit={handleSubmit}
                isLoading={isLoading}
                isLocationReady={!!location}
              />
          </div>
      </div>
      <Footer />
    </div>
  );
};

export default App;