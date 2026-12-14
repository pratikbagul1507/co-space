import { Suspense, lazy, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CityPopup from '../components/city/CityPopup.jsx';
import { virtualOfficePath } from '../virtual/virtualPaths.js';
import Hero from './Hero.jsx';
import HowItWorks from './HowItWorks.jsx';
import TopCities from './TopCities.jsx';
import cityIndex from '../data/cityIndex.json';
import { spaceOptions } from './homedata.js';

const BelowFold = lazy(() => import('./BelowFold.jsx'));

const defaultCity = cityIndex.find((city) => city.name === 'Pune') || cityIndex[0];

/**
 * Homepage. Above the fold (hero, how it works, top cities) is bundled with the page; everything below
 * is a separate chunk. The hero search and the lead form share the selected city and space type.
 */
const Homepage = () => {
  const [city, setCity] = useState(defaultCity);
  const [spaceType, setSpaceType] = useState(spaceOptions[0]);

  // Clicking a city card opens a popup to choose Coworking or Virtual Office before leaving the page.
  const [popupCity, setPopupCity] = useState(null);
  const navigate = useNavigate();

  const openCityPopup = (event, picked) => {
    // Ctrl/Cmd/Shift click keeps the normal link behaviour (open in a new tab or window).
    if (event?.ctrlKey || event?.metaKey || event?.shiftKey) return;
    event?.preventDefault();
    setPopupCity(picked);
  };

  const selectSpace = (option, picked) => {
    setPopupCity(null);
    navigate(option === 'Coworking Spaces' ? `/coworking/${picked.slug}` : virtualOfficePath(picked.name));
  };

  return (
    <div className="flex w-full flex-col bg-[#f8fafc] font-sans antialiased">
      <Hero city={city} onCityChange={setCity} spaceType={spaceType} onSpaceTypeChange={setSpaceType} onCitySelect={openCityPopup} />
      <HowItWorks />
      <TopCities onCitySelect={openCityPopup} />
      <Suspense fallback={<div className="min-h-screen" aria-hidden="true" />}>
        <BelowFold />
      </Suspense>
      <CityPopup activeCity={popupCity} onClose={() => setPopupCity(null)} onSelectSpace={selectSpace} />
    </div>
  );
};

export default Homepage;
