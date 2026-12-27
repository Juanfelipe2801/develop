// Cada paquete nuevo se importa y se añade a la lista. El motor no cambia.
import p01 from './pack-01/lessons.js';
import core from './pack-01/core.js';
import more from './pack-01/more.js';
export const PACKS=[[...p01,...core,...more]];
