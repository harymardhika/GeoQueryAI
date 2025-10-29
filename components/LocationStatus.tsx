import React from 'react';

interface LocationStatusProps {
  isGettingLocation: boolean;
  location: { latitude: number; longitude: number } | null;
  locationError: string | null;
}

export const LocationStatus: React.FC<LocationStatusProps> = ({ isGettingLocation, location, locationError }) => {
  let statusContent;
  let bgColor;
  let textColor;
  let icon;

  if (isGettingLocation) {
    statusContent = "Getting your location...";
    bgColor = "bg-blue-900/50";
    textColor = "text-blue-300";
    icon = <div className="w-3 h-3 border-2 border-blue-300 border-t-transparent rounded-full animate-spin mr-2"></div>;
  } else if (locationError) {
    statusContent = locationError;
    bgColor = "bg-red-900/50";
    textColor = "text-red-300";
    icon = <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" /></svg>;
  } else if (location) {
    statusContent = `Location acquired: Lat ${location.latitude.toFixed(4)}, Lon ${location.longitude.toFixed(4)}`;
    bgColor = "bg-green-900/50";
    textColor = "text-green-300";
    icon = <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>;
  } else {
    return null;
  }
  
  return (
    <div className={`text-sm p-3 rounded-lg mb-4 flex items-center justify-center ${bgColor} ${textColor}`}>
      {icon}
      <span className='font-mono'>{statusContent}</span>
    </div>
  );
};
