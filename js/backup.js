import {fresh} from './storage.js';
export function exportData(s){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(s)],{type:'application/json'}));a.download='umbrales-respaldo.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
export function parseBackup(text){const d=JSON.parse(text);if(d.schemaVersion!==1||!Number.isFinite(d.xp)||!Array.isArray(d.tests)||!d.profile)throw Error('formato');return{...fresh(),...d}}
