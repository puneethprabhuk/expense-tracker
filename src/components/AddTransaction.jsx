import React from 'react'
import Input from '@mui/joy/Input';
import Select from '@mui/joy/Select';
import Option from '@mui/joy/Option';
import Button from '@mui/joy/Button';




const AddTransaction = () => {
    return (
        <div className='add-transactions'>
            <form>
                <div className="form-field">
                    <label htmlFor="">Amount</label>
                    <Input placeholder="Type in here…" variant="soft" />
                </div>
                <div className='multi-form-field'>
                    <div className="form-field">
                        <label htmlFor="">Type</label>
                        <Select defaultValue="Income" variant="soft">
                            <Option value="Income">Income</Option>
                            <Option value="Expense">Expense</Option>
                        </Select>
                    </div>
                    <div className="form-field">
                        <label htmlFor="">Category</label>
                        <Select defaultValue="Grocery" variant="soft">
                            <Option value="Food">Food</Option>
                            <Option value="Grocery">Grocery</Option>
                            <Option value="Rent">Rent</Option>
                            <Option value="Loan/EMI">Loan/EMI</Option>
                            <Option value="Debt/Repay">Debt/Repay</Option>
                            <Option value="Fuel">Fuel</Option>
                            <Option value="Health Insurance">Health Insurance</Option>
                            <Option value="Life Insurance">Life Insurance</Option>
                            <Option value="Others">Others</Option>
                        </Select>
                    </div>
                </div>
                <div className="form-field">
                    <label htmlFor="">Note</label>
                    <Input placeholder="Type in here…" variant="soft" />
                </div>
                <div className='button-container'>
                    <Button variant="plain">
                        Clear
                    </Button>
                    <Button variant="soft" style={{ marginLeft: '.6rem' }}>
                        Add
                    </Button>
                </div>

            </form>
        </div>
    )
}

export default AddTransaction