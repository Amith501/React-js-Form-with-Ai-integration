import React from 'react'

const Error = ({error}) => {
  return (
    <div className= "text-red-700 mt-3">
        <p>{error}</p>
    </div>
  )
}

export default Error