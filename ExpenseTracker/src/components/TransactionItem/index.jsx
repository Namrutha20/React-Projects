import './index.css'
const TransactionItem = props => {
  const {transactionInfo, onDeleteTransaction} = props
  const {title, amount, type, id} = transactionInfo
  console.log(id)
  const onDelete = () => {
    onDeleteTransaction(id)
  }
  return (
    <li className="transaction-item-container">
      <p>{title}</p>
      <p>{amount}</p>
      <p>{type}</p>
      <img
        onClick={onDelete}
        data-testid="delete"
        className="del"
        src="https://assets.ccbp.in/frontend/react-js/money-manager/delete.png"
        alt="delete"
      />
    </li>
  )
}

export default TransactionItem
