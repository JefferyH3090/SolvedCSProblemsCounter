import Button from "./button"

function DifficultyCard({ difficulty, count, color, onIncrease, onDecrease }) {
    return (
        <div className={`difficultyCard ${difficulty.toLowerCase()}`}>
            <div className="difficultyLabel">
                <span className="difficultyDot" style={{ backgroundColor: color }} /><span>{difficulty}</span>
            </div>

            <h3>{count}</h3>

            <div className="counter-buttons">
                <Button
                    className="decreaseButton"
                    onClick={onDecrease}
                    text="-"
                    disabled={count === 0}
                />

                <Button
                    className="increaseButton"
                    onClick={onIncrease}
                    text="+"
                />
            </div>
        </div>
    )
}

export default DifficultyCard