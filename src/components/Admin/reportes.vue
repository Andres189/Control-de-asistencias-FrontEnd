<script setup>
    import { Sheet, Search } from 'lucide-vue-next';
    import { ref,inject } from 'vue'
    import { useReportesStore } from '../../stores/reportes';

    const reportesStore = useReportesStore()
    const toast = inject('toast')

    const fechaInicio = ref('')
    const fechaFin = ref('')

    reportesStore.limpiarReportes()
    

    const handleBuscar = async()=>{
        if(fechaInicio.value.trim()=== '' || fechaFin.value.trim() === ''){
            return toast.open({
                message: 'Ambas fechas son obligatorias',
                type: 'error'
            })
        }
        await reportesStore.getReportes(fechaInicio.value,fechaFin.value)
    }

    const handleReportes = ()=>{
        try {
            if(reportesStore.reportes.length < 1){
                return toast.open({
                    message: 'Debe existr por lo menos 1 registro',
                    type: 'error'
                })
            }
            reportesStore.exportToExcel(fechaInicio.value,fechaFin.value)
        } catch (error) {
            console.log(error)
        }
        
    }

;
</script>

<template>
    <div class="shadow bg-white rounded-xl p-3 mb-5">
        <div class="mb-3">
            <span class="text-gray-500">Reportes</span>
        </div>
        <div class="flex space-x-5 items-center">
            <FormKit
                type="date"
                label="Fecha Inicio:"
                v-model="fechaInicio"
                :classes="{
                    outer: 'mb-4',
                    label: 'block text-gray-700 mb-2 text-left',
                    input: 'border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
                }"
            />

            <FormKit
                type="date"
                label="Fecha Fin:"
                v-model="fechaFin"
                :classes="{
                    outer: 'mb-4',
                    label: 'block text-gray-700 mb-2 text-left',
                    input: 'border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
                }"
            />

            <div 
                class="items-center space-x-2 text-white "
            >
            <button 
                class="flex bg-blue-400 hover:bg-blue-500 hover:cursor-pointer p-2 rounded-md transition duration-300"
                @click="handleBuscar"
            >
                <component
                    :is="Search"
                    class="w-6 h-6 cursor-pointer text-white"
                />
                <span>Buscar</span>
            </button>
            </div>

            <div 
                class="flex items-center space-x-2 bg-green-400 rounded-md p-2 text-white hover:cursor-pointer hover:bg-green-500 transition duration-300 h-10"
                @click="handleReportes()"
            >
                <component
                    :is="Sheet"
                    class="w-6 h-6 cursor-pointer text-white"
                />
                <span>Generar Excel</span>
            </div>

        </div>
    </div>
</template>


