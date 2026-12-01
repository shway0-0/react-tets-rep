import { BASE_URl } from "../../constants"

const RouterLink = (props) => {
    const {
        to,
        children,
        ...rest
    } = props

    const hadleClick = (event) => {
        event.preventDefault()
        window.history.pushState({}, '', to)
        window.dispatchEvent(new PopStateEvent('popstate'))
    }

    return (
        <a href={`${BASE_URl}${to}`} onClick={hadleClick} {...rest}>
            {children}
        </a>
    )

}

export default RouterLink