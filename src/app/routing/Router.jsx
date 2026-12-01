import { useEffect, useState } from "react"
import { BASE_URl } from "../../shared/constants"

const getCurrentPath = () => {
    const pathName = window.location.pathname

    return pathName.startsWith(BASE_URl) ? pathName.slice(BASE_URl.length - 1) || '/' : pathName
}

const matchPath = (path, route) => {
    const pathParths = path.split('/')
    const routPaths = route.split('/')

    if (pathParths.length !== routPaths.length){
        return null
    }

    const params = {}

    for (let i = 0; i < routPaths.length; i++){
        if (routPaths[i].startsWith(':')){
            const paramName = routPaths[i].slice(1)

            params[paramName] = pathParths[i]
        } else if (routPaths[i] !== pathParths[i]){
            return null
        }
    }
    return params
}

const useRout = () => {
    const [path, setPath] = useState(getCurrentPath())

    useEffect(() => {
        const onLocationChange = () => {
            setPath(getCurrentPath())
        }

        window.addEventListener('popstate', onLocationChange)

        return () => {
            window.removeEventListener('popstate', onLocationChange)
        }
    }, [])

    return path
}

const Router = (props) => {
    const {
        routes
    } = props

    const path = useRout()
    
    for (const route in routes){
        const params = matchPath(path, route)

        if (params){
            const Page = routes[route]

            return <Page params={params}/>
        }
    }

    const NotFound = routes['*']

    return <NotFound />
}

export default Router