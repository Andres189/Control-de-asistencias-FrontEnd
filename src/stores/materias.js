import { defineStore } from "pinia"
import { ref, onMounted, inject } from "vue"
import MateriasAPI from "../api/MateriasAPI"

export const useMateriasStore = defineStore('materias', () =>{

    const toast = inject('toast')
    const materiaSeleccionada = ref(null)
    const materias = ref([])

    onMounted(async() =>{
        await obtenerMaterias()
    })

    const obtenerMaterias = async() =>{
        try {
            const { data } = await MateriasAPI.all()
            materias.value = data
        } catch (error) {
            console.log(error)
            toast.open({
                message: 'Error al obtener materias',
                type: 'error'
            })
        }
    }

    const materiaControl=(data)=>{
        materiaSeleccionada.value = data
    }

    const materiaById= async(id) =>{
        if(!id){
            toast.open({
                message: 'Id inválido',
                type: 'error'
            })
            return
        }
        try {
            const {data} = await MateriasAPI.materiaById(id)
            return data
        } catch (error) {
            toast.open({
                message: error.response.data?.msg || 'Error al buscar materia',
                type: 'error'
            })
            throw error
        }
    }

    const createMateria = async(data) =>{
        data.alumnos_inscritos = parseInt(data.inscritos,10)
        data.id = data.id.toUpperCase()
        delete data.inscritos
        try {
            await MateriasAPI.create(data)
            await obtenerMaterias()
            toast.open({
                message: 'Materia creada',
                type: 'success'
            })
        } catch (error) {
            toast.open({
                message: error.response.data?.msg || 'Error al crear materia',
                type: 'error'
            })
            throw error
        }
    }

    const deleteMateria = async(id) =>{

        id = id.toUpperCase()

        if(!id){
            toast.open({
                message: 'Id inválido',
                type: 'error'
            })
            return
        }

        try {

            await MateriasAPI.delete(id)
            await obtenerMaterias()
            toast.open({
                message: 'Materia eliminada',
                type: 'success'
            })
            
        } catch (error) {
            toast.open({
                message: error.response.data?.msg || 'Error al eliminar materia',
                type: 'error'
            })
            throw error
        }
    }

    const editMateria = async(data) =>{

        data.id = data.id.toUpperCase()
        data.alumnos_inscritos = parseInt(data.inscritos,10)
        delete data.inscritos
        const { id, ...materia} = data 

        try {
            await MateriasAPI.edit(id,materia)
            await obtenerMaterias()
            toast.open({
                message: 'Materia editada',
                type: 'success'
            })
        } catch (error) {
            console.log(error)
            toast.open({
                message: error.response.data?.msg || 'Error al editar materia',
                type: 'error'
            })
            throw error
        }
    }

    return{
        materiaSeleccionada,
        materias,
        materiaControl,
        materiaById,
        createMateria,
        deleteMateria,
        editMateria
    }
})