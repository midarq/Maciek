// Mniejsze kopie zdjęć i logo z optimize-images.py (public/assets/img/opt/).
// Oryginały zostają bez zmian; przeglądarka wybiera z srcset najmniejszy plik,
// który wystarcza dla miejsca na ekranie i gęstości pikseli wyświetlacza.
import variants from './image-variants.json'
import { localUrl } from './urls'

const table: Record<string, string[][]> = variants

/** Wartość atrybutu srcset dla obrazka z listy w optimize-images.py, inaczej undefined. */
export function srcSet(src: string): string | undefined {
  return table[src]?.map(([url, size]) => `${localUrl(url)} ${size}`).join(', ')
}
