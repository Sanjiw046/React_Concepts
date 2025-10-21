import React from 'react'

const Counter2 = ({data}) => {
  console.log(data);

  return (
    <div>Counter2</div>
  )
}

export default React.memo(Counter2);