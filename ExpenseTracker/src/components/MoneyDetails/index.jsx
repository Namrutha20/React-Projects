import './index.css'
const MoneyDetails = props => {
  const {amountInfo, cardInfo} = props
  const {totalBalance, totalIncome, totalExpenses} = amountInfo
  const {id, testId, imgUrl, text, colorBg, colorBorder, altText} = cardInfo
  const amountText =
    id === 'Balance'
      ? totalBalance
      : id === 'Income'
      ? totalIncome
      : totalExpenses
  const border = `solid 1.5px ${colorBorder}`
  return (
    <li style={{border: border, backgroundColor: colorBg}} className="card">
      <img className="img-style" src={imgUrl} alt={altText} />
      <div>
        <p className="category">{text}</p>
        <p data-testid={testId} className="amt-text">
          RS {`${amountText}`}
        </p>
      </div>
    </li>
  )
}

export default MoneyDetails
