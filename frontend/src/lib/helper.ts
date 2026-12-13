export function formatDate(date:string | null) {
    if (!date) return "";
    return new Date(date).toLocaleDateString("en-GB", {
        day:"numeric",
        month:"long",
        year:"numeric",
        timeZone:"UTC"
    })
}

// export async function getCookie(params:type) {
    
// }