import { defineStore } from 'pinia'
import { ref,onMounted, inject } from 'vue'
import HistoricoAPI from '../api/HistoricoAPI'

export const useHistoricoStore = defineStore('historicoStore',()=>{

    const historicos= ref([])
    const toast = inject('toast')

    onMounted(async()=>{
        await obtenerHistorico()
    })

    const obtenerHistorico = async() =>{
        try {
            const {data} = await HistoricoAPI.all()
            historicos.value = data
        } catch (error) {
            console.log(error)
            toast.open({
                message : error.response.data?.msg || 'Error al obtener historico'
            })
        }
    }

    const filtrarHistorico = async(fecha,entrada,salida) =>{
        try {
            
            const {data} = await HistoricoAPI.filtro(fecha,entrada,salida)
            if(data.length===0){
                toast.open({
                    message: 'No se encontraron registros',
                    type: 'error'
                })
                return
            }
            console.log(data)
            historicos.value = data
        } catch (error) {
            console.log(error)
            toast.open({
                message : error.response.data?.msg || 'Error al obtener historico',
                type: 'error'
            })
        }
    }

    const archivarRegistros = async()=>{
        try {
            await HistoricoAPI.archivar()
        } catch (error) {
            console.log(error)
            toast.open({
                message: error.response.data?.msg || 'Error del servidor',
                type: 'error'
            })
        }
    }

    return{
        historicos,
        obtenerHistorico,
        filtrarHistorico,
        archivarRegistros
    }
})