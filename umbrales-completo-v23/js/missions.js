import {DAILY} from '../content/missions.js';
export const XP={10:20,30:50,60:90};
export function daily(min,d=new Date()){const list=DAILY.filter(m=>m[1]===min);return list[Math.floor((d-d.getTimezoneOffset()*6e4)/864e5)%list.length]}
