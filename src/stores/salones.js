import {defineStore} from 'pinia'
import { ref, onMounted, inject } from 'vue'
import SalonesAPI from '../api/SalonesAPI'

export const useSalonesStore = defineStore('slones', () =>{

    const salones = ref([])
    const salonSeleccionado = ref(null)
    const toast = inject('toast')

    onMounted(async()=>{
        await obtenerSalones()
    })

    const obtenerSalones = async()=>{
        try {
            const {data} = await SalonesAPI.all()
            salones.value = data
        } catch (error) {
            console.log(error)
            toast.open({
                message: 'Error al obtener salones',
                type: 'error'
            })
        }
    }

    const salonControl= (salon)=>{
        salonSeleccionado.value = salon
    }

    const salonById = async(id) =>{
        try {
            const {data} = await SalonesAPI.findById(id)
            return data
        } catch (error) {
            console.log(error)
            toast.open({
                message : error.response.data?.msg || 'Error al obtener salon',
                type: 'error'
            })
        }
    }

    const createSalon = async(data)=>{
        if(!data.nombre){
            toast.open({
                message: 'Ingresa los campos obligatorios',
                type: 'error'
            })
            throw error
            return
        }
        if(data.id){
            delete data.id
        }
        try {
            
            await SalonesAPI.create(data)
            obtenerSalones()
            toast.open({
                message: 'Salón creado',
                type: 'success'
            })
        } catch (error) {
            console.log(error)
            toast.open({
                message: error.response.data?.msg || 'Error al crear salón',
                type: 'error'
            })
        }
    }

    const editSalon = async(data) =>{
        if(!data.id){
            toast.open({
                message: 'Ingresa ID válido',
                type: 'error'
            })
            return
        }
        try {
            const {id , ...salon}  = data
            await SalonesAPI.edit(id,salon)
            obtenerSalones()
            toast.open({
                message : 'Salón editado',
                type: 'success'
            })
        } catch (error) {
            console.log(error)
            toast.open({
                message : error.response.data?.msg || 'Error al editar salón',
                type: 'error'
            })
        }
    }

    const deleteSalon = async(id) =>{
        if(!id){
            toast.open({
                message: 'Ingresa un ID válido',
                type: 'error'
            })
            return
        }
        try {
            await SalonesAPI.delete(id)
            obtenerSalones()
            toast.open({
                message : 'Salón eliminado',
                type: 'success'
            })
        } catch (error) {
            console.log(error)
            toast.open({
                message: error.response.data?.msg || 'Error interno o de relaciones',
                type: 'error'
            })
        }
    }
    
    return{
        salones,
        salonSeleccionado,
        salonControl,
        salonById,
        createSalon,
        editSalon,
        deleteSalon
    }
})