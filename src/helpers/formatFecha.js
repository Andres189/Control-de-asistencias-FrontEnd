export function formatFecha(fecha) {
    return fecha.toLocaleDateString('es-MX', {
            year: 'numeric',
            day: '2-digit',
            month: '2-digit'
            
        }).replace(/(\d{2})\/(\d{2})\/(\d{4})/, '$3-$2-$1')
};