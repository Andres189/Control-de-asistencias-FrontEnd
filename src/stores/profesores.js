import { ref,onMounted, inject } from 'vue'
import { defineStore } from 'pinia'
import ProfesoresAPI from '../api/ProfesoresAPI'

export const useProfesoresStore = defineStore('profesores', () =>{

    const profesores = ref([])
    const profesorSeleccionado = ref(null)
    const toast = inject('toast')

    onMounted(async () =>{
        try {
            await obtenerProfesores()
        } catch (error) {
            console.log(error)
        }
    })

    const obtenerProfesores = async() =>{
        const { data } = await ProfesoresAPI.all()
        profesores.value = data
    }

    const profesorControl = (data) =>{
        profesorSeleccionado.value = data
    }

    const profesorById = async(id) =>{
        try {
            const { data } = await ProfesoresAPI.profesorById(id)
            return data
        } catch (error) {
            throw error
        }
    }

    const createProfesor = async(data) =>{
        try {
            data.id = parseInt(data.id,10)
            await ProfesoresAPI.create(data)
            await obtenerProfesores()

            toast.open({
                message: 'Profesor creado',
                type: 'success'
            })

        } catch (error) {
            console.log(error)
            toast.open({
                message: error.response.data?.msg || 'Error al crear profesor',
                type: 'error'
            })
            throw error  
        }
    }

    const deleteProfesor = async(id) =>{
        try {
            await ProfesoresAPI.delete(id)
            await obtenerProfesores()

            toast.open({
                message: 'Profesor eliminado',
                type: 'success'
            })
        } catch (error) {
            console.log(error)
            toast.open({
                message: error.response.data?.msg || 'Error al eliminar profesor',
                type: 'error'
            })
            throw error
        }
    }

    const editarProfesor = async(data) =>{
        if(!data.id){
            toast.open({
                message: 'Ingresa ID válido',
                type: 'error'
            })
            return
        }
        try {
            data.id = parseInt(data.id,10)
            const{ id, ...profesor  } = data
            await ProfesoresAPI.edit(id,profesor)
            await obtenerProfesores()

            toast.open({
                message: 'Profesor editado',
                type: 'success'
            })

        } catch (error) {
            console.log(error)
            toast.open({
                message: error.response.data?.msg || 'Error al editar profesor',
                type: 'error'
            })
            throw error
        }
    }


    return{
        profesores,
        profesorSeleccionado,
        profesorControl,
        profesorById,
        createProfesor,
        deleteProfesor,
        editarProfesor
    }
})