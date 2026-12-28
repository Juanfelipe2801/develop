// Escala: [es, en]. Respuesta 0..4. Las físicas usan cortes: cada corte superado suma 1.
const q=(axis,es,en)=>({axis,es,en});
const t=(axis,es,en,cuts)=>({axis,es,en,cuts});
export const BASE=[
q('com','Preséntate en voz alta 60 s. ¿Qué tan claro y sin muletillas salió?','Introduce yourself aloud for 60 s. How clear and filler-free was it?'),
q('com','Con un desconocido, puedo sostener 5 minutos de conversación con preguntas.','With a stranger, I can keep a 5-minute conversation going with questions.'),
q('com','Negocié o vendí algo en los últimos 30 días y obtuve lo que buscaba.','In the last 30 days I negotiated or sold something and got what I wanted.'),
t('mind','Resta de 7 en 7 desde 200 durante 30 s. Respuestas correctas:','Count down from 200 by 7s for 30 s. Correct answers:',[3,6,9,12]),
q('mind','Ante una oferta urgente y “garantizada”, verifico antes de actuar.','Faced with an urgent “guaranteed” offer, I verify before acting.'),
q('mind','Puedo trabajar 25 minutos sin mirar el celular.','I can work 25 minutes without checking my phone.'),
q('char','Cumplí lo que me propuse la semana pasada.','I did what I set out to do last week.'),
q('char','Cuando me rechazan, sigo con calma.','When rejected, I carry on calmly.'),
q('char','Digo que no sin inventar excusas.','I say no without making up excuses.'),
q('people','En el último conflicto escuché antes de responder.','In my last conflict I listened before replying.'),
q('people','He dirigido a otras personas hacia un resultado.','I have led others to a result.'),
q('people','Noto cuando alguien está incómodo y ajusto lo que hago.','I notice discomfort in others and adjust.'),
t('body','Flexiones seguidas con buena técnica:','Push-ups in a row with good form:',[5,15,25,40]),
t('body','Segundos de plancha:','Plank seconds:',[20,45,90,150]),
t('body','Metros que nadas sin parar (0 si no nadas):','Meters you swim non-stop (0 if you cannot):',[10,25,100,400]),
q('life','Sé cuánto gasto al mes y tengo un plan.','I know my monthly spending and have a plan.'),
q('life','Puedo explicar interés compuesto, riesgo y diversificación.','I can explain compound interest, risk and diversification.'),
q('life','Cocino, me oriento y hago trámites sin ayuda.','I can cook, find my way and handle paperwork unaided.')];
