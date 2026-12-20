import { useEffect, useState } from 'react'

function useMediaQuery(query) {
    const [isBelow, setIsBelow] = useState(true);

    useEffect(() => {
        const mediaQueri = window.matchMedia(query);
        const handleChange = () => {
            setIsBelow(mediaQueri.matches);
        }

        handleChange();
        mediaQueri.addEventListener('change', handleChange);

        return () => {
            mediaQueri.removeEventListener('change', handleChange);
        }
    }, [query])
    return isBelow
}
export default useMediaQuery;