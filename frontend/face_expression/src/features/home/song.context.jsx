import { createContext } from "react";
import { useState } from "react";

export const SongContext = createContext()

export const SongContextProvider = ({ children }) => {
    const [ song, setSong ] = useState({
  "url": "https://ik.imagekit.io/8voafsiuj/cohort-2/modify/songs/Gumshudah_6m7n2vjL4.mp3",
  "posterUrl": "https://ik.imagekit.io/8voafsiuj/cohort-2/modify/posters/Gumshudah_BxrFOX-EO.jpeg",
  "title": "Gumshudah",
  "mood": "happy",
    })

    const [ loading, setLoading ] = useState(false)

    return (
        <SongContext.Provider
            value={{loading, setLoading, song, setSong}}
        >
            {children}
        </SongContext.Provider>
    )
}