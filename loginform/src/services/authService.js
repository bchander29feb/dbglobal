
export const loginUser  = async (payload) => {

    const response =  await fetch('https://api.example.com/login', {
        method : 'POST',
        headers : {
            "Content-Type" : 'appliation/json'
        },
        body : JSON.stringify(payload)
    })


     return response.json()

}