// q: [pregunta, opciones, índice correcto]. Cada texto es [es, en].
const q=(es,en,o,ok)=>({q:[es,en],o,ok});
export const BANK=[
q('Te presionan: “decide ya o pierdes la oferta”. ¿Qué haces?','“Decide now or lose the offer.” You?',[['Aceptas','Accept'],['Pides tiempo y verificas','Ask for time and verify']],1),
q('Antes de negociar conviene…','Before negotiating you should…',[['Definir tu límite y tu alternativa','Set your limit and alternative'],['Decir de una vez tu máximo','State your maximum at once']],0),
q('Alguien te insulta en la calle y busca pelea.','A stranger insults you and wants a fight.',[['Respondes igual','Answer in kind'],['Tomas distancia y te vas','Create distance and leave']],1),
q('Te equivocaste en un trabajo de equipo.','You made a mistake in team work.',[['Lo dices y propones arreglo','Own it and propose a fix'],['Esperas que nadie lo note','Hope nobody notices']],0),
q('Prometen 10 % mensual sin riesgo.','They promise 10% a month, risk-free.',[['Señal de posible fraude','Likely fraud warning'],['Buena inversión','Good investment']],0),
q('No puedes asumir un encargo más.','You cannot take on one more task.',[['Dices que sí y no cumples','Say yes and fail'],['Dices que no, claro y amable','Say no, clearly and kindly']],1),
q('Una persona llora al contarte algo.','Someone cries while telling you something.',[['Escuchas y preguntas qué necesita','Listen and ask what they need'],['Le das soluciones enseguida','Offer fixes at once']],0),
q('Alguien no responde y no respira con normalidad.','Someone is unresponsive and not breathing normally.',[['Esperas un rato','Wait a while'],['Pides ayuda, llamas al 123 e inicias RCP si sabes','Get help, call emergency services, start CPR if trained']],1),
q('Debes corregir a alguien de tu equipo.','You must correct a teammate.',[['En privado y sobre hechos','In private, about facts'],['Delante de todos','In front of everyone']],0)];
// Reto práctico por rango (2 a 7).
export const CHALLENGE=[
['Preséntate en 60 s ante una persona y sostén 3 minutos de conversación.','Introduce yourself in 60 s and keep a 3-minute conversation.'],
['Da una explicación de 3 minutos sin leer y responde 2 preguntas.','Explain something for 3 minutes without reading and take 2 questions.'],
['Resuelve con calma un desacuerdo real y cierra un acuerdo.','Calmly resolve a real disagreement into an agreement.'],
['Negocia algo real con límite definido y sin presionar a nadie.','Negotiate something real with a set limit, pressuring no one.'],
['Dirige un proyecto de 2 semanas con otras personas.','Lead a 2-week project with others.'],
['Enseña a alguien una habilidad hasta que la haga solo.','Teach someone a skill until they can do it alone.']];
