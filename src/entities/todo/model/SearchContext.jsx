import { createContext, useState } from "react";

export const SearchContext = createContext({})

export const SearchProvider = (props) => {
    const {children} = props

    const [searchQery, setSearchQery] = useState('')

    return (
        <SearchContext.Provider value={{searchQery, setSearchQery}}>
            {children}
        </SearchContext.Provider>
    )

}