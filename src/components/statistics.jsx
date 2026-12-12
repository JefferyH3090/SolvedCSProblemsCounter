import DifficultyCard from "./difficultyCard"
import Chart from "./chart"

function Statistics({
    easyCount,
    mediumCount,
    hardCount,
    totalSolved,
    increase,
    decrease
}) {
    return (
        <div className="statisticsSection">
            <div className="statisticsHeading">
                <h2>Statistics</h2>
            </div>

            <div className="statisticsBox">
                <div className="statisticsChart">
                    {totalSolved === 0 ? (
                        <p>No problems solved yet.</p>
                    ) : (
                        <Chart
                            easyCount={easyCount}
                            mediumCount={mediumCount}
                            hardCount={hardCount}
                            totalSolved={totalSolved}
                        />
                    )}
                </div>

                <div className="difficultyCards">
                    <DifficultyCard
                        difficulty="Easy"
                        count={easyCount}
                        color="#4ecba0"
                        onIncrease={() => increase("Easy")}
                        onDecrease={() => decrease("Easy")}
                    />

                    <DifficultyCard
                        difficulty="Medium"
                        count={mediumCount}
                        color="#f5c451"
                        onIncrease={() => increase("Medium")}
                        onDecrease={() => decrease("Medium")}
                    />

                    <DifficultyCard
                        difficulty="Hard"
                        count={hardCount}
                        color="#ef6b72"
                        onIncrease={() => increase("Hard")}
                        onDecrease={() => decrease("Hard")}
                    />
                </div>
            </div>
        </div>
    )
}

export default Statistics