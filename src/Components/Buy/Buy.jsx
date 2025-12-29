import React, { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

const Buy = () => {
    const data = useSelector(state => state.buy.value)
    const navi = useNavigate()
    
    const total = data.map((item)=>{
        return item.price + "+"
    })
    total.shift(2)
    const mainTotal = eval(total)

    useEffect(()=>{
        if (data == null) {
            navi('/cart')
        }
    },[data])

  return (
    <section>
        <div className="container">
            <div className="head">
                {
                    data?.map((item)=>(
                        <div key={item.productId} className="thing text-3xl text-brandColor font-bold flex gap-10">
                            <h2>{item.productName}</h2> <span>[{item.num}]</span>
                        </div>
                    ))
                }
                <h2>
                    <h3>Total Price</h3>
                    <h3>{mainTotal}</h3>
                </h2>
            </div>
        </div>
    </section>
  )
}

export default Buy