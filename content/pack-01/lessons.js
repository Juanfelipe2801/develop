// Textos como [es, en]. ok = índice de la respuesta correcta.
export default [
{id:'p01.com.l01',skill:'com.listen',title:['Escuchar para entender','Listen to understand'],
theory:['Antes de opinar, devuelve con tus palabras lo que oíste y pregunta si es así. Eso corrige malentendidos y muestra que prestaste atención.','Before giving your view, say back what you heard and ask if that is right. It fixes misunderstandings and shows attention.'],
quiz:[{q:['“Me fue fatal en el trabajo.” ¿Qué respondes?','“Work was awful.” Your reply?'],options:[['A mí también me pasa','Happens to me too'],['¿Qué fue lo más pesado?','What was the hardest part?'],['Deberías renunciar','You should quit']],ok:1,why:['La pregunta abierta deja que siga contando.','An open question lets them continue.']},
{q:['¿Cuál es un buen resumen?','Which is a good summary?'],options:[['Entonces sientes que no valoraron tu esfuerzo, ¿cierto?','So you feel your effort was not valued, right?'],['O sea que eres muy sensible','So you are very sensitive']],ok:0,why:['Refleja sin juzgar y permite corregir.','It reflects without judging and allows correction.']}],
real:['En una conversación de hoy, resume lo que dijo la otra persona antes de opinar. Compruébalo: ¿te respondió “sí, exacto” o te corrigió?','In a conversation today, summarise the other person before giving your view. Check: did they say “yes, exactly” or correct you?'],
resources:'Kate Murphy, “You’re Not Listening” (2020)'},
{id:'p01.life.l01',skill:'life.money',title:['Saber a dónde va la plata','Know where money goes'],
theory:['Un presupuesto empieza registrando gastos reales. Separa fijos, variables y ahorro, y aparta el ahorro apenas recibas el dinero.','A budget starts by logging real spending. Split fixed, variable and savings, and set savings aside as soon as you are paid.'],
quiz:[{q:['¿Qué es un gasto fijo?','Which is a fixed cost?'],options:[['El arriendo','Rent'],['Una salida a comer','Eating out']],ok:0,why:['Se repite por un valor conocido.','It recurs for a known amount.']},
{q:['¿Cuándo conviene apartar el ahorro?','When should you set savings aside?'],options:[['Al final del mes, si sobra','At month end, if anything is left'],['Apenas entra el dinero','As soon as money arrives']],ok:1,why:['Así no depende de lo que sobre.','It no longer depends on leftovers.']}],
real:['Anota todos tus gastos durante 3 días y clasifícalos. Compruébalo: la suma coincide con lo que salió de tus cuentas y efectivo.','Log every expense for 3 days and classify them. Check: the total matches what left your accounts and cash.'],
resources:'Morgan Housel, “The Psychology of Money” (2020)'}];
