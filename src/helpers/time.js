

export function formatTime(time){

    const now = new Date(time)

    const hours = now.getUTCHours().toString().padStart(2, '0')
    const minutes = now.getUTCMinutes().toString().padStart(2, '0')

    const formattedTime = `${hours}:${minutes}`
    return formattedTime
}