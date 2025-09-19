import { useActionState,useState } from "react";
import { explain } from "../../actions";
import CodeExplanation from "../CodeExplanation";
import Error from "../Error";
import React from "react"
const CodeExplainForm = () => {
  const [formState, formAction, isPending] = useActionState(explain, null);
  const[copied,Setcopied]= useState(false)
  const handlecopy=async ()=>{
 try {
  await navigator.clipboard.writeText(code)
  Setcopied(true)
  setTimeout(() => {
    Setcopied(false)
  }, 2000);
 } catch (error) {
  
 }
  }
  return (
    <div className="w-full bg-white p-6 rounded-2xl shadow-lg">
      <form action={formAction}>
        <label className="block mb-2 font-semibold">Language:</label>
        <select
          name="language"
          className="border rounded-lg p-2 w-[400px] mb-4 bg-transparent"
        >
          <option value="javascript">JavaScript</option>
          <option value="python">Python</option>
          <option value="java">Java</option>
        </select>

        <label className="block mb-2 font-semibold">Your Code:</label>
        <textarea
          name="code"
          required
          placeholder="Paste your code here..."
          className="border rounded-lg w-[500px] p-3 font-mono text-sm bg-transparent min-h-[150px]"
        />
<br />
<button onClick={handlecopy}

className= "bg-teal-500 rounded-xl botoom-2 text-sm shadow-xl px-3 py-2"
>{copied?"copied":"copy"}</button>



        <button
          type="submit"
          disabled={isPending}
          className="mt-4 px-6 py-2 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition disabled:opacity-50"
        >
          {isPending ? "Explaining..." : "Explain Code"}
        </button>
      </form>
      {isPending ? (
        <p className="bg-gray-300 my-3 w-64 p-2 rounded-sm">Thinking...</p>
      ) : formState?.sucess ? (
       <CodeExplanation explanation={formState?.data.explanation} />
      ) : (
        formState?.sucess === false && (
         <Error error={formState?.error} />
        )
      )}
    </div>
  );
};

export default CodeExplainForm;