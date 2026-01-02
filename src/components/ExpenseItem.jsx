import React from 'react'

function ExpenseItem({item, onDelete}) {
    return (
        <div className="list">
            <p className="desc">{item.title}</p>
            <p className="price">{item.amount}Rs</p>
            <div className="closeDiv" onClick={() => onDelete(item.id)}>
                <i className="fa-solid fa-xmark close-icon"></i>
            </div>
        </div>
    )
}

export default ExpenseItem