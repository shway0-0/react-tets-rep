import styles from './Field.module.scss'

const Field = (props) => {

    const {
      className = '',
      id,
      label,
      type = 'text',
      value,
      error,
      onInput,
      ref
    } = props

    return (
        <div className={`${styles.field} ${className}`}>
          <label
            className={`${styles.field__label}`}
            htmlFor={id}
          >
            {label}
          </label>
          <input
            className={`${styles.field__input} ${error ? `is-invalid` : ''}`}
            id={id}
            placeholder=" "
            autoComplete="off"
            type={type}
            value={value}
            onInput={onInput}
            ref={ref}
          />
          {error &&  (
            <span className={`${styles.field__error}`} title={error}>{error}</span>
          )}
        </div>
    )
}

export default Field