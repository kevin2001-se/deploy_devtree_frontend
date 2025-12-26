// Permite unir las clases de tailwindcss sin la necesidad de ternarios
export function classNames(...classes : string[]) {
    return classes.filter(Boolean).join(' ')
}

export function isValidUrl(url: string) {
    try {
        new URL(url) // Si cumple la url
        return true
    } catch (error) {
        return false;        
    }
}