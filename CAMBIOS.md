# Historial de cambios

Todo lo que ha cambiado en la trilogía **Ascua** (la víspera, la historia principal y la secuela), versión por versión, desde la primera. La versión más nueva va arriba.

Cada versión se reparte en:
- **Añadido:** lo nuevo.
- **Cambiado:** lo que ya estaba y funciona distinto.
- **Arreglado:** los fallos corregidos.

Las versiones para descargar están en [Releases](https://github.com/ComandersX/ascua-bajo-las-raices/releases). La web siempre lleva la última.

---

## Sin publicar todavía

Cambios que ya se pueden probar en la web y que entrarán en la próxima versión para Windows y móvil.

**Añadido**
- **Cada llama tiene su arma de serie y su forma de atacar:**
  - **Ascua**, la aguja de siempre: tajos equilibrados.
  - **Pavesa**, dos *Dagas de chispa*: alcance corto pero muy rápidas; estoquea alternando una daga y otra, y cada estocada la empuja un poco hacia delante.
  - **Tea**, un *Mazo de cera*: lento, golpea de arriba abajo y lanza lejos a lo que toca; si golpea hacia delante con los pies en el suelo, levanta una onda que alcanza a las criaturas que están un poco más allá.
  - Cada una lleva su arma a la espalda (se ve al elegir personaje, en el armario y jugando). El *Hilo de pábilo* y la *Despabiladera* siguen ganándose igual y sirven a las tres; se cambian en la pausa.
  - La mejora de la tienda «Aguja» pasa a llamarse «Filo» y sube el daño de cualquier arma.

**Cambiado**
- **La llama se mueve con más vida.** Se estira al despegar y se aplasta al caer, con un pequeño rebote que depende de la altura; se inclina hacia donde corre y hacia atrás al frenar; da un botecito en cada paso; se da la vuelta con un giro rápido en vez de cambiar de golpe; la capa se queda un poco atrás y vuela al caer; el golpe adelanta el cuerpo; al recibir un golpe se sacude, y de vez en cuando parpadea. Funciona igual para las cuatro llamas.
- **Los golpes se notan más:** cada impacto deja un destello en el punto donde da.
- **Aspectos:** las orejas y las hojas de las astas se mecen con el movimiento; las estelas raras, épicas y legendarias dejan un rastro de chispas de su color al correr y al embestir; en el armario la llama de la vista previa respira, mueve la capa y da algún saltito.
- **Tacto:** el golpe y la embestida pulsados un poco antes de tiempo ya no se pierden (se hacen en cuanto se puede), y al caer la llama pesa un poco más, para que no parezca que flota de bajada. La altura del salto no cambia.
- **Voces:** el tono propio de cada personaje ya no acelera ni frena tanto su forma de hablar.

---

## 1.17.1 · Arreglo de la sala en línea — 17-12-2026

**Cambiado**
- **La web empieza con una portada propia.** El título de cada parte y su resumen (por ejemplo, «Faltan veinticinco brasas de la Marcha…» en la secuela) ya no están encima del juego: salen en una pantalla previa con el botón *Entrar* (o Intro, o cualquier botón del mando). Dentro del juego sigue la pantalla de título de siempre, con Ascua y el nombre de la parte. En el móvil, en la app de Windows y al cambiar de parte desde *La trilogía* se entra directamente.

**Arreglado**
- **La pantalla temblaba sin parar al jugar en la sala de otra** (por ejemplo, entrar desde el PC en una sala abierta en el móvil). El juego de la invitada creía que el guardián menor de la zona acababa de caer en cada fotograma: sacudía la pantalla, repetía el aviso «Guardián menor vencido» y guardaba la partida. Ahora esa caída solo la decide quien abrió la sala.
- **Jugar en la sala de otra ya no guarda nada en tu ranura.** Antes, la partida que veías en la sala (que es la de la anfitriona) podía guardarse encima de la tuya.
- **Las llamas y los enemigos se mueven fluidos en la pantalla de la invitada**, aunque las fotos de la sala lleguen a ritmo irregular o el dispositivo que la abrió vaya justo. Antes avanzaban a tirones.

---

## 1.17.0 · Hasta cuatro llamas — 17-12-2026

**Añadido**
- **Hasta cuatro llamas a la vez**, en las tres partes:
  - En la misma pantalla: desde la pausa, *Jugar con otros › Llamar a otra llama*, tantas veces como llamas haya (hasta cuatro). Cada una entra con su mando; una de ellas puede usar el teclado.
  - En línea: la sala que se abre desde la pausa admite hasta tres invitadas, cada una en su dispositivo, con el mismo código de 4 cifras. Si la sala está llena, avisa: «Esa sala ya tiene cuatro llamas».
  - Cada llama tiene su color (J1 naranja, J2 azul, J3 verde, J4 rosa), su propia ropa y su panel de vida. Si dos están juntas, sus nombres se escalonan para no pisarse.
  - Una llama apagada queda en rescoldo y cualquiera de las otras puede reavivarla. La partida solo se pierde cuando se apagan todas.
  - Si una invitada se va, su plaza queda libre y otra puede entrar.
- **Decisiones en grupo:** votan todas las llamas encendidas y gana la opción más votada. Si hay empate, decide el azar.
- **Salas en la red local, sin internet** (solo en la app de Windows):
  - Al abrir una sala desde la pausa, se anuncia en la red de casa además de por internet.
  - En el menú, *Unirse en esta red* muestra las salas que hay en la red y se entra pulsando una.
  - Si una sala no aparece, se puede escribir su dirección. Quien abre la sala la ve en el aviso de arriba.
  - Solo se puede entrar en salas de la misma parte y la misma versión del juego.
  - La primera vez que se abra una sala, Windows puede preguntar por el cortafuegos: hay que permitir el acceso en redes privadas.
- **Crear sala** en el menú principal: carga tu partida (o empieza una nueva) y abre la sala nada más entrar a jugar. En la app de Windows se abre a la vez por internet y en la red local. Si vuelves al menú antes de jugar, no se abre.
- Logros: *Tres llamas* y *Cuatro llamas*.
- **Comprobación de versión al entrar en una sala**, por código o en la red local:
  - Solo entran las llamas que tienen la misma versión del juego que quien abrió la sala.
  - Si no coinciden, quien intenta entrar lo ve claro, por ejemplo: «Esa sala es de la versión 1.17.0 y tú tienes la 1.16.1: tenéis que jugar con la misma versión». Quien abrió la sala recibe un aviso de que alguien con otra versión ha intentado entrar.
  - También detecta las versiones anteriores a esta comprobación (la 1.16.1 y antes), en los dos sentidos.

**Cambiado**
- En la pausa de la app de Windows, la opción para abrir la sala se llama *Abrir sala (en línea y en esta red)*.
- *Jugar con otros*, en la pausa, ahora dice cuántas llamas sois («sois N de 4»). *Retirar las llamas de este equipo* quita las que juegan en la misma pantalla.
- El aviso de arriba de la sala dice cuántas llamas hay y cómo entrar: por código, por la red local o de las dos formas.
- Si no se consigue entrar en una sala (código equivocado, sala llena, otra versión…), el aviso dice «No se pudo entrar en la sala» en vez de «Fin de la partida en línea».
- Los logros «Terminar a dos llamas ×N» pasan a llamarse «Terminar en grupo ×N».

**Arreglado**
- En la app de Windows, el puntero del ratón no se veía en los menús. Ahora es una flecha, y una mano sobre lo que se puede pulsar. Jugando sigue oculto.

---

## 1.16.1 · El ratón en el PC — 17-12-2026

**Añadido**
- El ratón, en las tres partes. Jugando:
  - **Botón izquierdo:** golpear. Mantenerlo pulsado equivale a mantener la tecla.
  - **Botón derecho:** lanzar la Chispa Errante.
- En los menús:
  - el puntero elige la opción que tiene debajo y se vuelve una mano;
  - el clic acepta, el botón derecho vuelve atrás o cierra y la rueda sube y baja.
- En las filas con ‹ › (volumen, dificultad, voces, guía, nitidez, multiplicador a dos), el clic en la mitad izquierda baja el valor y en la derecha lo sube.
- En el armario, el clic en la mitad izquierda o derecha de una fila cambia la prenda.
- En la tienda, el primer clic elige y el segundo compra.
- En diálogos e historias, el clic pasa al texto siguiente; las respuestas de una conversación se eligen con un clic.
- En el mapa, la rueda acerca y aleja.
- Funciona en el título, las partidas, la dificultad, la elección de ascua, el armario, la pausa y sus grupos, las opciones, los controles, el mando, la crónica, las misiones, los logros, la trilogía, la tienda, el mapa y la revancha.
- En la app móvil funciona igual si se conecta un ratón; los controles táctiles no cambian.

**Arreglado**
- Un clic en cualquier sitio del título o de la pausa aceptaba la opción marcada aunque no la señalaras. Ahora solo cuenta el clic sobre una opción.

---

## 1.16.0 · Zonas nuevas — 17-12-2026

**Añadido**
- Una zona opcional en cada parte, con sus salas, criaturas, farol, tablillas, colores, música y ambiente:
  - **El Horizonte Roto** (historia principal): ruinas al este de la Grieta del Deshielo, tras una pared agrietada. Vecino: Sebo, el que cava. Guardián menor: **el Centinela de Cera**. Premio: Capa del Horizonte.
  - **El Faro Enterrado** (secuela): un faro de la Era del Faro bajo la Corteza Baja. Vecino: Fanal, el farero. Guardián menor: **la Polilla del Fanal**. Premio: Llama del Fanal.
  - **La Cripta de las Eras** (la víspera): se abre al oeste de la Raíz Honda al vencer a la Raíz Joven. Vecina: Mecha, la enterradora. Guardián menor: **el Escarabajo de las Lápidas**. Premio: Estela de Lápida.
- **Guardianes menores**: criaturas enormes con nombre y barra de vida que no salen de su sala, anuncian cada golpe (ondas por el suelo o lluvia de luces) y atacan más fuerte a mitad de vida. Al vencerlos se abre su puerta, también en las partidas guardadas.
- Una misión nueva por parte, con decisión para el legado; en dos se puede acoger a los hijos de dos fuegos.
- Un logro por cada guardián menor y tres prendas épicas nuevas en el armario.
- **La app de Android e iOS trae las tres partes**, con «Trilogía» en el menú principal. Cada parte guarda sus partidas.

**Cambiado**
- La web genera la precuela y la secuela con el mismo constructor que la historia principal.

**Arreglado**
- En la Cripta de las Eras se veían de fondo las casas del pueblo.
- Una frase de Mecha daba por hecho que la Marcha ya había salido; ahora sale «mañana», como en el resto de la víspera.

Las zonas se tallan en roca que no se usaba: los pasadizos secretos y los escondites siguen en su sitio.

---

## 1.15.0 · Cada ascua con su carácter — 17-12-2026

**Añadido**
- **Un carácter para cada ascua**, con frases propias y su voz en los momentos que importan: descansar, vencer a un guardián, volver de apagarse, estar a punto de apagarse, entrar en un sitio nuevo o quedarse quieta un rato.
  - **Ascua:** tranquila y de pocas palabras, pero a ratos sombría; su llama pierde color mientras habla.
  - **Pavesa:** inquieta, curiosa y parlanchina.
  - **Tea:** terca y protectora.
- **Ropa de serie distinta para cada una:**
  - Ascua: Capa de Penumbra, Llama de Brasa y Estela de Humo.
  - Pavesa: Capa Celeste, Llama de Centella y Estela de Pavesas.
  - Tea: Capa de Brezo, Llama de Fragua y Estela de Ascuas.
- Cada ascua guarda su propia ropa. En el cooperativo, la segunda llama lleva la de su personaje.
- **Nueve guardianes redibujados a mano**, con daños visibles en la segunda fase:
  - historia principal: el Campanero, la Madre Cirio, Lúmina, la Raíz Sedienta, Nevisca y Tizón;
  - secuela: Carámbano;
  - precuela: el Cárabo de Escarcha y la Ventisca.

**Cambiado**
- Las frases de la ascua salen en un bocadillo sobre su cabeza, sin tapar los avisos de los botones.
- Si ya habías personalizado la ropa, se conserva.

**Arreglado**
- Las ranuras de partida vuelven a mostrar el muñeco de cada ascua.

---

## 1.14.0 · Voces grabadas, combos y remates, instalador nuevo — 17-12-2026

**Añadido**
- **Combos y remates.** Los golpes que aciertas seguidos suman combo; un tajo al aire, más de un segundo sin acertar o una herida lo rompen. Con 4, 8 y 12 golpes, el botón de la Chispa suelta un Remate de ×2,5, ×4 o ×6 de daño, con quemadura al guardián. Hacia los lados lanza lejos, hacia arriba eleva y hacia abajo clava contra el suelo. Cuanto más largo el combo, más lejos salen volando los enemigos.
- **Voces grabadas en todos los diálogos** (voces neuronales Kokoro): mejor entonación y pronunciación, voz de mujer, de hombre o grave según el personaje, y un tono propio según la edad. Funcionan sin conexión en PC, Android y la web.
- **Instalador nuevo**, con el nombre del juego y una imagen del Refugio. Deja elegir la carpeta; para cambiarla basta con volver a abrirlo, y el juego se traslada con las partidas.

**Cambiado**
- Las frases que ocupan varias páginas se dicen de una pieza mientras pasas las páginas.
- Todos los avisos empiezan en mayúscula y las acotaciones llevan mayúscula y punto.
- Los nombres de los guardianes se contraen bien: «el eco del Campanero», «Vencer al Campanero».

**Arreglado**
- El nombre del juego vuelve a escribirse «raíces». Las partidas de la 1.12 y la 1.13 pasan solas a la carpeta buena.

---

## 1.13.0 · Pasadizos secretos y zonas seguras — 17-12-2026

**Añadido**
- **Pasadizos secretos:** palancas que se golpean, losas que se pisan y candiles que se encienden de un golpe abren cámaras ocultas con ámbar y una nota de quien las talló.
- **Zonas seguras:** junto a cada vecino no entra ningún bicho.
- **Voces propias:** cada personaje habla con una voz de su sexo y su edad.
- **Avisos de objeto** con el dibujo de lo conseguido.
- **Aviso de versión nueva** al arrancar, que actualiza desde el mismo aviso. La versión se ve abajo a la derecha.

**Cambiado**
- **Combates sin agobios:** si un guardián habla o sale un aviso durante el combate, el juego espera a que pulses un botón. Tras la presentación hay una cuenta atrás.
- **Pausa más corta**, agrupada en Continuar, Mapa, Tu viaje, Tu llama, Jugar con otros, Opciones y Salir.
- La tienda es más cara y los bichos sueltan menos ámbar.
- Las acotaciones entre paréntesis ya no se leen en voz alta.

**Arreglado**
- Los diálogos se salían de la pantalla y algunos avisos se pisaban.

---

## 1.12.0 · Nuevo aspecto — 17-12-2026

**Añadido**
- **Tienda nueva:** la tendera atiende en su puesto, con mostrador, frascos y farol, y comenta lo que miras. Cada mejora tiene icono y una tarjeta con su descripción y el botón de comprar (también táctil).

**Cambiado**
- **Colores más vivos:** sombras del tono de cada zona en vez de casi negras.
- **Guardianes con presencia:** los pequeños se ven más grandes; todos tienen luz propia, halo de su color, anillo de luz en el suelo y sombreado.
- **Guardianes rediseñados:** Yesca, Pábilo (con coraza de escarcha), Escoria, la Savia Quieta y la Raíz Joven.

---

## 1.11.0 · Pruebas de las eras — 17-12-2026

**Añadido**
- Cuatro altares por parte, uno por cada forma de vivir de la nación de las velas. Cada reto superado da un poder para la partida y un logro:
  - **Prueba de la Cera:** 8 recuerdos en 40 segundos. Da el **Corazón de cera** (una ascua más).
  - **Prueba de la Ceniza:** tres oleadas sin alejarte del altar. Da el **Paso de ceniza** (el Ímpetu quema lo que atraviesas).
  - **Prueba del Faro:** 6 balizas en orden, 7 segundos cada una. Da el **Faro interior** (cada golpe que aciertas devuelve brillo).
  - **Prueba de los dos fuegos:** 6 recuerdos mientras te atacan. Da la **Llama de dos fuegos** (cada tercer golpe seguido lanza una llamarada).

---

## 1.10.0 · Movimiento más fluido — 17-12-2026

**Cambiado**
- **Aceleración y frenada:** la llama llega a toda velocidad en unos 4 fotogramas y se detiene en 2 o 3; al cambiar de sentido derrapa un instante.
- **Flote** en lo alto del salto si lo mantienes, sin cambiar la altura máxima.
- **Esquinas y bordes:** la cabeza se desliza al rozar una esquina y la llama sube un borde si se queda a un pelo.
- **Cámara** sin botes en cada salto.
- **Animación:** inclinación al correr y en el aire, aterrizaje con aplastón y polvo al arrancar.
- **Pantallas de 120 Hz o más:** enemigos, guardianes y proyectiles se dibujan interpolados.
- Los guardianes giran de verdad al darse la vuelta.

---

## 1.9.0 · La víspera propia — 17-12-2026

**Añadido**
- **Ambiente propio para la precuela:** casas talladas en las raíces con ventanas encendidas, guirnaldas de farolillos de las tres facciones, ruinas de la nación de las velas en el horizonte, y paleta y partículas por zona.
- **Linajes:** los vecinos llevan los rasgos de su facción (Cereros, Faroleros, Errantes) y un punto de color junto al nombre.
- **Cuatro vecinos nuevos en la víspera**: Lacre, Tizna, Candil y su hija Brizna. Traen cuatro misiones, y la precuela pasa a tener 11.

**Cambiado**
- «El comienzo odiado» son ahora los hijos de padres de dos facciones, y ese legado se gana acogiéndolos en las misiones de las tres partes.

---

## 1.8.0 · Misiones de los vecinos — 17-12-2026

**Añadido**
- **Siete misiones extra por parte** (21 en total). Aparecen según los guardianes vencidos, el arma, misiones anteriores o tus decisiones; algunas tienen tiempo límite y se pueden fallar.
- **Legado de la nación de las velas:** cada misión acaba con una decisión hacia los Cereros, los Faroleros o los Errantes. Mezclar facciones da *El comienzo odiado* y no ayudar a nadie, *Las ruinas callan*.
- **Árbol de finales:** 15 finales en la historia principal, 20 en la secuela y 25 en la precuela, con logros por legado.
- **Diario de misiones** en la pausa, y la misión en curso arriba a la izquierda.

**Cambiado**
- El ámbar se muestra arriba a la derecha, con los objetos del guardián al lado.

---

## 1.7.1 · Vecinos con volumen — 17-12-2026

**Cambiado**
- Vecinos redibujados en las tres partes: estilo chibi con volumen, ropa y accesorios propios, ojos que parpadean y te miran, respiración y su nombre a los pies.

---

## 1.7.0 · Armas, clima e instalador — 17-12-2026

**Añadido**
- **Instalador para Windows** (`Ascua-Setup.exe`) y **Opciones › Actualizar**, que baja la versión nueva sin reinstalar.
- **Armas de la vela:** la Aguja, el **Hilo de pábilo** (látigo largo que crece con cada guardián y etapa) y la **Despabiladera** (lenta, ancha y muy fuerte). Son regalos de los vecinos y se cambian en la pausa.
- **Clima:**
  - el frío enfría tu llama hasta congelarte (caliéntate en braseros y faroles, curándote o golpeando);
  - el calor derrite tu cera (enfríate en el rocío);
  - la humedad apaga el brillo y el viento empuja en rachas.
  - Un termómetro bajo las ascuas lo indica.

---

## 1.6.0 · Guardianes únicos — 17-12-2026

**Añadido**
- **Cada uno de los catorce guardianes** de las tres partes tiene su método y sus ataques, sin repetir tipo.
- **Segunda fase:** el guardián se detiene, crece y cambia de forma; la sala cambia de clima y la música se vuelve más pesada.
- **Aguante:** cada ataque gasta la barra del guardián y, al vaciarse, va lento unos segundos.
- **Temple (parada):** rompe proyectiles con la aguja y en el nivel 3 los devuelve. Nueva mejora de **Vida** en la tienda.
- **Enemigos de su zona:** colores, adornos y un ataque propio por familia.
- **Banda sonora** de cada zona, **voces habladas** en los diálogos y **ceremonia** al ganar poderes.

**Cambiado**
- Avisos de ataque más largos.
- El cartel de etapa ya no congela el juego y las llamas de vida se apagan con humo.
- Ningún proyectil atraviesa las plataformas.

**Arreglado**
- La vela no golpeaba al jugador quieto.
- La dificultad cambiaba sola desde la pausa.

---

## 1.5.1 · Tienda en los faroles — 17-12-2026

**Añadido**
- **Tienda en los faroles:** mejoras para siempre (Energía y Aguja) y objetos para el siguiente guardián (Escudo de brasa, Corazón de ascua, Aceite de aguja y Frasco de brillo).
- En línea, el invitado también ve y recoge el ámbar y compra en la tienda; todo es de las dos llamas.

**Cambiado**
- Cada golpe a un monstruo suelta ámbar, y más al vencerlo.

---

## 1.5.0 · Ámbar, forja, guardianes y voces — 17-12-2026

**Añadido**
- **Ámbar y Forja:** los enemigos sueltan ámbar y la Forja de la pausa sube la Energía y la Aguja.
- **Enemigos curtidos y feroces** según la zona; los faroles son zona segura.
- **Voces sintetizadas** para la heroína, los vecinos y los guardianes.
- Cámara al recibir daño, animación de curación y aviso de última llama.

**Cambiado**
- Guardianes más duros según avanzas, con animaciones al preparar, atacar, recibir golpes y morir. El último de cada parte tiene ataques nuevos en su segunda fase.
- Textos que siempre caben en pantalla y objetivos más breves.
- **Imagen estable:** nitidez según la pantalla (hasta 3×), movimiento suave a 120/144 Hz, calidad que se adapta al equipo y uso de la tarjeta gráfica.

---

## 1.4.0 · Escondites y mapa nuevo — 16-12-2026

**Añadido**
- **Escondites** (14 en la principal, 14 en la secuela y 10 en la precuela): paredes agrietadas y suelos que se rompen golpeando hacia abajo desde el aire. Cerca de uno sin descubrir, la grieta suelta chispas.
- Dentro hay:
  - **rescoldos:** dan más brillo por golpe, una ascua más y golpes más fuertes;
  - **piedras del cartógrafo:** revelan su zona y marcan sus tesoros;
  - **recuerdos de Raízhonda**.
- **Minimapa** en la esquina superior derecha (escritorio).
- Tres logros de exploración.

**Cambiado**
- **Mapa:** zoom en tres niveles, cofres, reliquias, escondites, grietas vistas y objetivo marcados, leyenda, cuadrícula y contador; en cooperativo se ve a la segunda llama.

---

## 1.3.5 · Mandos de PlayStation — 16-12-2026

**Cambiado**
- Se leen todos los mandos conectados, así que un mando «fantasma» de Windows ya no tapa al tuyo.
- En PlayStation, ✕ salta y □ golpea (se puede cambiar en Opciones › Mando).

**Arreglado**
- DualShock 4 y DualSense no funcionaban bien sin el mapeo estándar (habitual por Bluetooth): los botones y la cruceta se traducen a su sitio.

---

## 1.3.4 · Animaciones e indicaciones — 16-12-2026

**Añadido**
- **Animaciones:**
  - polvo al correr, girar y saltar;
  - criaturas que se aplastan al recibir un golpe y se deshacen al morir;
  - anillos de luz en impactos, descansos, reliquias y curas (con «+1»);
  - estela en el Golpe de Brasa y onda visible en el Estallido.
- **Indicaciones:**
  - vida de las criaturas golpeadas;
  - «!» cuando un guardián va a atacar;
  - borde rojo con flechas del lado del golpe;
  - flecha al guardián si queda fuera de la vista;
  - la tecla para curarte cuando puedes.
- Burbujas de acción con la tecla y animación.
- Con la guía activada, las paredes que se rompen laten cuando estás cerca.

---

## 1.3.3 · Guardianes, heridas y habilidades — 16-12-2026

**Añadido**
- **Los guardianes cambian el ambiente:** borde de su color y polvo al preparar un ataque, y campanada, oscuridad y ceniza a media vida.
- **Desangrado** en la barra del guardián; el Golpe de Brasa abre una herida que sigue quitando vida.
- **Heridas:**
  - «Herida» con media vida;
  - «Llama vacilante» con una ascua;
  - si un guardián te hiere de gravedad, te desangras hasta curarte o pierdes una ascua (nunca la última).
- **Tres habilidades**, una por guardián vencido: Golpe de Brasa, Estallido y Segundo aliento.

---

## 1.3.2 · Revancha con confirmación y más reto — 16-12-2026

**Cambiado**
- La revancha pregunta «¿Pedir la revancha?», con «No» marcado.
- La guía es más corta: consejos de una línea que duran menos.
- Tres dificultades en vez de cuatro, y más duras: «Brasa tranquila», «Llama firme» y «Rescoldo final». Quien jugaba en la antigua más difícil pasa a «Rescoldo final».

---

## 1.3.1 · La trilogía en un solo portable — 15-12-2026

**Añadido**
- Las tres partes en un solo programa, enlazadas desde «Trilogía» en el menú principal. Cada parte guarda sus partidas.
- **Logros compartidos:** se ven los de las tres partes y una pestaña «La trilogía».

**Arreglado**
- El menú principal pisaba «Colección de aspectos» y la pausa pisaba las ayudas de abajo.
- El aviso de logro salía encima de otros textos; ahora espera a que la pantalla esté despejada.
- Los plazos tapaban el nombre de la zona.

---

## 1.3.0 · En línea y logros — 15-12-2026

**Añadido**
- **Juego en línea** con un código de 4 cifras, entre PC, móvil y tableta.
- **Dificultad a dos:** ×2 por defecto, y ×3 o ×4 desde la pausa.
- **Logros:** historia, fases, guardianes, objetos raros, épicos y legendarios, finales y cooperativo.

---

## 1.2.0 · Cooperativo — 15-12-2026

**Añadido**
- **Modo cooperativo** en la misma pantalla: «Jugador 2: unirse» desde la pausa, con mando o con el teclado (J L I K, U, O, Y, H, N).
- Si una llama se apaga, la otra tiene unos segundos para reavivarla.
- Las decisiones se toman entre las dos; si no coincidís, decide el azar.

---

## 1.1.0 · Decisiones y finales — 15-12-2026

**Añadido**
- **Decisiones** en los diálogos con los guardianes, sin vuelta atrás.
- **Plazos** repartidos al azar en cada partida: si llegas tarde, alguien se queda hueco y el final lo recuerda.
- Tres finales en la historia principal.
- **La precuela** (Ascua: la víspera) y **la secuela** (Ascua II: la marcha de las brasas), jugables en el navegador.
- **Versión para móvil** que se instala desde la web (Android e iOS), y **app de Android e iOS** compilada en GitHub. Tiene controles táctiles con iconos propios y el botón Atrás de Android.
- «Salir» en el menú principal y «Volver al menú principal» y «Salir del juego» en la pausa.
- Indicaciones del camino.
- Política de privacidad.

**Cambiado**
- La guía y las ayudas muestran las teclas, los botones o los controles táctiles según lo que uses.
- El juego se pausa solo al salir de él en el móvil.

**Arreglado**
- La guía en el móvil.
- Textos superpuestos al conectar un mando, y la detección de mandos Xbox.
- La subida imposible del Pozo de los Ecos.

---

## 1.0.0 · Windows portable — 15-12-2026

**Añadido**
- Primera versión para Windows, sin instalar: se descomprime y se abre `Ascua.exe`.
- Pantalla completa ajustada al monitor (F11 o Alt+Enter para ventana).
- Teclado y mando (Xbox, PlayStation y Switch), con teclas y botones reasignables.
- Tres ranuras de guardado, con los faroles como puntos de guardado.
- Página de descarga en GitHub.

---

## 0 · El juego en el navegador — hasta el 15-12-2026

Antes de la 1.0 el juego solo se jugaba en el navegador y sus versiones no llevaban número. Esta es la base con la que llegó a la 1.0:

- **Ascua bajo las raíces**, un metroidvania de llamas, cera y raíces: la Gran Hoguera de Raízhonda se apaga, una campana en pena vacía a quien la oye y tú eres la última ascua.
- Veintitrés zonas y seis guardianes, con secretos, cofres y paredes que se rompen.
- Una historia contada por etapas y diecisiete páginas escondidas.
- Habilidades que se ganan al avanzar, como el Ímpetu, y la Chispa Errante.
- Tres personajes (Ascua, Pavesa y Tea) y aspectos que se ganan jugando, en un armario.
- Varias dificultades y una guía que indica adónde ir.
- Faroles para descansar y guardar, vecinos con los que hablar, mapa y crónica del viaje.
- Música y sonido generados en el propio juego.
