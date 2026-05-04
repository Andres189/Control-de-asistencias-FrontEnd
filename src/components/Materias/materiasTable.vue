<script setup>
    import { useMateriasStore } from '../../stores/materias'
    import { ref, computed } from 'vue'

    const materias = useMateriasStore()
    const busqueda = ref('')

    const materiasFiltradas = computed(() => materias.materias.filter(m =>
        m.nombre.toLowerCase().includes(busqueda.value.toLocaleLowerCase())
        )
    )

;
</script>

<template>
    <div class="overflow-y-auto max-h-[900px] rounded-md shadow">
        <table class="min-w-full bg-white shadow rounded divide-y divide-gray-200">
            <thead class="bg-blue-950 text-white sticky top-0 z-10">
                <tr>
                    <th class="py-2 px-4 text-left">Id</th>
                    <th class="py-2 px-4 text-left">
                        <div class="flex flex-col-gap-1 items-center">
                            <span>Materia</span>
                            <input
                                type="text"
                                v-model="busqueda"
                                placeholder="Buscar materia por nombre"
                                class="p-1 border border-gray-300 rounded-md w-full max-w-xs ml-3"
                            />
                        </div>
                    </th>

                    <th class="py-2 px-4 text-left">Inscritos</th>
                    <th class="py-2 px-4 text-left">Modalidad</th>
                </tr>
            </thead>
            <tbody>
                <tr
                    v-for="materia in materiasFiltradas"
                    :key="materia.id"
                    class="border-b hover:bg-blue-100 hover:cursor-pointer"
                    @click="materias.materiaControl(materia)"
                >
                    <td class="py-2 px-4">{{ materia.id }}</td>
                    <td class="py-2 px-4">{{ materia.nombre }}</td>
                    <td class="py-2 px-4">{{ materia.alumnos_inscritos }}</td>
                    <td class="py-2 px-4">{{ materia.modalidad }}</td>
                </tr>
            </tbody>
        </table>
    </div>
</template>

