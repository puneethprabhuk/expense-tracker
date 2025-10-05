import React from 'react'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import IconButton from '@mui/joy/IconButton';


const TransactionCard = () => {
    return (
        <div className='transaction-card'>
            <div className="transaction-card-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div className='transaction-icon'>
                        <ShoppingCartIcon />
                    </div>
                    <div style={{ marginRight: '2rem' }}>
                        <span style={{ fontWeight: '500' }}>-$500</span>
                    </div>
                    <div>
                        <span style={{ fontWeight: '500' }}>Grocery</span>
                        <div style={{ fontSize: '12px', color: 'gray' }}>Oct 4, 2025</div>
                    </div>
                </div>
                <div>
                    <IconButton color="primary" variant="soft" style={{ marginRight: '.3rem' }}>
                        <EditIcon />
                    </IconButton>
                    <IconButton color="danger" variant="soft">
                        <DeleteIcon />
                    </IconButton>
                </div>
            </div>
        </div>
    )
}

export default TransactionCard