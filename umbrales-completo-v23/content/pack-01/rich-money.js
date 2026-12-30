// Lección larga. Pasos: read, pick, order, match, story. Textos [es, en].
const R=(title,text)=>({t:'read',title:[title,title],text:[text,text]});
const same=x=>x.map(v=>[v,v]);
const P=(q,o,ok,why,h)=>({t:'pick',q:[q,q],o:same(o),ok,why:[why,why],h:h&&[h,h]});
export const money={teacher:['Basada en parte en ideas publicadas de Warren Buffett. Él no participa ni avala este juego.','Partly based on published ideas of Warren Buffett. He is not involved and does not endorse this game.'],
source:'https://www.berkshirehathaway.com/letters/2013ltr.pdf',
steps:[
R('1. El mapa de tu plata',`Antes de decidir qué hacer con el dinero hay que saber cómo se mueve. El punto de partida es el ingreso neto: lo que de verdad llega a tu cuenta después de descuentos de salud, pensión o retenciones. Planear con el ingreso bruto es planear con plata que nunca vas a tocar.

Los gastos se clasifican por lo predecibles que son, no por su tamaño. Un gasto fijo se repite con un valor conocido: el arriendo, el internet, una suscripción de $15.000. Un gasto variable cambia según tus decisiones o tu uso: el mercado, el transporte, las salidas, los domicilios. Un gasto irregular no ocurre cada mes, pero se sabe que vendrá: el SOAT, la matrícula, los regalos de diciembre. Se llama provisión a la cuota mensual que apartas para cubrirlo, dividiendo su valor entre los meses que faltan. El ahorro no es lo que sobra: es una salida planeada, igual que las demás.

¿Por qué no basta con la memoria? Porque recordamos bien lo grande y repetido, y mal lo pequeño y disperso. Diez compras de $18.000 pesan $180.000, pero ninguna se siente como una decisión importante. Además, al hacer cuentas mentales solemos describir el mes que quisiéramos tener y no el que tuvimos.

Por eso el primer paso es registrar un mes completo sin intentar corregir nada. Si cambias tu conducta mientras mides, el registro deja de mostrar tu realidad. Al final, compara la suma con lo que de verdad salió de tus cuentas y de tu efectivo. Si no coincide, falta algo.`),
P('Julián recibe $3.000.000 netos. Paga arriendo $900.000, internet $80.000, un software $70.000, mercado $450.000, transporte $250.000, salidas $600.000 y domicilios $350.000. ¿Cuánto suman sus gastos fijos?',['$1.300.000','$1.050.000','$1.500.000'],1,'Arriendo, internet y software. El transporte cambia según el uso.'),
P('Julián además paga un SOAT de $720.000 al año. Con la provisión incluida, ¿cuánto le queda al mes sin asignar?',['$300.000','$360.000','$240.000'],2,'3.000.000 − 1.050.000 − 1.650.000 − 60.000.','Calcula'),
P('¿Cuál de estas personas aplica mal la idea del texto?',['Ana registra 30 días sin cambiar sus hábitos para ver cómo gasta','Luis no anota el SOAT porque este mes no le toca pagarlo ni apartar nada','Sara compara su registro con los movimientos de su cuenta'],1,'Lo irregular previsible se provisiona todos los meses.','Infiere'),
R('2. Cuatro formas de presupuestar',`Un presupuesto es una decisión tomada antes de gastar. No hay un único método, y cada uno falla de una manera distinta.

La regla 50/30/20, popularizada por Elizabeth Warren y Amelia Warren Tyagi en «All Your Worth», reparte el ingreso neto así: 50 % para necesidades, 30 % para gustos y 20 % para ahorro o pago extra de deudas. Es rápida y sirve como diagnóstico, pero en una ciudad cara o con un ingreso bajo las necesidades pueden pasar del 50 %. En ese caso la regla no dice que fracasaste: muestra dónde está la tensión.

El presupuesto base cero asigna cada peso a una categoría hasta que ingreso menos asignaciones dé cero. Cero no significa gastarlo todo, porque el ahorro es una de las categorías. Da mucho control, pero exige dedicarle tiempo cada mes.

El método de sobres pone un tope físico o digital a las categorías que se desbordan. Cuando el sobre se acaba, se acaba. Funciona bien para salidas y domicilios, y es innecesario para el arriendo.

Pagarse primero invierte el orden: el día que entra la plata, una transferencia automática aparta el ahorro y se vive con el resto. Pide poco seguimiento, pero si la cifra es demasiado alta terminas devolviendo la plata o usando la tarjeta, y el ahorro es solo aparente.

Los métodos se combinan. Puedes pagarte primero y además usar sobres solo en la categoría que más te cuesta.`),
P('Mía gana $2.800.000 netos y sus necesidades suman $1.620.000. ¿Cuál lectura es la más acertada?',['Usa cerca del 58 %: debe recortar gustos o ahorro, o revisar costos grandes','Usa cerca del 42 %: tiene margen para subir sus gustos sin problema','Usa cerca del 58 %: la regla demuestra que no puede presupuestar'],0,'1,62 ÷ 2,8 ≈ 58 %. La regla diagnostica.','Aplica'),
P('Tomás odia anotar gastos, pero sus fijos están controlados y solo se desborda en salidas. ¿Qué combinación le sirve más?',['Base cero con revisión diaria de todas las categorías','Pagarse primero y un sobre solo para salidas','Sobres para arriendo, internet y transporte'],1,'Poco seguimiento y tope donde está el problema.','Aplica'),
P('Alguien transfiere $800.000 a ahorros cada día 30 y el día 20 ya está pagando el mercado con tarjeta. ¿Qué pasa?',['Ahorra bien, porque la transferencia sí se hizo','Debe usar base cero y eliminar el ahorro','La cifra es irreal y parte del ahorro es deuda'],2,'Si la tarjeta cubre el hueco, el ahorro es aparente.','Infiere'),
R('3. Ingresos que suben y bajan, y el fondo de emergencia',`Cuando el ingreso cambia cada mes, presupuestar con el promedio es peligroso: en la mitad de los meses la plata no alcanza. Una forma prudente es pagarte un «sueldo» fijo calculado con tus meses flojos, por ejemplo el promedio de los tres más bajos del último semestre. Lo que entra de más en los meses buenos se queda en una cuenta colchón que completa los meses malos. Impuestos y aportes se separan antes de calcular ese sueldo.

El fondo de emergencia cumple otra función. Cubre hechos que son a la vez necesarios, urgentes e imprevistos: perder el ingreso, una urgencia de salud no cubierta, reparar lo que necesitas para trabajar. Una oferta de vuelos no es una emergencia. El SOAT tampoco: tiene fecha y se provisiona.

Su tamaño se mide en meses de gastos esenciales, no de ingresos. Una referencia común es de tres a seis meses. Quien tiene un ingreso estable y pocas obligaciones puede estar cerca de tres. Quien es independiente o sostiene a otras personas suele necesitar seis o más.

El fondo debe estar disponible en pocos días y con muy bajo riesgo de perder valor. Su trabajo no es rendir mucho, sino estar ahí. Si lo metes en acciones, puede caer justo cuando lo necesitas, porque las crisis suelen traer a la vez despidos y caídas del mercado. Cuando lo uses, reponerlo vuelve a ser la prioridad.`),
P('Un independiente recibió en seis meses 4,1; 2,2; 3,6; 1,9; 5,0 y 2,8 millones. Según el método del texto, ¿qué sueldo se asigna?',['$3.270.000','$2.300.000','$1.900.000'],1,'Los tres más bajos: (1,9 + 2,2 + 2,8) ÷ 3.','Calcula'),
P('Sus esenciales son $1.800.000 y quiere seis meses de fondo. Ya tiene $3.000.000 y aparta $300.000 al mes. ¿Cuánto le falta en tiempo?',['26 meses','36 meses','16 meses'],0,'(10.800.000 − 3.000.000) ÷ 300.000 = 26.','Calcula'),
P('¿Cuál caso justifica usar el fondo?',['El SOAT venció y no apartaste nada','El portátil con el que trabajas se daña','Un vuelo con 60 % de descuento termina hoy'],1,'Es necesario, urgente e imprevisto.','Aplica'),
R('4. La deuda y el precio del tiempo',`Una deuda es usar hoy dinero futuro a cambio de un precio: el interés. En las tarjetas, cada mes se cobra interés sobre el saldo. Lo que pagas cubre primero ese interés y los cargos, y solo el resto reduce la deuda. Si debes $1.000.000 al 2 % mensual y pagas $40.000, $20.000 son interés y apenas $20.000 bajan el saldo.

Las tasas mensuales no se multiplican por doce para saber el costo anual, porque el interés que se acumula también genera interés. La tasa efectiva anual se calcula elevando (1 + tasa mensual) a la doce y restando uno. Un 2 % mensual equivale a cerca de 26,8 % efectivo anual, no a 24 %. Compara siempre créditos usando la tasa efectiva anual y sumando seguros y cuotas de manejo.

Pagar solo el mínimo alarga la deuda y multiplica su costo, aunque la cuota se sienta cómoda.

Con varias deudas, primero paga el mínimo de todas para no caer en mora. Luego dirige el dinero extra a una sola. El método avalancha ataca la tasa más alta y es el que menos interés paga. El método bola de nieve ataca el saldo más pequeño: puede costar más, pero da victorias rápidas que ayudan a no abandonar.

No toda deuda es igual, pero una deuda cara para consumo que ya desapareció suele ser lo primero que hay que resolver.`),
P('Debes $2.000.000 al 2,5 % mensual y pagas $80.000, sin compras nuevas ni otros cargos. ¿Con qué saldo quedas?',['$1.920.000','$1.950.000','$1.970.000'],2,'Interés 50.000; solo 30.000 bajan la deuda.','Calcula'),
{t:'order',q:['Método avalancha: ordena a cuál va primero el dinero extra',''],items:same(['B: $800.000 al 2,6 % mensual','C: $5.000.000 al 1,8 % mensual','A: $3.000.000 al 1,2 % mensual','D: $400.000 sin interés']),why:['Manda la tasa, no el saldo. D solo recibe su cuota mínima.','']},
P('Un crédito anuncia «2 % mensual» y otro «25 % efectivo anual», con iguales cargos. ¿Cuál es más barato?',['El de 2 % mensual, porque suma 24 % al año','El de 25 % efectivo anual','Cuestan exactamente lo mismo'],1,'2 % mensual es cerca de 26,8 % efectivo anual.','Infiere'),
R('5. Inflación, costos e inversión',`La inflación es la subida general de los precios. Si tu plata crece menos que los precios, tienes más pesos y compras menos cosas. El rendimiento real aproximado se obtiene dividiendo (1 + rendimiento) entre (1 + inflación) y restando uno. Con 10 % de rendimiento y 7 % de inflación, el real es cercano a 2,8 %. Restar 10 menos 7 da una buena aproximación, pero un poco alta.

Las comisiones se descuentan todos los años y el dinero que se va en ellas deja de componerse. Por eso una diferencia de uno o dos puntos pesa mucho en plazos largos.

El plazo decide cuánto riesgo tiene sentido. La plata que necesitarás en menos de uno o dos años no debería depender de la bolsa, que puede caer con fuerza en ese tiempo. En plazos largos hay más margen para soportar caídas, sin que eso garantice ganancias.

En su carta a los accionistas de 2013, Warren Buffett contó la instrucción que dejó para el dinero en fideicomiso de su esposa: 10 % en bonos del gobierno de corto plazo y 90 % en un fondo indexado al S&P 500 de muy bajo costo. Es una instrucción para un caso concreto en Estados Unidos, no una receta para cualquiera. Quien gana en pesos, además, asume el riesgo de la tasa de cambio al invertir en dólares.

Esto es educación, no asesoría de inversión.`),
P('Un producto rinde 10 % anual, cobra 1,5 % anual sobre el saldo y la inflación es 7 %. ¿Cuál es el rendimiento real aproximado?',['1,4 %','3,0 %','8,5 %'],0,'Neto cercano a 8,5 %; 1,085 ÷ 1,07 − 1.','Calcula'),
P('Necesitas $4.000.000 para la matrícula en ocho meses. ¿Qué es coherente con el texto?',['Un fondo indexado de acciones, porque su costo es bajo','Dejarlo en algo líquido y de bajo riesgo','Repartirlo 90/10 como indicó Buffett'],1,'El plazo corto no soporta una caída.','Aplica'),
P('¿Qué frase tergiversa la lectura?',['Invertir en dólares añade riesgo cambiario','Las comisiones reducen lo que puede componerse','A largo plazo, la bolsa garantiza ganancias'],2,'El texto dice que no hay garantía.','Detecta el error'),
{t:'match',q:['Última: empareja cada situación con la herramienta',''],pairs:[[same(['Matrícula en marzo'])[0],same(['Provisión'])[0]],[same(['Te quedas sin trabajo'])[0],same(['Fondo de emergencia'])[0]],[same(['Se te van las salidas'])[0],same(['Sobre'])[0]],[same(['Dos deudas caras'])[0],same(['Avalancha'])[0]]],why:['Cada herramienta resuelve un problema distinto.','']}]};
