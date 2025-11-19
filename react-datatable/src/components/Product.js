import React from 'react'
import DataTable from 'react-data-table-component'

const Product = () => {
    const columns=[
        {
            name:"id",
        selector:row=>row.id,
        sortable:true
        },
        {
            name:"name",
        selector:row=>row.name,
        sortable:true
        },
        {
            name:"qty",
        selector:row=>row.qty,
        sortable:true
        },
        {
            name:"price",
        selector:row=>row.price,
        sortable:true
        }
    ]

    const data=[
        {
            "id":1,
            "name":"ABC",
            "qty":12,
            "price":12345
        },
        {
            "id":2,
            "name":"DEF",
            "qty":11,
            "price":54321
        },
        {
            "id":3,
            "name":"GHI",
            "qty":10,
            "price":32154
        },
        {
            "id":4,
            "name":"JKL",
            "qty":9,
            "price":45321
        }
    ]

  return (
    <div className='container'>
      <div className='card'>
        <div className='card-header'>
            <h1>Product List</h1>
        </div>
        <div className='card-body'>
            <DataTable
            columns={columns}
            data={data}
            // sorting={true}
            selectableRows
            pagination
            paginationPerPage={2}
            />

        </div>
      </div>
    </div>
  )
}

export default Product
