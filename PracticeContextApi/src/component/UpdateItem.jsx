import React, { useContext } from 'react'
import { globalVar } from '../globalContext/ContextFile';

const UpdateItem = () => {
    const {itemPannel,setItemPannel} = useContext(globalVar);
    // console.log("hii",itemPannel);
  return (
    <section className='updateItem' onClick={(e)=>{e.stopPropagation(); setItemPannel(false)}}>
        <article className='updateItemContainer' onClick={(e)=> {e.stopPropagation()}}>
            <div>Update the user info</div>
            <button>User</button>
            
        </article>
    </section>
  )
}

export default UpdateItem