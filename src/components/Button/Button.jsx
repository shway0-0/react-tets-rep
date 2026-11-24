import './button.scss'

const Button = (props) => {

    const {
        className = '',
        type = 'button',
        children,
        onClick,
        isDisablet
    } = props

    return (
        <button
            className={`button ${className}`}
            type={type}
            disabled={isDisablet}
            onClick={onClick}
        >
            {children}
        </button>
    )
}

export default Button