function Button({ onClick, text, disabled, className }) {
    return (
        <button
            className={className}
            onClick={onClick}
            disabled={disabled}
        >
            {text}
        </button>
    )
}

export default Button