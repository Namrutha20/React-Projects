import {Component} from 'react'
import MoneyDetails from '../MoneyDetails'
import TransactionItem from '../TransactionItem'
import {v4} from 'uuid'
import './index.css'

const transactionTypeOptions = [
  {
    optionId: 'INCOME',
    displayText: 'Income',
  },
  {
    optionId: 'EXPENSES',
    displayText: 'Expenses',
  },
]

const moneyDetailsList = [
  {
    id: 'Balance',
    imgUrl:
      'https://assets.ccbp.in/frontend/react-js/money-manager/balance-image.png',
    altText: 'totalBalance',
    text: 'Your Balance',
    colorBg: '#ecfccb',
    colorBorder: '#84cc16',
    testId: 'balanceAmount',
  },
  {
    id: 'Income',
    imgUrl:
      'https://assets.ccbp.in/frontend/react-js/money-manager/income-image.png',
    altText: 'income',
    text: 'Your Income',
    colorBg: '#cffafe',
    colorBorder: ' #06b6d4',
    testId: 'incomeAmount',
  },
  {
    id: 'Expenses',
    imgUrl:
      'https://assets.ccbp.in/frontend/react-js/money-manager/expenses-image.png ',
    altText: 'expenses',
    text: 'Your Expenses',
    colorBg: ' #ede9fe',
    colorBorder: ' #7c3aed',
    testId: 'expensesAmount',
  },
]

class MoneyManager extends Component {
  state = {
    totalBalance: 0,
    totalIncome: 0,
    totalExpenses: 0,
    transactionList: [],
    title: '',
    amount: '',
    type: 'INCOME',
  }

  onTitleChange = event => {
    this.setState({title: event.target.value})
  }

  onInputChange = event => {
    this.setState({amount: event.target.value})
  }

  onTypeChange = event => {
    this.setState({type: event.target.value})
  }

  onDeleteTransaction = id => {
    console.log(id)
    this.setState(prev => ({
      transactionList: prev.transactionList.filter(
        eachTransaction => eachTransaction.id !== id,
      ),
    }))
  }

  onAddTransaction = event => {
    event.preventDefault()
    const {title, amount, type, totalBalance, totalIncome, totalExpenses} =
      this.state
    if (type === 'INCOME') {
      const amountInt = parseInt(amount)
      const newTransaction = {id: v4(), title, amount, type}
      this.setState(prev => ({
        transactionList: [...prev.transactionList, newTransaction],
        totalIncome: prev.totalIncome + amountInt,
        totalBalance: prev.totalBalance + amountInt,
      }))
    } else {
      const amountInt = parseInt(amount)
      const newTransaction = {id: v4(), title, amount, type}
      this.setState(prev => ({
        transactionList: [...prev.transactionList, newTransaction],
        totalExpenses: prev.totalExpenses + amountInt,
        totalBalance: prev.totalBalance - amountInt,
      }))
    }
  }

  render() {
    const {transactionList, type} = this.state
    return (
      <div className="money-app-bg">
        <div className="name-board">
          <p className="name">Hi, Madesh</p>
          <p className="welcome-text">
            Welcome back to your <span>Money Manager</span>
          </p>
        </div>
        <ul className="money-details-container">
          {moneyDetailsList.map(eachCard => (
            <MoneyDetails
              key={eachCard.id}
              cardInfo={eachCard}
              amountInfo={this.state}
            />
          ))}
        </ul>
        <div className="transactions-container">
          <form onSubmit={this.onAddTransaction} className="transaction-form">
            <h1 className="form-heading">Add Transaction</h1>
            <label htmlFor="title" className="label-title">
              TITLE
            </label>
            <br />
            <input
              id="title"
              onChange={this.onTitleChange}
              className="input-elements"
              placeholder="TITLE"
              type="text"
            />
            <br />
            <br />
            <label htmlFor="amount" className="label-amount">
              AMOUNT
            </label>
            <br />
            <input
              id="amount"
              onChange={this.onInputChange}
              className="input-elements"
              placeholder="AMOUNT"
              type="text"
            />
            <br />
            <br />
            <label className="select-element">TYPE</label>
            <br />
            <select
              value={this.state.type}
              onChange={this.onTypeChange}
              className="input-elements"
            >
              {transactionTypeOptions.map(eachType => (
                <option key={eachType.optionId} value={eachType.optionId}>
                  {eachType.displayText}
                </option>
              ))}
            </select>
            <br />
            <button className="add-btn" type="submit">
              Add
            </button>
          </form>
          <ul className="transaction-history-container">
            <h1>History</h1>
            <li className="column-name">
              <p>Title</p>
              <p>Amount</p>
              <p>Type</p>
            </li>
            {transactionList.map(eachTransaction => (
              <TransactionItem
                onDeleteTransaction={this.onDeleteTransaction}
                transactionInfo={eachTransaction}
                key={eachTransaction.id}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default MoneyManager
