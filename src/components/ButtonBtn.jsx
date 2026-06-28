import './ButtonBtn.css'

const ButtonBtn = ({ text, onClick, type = "button" ,disabled}) => {
    return (
        <>
            <button
                type={type}
                onClick={onClick}
                className="custom-btn"
                disabled={disabled}
            >
                {text}
            </button>
        </>
    )
}
export default ButtonBtn;