import { useState, useEffect } from 'react';
import SplashScreen from './SplashScreenView';
import HomeScreen from './HomeScreen';

export default function App() {
    const [isShowSplash, setIsShowSplash] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsShowSplash(false);
        }, 3000); 

        // Nettoyage : indispensable pour éviter des bugs si le composant s'arrête
        return () => clearTimeout(timer);
    }, []); // Le tableau vide [] assure que le timer ne se lance qu'une seule fois

    return (
        <>
            {isShowSplash ? <SplashScreen /> : <HomeScreen />}
        </>
    );
}
