import React, { useContext } from 'react'
import { globalVar } from '../globalContext/ContextFile';
import UpdateItem from './UpdateItem';
const Update = () => {
    const{updatePannel,setUpdatePannel,itemPannel,setItemPannel} = useContext(globalVar);
    console.log(itemPannel);
    // if(itemPannel){
    //     <UpdateItem/>
    // }
  return (
    <section className='update' onClick={(e)=>{e.stopPropagation(); setUpdatePannel(false)}}>
        <article className='updateContainer' onClick={(e)=> {e.stopPropagation()}}>
            <div>Update the user info</div>
            <button >User</button>
            <div>Update the item information</div>
            <button onClick={()=>{setUpdatePannel(false); setItemPannel(!itemPannel); }}>Item </button>
        </article>
    </section>
  )
}

export default Update