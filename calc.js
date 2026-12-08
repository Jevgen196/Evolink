/* Evolink price calculator. PRICES: edit numbers only. All prices are client prices, EUR, excl. IVA. */
(function(){
var BASE=(document.currentScript&&document.currentScript.src||'').replace(/calc\.js.*$/,'');
var L=(document.documentElement.lang||'es').slice(0,2); if(!{es:1,en:1,ru:1}[L])L='es';
var t=function(es,en,ru){return {es:es,en:en,ru:ru};};
var qty=function(max,unit){var o=[];for(var i=0;i<=max;i++)o.push({n:String(i),p:i*unit});return o;};
var UI={
 evsum:t('Más información y precio','More info and price','Подробнее и расчёт цены'),
 evh:t('Calcula el precio de tu cargador','Estimate your charger price','Рассчитайте цену зарядки'),
 evph:t('Conexión a la red','Grid connection','Подключение к сети'),
 ev1:t('Monofásica (230 V)','Single-phase (230 V)','Однофазная (230 В)'),
 ev3:t('Trifásica (400 V)','Three-phase (400 V)','Трёхфазная (400 В)'),
 evkw:t('Potencia del cargador','Charger power','Мощность зарядки'),
 evmodel:t('Marca y modelo','Brand and model','Марка и модель'),
 evpick:t('Elige marca y modelo…','Choose brand and model…','Выберите марку и модель…'),
 evcharger:t('Cargador','Charger','Зарядка'),
 evinst:t('Instalación y puesta en marcha','Installation and commissioning','Монтаж и запуск'),

 evfrom:t('desde','from','от'),
 evrun:t('El precio incluye el cable y el tubo hasta {n} m, desde el cargador hasta la conexión en el contador o el cuadro general.','The price includes the cable and conduit up to {n} m, from the charger to the connection at the meter or main panel.','В цену включены кабель и труба до {n} м: от зарядки до подключения у счётчика или главного щитка.'),
 evdist:t('Distancia del cargador al cuadro o contador','Distance from charger to panel or meter','Расстояние от зарядки до щитка или счётчика'),
 evmore:t('Más información sobre la instalación →','More about the installation →','Подробнее об установке →'),
 evexact:t('Elige marca y modelo para ver el precio exacto.','Choose brand and model to see the exact price.','Выберите марку и модель, чтобы увидеть точную цену.'),
 evvat:t('IVA incluido','VAT included','с IVA'),
 evnovat:t('sin IVA','excl. VAT','без IVA'),
 evnote:t('Orientativo: instalación estándar. El precio final (distancia al cuadro, garaje comunitario, protecciones) lo confirmo por escrito antes de empezar. Si no sabes si tu instalación es monofásica o trifásica, lo comprobamos por WhatsApp.','Approximate: standard installation. I confirm the final price (distance to the panel, community garage, protections) in writing before starting. Not sure whether your supply is single or three-phase? We can check on WhatsApp.','Ориентировочно: стандартный монтаж. Итоговую цену (расстояние до щита, общий гараж, защиты) подтверждаю письменно до начала работ. Не знаете, однофазное у вас питание или трёхфазное? Проверим в WhatsApp.'),
 summary:t('Calcular precio','Estimate price','Рассчитать цену'),
 moreinfo:t('Más información','More info','Подробнее'),
 choose:t('Elige…','Choose…','Выберите…'),
 empty:t('Elige opciones para ver una estimación.','Pick options to see an estimate.','Выберите параметры, чтобы увидеть оценку.'),
 est:t('Estimación orientativa','Approximate estimate','Ориентировочная оценка'),
 vat:t('+ IVA','+ VAT','+ IVA'),
 note:t('Orientativo: el precio final lo confirmo por escrito antes de empezar. El desplazamiento se acuerda en el presupuesto.','Approximate: I confirm the final price in writing before starting. Travel is agreed in the quote.','Ориентир: окончательную цену подтверждаю письменно до начала работ. Выезд согласуется в расчёте.'),
 wa:t('Pedir este presupuesto por WhatsApp','Request this quote on WhatsApp','Запросить расчёт в WhatsApp'),
 evhello:t('Hola, quiero un presupuesto para instalar un cargador de coche eléctrico.','Hello, I would like a quote to install an EV charger.','Здравствуйте, хочу расчёт на установку зарядки для электромобиля.'),
 evsel:t('Mi selección en la web:','My selection on the website:','Мой выбор на сайте:'),
 hello:t('Hola, quiero presupuesto de','Hello, I would like a quote for','Здравствуйте, хочу расчёт:'),
 chosen:t('Elegido en la web','Selected on the website','Выбрано на сайте'),
 approx:t('Estimación web','Web estimate','Оценка на сайте')
};
var INFO={ev:{
 h:t('Qué incluye la instalación','What the installation includes','Что входит в установку'),
 how:t('Precio cerrado por WhatsApp antes de empezar: envíame fotos del cuadro, del contador y del lugar del cargador. Si prefieres que vaya a verlo, la visita cuesta 80 € + IVA la primera hora.','Fixed price on WhatsApp before we start: send photos of your panel, meter and the charger spot. If you prefer a visit, it is €80 + VAT for the first hour.','Твёрдая цена в WhatsApp до начала работ: пришлите фото щита, счётчика и места под зарядку. Если удобнее с визитом, он стоит 80 € + IVA за первый час.'),
 items:[
 [t('Revisión previa','Initial check','Предварительный осмотр'),t('Cuadro eléctrico, potencia contratada y recorrido del cable, en visita o con fotos','Panel, contracted power and cable route, on site or from photos','Щит, подключённая мощность и трасса кабеля: на месте или по фото')],
 [t('Línea dedicada','Dedicated line','Отдельная линия'),t('Cable dimensionado a la distancia y a la corriente de carga, desde el cuadro hasta el cargador','Cable sized for the distance and charging current, from the panel to the charger','Кабель под расстояние и ток зарядки, от щита до зарядки')],
 [t('Protecciones exclusivas','Dedicated protection','Отдельная защита'),t('Magnetotérmico y diferencial de 30 mA tipo A o superinmunizado (HI) para el punto de recarga, según ITC-BT-52. Un diferencial tipo AC no es válido para cargar un coche eléctrico','Circuit breaker and 30 mA type A or HI RCD for the charge point, per ITC-BT-52. A type AC RCD is not valid for EV charging','Автомат и УЗО 30 мА типа A или HI на точку зарядки, по ITC-BT-52. УЗО типа AC для зарядки электромобиля не подходит')],
 [t('Cargador monofásico o trifásico','Single- or three-phase charger','Однофазная или трёхфазная зарядка'),t('Montamos el que ya tienes o el que te recomendemos, de 7,4 kW (monofásico) a 22 kW (trifásico)','We fit the one you already have or one we recommend, from 7.4 kW (single-phase) to 22 kW (three-phase)','Ставим вашу зарядку или подберём подходящую: от 7,4 кВт (одна фаза) до 22 кВт (три фазы)')],
 [t('Garaje comunitario','Community garage','Общий гараж'),t('Puedes instalarlo en tu plaza sin aprobación de la junta (Ley de Propiedad Horizontal, art. 17.5); solo hay que comunicarlo antes a la comunidad. Te ayudo con los datos técnicos','You can install it in your space without the board approving it (Spanish Horizontal Property Law, art. 17.5); the community only needs to be notified first. I help with the technical details','В вашем гаражном месте можно ставить без одобрения собрания (закон о собственности, ст. 17.5): нужно только заранее уведомить сообщество. Помогу с техническими данными')],
 [t('Puesta en marcha','Commissioning','Запуск'),t('Ajuste de la corriente de carga, prueba con tu coche, documentación de la instalación y explicación de cómo usarla. Normalmente en una jornada','Charging current set, tested with your car, installation documents and a walkthrough. Usually done in one day','Настройка тока зарядки, проверка с вашим авто, документы и объяснение, как пользоваться. Обычно за один день')]
 ]},
wifi:{
 fig:{src:'img/wifi-armario-ejemplo.webp',w:720,h:960,cap:t('Ejemplo de armario de red ordenado (imagen ilustrativa, no es una instalación concreta)','Example of a tidy network cabinet (illustrative image, not a specific installation)','Пример аккуратного сетевого шкафа (иллюстрация, не конкретный объект)')},
 h:t('Qué instalamos','What we install','Что устанавливаем'),
 how:t('Antes de instalar revisamos la cobertura y proponemos dónde colocar cada equipo. La velocidad real depende de tu conexión a internet y de la vivienda.','Before installing we check coverage and suggest where each unit should go. Real speed depends on your internet connection and your property.','Перед установкой проверяем покрытие и предлагаем, где разместить каждое устройство. Реальная скорость зависит от вашего интернета и дома.'),
 items:[
 [t('WiFi Mesh y WiFi 7','Mesh WiFi & WiFi 7','Mesh WiFi и WiFi 7'),t('WiFi 7 es el estándar más reciente: más rápido y estable con dispositivos compatibles. Mesh une varios puntos en una sola red: pasas de una habitación a otra sin perder la conexión. También pueden crear una red aparte para dispositivos IoT y una red de invitados.','WiFi 7 is the latest standard: faster and more stable on compatible devices. Mesh links several units into one network, so you move between rooms without dropping the connection. They can also provide a separate IoT network and a guest network.','WiFi 7 — новейший стандарт: выше скорость и стабильнее связь на совместимых устройствах. Mesh объединяет несколько точек в одну сеть: вы переходите из комнаты в комнату практически без обрывов. Также могут создавать отдельную сеть для IoT-устройств и гостевую сеть.'),['img/wifi-mesh7.jpg','img/wifi-deco.jpg']],
 ['Starlink',t('Internet donde no llega la fibra; acceso autónomo a internet incluso en los lugares más remotos','Internet where there is no fibre; independent internet access even in the most remote places','Интернет там, где нет оптики; автономный доступ к интернету даже в самых удалённых местах'),'img/wifi-starlink.jpg'],
 [t('Cámaras de videovigilancia','CCTV cameras','Камеры видеонаблюдения'),t('Cámaras IP con grabación de vídeo de alta calidad y acceso desde el móvil; archivo en tu propio servidor o en la nube','IP cameras with high-quality video recording and phone access; archive stored on your own server or in the cloud','IP-камеры с записью видео высокого качества и доступом с телефона, хранение архива на вашем сервере или в облаке'),'img/wifi-cctv.jpg'],
 [t('Cableado y armario de red','Network cabling and cabinet','Кабельная сеть и сетевой шкаф'),t('Cableado de red, panel de conexiones y switch PoE: todo para una internet rápida en casa y para configurar y hacer funcionar las cámaras de videovigilancia','Network cabling, patch panel and PoE switch: everything for fast home internet and for setting up and running CCTV cameras','Прокладка сети, патч-панель, PoE-коммутатор — всё для высокой скорости интернета в доме, настройки и работы камер видеонаблюдения'),'img/wifi-rack.jpg']
 ]},
shelly:{
 h:t('Qué controlamos y con qué','What we control and with what','Что управляем и какие модули ставим'),
 how:t('Los módulos se instalan detrás del interruptor que ya tienes: sin obras ni rozas, por WiFi, compatibles con Apple Home y Google Home, y se controlan también desde la app propia de Shelly. El interruptor de pared sigue funcionando.','Modules fit behind your existing switch: no building work, WiFi-based, works with Apple Home and Google Home, and can also be controlled in the Shelly app. Your wall switch keeps working.','Модули ставятся за уже существующий выключатель: без штроб и ремонта, по WiFi, работают с Apple Home и Google Home, а также в собственном приложении Shelly. Обычный выключатель продолжает работать.'),
 items:[
 ['Shelly 1 / 1PM',t('Una luz o una carga (el 1PM muestra el consumo)','One light or load (1PM shows consumption)','Один свет или одна нагрузка (1PM показывает потребление)')],
 ['Shelly 2PM',t('Persianas, toldos y cortinas motorizadas','Motorised blinds, shutters and awnings','Жалюзи, рольставни, маркизы (мотор)')],
 ['Shelly Dimmer',t('Regula la intensidad de la luz','Dims the light','Диммирует свет')],
 ['Shelly DALI Dimmer',t('Líneas de iluminación DALI','DALI lighting lines','Линии освещения DALI')],
 ['Shelly i4 Mini',t('Convierte pulsadores en escenas y automatismos','Turns wall buttons into scenes and automations','Превращает кнопки в сценарии и автоматизации')],
 ['Shelly Plug PM',t('Enchufe inteligente con medición de consumo','Smart plug with energy metering','Умная розетка с замером потребления')],
 ['Shelly EM',t('Medidor de energía de toda la vivienda','Whole-home energy meter','Учёт энергии всей квартиры')],
 ['Shelly Flood',t('Sensor de inundación','Flood sensor','Датчик протечки')],
 [t('Sensores','Sensors','Датчики'),t('Puertas, movimiento, temperatura','Doors, motion, temperature','Двери, движение, температура')]
 ]}};
/* EV charger calculator. Client prices incl. IVA (charger = supplier price + margin). Edit numbers only; thumbnails are own schematic drawings (img/ev-*.svg). */
var EV_RUN=[{m:10,c:{1:67.5,3:112.5},r:{1:137.36,3:193.88}},{m:20,c:{1:90.0,3:150.0},r:{1:171.7,3:242.35}},{m:40,c:{1:211.2,3:300.0},r:{1:484.7,3:484.7}},{m:60,c:{1:316.8,3:450.0},r:{1:727.05,3:727.05}}];
var EV_MK={charger:1.05,mat:1.10,cable:2.20,work:500};
var EV_BUY={'tesla-7':[499,0],'tesla-22':[499,0],'huawei-7':[407,0],'fox-l07p':[417.45,0],'policharger-7':[570,0],'schneider-charge':[665,0],'simon-7':[875,1],'v2c-7':[705.95,1],'huawei-22':[451,0],'policharger-22':[690,0],'v2c-22':[937.35,1]};
var EV_PROT={1:128.58,3:380.43};
var evPrice=function(e,i){var b=EV_BUY[e.id],ph=e.ph,R=EV_RUN[i];var v=b[0]*EV_MK.charger+(b[1]?0:EV_PROT[ph]*EV_MK.mat)+R.r[ph]*EV_MK.mat+R.c[ph]*EV_MK.cable+EV_MK.work;return Math.ceil(v/10-1e-9)*10-11;};
var EV=[
 {id:'tesla-7',b:'Tesla',m:'Wall Connector',ph:1,kw:'7,4',g:'7–7,4 kW',p:499,opt:{p:385,l:t('Añadir medidor dinámico Tesla (ajusta la carga a la potencia contratada, evita saltos del general)','Add Tesla dynamic power meter (adjusts charging to your contracted power, avoids main breaker trips)','Добавить динамический измеритель мощности Tesla (подстраивает зарядку под доступную мощность, не выбивает автомат)'),s:t('Medidor dinámico Tesla','Tesla dynamic meter','Динамический измеритель Tesla')},d:t('Manguera incluida · WiFi y app Tesla · diseño compacto · válido para cualquier coche eléctrico con conector tipo 2','Cable included · WiFi and Tesla app · compact design · works with any EV with a Type 2 connector','Кабель в комплекте · WiFi и приложение Tesla · компактный дизайн · подходит любому электромобилю с разъёмом Type 2')},
 {id:'tesla-22',b:'Tesla',m:'Wall Connector',ph:3,kw:'22',g:'22 kW',p:499,d:t('Manguera incluida · WiFi y app Tesla · diseño compacto · válido para cualquier coche eléctrico con conector tipo 2','Cable included · WiFi and Tesla app · compact design · works with any EV with a Type 2 connector','Кабель в комплекте · WiFi и приложение Tesla · компактный дизайн · подходит любому электромобилю с разъёмом Type 2')},
 {id:'fox-l07p',b:'Fox ESS',m:'L07P',ph:1,kw:'7,3',g:'7–7,4 kW',p:438,opt:{p:98,l:t('Añadir medidor Fox ESS SDM120CT (balanceo de carga y excedentes solares)','Add Fox ESS SDM120CT meter (load balancing and solar surplus)','Добавить счётчик Fox ESS SDM120CT (балансировка нагрузки и солнечные излишки)'),s:t('Medidor Fox ESS','Fox ESS meter','Счётчик Fox ESS')},d:t('Manguera 5 m · conexión sencilla a inversores Fox ESS · app FoxSwitch · IP55 apto exterior','5 m cable · easy connection to Fox ESS inverters · FoxSwitch app · IP55 outdoor-ready','Кабель 5 м · лёгкое подключение к инверторам Fox ESS · приложение FoxSwitch · IP55 для установки на улице')},
 {id:'v2c-7',b:'V2C',m:'Trydan',ph:1,kw:'7,4',g:'7–7,4 kW',p:741,d:t('Manguera 5 m · protecciones integradas · se conecta a inversores Huawei, Fronius, SMA y más · hecho en España','5 m cable · built-in protections · connects to Huawei, Fronius, SMA and other inverters · made in Spain','Кабель 5 м · защиты встроены · подключается к инверторам Huawei, Fronius, SMA и другим · сделано в Испании')},
 {id:'v2c-22',b:'V2C',m:'Trydan',ph:3,kw:'22',g:'22 kW',p:984,d:t('Manguera 5 m · incluye cuadro de protecciones 40A · se conecta a inversores Huawei, Fronius, SMA y más · hecho en España','5 m cable · 40A protection board included · connects to Huawei, Fronius, SMA and other inverters · made in Spain','Кабель 5 м · щиток защит 40A в комплекте · подключается к инверторам Huawei, Fronius, SMA и другим · сделано в Испании')},
 {id:'huawei-7',b:'Huawei',m:'WiFi',ph:1,kw:'7,4',g:'7–7,4 kW',p:427,d:t('Conexión sencilla al inversor solar Huawei · carga con excedente solar · RFID y app FusionSolar · toma tipo 2, sin manguera','Easy connection to Huawei solar inverters · solar surplus charging · RFID and FusionSolar app · Type 2 socket, no cable','Лёгкое подключение к солнечному инвертору Huawei · зарядка от излишков солнца · RFID и приложение FusionSolar · розетка Type 2, без кабеля')},
 {id:'policharger-7',b:'Policharger',m:'ON-T',ph:1,kw:'7,4',g:'7–7,4 kW',p:599,d:t('Manguera 5 m · IP65 apto exterior · pantalla LCD y teclado táctil · tarjeta RFID y balanceo dinámico','5 m cable · IP65 outdoor-ready · LCD screen and touch keypad · RFID card and dynamic load balancing','Кабель 5 м · IP65 для установки на улице · LCD-экран и сенсорные кнопки · RFID-карта и динамическая балансировка')},
 {id:'schneider-charge',b:'Schneider Electric',m:'Charge',ph:1,kw:'7,4',g:'7–7,4 kW',p:698,d:t('Manguera 5 m · app Wiser Home · WiFi y Ethernet · marca Schneider Electric','5 m cable · Wiser Home app · WiFi and Ethernet · Schneider Electric brand','Кабель 5 м · приложение Wiser Home · WiFi и Ethernet · бренд Schneider Electric')},
 {id:'simon-7',b:'Simon',m:'',ph:1,kw:'7,4',g:'7–7,4 kW',p:919,d:t('Manguera 5 m · protecciones y soporte de manguera incluidos · app Simon Plug&Drive por Bluetooth · IP54 apto exterior','5 m cable · protections and cable holder included · Simon Plug&Drive app via Bluetooth · IP54 outdoor-ready','Кабель 5 м · защиты и держатель кабеля в комплекте · приложение Simon Plug&Drive по Bluetooth · IP54 для установки на улице')},
 {id:'huawei-22',b:'Huawei',m:'WiFi',ph:3,kw:'22',g:'22 kW',p:474,d:t('Conexión sencilla al inversor solar Huawei · cambia de trifásica a monofásica con poco sol · RFID y app · toma tipo 2, sin manguera','Easy connection to Huawei solar inverters · switches three-phase to single-phase in low sun · RFID and app · Type 2 socket, no cable','Лёгкое подключение к солнечному инвертору Huawei · переключается с трёх фаз на одну при слабом солнце · RFID и приложение · розетка Type 2, без кабеля')},
 {id:'policharger-22',b:'Policharger',m:'ON-T23',ph:3,kw:'22',g:'22 kW',p:725,d:t('Manguera 5 m · IP65 apto exterior · pantalla LCD y teclado táctil · tarjeta RFID y balanceo dinámico','5 m cable · IP65 outdoor-ready · LCD screen and touch keypad · RFID card and dynamic load balancing','Кабель 5 м · IP65 для установки на улице · LCD-экран и сенсорные кнопки · RFID-карта и динамическая балансировка')},
];
var INFO_ONLY=true; /* true: show only the info block (no prices/calculator) */
var S=[
{id:'shelly',fields:[
 {l:t('Puntos de luz / interruptores','Lights / switches','Свет / выключатели'),o:qty(10,55)},
 {l:t('Persianas motorizadas','Motorised blinds','Жалюзи / рольставни'),o:qty(8,85)},
 {l:t('Enchufes o consumos controlados','Controlled sockets / loads','Управляемые розетки / нагрузки'),o:qty(6,45)},
 {l:t('Apple Home / Google Home y escenas','Apple Home / Google Home and scenes','Apple Home / Google Home и сценарии'),o:[{n:t('No','No','Нет'),p:0},{n:t('Sí, configuración completa','Yes, full set-up','Да, полная настройка'),p:60}]}
 ],name:t('Domótica con Shelly','Shelly home automation','Домашняя автоматика Shelly')},
{id:'wifi',fields:[
 {l:t('Diagnóstico de cobertura WiFi','WiFi coverage diagnosis','Диагностика покрытия WiFi'),o:[{n:t('No','No','Нет'),p:0},{n:t('Sí (1ª hora)','Yes (1st hour)','Да (1-й час)'),p:80}]},
 {l:t('Puntos de acceso (instalación y config.)','Access points (install & config)','Точки доступа (монтаж и настройка)'),o:qty(6,60)},
 {l:t('Líneas de cable de red Cat6 con tubo','Cat6 network cable runs in conduit','Кабельные линии Cat6 в трубе'),o:qty(10,90)},
 {l:t('Cámaras CCTV (instalación)','CCTV cameras (installation)','Камеры CCTV (монтаж)'),o:qty(8,70)},
 {l:t('Instalación de Starlink','Starlink installation','Установка Starlink'),o:[{n:t('No','No','Нет'),p:0},{n:t('Sí','Yes','Да'),p:120}]}
 ],extra:t('El equipo (puntos de acceso, cámaras, grabador) se presupuesta aparte según el modelo.','Equipment (access points, cameras, recorder) is quoted separately by model.','Оборудование (точки доступа, камеры, регистратор) считается отдельно по модели.'),name:t('Redes, WiFi y CCTV','Networks, WiFi and CCTV','Сети, WiFi и CCTV')},
{id:'ev',fields:[
 {l:t('Distancia del cuadro al cargador','Distance from panel to charger','Расстояние от щита до зарядки'),req:1,o:[{n:t('Hasta 10 m','Up to 10 m','До 10 м'),p:520},{n:t('10–20 m','10–20 m','10–20 м'),p:680},{n:t('20–30 m','20–30 m','20–30 м'),p:850},{n:t('Más de 30 m (desde)','Over 30 m (from)','Более 30 м (от)'),p:1050}]},
 {l:t('Alimentación','Supply','Питание'),o:[{n:t('Monofásica 7,4 kW','Single-phase 7.4 kW','Однофазная 7,4 кВт'),p:0},{n:t('Trifásica 11 kW o más','Three-phase 11 kW or more','Трёхфазная 11 кВт и более'),p:120}]},
 {l:t('Cargador (precio del equipo + IVA)','Charger (equipment price + VAT)','Зарядка (цена оборудования + IVA)'),dep:{on:1,map:[[{n:t("Ya tengo cargador / lo suministra el cliente","I already have a charger / customer supplies it","Зарядка уже есть / привозит клиент"),p:0},{n:t("V2C Trydan 7,4 kW con protecciones — 655 €","V2C Trydan 7.4 kW with protection kit — €655","V2C Trydan 7,4 кВт с защитами — 655 €"),p:655},{n:"Scame 7 kW Tipo 2 — 480 €",p:480},{n:"Proxe 7 kW Tipo 2 — 510 €",p:510},{n:"Huawei 7,4 kW WiFi — 415 €",p:415},{n:"Schneider EVlink Home 7,4 kW — 415 €",p:415},{n:"Schneider Charge 7,4 kW — 615 €",p:615},{n:"Simon 7,4 kW — 810 €",p:810}],[{n:t("Ya tengo cargador / lo suministra el cliente","I already have a charger / customer supplies it","Зарядка уже есть / привозит клиент"),p:0},{n:t("V2C Trydan 22 kW con cuadro de protecciones — 870 €","V2C Trydan 22 kW with protection board — €870","V2C Trydan 22 кВт с щитком защит — 870 €"),p:870},{n:"Huawei 22 kW WiFi — 415 €",p:415},{n:"Policharger ON-T23 22 kW — 640 €",p:640}]]},o:[]},
 {l:t('Ubicación','Location','Место'),o:[{n:t('Vivienda o garaje propio','Home or private garage','Дом или свой гараж'),p:0},{n:t('Garaje comunitario','Community garage','Общий гараж'),p:120}]}
 ],extra:t('Incluye línea dedicada, magnetotérmico y diferencial tipo A/HI. El cargador solo se suma si lo eliges en la lista.','Includes dedicated line, breaker and type A/HI RCD. A charger is added only if you pick one from the list.','Включает отдельную линию, автомат и УЗО типа A/HI. Зарядка добавляется, только если выбрать её в списке.'),name:t('Cargador para coche eléctrico','EV charger','Зарядка для электромобиля')},
{id:'electric',fields:[
 {l:t('Puntos nuevos (enchufe, interruptor, luz)','New points (socket, switch, light)','Новые точки (розетка, выключатель, свет)'),o:qty(20,35)},
 {l:t('Cuadro eléctrico nuevo','New electrical panel','Новый электрощит'),o:[{n:t('No','No','Нет'),p:0},{n:t('Pequeño (hasta ~8 circuitos)','Small (up to ~8 circuits)','Малый (до ~8 линий)'),p:450},{n:t('Mediano (hasta ~14)','Medium (up to ~14)','Средний (до ~14)'),p:650},{n:t('Grande (más de 14)','Large (over 14)','Большой (более 14)'),p:900}]},
 {l:t('Sustitución de automáticos / diferenciales','Replacing breakers / RCDs','Замена автоматов / УЗО'),o:qty(10,60)},
 {l:t('Diagnóstico de avería','Fault diagnosis','Диагностика неисправности'),o:[{n:t('No','No','Нет'),p:0},{n:t('Sí (1ª hora)','Yes (1st hour)','Да (1-й час)'),p:80}]}
 ],name:t('Instalación y reparación eléctrica','Electrical installation and repair','Электромонтаж и ремонт')},
{id:'solar',fields:[
 {l:t('Potencia fotovoltaica','PV power','Мощность солнечной станции'),req:1,o:[{n:'3 kWp',p:4500},{n:'5 kWp',p:6500},{n:'8 kWp',p:9800}]},
 {l:t('Batería','Battery','Батарея'),o:[{n:t('Sin batería','No battery','Без батареи'),p:0},{n:'5 kWh',p:2200},{n:'10 kWh',p:3800}]}
 ],extra:t('Llave en mano. Depende del tejado, la distancia al cuadro y la distribución: se confirma tras ver fotos o visitar.','Turnkey. Depends on roof, distance to the panel and layout: confirmed after photos or a visit.','Под ключ. Зависит от крыши, расстояния до щита и компоновки: уточняется по фото или после осмотра.'),name:t('Energía solar (PV)','Solar PV','Солнечная энергия (PV)')}
];
var tx=function(x){return typeof x==='string'?x:x[L];};
var fmt2=function(n){return new Intl.NumberFormat(L==='es'?'es-ES':L==='ru'?'ru-RU':'en-GB',{minimumFractionDigits:2,maximumFractionDigits:2}).format(n);};
var net=function(n){return fmt2(n/1.21)+' € '+tx(UI.evnovat);};
var fmt=function(n){return new Intl.NumberFormat(L==='es'?'es-ES':L==='ru'?'ru-RU':'en-GB').format(n);};

function ld(id){try{return JSON.parse(sessionStorage.getItem('evolink_'+id))||{};}catch(e){return {};}}
function sv(id,o){try{var c=ld(id);for(var k in o)c[k]=o[k];sessionStorage.setItem('evolink_'+id,JSON.stringify(c));}catch(e){}}
function gs(k,v){try{if(v===undefined)return sessionStorage.getItem('evolink_'+k);if(v===null)sessionStorage.removeItem('evolink_'+k);else sessionStorage.setItem('evolink_'+k,v);}catch(e){return null;}}
function buildEv(body){
 var box=document.createElement('div');box.className='ev-calc';
 var head=document.createElement('div');head.className='ev-head';var h=document.createElement('h4');h.textContent=tx(UI.evh);head.appendChild(h);var pr=document.createElement('div');pr.className='ev-price';pr.setAttribute('aria-live','polite');head.appendChild(pr);box.appendChild(head);
 var row=function(label){var l=document.createElement('label');l.className='calc-row';var sp=document.createElement('span');sp.textContent=tx(label);l.appendChild(sp);return l;};
 var opt=function(sel,v,txt){var o=document.createElement('option');o.value=v;o.textContent=txt;sel.appendChild(o);};
 var rP=row(UI.evph),sP=document.createElement('select');opt(sP,'',tx(UI.choose));opt(sP,'1',tx(UI.ev1));opt(sP,'3',tx(UI.ev3));rP.appendChild(sP);box.appendChild(rP);
 var rK=row(UI.evkw),sK=document.createElement('select');sK.disabled=true;opt(sK,'',tx(UI.choose));rK.appendChild(sK);
 var lab=document.createElement('div');lab.className='calc-row';var ls=document.createElement('span');ls.textContent=tx(UI.evmodel);lab.appendChild(ls);
 var btn=document.createElement('button');btn.type='button';btn.className='ev-sel';btn.disabled=true;btn.setAttribute('aria-haspopup','listbox');btn.setAttribute('aria-expanded','false');lab.appendChild(btn);
 var list=document.createElement('div');list.className='ev-list';list.setAttribute('role','listbox');list.hidden=true;lab.appendChild(list);box.appendChild(lab);
 var rD=row(UI.evdist),sD=document.createElement('select');var dl=function(i){var lo=i?EV_RUN[i-1].m:0;return lo+'–'+EV_RUN[i].m+' '+(L==='ru'?'м':'m');};
 EV_RUN.forEach(function(r,i){opt(sD,String(i),dl(i));});rD.appendChild(sD);box.appendChild(rD);
 var runTxt=function(){return tx(UI.evrun).replace('{n}',EV_RUN[+sD.value].m);};
 var out=document.createElement('div');out.className='calc-out';box.appendChild(out);
 var note=document.createElement('p');note.className='calc-note';note.textContent=tx(UI.evnote);box.appendChild(note);
 body.appendChild(box);
 var cur=null,optOn=false;
 var PHOTO=['tesla-7','tesla-22','huawei-7','huawei-22','fox-l07p','schneider-charge','policharger-7','policharger-22','simon-7','v2c-7','v2c-22'];var thumb=function(e,n){var im=document.createElement('img');im.src=BASE+'img/ev-'+e.id+(PHOTO.indexOf(e.id)>-1?'.webp':'.svg');im.alt='';im.width=n;im.height=n;im.loading='lazy';return im;};
 var KW=L==='ru'?'кВт':'kW';var title=function(e){return e.b+(e.m?' '+e.m:'')+' · '+e.kw+' '+KW;};
 var paint=function(){btn.innerHTML='';
  if(cur){btn.appendChild(thumb(cur,40));var s1=document.createElement('span');s1.className='ev-t';s1.textContent=title(cur);btn.appendChild(s1);}
  else{var s0=document.createElement('span');s0.className='ev-t ev-ph';s0.textContent=tx(UI.evpick);btn.appendChild(s0);}
  var c=document.createElement('i');c.className='ev-c';c.setAttribute('aria-hidden','true');c.textContent='▾';btn.appendChild(c);};
 var close=function(){list.hidden=true;btn.setAttribute('aria-expanded','false');};
 var items=function(){return EV.filter(function(e){return String(e.ph)===sP.value&&e.g===sK.value;}).sort(function(a,b){var o=function(e){return e.b==='Huawei'?0:e.b==='V2C'?1:2;};return o(a)-o(b)||a.p-b.p;});};
 var upd=function(){
  sv('ev',{p:sP.value,id:cur?cur.id:'',d:sD.value,o:optOn});
  if(!cur){
   if(sP.value){var mn=Math.min.apply(null,EV.filter(function(e){return String(e.ph)===sP.value;}).map(function(e){return evPrice(e,+sD.value);}));
    pr.innerHTML='<small class="ev-from">'+tx(UI.evfrom)+'</small><strong>≈ '+fmt(mn)+' € <small>'+tx(UI.evvat)+'</small></strong><em>'+net(mn)+'</em>';
    out.innerHTML='<div class="calc-empty">'+tx(UI.evexact)+'</div><p class="ev-note">'+runTxt()+'</p>';}
   else{pr.innerHTML='';out.innerHTML='<div class="calc-empty">'+tx(UI.empty)+'</div>';}
   return;}
  var ox=(optOn&&cur.opt)?cur.opt.p:0;var total=evPrice(cur,+sD.value)+ox;
  var lines=[tx(UI.evph)+': '+tx(cur.ph===1?UI.ev1:UI.ev3),tx(UI.evcharger)+': '+title(cur),tx(UI.evdist)+': '+dl(+sD.value)];if(ox)lines.push(tx(cur.opt.s));
  var msg=tx(UI.evhello)+'\n\n*'+tx(UI.evsel)+'*\n• '+lines.join('\n• ')+'\n\n*'+tx(UI.approx)+':* ≈ '+fmt(total)+' € ('+tx(UI.evvat)+')';
  var href='https://wa.me/34671997560?text='+encodeURIComponent(msg);
  pr.innerHTML='<strong>≈ '+fmt(total)+' € <small>'+tx(UI.evvat)+'</small></strong><em>'+net(total)+'</em>';
  out.innerHTML='<p class="ev-incl">'+tx(UI.evcharger)+(ox?' + '+tx(cur.opt.s):'')+' + '+tx(UI.evinst)+'</p><p class="ev-note">'+runTxt()+'</p>'+(cur.opt?'<label class="ev-extra"><input type="checkbox" id="evopt"'+(optOn?' checked':'')+'><span>'+tx(cur.opt.l)+'</span></label>':'')
   +'<a class="cta-btn" target="_blank" rel="noopener" href="'+href+'">'+tx(UI.wa)+'</a>';};
 var build=function(){list.innerHTML='';items().forEach(function(e){
   var o=document.createElement('button');o.type='button';o.className='ev-opt';o.setAttribute('role','option');o.setAttribute('aria-selected',cur&&cur.id===e.id?'true':'false');
   o.appendChild(thumb(e,56));var m=document.createElement('span');m.className='ev-m';var a=document.createElement('b');a.textContent=title(e);var d=document.createElement('small');d.textContent=tx(e.d);m.appendChild(a);m.appendChild(d);o.appendChild(m);
   o.addEventListener('click',function(){cur=e;optOn=false;paint();close();upd();btn.focus();});list.appendChild(o);});};
 out.addEventListener('change',function(ev){if(ev.target&&ev.target.id==='evopt'){optOn=ev.target.checked;upd();}});
 sP.addEventListener('change',function(){cur=null;optOn=false;close();sK.innerHTML='';opt(sK,'',tx(UI.choose));
  if(!sP.value){sK.disabled=true;btn.disabled=true;paint();upd();return;}
  var g=[];EV.forEach(function(e){if(String(e.ph)===sP.value&&g.indexOf(e.g)<0)g.push(e.g);});
  g.forEach(function(x){opt(sK,x,x.replace('kW',KW));});sK.disabled=false;
  if(g.length===1){sK.value=g[0];btn.disabled=false;build();}else{btn.disabled=true;}
  paint();upd();});
 sD.addEventListener('change',function(){upd();});
 sK.addEventListener('change',function(){cur=null;close();btn.disabled=!sK.value;if(sK.value)build();paint();upd();});
 btn.addEventListener('click',function(){var o=list.hidden;list.hidden=!o;btn.setAttribute('aria-expanded',String(o));});
 box.addEventListener('keydown',function(e){if(e.key==='Escape'&&!list.hidden){close();btn.focus();}});
 document.addEventListener('click',function(e){if(!lab.contains(e.target))close();});
 var S=ld('ev');
 if(S.p){sP.value=S.p;sP.dispatchEvent(new Event('change'));
  if(S.d!==undefined&&EV_RUN[+S.d])sD.value=S.d;
  if(S.id){var f=EV.filter(function(e){return e.id===S.id&&String(e.ph)===S.p;})[0];if(f){cur=f;optOn=!!S.o&&!!f.opt;}}}
 paint();upd();
}
var cards=document.querySelectorAll('details.calc[data-svc]');
cards.forEach(function(d){var box=d.closest('.service');if(!box)return;box.classList.add('has-calc');
 box.addEventListener('click',function(e){if(e.target.closest('summary,a,select,label,.calc-body'))return;d.open=!d.open;});});
cards.forEach(function(d){
 var svc=S.filter(function(s){return s.id===d.dataset.svc;})[0]; if(!svc)return;
 d.querySelector('summary').textContent=tx(svc.id==='ev'?UI.evsum:(INFO_ONLY?UI.moreinfo:UI.summary));
 var body=d.querySelector('.calc-body'), sels=[];
 var pageMode=d.hasAttribute('data-page');
 if(!pageMode){var S0=ld(svc.id);if(S0.open)d.open=true;
  d.addEventListener('toggle',function(){sv(svc.id,{open:d.open});if(d.open)gs('last',svc.id);});
  d.addEventListener('click',function(){gs('last',svc.id);});
  if(gs('go')&&gs('last')===svc.id){var tg=d.closest('.service')||d;tg.style.scrollMarginTop='170px';var go=function(){setTimeout(function(){if(d.open){tg.scrollIntoView({block:'start'});}},60);};if(document.readyState==='complete')go();else window.addEventListener('load',go);}}
 if(svc.id==='ev'){buildEv(body);
  if(pageMode){d.open=true;return;}
  var lk=document.createElement('a');lk.className='ev-more';lk.href=({es:'cargador-coche-electrico/',en:'ev-charger-installation/',ru:'ustanovka-zaryadki-elektromobilya/'})[L];lk.textContent=tx(UI.evmore);body.appendChild(lk);return;}
 var inf=INFO[svc.id];
 if(inf){var ib=document.createElement('div');ib.className='calc-info';
  var h=document.createElement('h4');h.textContent=tx(inf.h);ib.appendChild(h);
  var ul=document.createElement('ul');inf.items.forEach(function(it){var li=document.createElement('li');var b=document.createElement('b');b.textContent=tx(it[0]);
   if(it[2]){li.className='has-img'+(Array.isArray(it[2])?' multi':'');var th=document.createElement('div');th.className='thumbs';[].concat(it[2]).forEach(function(src){var im=document.createElement('img');im.src=BASE+src;im.alt='';im.width=88;im.height=88;im.loading='lazy';th.appendChild(im);});li.appendChild(th);var dv=document.createElement('div');dv.appendChild(b);var sp=document.createElement('span');sp.textContent=tx(it[1]);dv.appendChild(sp);li.appendChild(dv);}
   else{li.appendChild(b);var d0=tx(it[1]);if(d0.length>1&&d0.charAt(1)===d0.charAt(1).toLowerCase()&&d0.charAt(0)!==d0.charAt(0).toLowerCase())d0=d0.charAt(0).toLowerCase()+d0.slice(1);li.appendChild(document.createTextNode(' — '+d0));}
   ul.appendChild(li);});ib.appendChild(ul);
  if(inf.fig){var fg=document.createElement('figure');fg.className='calc-fig';var fi=document.createElement('img');fi.src=BASE+inf.fig.src;fi.alt=tx(inf.fig.cap);fi.width=inf.fig.w;fi.height=inf.fig.h;fi.loading='lazy';var fc=document.createElement('figcaption');fc.textContent=tx(inf.fig.cap);fg.appendChild(fi);fg.appendChild(fc);ib.appendChild(fg);}
  var p=document.createElement('p');p.textContent=tx(inf.how);ib.appendChild(p);body.appendChild(ib);}
 if(svc.id==='ev')return;
 (INFO_ONLY?[]:svc.fields).forEach(function(f,i){
  var lab=document.createElement('label'); lab.className='calc-row';
  var sp=document.createElement('span'); sp.textContent=tx(f.l); lab.appendChild(sp);
  var sel=document.createElement('select');
  var fill=function(){sel.innerHTML='';if(f.req){var ph=document.createElement('option');ph.value='';ph.textContent=tx(UI.choose);sel.appendChild(ph);}
   f.o.forEach(function(o,j){var op=document.createElement('option');op.value=String(j);op.textContent=tx(o.n);sel.appendChild(op);});};
  lab.appendChild(sel); body.appendChild(lab); sels.push(sel); sel.addEventListener('change',upd);
  if(f.dep){var setList=function(){f.o=f.dep.map[+sels[f.dep.on].value];fill();};setList();sels[f.dep.on].addEventListener('change',function(){setList();upd();});}
  else fill();
 });
 if(INFO_ONLY)return;
 var out=document.createElement('div'); out.className='calc-out'; body.appendChild(out);
 var note=document.createElement('p'); note.className='calc-note'; note.textContent=(svc.extra?tx(svc.extra)+' ':'')+tx(UI.note); body.appendChild(note);
 function upd(){
  sv(svc.id,{v:sels.map(function(x){return x.value;})});
  var total=0,lines=[],any=false,missing=false;
  svc.fields.forEach(function(f,i){
   var v=sels[i].value;
   if(v===''){ if(f.req)missing=true; return; }
   var o=f.o[+v]; total+=o.p;
   var name=tx(o.n); var isZero=(o.p===0)&&(/^(0|No|Нет)$/.test(name));
   if(o.p>0||(!isZero&&f.req)){any=true;lines.push(tx(f.l)+': '+name);}
   else if(!isZero&&o.p===0){lines.push(tx(f.l)+': '+name);}
  });
  if(!any||missing){out.innerHTML='<div class="calc-empty">'+tx(UI.empty)+'</div>';return;}
  var msg=tx(UI.hello)+' «'+tx(svc.name)+'».\n'+tx(UI.chosen)+':\n- '+lines.join('\n- ')+'\n'+tx(UI.approx)+': ≈ '+fmt(total)+' € '+tx(UI.vat);
  var href='https://wa.me/34671997560?text='+encodeURIComponent(msg);
  out.innerHTML='<div class="calc-total"><span>'+tx(UI.est)+'</span><strong>≈ '+fmt(total)+' € <small>'+tx(UI.vat)+'</small></strong></div><a class="cta-btn" target="_blank" rel="noopener" href="'+href+'">'+tx(UI.wa)+'</a>';
 }
 var SV=ld(svc.id).v;
 if(SV&&SV.length===sels.length){sels.forEach(function(x,i){var keep=SV[i];x.value=keep;if(x.value!==keep)x.value=x.options.length?x.options[0].value:'';x.dispatchEvent(new Event('change'));});
  sels.forEach(function(x,i){if(x.querySelector('option[value="'+SV[i]+'"]'))x.value=SV[i];});}
 upd();
});
setTimeout(function(){gs('go',null);},1500);
document.querySelectorAll('.lang-switch a').forEach(function(a){a.addEventListener('click',function(){gs('go','1');});});
})();
