"use server"

export async function explain(prevState,formData) {
    const code= formData.get("code");
    const language= formData.get("language")
    try {
       const response= await fetch(`${import.meta.env.VITE_API_BASE_URL}/v1/explain-code`,{
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify({code,language

            })
        })
            if(!response.ok){
                return{
                    sucess:false,
                    error:`failed to fetch the results `
                }
            }
            const data= await response.json();
            return{
                sucess:true,
                data
            }

    } catch (error) {
        return{
            sucess:false,
            error:`something went wrong :${error?.message}`
        }
    }
} 