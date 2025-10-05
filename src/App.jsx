import React from 'react'
import SummaryCard from './components/SummaryCard'
import Filters from './components/Filters'
import AddTransaction from './components/AddTransaction'
import TransactionCard from './components/TransactionCard'
import Button from '@mui/joy/Button';
import AllTransactions from './components/AllTransactions'

const App = () => {
  return (
    <div className='expense-tracker'>
      <div className="container">
        <Filters />
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'center' }}>
          <SummaryCard />
          <AddTransaction />
        </div>
        <div>
        </div>
        <TransactionCard />
        <TransactionCard />
        <TransactionCard />
        <TransactionCard />
        <TransactionCard />
        <TransactionCard />
        <TransactionCard />
        <AllTransactions />
      </div>
    </div>
  )
}

export default App