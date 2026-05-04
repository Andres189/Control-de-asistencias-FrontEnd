<script setup>
    import { useHistoricoStore } from '../../stores/historico'
    import { formatTime } from '../../helpers/time'
    import { ref } from 'vue';
    import { Search, BrushCleaning } from 'lucide-vue-next';

    const fechaFiltro= ref(null)
    const entradaFiltro = ref(null)
    const salidaFiltro = ref(null)

    const historicoStore= useHistoricoStore()

    historicoStore.obtenerHistorico()

    const handleFilter = async(fecha,entrada,salida)=>{
        historicoStore.filtrarHistorico(fecha,entrada,salida)
    }

    const handleFilterClean = async() =>{
        fechaFiltro.value=null
        entradaFiltro.value=null
        salidaFiltro.value=null
        await historicoStore.obtenerHistorico()
    }

;
</script>

<template>
    <div class="shadow bg-white rounded-xl p-3 mb-5 w-full">
        <div class="mb-5">
            <span class="text-gray-600">Filtros</span>
        </div>
        <div class=" mb-3 ml-5 flex space-x-5 items-center">
            <FormKit
                type="date"
                label="Fecha:"
                v-model="fechaFiltro"
                :classes="{
                    outer: 'mb-4',
                    label: 'block text-gray-700 mb-2 text-left',
                    input: 'border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
                }"
            />

            <FormKit
                type="time"
                label="Hora entrada:"
                v-model="entradaFiltro"
                :classes="{
                    outer: 'mb-4',
                    label: 'block text-gray-700 mb-2 text-left',
                    input: 'border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
                }"
            />

            <FormKit
                type="time"
                label="Hora salida:"
                v-model="salidaFiltro"
                :classes="{
                    outer: 'mb-4',
                    label: 'block text-gray-700 mb-2 text-left',
                    input: 'border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
                }"
            />

            <div 
                class="flex items-center space-x-2 bg-blue-400 rounded-md p-2 text-white hover:cursor-pointer hover:bg-blue-500 transition duration-300 h-10"
                @click="handleFilter(fechaFiltro,entradaFiltro,salidaFiltro)"
            >
                <component
                    :is="Search"
                    class="w-6 h-6 cursor-pointer text-white"
                />
                <span>Buscar</span>
            </div>

            <div 
                class="flex items-center space-x-2 bg-gray-400 rounded-md p-2 text-white hover:cursor-pointer hover:bg-gray-500 transition duration-300 h-10"
                @click="handleFilterClean()"
            >
                <component
                    :is="BrushCleaning"
                    class="w-6 h-6 cursor-pointer text-white"
                />
                <span>Limpiar</span>
            </div>
        </div>
    </div>
    <div class="flex items-center mb-4 space-x-10">
        <div class="overflow-y-auto max-h-[900px] rounded-md shadow w-full">
            <table class="min-w-full bg-white shadow rounded divide-y divide-gray-200">
                <thead class="bg-blue-950 text-white sticky top-0 z-10">
                    <tr>
                        <th class="py-2 px-4 text-center" >Fecha</th>
                        <th class="py-2 px-4 text-center" >Horario</th>
                        <th class="py-2 px-4 text-center" >Materia</th>
                        <th class="py-2 px-4 text-center" >Profesor</th>
                        <th class="py-2 px-4 text-center" >Salon</th>
                        <th class="py-2 px-4 text-center" >Actividad</th>
                        <th class="py-2 px-4 text-center" >Inscritos</th>
                        <th class="py-2 px-4 text-center" >Entrada</th>
                        <th class="py-2 px-4 text-center" >Salida</th>
                        <th class="py-2 px-4 text-center" >Asistencia</th>
                    </tr>
                </thead>

                <tbody>
                    <tr
                        v-for="historico in historicoStore.historicos"
                        :key="historico.id"
                        class="border-b hover:bg-blue-100 hover:cursor-pointer"
                    >
                        <td class="py-2 px-4 text-center">{{ historico.fecha.slice(0,10) }}</td>
                        <td class="py-2 px-4 text-center">{{ formatTime(historico.clase_programada.horario.hora_entrada)+' - '+formatTime(historico.clase_programada.horario.hora_salida) }}</td>
                        <td class="py-2 px-4 text-center">{{ historico.clase_programada.materia.nombre }}</td>
                        <td class="py-2 px-4 text-center">{{ `${historico.clase_programada.profesor.nombre} ${historico.clase_programada.profesor.paterno} ${historico.clase_programada.profesor.materno}` }}</td>
                        <td class="py-2 px-4 text-center">{{ historico.clase_programada.salon.nombre }}</td>
                        <td class="py-2 px-4 text-center">{{ historico.actividad }}</td>
                        <td class="py-2 px-4 text-center">{{ historico.clase_programada.materia.alumnos_inscritos }}</td>
                        <td class="py-2 px-4 text-center">{{ formatTime(historico.hora_llegada) }}</td>
                        <td class="py-2 px-4 text-center">{{ formatTime(historico.hora_salida) }}</td>
                        <td class="py-2 px-4 text-center">{{ historico.alumnos_asistencia }}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</template>