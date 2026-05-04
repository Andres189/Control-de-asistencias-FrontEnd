<script setup>
    import { useReportesStore } from '../../stores/reportes'
    import { formatTime } from '../../helpers/time'

    const reportesStore = useReportesStore()

;
</script>

<template>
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
                        v-for="reporte in reportesStore.reportes"
                        :key="reporte.id"
                        class="border-b hover:bg-blue-100 hover:cursor-pointer"
                    >
                        <td class="py-2 px-4 text-center">{{ reporte.fecha.slice(0,10) }}</td>
                        <td class="py-2 px-4 text-center">
                            {{ formatTime(reporte.clase_programada?.horario.hora_entrada || reporte.horario.hora_entrada)+
                            ' - ' + 
                            formatTime(reporte.clase_programada?.horario.hora_salida || reporte.horario.hora_salida) }}
                        </td>
                        <td class="py-2 px-4 text-center">{{ reporte.clase_programada?.materia.nombre || reporte.materia.nombre }}</td>
                        <td class="py-2 px-4 text-center">
                            {{ (reporte.clase_programada?.profesor.nombre || reporte.profesor.nombre) + ' ' +
                            (reporte.clase_programada?.profesor.paterno || reporte.profesor.paterno) + ' ' +
                            (reporte.clase_programada?.profesor.materno || reporte.profesor.materno) }}
                        </td>
                        <td class="py-2 px-4 text-center">{{ (reporte.clase_programada?.salon.nombre || reporte.salon.nombre) }}</td>
                        <td class="py-2 px-4 text-center">{{ reporte.actividad }}</td>
                        <td class="py-2 px-4 text-center">{{ (reporte.clase_programada?.materia.alumnos_inscritos || reporte.materia.alumnos_inscritos) }}</td>
                        <td class="py-2 px-4 text-center">{{ formatTime(reporte.hora_llegada) }}</td>
                        <td class="py-2 px-4 text-center">{{ formatTime(reporte.hora_salida) }}</td>
                        <td class="py-2 px-4 text-center">{{ reporte.alumnos_asistencia >=0 ? reporte.alumnos_asistencia : reporte.alumno }}</td>
                        
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</template>


