import { useState } from "react"

const Vt = ({list,height, itemsHeight}) => {

    const visibleItems =  Math.floor(height / itemsHeight)
    const [indecies, setIndices] = useState([0, visibleItems]);
    const visibleList =  list.slice(indecies[0], indecies[1] )
  
    const handleScrollTop  = (event) => {
        const {scrollTop } = event.target;
        const newIndices = Math.floor(scrollTop / itemsHeight);
        const newEndIndices = newIndices + visibleItems

        setIndices([newIndices, newEndIndices])
    }

 
    return (
        <>
           <div
           
           style={{
            height : height,
            overflowY: 'auto',
            background : 'yellow',
            color : '#000'
            }}
            onScroll={handleScrollTop}
            >

           
                <div style={{height : list.length * itemsHeight}}>
                <div style={{
                    transform: `translateY(${indecies[0] * itemsHeight}px)`
                }} >
                {visibleList.map((items, index) => {
                return <div style={{height : itemsHeight, background: 'yellow',
                        borderBottom : '1px solid #000'

                }} key={index}> {items} </div>
                })}
                </div>

             </div>


           </div>
        </>
    )

}

export default  Vt