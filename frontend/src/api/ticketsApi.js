const BASE_URL = "http://localhost:5243/api/tickets";

export async function getTickets(status , urgency){
    const params = new URLSearchParams();
    if(status) params.append("status" , status);
    if(urgency) params.append("urgency", urgency);

    const query = params.toString ? `?${params.toString()}` : "";

    const response = await fetch(`${BASE_URL}${query}`);

    if(!response.ok)
    {
        throw new Error("faild to load Tickets");
    }

    return await response.json;
}

export async function createTicket(newTicket) {
    const response = await fetch(BASE_URL, {
        method : "POST",
        headers : {
            "Content-Type" : "application/json"
        },
        body : JSON.stringify(newTicket)
    });

    if(!response.ok)
    {
        throw new Error("faild to Create");
    }

    return await response.json();
    
}



export async function updateTicket(id , status) {
    const response = await fetch(`${BASE_URL}/${id}/status`, {
        method : "PUT",
        headers : {
            "Content-Type" : "application/json"
        },
        body : JSON.stringify(status)
    });

    if(!response.ok)
    {
        throw new Error("faild to Update");
    }

    return await response.json();
    
}


export async function deleteTicket(id) {
    const response = await fetch(`${BASE_URL}/${id}`, {
        method : "DELETE"
    });

    if(!response.ok)
    {
        throw new Error("faild to Delete");
    }

    
}
