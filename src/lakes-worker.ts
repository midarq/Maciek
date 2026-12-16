// Kontury jezior w tle (lakes.ts) liczą się na telefonie około sekundy. W osobnym
// wątku nie blokują w tym czasie strony: przewijania, kliknięć ani wyświetlania.
import { lakeContours } from './lakes'

postMessage(lakeContours)
