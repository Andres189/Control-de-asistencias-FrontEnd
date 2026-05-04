import {defineStore} from 'pinia'
import { ref, onMounted, inject } from 'vue'
import ClasesAPI from '../api/ClasesAPI'

export const useClasesStore = defineStore('useClasesStore',()=>{

    const clases = ref([])
    const toast = inject('toast')
    const claseSeleccionada = ref(null)

    onMounted(async() =>{
        await obtenerClases()
    })

    const obtenerClases = async() =>{
        try {
            const {data} = await ClasesAPI.all()
            clases.value = data
        } catch (error) {
            console.log(error)
            toast.open({
                message: error.response.data?.msg || 'Error interno',
                type: 'error'
            })
        }
    }

    const agregarClase = async(clase)=>{
        if(!clase){
            toast.open({
                message: 'Error: Clase no proporcionada',
                type: 'error'
            })
            return
        }
        try {
            await ClasesAPI.create(clase)
            toast.open({
                message: 'Clase agregada correctamente',
                type: 'success'
            })
            obtenerClases()
            claseSeleccionada.value = null
        } catch (error) {
            console.log(error)
            toast.open({
                message: error.response.data?.msg || 'Error interno',
                type: 'error'
            })
        }
    }

    const editarClase = async(id, clase) => {
        if(!id || !clase){
            toast.open({
                message: 'Error: ID o clase no proporcionados',
                type: 'error'
            })
            return
        }

        const original = claseSeleccionada.value
        if(original && JSON.stringify(clase) === JSON.stringify({
            dia_semana: original.dia_semana,
            profesor_id: original.profesor.id,
            materia_id: original.materia.id,
            horario_id: original.horario.id,
            salon_id: original.salon.id
        })) {
            toast.open({
                message: 'No se detectaron cambios',
                type: 'info'
            })
            return
        }

        try {
            await ClasesAPI.edit(id,clase)
            toast.open({
                message: 'Clase editada correctamente',
                type: 'success'
            })
            obtenerClases()
            claseSeleccionada.value = null
        } catch (error) {
            console.log(error)
            toast.open({
                message: error.response.data?.msg || 'Error interno',
                type: 'error'
            })
        }
    }

    const eliminarClase = async(id) =>{
        if(!id){
            toast.open({
                message: 'Error: ID no proporcionado',
                type: 'error'
            })
            return
        }
        try {
            await ClasesAPI.delete(id)
            toast.open({
                message: 'Clase eliminado correctamente',
                type: 'success'
            })
            obtenerClases()
            claseSeleccionada.value = null
        } catch (error) {
            console.log(error)
            toast.open({
                message: error.response.data?.msg || 'Error interno',
                type: 'error'
            })
        }
    }

    return{
        clases,
        claseSeleccionada,
        agregarClase,
        editarClase,
        eliminarClase
    }
})