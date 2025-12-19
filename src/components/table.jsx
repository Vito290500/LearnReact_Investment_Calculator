import TableBody from "./tableBody"

export default function TableResult({ tableContent, initialInvestment }){
    return<>
        <section id="result">
            <table id="result">
                <thead>
                <tr>
                    <th className="center">Year</th>
                    <th className="center">Investment Value</th>
                    <th className="center">Interest(Year)</th>
                    <th className="center">Total Interest</th>
                    <th className="center">Invested Capital</th>
                </tr>
                </thead>
                <TableBody tableContent={tableContent} initialInvestment={initialInvestment} />
            </table>
        </section>
    </>
}