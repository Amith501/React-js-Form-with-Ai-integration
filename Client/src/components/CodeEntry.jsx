import React from 'react'
  import CodeExplainForm from "./forms/CodeExplainForm"

import Header from "./Header"          

const CodeEntry = () => {
  return (
    <div className=" flex flex-col items-center mx-auto p-6 min-h-[200px]">
      <Header />
<CodeExplainForm />
    </div>
  )
}

export default CodeEntry
