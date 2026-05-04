import { defineStore } from "pinia"
import { ref, onMounted, reactive } from "vue"
import HorariosAPI from "../api/HorariosAPI"
import { inject } from "vue"

export const useHorariosStore = defineStore('useHorariosStore', ()=>{

    const horarios = ref([])
    const horarioSeleccionado = ref(null)
    const toast = inject('toast')

    onMounted( async() =>{
        await obtenerHorarios()
    })

    const obtenerHorarios = async() =>{
        try {
            const {data} = await HorariosAPI.all()
            horarios.value = data
        } catch (error) {
            toast.open({
                message: error.response.data?.msg || 'Error interno',
                type: 'error'
            })
        }
    }

    const horarioControl = (data) =>{
        horarioSeleccionado.value = data
    }

    const horarioById= async(id) =>{

        try {
            const {data} = await HorariosAPI.findById(id)
            return data
        } catch (error) {
            toast.open({
                message: error.response.data?.message || 'Error al buscar horario',
                type: 'error'
            })
            throw error
        }
    }

    const createHorario = async(data) =>{
        if(data.id){
            delete data.id
        }
        try {
            await HorariosAPI.create(data)
            obtenerHorarios()
            toast.open({
                message: 'Horario creado',
                type: 'success'
            })
        } catch (error) {
            console.log(error)
            toast.open({
                message : error.response.data?.msg ||'Error al crear horario',
                type: 'error'
            })
            throw error
        }
    }

    const deleteHorario = async(id) =>{
        if(!id){
            toast.open({
                message: 'Id obligatorio',
                type: 'error'
            })
            return
        }
        try {
            await HorariosAPI.delete(id)
            toast.open({
                message : 'Horario eliminado',
                type: 'success'
            })
            obtenerHorarios()
        } catch (error) {
            console.log(error)
            toast.open({
                message: error.response.data?.msg || 'Error interno o de relaciones',
                type: 'error'
            })
        }
    }

    const editHorario = async(data) =>{
        if(!data.id){
            toast.open({
                message: 'Ingresa ID válido',
                type: 'error'
            })
            return
        }
        data.id = parseInt(data.id,10)
        const {id, ...horario} = data
        try {
            await HorariosAPI.edit(id,horario)
            obtenerHorarios()
            toast.open({
                message: 'Horario editado',
                type: 'success'
            })
        } catch (error) {
            console.log(error)
            toast.open({
                message : error.response.data?.msg,
                type: 'error'
            })
        }
    }

    return{
        horarios,
        horarioSeleccionado,
        horarioControl,
        horarioById,
        createHorario,
        deleteHorario,
        editHorario
    }
})