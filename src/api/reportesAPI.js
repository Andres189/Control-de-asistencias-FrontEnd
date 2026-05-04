import api from "./axios"

export default{
    getReportes(fechaInicio,fechaFin){
        return api.get(`/reportes?fechaInicio=${fechaInicio}&fechaFin=${fechaFin}`)
    }
}