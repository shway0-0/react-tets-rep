import styles from './Button.module.scss'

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
            className={`${styles.button} ${className}`}
            type={type}
            disabled={isDisablet}
            onClick={onClick}
        >
            {children}
        </button>
    )
}

export default Button