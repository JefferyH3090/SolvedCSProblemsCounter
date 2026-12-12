function Chart({ easyCount, mediumCount, hardCount, totalSolved }) {
    const easyPercent = totalSolved > 0 ? (easyCount / totalSolved) * 100 : 0
    const mediumPercent = totalSolved > 0 ? (mediumCount / totalSolved) * 100 : 0
    const hardPercent = totalSolved > 0 ? (hardCount / totalSolved) * 100 : 0

    const background = totalSolved === 0 ? "#333333" : `conic-gradient(
        #4ecba0 0% ${easyPercent}%,
        #f5c451 ${easyPercent}% ${easyPercent + mediumPercent}%,
        #ef6b72 ${easyPercent + mediumPercent}% 100%
    )`

    return (
        <div className="chartContainer">
            <div className="pieChart" style={{ background }} />

            <div className="chartLegend">
                <div className="legendItem">
                    <span className="legendDot easyDot" />
                    <span>Easy {easyPercent.toFixed(0)}%</span>
                </div>

                <div className="legendItem">
                    <span className="legendDot mediumDot" />
                    <span>Medium {mediumPercent.toFixed(0)}%</span>
                </div>

                <div className="legendItem">
                    <span className="legendDot hardDot" />
                    <span>Hard {hardPercent.toFixed(0)}%</span>
                </div>
            </div>
        </div>
    )
}

export default Chart;