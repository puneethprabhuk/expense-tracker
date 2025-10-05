import React from 'react'
import ArrowDropUpIcon from '@mui/icons-material/ArrowDropUp';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import CurrencyRupeeIcon from '@mui/icons-material/CurrencyRupee';

const SummaryCard = () => {
    return (
        <div className='summary-card'>
            <div className="summary-card-container">
                <div className="balance">
                    <span>Balance</span>
                    <h1><CurrencyRupeeIcon />1000.00</h1>
                </div>
                <div className='income-expense-container'>
                    <div className="income-expense">
                        <div className='income-expense-label'>
                            <div className='income-icon icon'></div>
                            <span>Daily Income</span>
                        </div>
                        <div className='income-expense-label'>
                            <div className='expense-icon icon'></div>
                            <span>Daily Expense</span>
                        </div>
                    </div>
                    <div className="income-expense">
                        <div className='income-expense-data'>+$500.00</div>
                        <div className='income-expense-data'>-$50.00</div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SummaryCard