import { formatter } from "../util/investment";

export default function TableBody({ tableContent, initialInvestment }) {

  let investedCapital = Number(initialInvestment)

  return (
    <tbody>
      {tableContent.map((row, index) => (
        <tr key={index}>
          <td>{row.year}</td>
          <td>{formatter.format(row.valueEndOfYear)}</td>
          <td>{formatter.format(row.interest)}</td>
          <td>{formatter.format(row.valueEndOfYear - (investedCapital + row.annualInvestment))}</td>
          <td>{formatter.format(investedCapital += row.annualInvestment)}</td>
        </tr>
      ))}
    </tbody>
  );
}