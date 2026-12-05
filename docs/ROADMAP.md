# Golfverse · Roadmap maestro

> Fuente de verdad del proyecto. Objetivo: un minigolf 3D premium, mobile-first, offline-first y pass-and-play con dos reinos completos, 18 hoyos cada uno: Floralia y Bravamar Archipelago.

## Estado actual

**Fase activa: 0.1, cerrar el primer ciclo jugable.**

- [x] Repositorio público y base React + TypeScript + Vite.
- [x] Escena 3D inicial de Floralia con física Rapier.
- [x] Interfaz portrait y configuración de 1-4 jugadores.
- [x] Primera implementación de arrastre y lanzamiento táctil.
- [x] PR #1 fusionada en `main`.
- [ ] PR #2: verificar CI y cerrar el bucle de golpe, reposo y turnos.
- [ ] Completar fuera de límites, límite de golpes, captura del hoyo y resultados.
- [ ] Rondas configurables de 3, 6, 9 y 18 hoyos.
- [ ] 18 hoyos completos de Floralia.
- [ ] 18 hoyos completos de Bravamar Archipelago.
- [ ] PWA instalable y plenamente offline.
- [ ] QA, rendimiento, accesibilidad y release final.

PR #2 está abierta: https://github.com/eleizel/Golfverse/pull/2. No considerar sus cambios integrados hasta que esté fusionada y validada.

## Definición de terminado

Golfverse estará completo cuando:
1. Se pueda abrir e instalar en un móvil moderno y jugar offline tras la primera carga.
2. Una partida admita 1-4 jugadores en el mismo dispositivo.
3. Se puedan jugar rondas de 3, 6, 9 y 18 hoyos.
4. Floralia y Bravamar tengan 18 hoyos cada uno, con identidad y progresión propias.
5. Cada hoyo tenga tee, cup, par, límites, colisiones y obstáculos validados.
6. Turnos, puntuación, fuera de límites, máximo de golpes, empates y resultados sean fiables.
7. El progreso se conserve localmente y los reinos completados se puedan repetir.
8. Bravamar se desbloquee al completar los 18 hoyos de Floralia.
9. El rendimiento sea estable en móviles de gama media objetivo.
10. CI, pruebas automatizadas, pruebas manuales y checklist de release estén verdes.

## Principios no negociables

- **Arte primero, legibilidad siempre:** dioramas coleccionables de alta calidad sin ocultar el recorrido.
- **Diversión predecible:** física convincente, comprensible y ajustada para evitar frustración.
- **Móvil vertical:** diseñar primero para pantallas portrait.
- **Pass-and-play:** turnos y jugador activo siempre inequívocos.
- **Offline-first:** sin backend para esta versión, con progreso local.
- **Contenido data-driven:** hoyos y obstáculos separados del motor y de sus skins.
- **Consistencia:** motor y lenguaje visual comunes, identidad diferenciada por reino.
- **Despliegue manual:** ningún push/merge publica producción; aprobación explícita obligatoria.

---

## Fase 0 · Fundaciones y prototipo

### 0.1 · Núcleo jugable de un hoyo (ACTIVA)
- [x] Crear proyecto y estructura base.
- [x] Integrar React, TypeScript, Vite, React Three Fiber y Rapier.
- [x] Crear diorama inicial de Floralia.
- [x] Implementar input de arrastre y lanzamiento.
- [ ] Detectar reposo con umbral de velocidad y ventana estable de frames.
- [ ] Bloquear golpes mientras la bola se mueve o resuelve un estado.
- [ ] Capturar la bola dentro del volumen del hoyo con límite de velocidad.
- [ ] Implementar fuera de límites: última posición segura y un golpe de penalización.
- [ ] Implementar máximo de 8 golpes por hoyo.
- [ ] Evitar dobles eventos de embocada, penalización y fin de hoyo.
- [ ] Feedback de dirección, potencia, golpe y resultado.
- [ ] Cámara isométrica con presentación y seguimiento suave.
- [ ] Validar ratón, touch, stylus y cancelación de pointer.
- [ ] Tests unitarios de reglas puras.

**Salida:** un hoyo se juega desde salida hasta embocada o límite, con puntuación correcta, sin soft-locks y turnos fiables.

### 0.2 · Partida completa y marcador
- [ ] Modelo de partida, jugadores, hoyos y resultados independiente de React.
- [ ] Configuración de 1-4 jugadores, nombres y colores.
- [ ] Turnos por golpe: cada jugador activo golpea una vez por ronda de turnos.
- [ ] Un jugador que emboca o llega al máximo deja de jugar ese hoyo.
- [ ] Puntuación clásica por golpes, par y diferencia respecto al par.
- [ ] Los empates se mantienen como empates.
- [ ] Selector de rondas 3, 6, 9 y 18 hoyos.
- [ ] Tarjeta por hoyo, suma total y clasificación.
- [ ] Transiciones entre hoyos, cambio de jugador y resultados.
- [ ] Pausa/reanudación y confirmación de abandono.
- [ ] Guardado local de partida en curso y récords.
- [ ] Recuperación tras recarga o cierre accidental.

**Salida:** partida multijugador completa con las cuatro longitudes y persistencia fiable.

### 0.3 · Arquitectura de contenido y herramientas
- [ ] Esquema versionado de Kingdom, Course, Obstacle y Material.
- [ ] Validación de datos en build y tests.
- [ ] Separar lógica física, estado, presentación 3D e interfaz.
- [ ] Catálogo de materiales, obstáculos y componentes decorativos.
- [ ] Harness para cargar y probar cualquier hoyo aislado.
- [ ] Modo debug: colisiones, par, límites, trayectoria y spawn.
- [ ] Convenciones documentadas de coordenadas, escala, cámara y unidades.
- [ ] Checklist artística y técnica por hoyo.

**Salida:** añadir un hoyo mediante datos/componentes existentes sin modificar el motor central.

---

## Fase 1 · Reino 1: Floralia (18 hoyos)

**Identidad:** jardín fantástico en miniatura. Flores gigantes, setas, arroyos, puentes de madera, molinos vegetales, hojas-plataforma y mecanismos vivos. Paleta verde, turquesa, amarillo cálido y coral. Materiales de madera pulida, cerámica esmaltada, piedra musgosa, agua clara y vegetación satinada.

### Diseño y progresión
- [ ] Biblia visual del reino.
- [ ] Mapa de progresión de los 18 hoyos, pares y mecánicas.
- [ ] Silueta y gimmick memorable por hoyo.
- [ ] Alternar hoyos compactos de descanso y desafíos técnicos.
- [ ] Introducir mecánicas de una en una y combinarlas gradualmente.
- [ ] Hoyo 18 como cierre memorable, no injusto.

### Mecánicas candidatas
- Molinos de pétalos giratorios.
- Hojas móviles y plataformas vegetales.
- Corrientes de agua.
- Puentes, rampas y pasarelas.
- Setas elásticas.
- Flores que se abren/cierran como compuertas.
- Raíces y tallos como barreras.

### Producción y QA
- [ ] 18 hoyos data-driven.
- [ ] Modelos, materiales, vegetación, props y VFX específicos.
- [ ] Colisiones físicas separadas de mallas decorativas.
- [ ] Iluminación y cámara revisadas en portrait.
- [ ] Optimización de instancias, geometría, texturas y sombras.
- [ ] Validar cada hoyo en dispositivos objetivo.
- [ ] Balancear par, longitud, golpes esperados y dificultad.
- [ ] Pase de arte y coherencia de los 18 hoyos.

**Salida:** 18 hoyos jugables, distintos, equilibrados y cohesionados; progreso y repetición funcionan.

---

## Fase 2 · Reino 2: Bravamar Archipelago (18 hoyos)

**Identidad:** archipiélago pirata luminoso. Islas, acantilados suaves, puertos, muelles, barcos, fortalezas pequeñas y mar jugable. Paleta azul oceánico, turquesa, madera envejecida, coral y oro.

### Diseño y progresión
- [ ] Biblia visual propia, complementaria pero no clon de Floralia.
- [ ] Progresión de 18 hoyos y pares.
- [ ] Variación de elevación, rutas y distancias.
- [ ] Introducción progresiva de agua y mecanismos náuticos.
- [ ] Hoyo 18 como clímax visual y mecánico.

### Mecánicas candidatas
- Cañones con dirección/fuerza legibles.
- Barcos móviles como plataformas o bloqueos temporales.
- Barriles rodantes.
- Puentes levadizos.
- Corrientes marinas y canales.
- Plataformas flotantes y muelles.
- Compuertas, esclusas y pasadizos.

### Producción y QA
- [ ] Behaviors reutilizables para agua, barco, cañón, barril y puente.
- [ ] 18 hoyos definidos en datos sin forks del motor.
- [ ] Modelos, materiales, props, VFX y audio específicos.
- [ ] Colisiones y superficies de agua validadas.
- [ ] Balancear la curva de aprendizaje.
- [ ] Revisar coste de agua, transparencias y objetos animados.
- [ ] Pase de arte y coherencia de reino.

**Salida:** 18 hoyos completos, mecánicas fiables e identidad visual diferenciada con calidad comparable a Floralia.

---

## Fase 3 · PWA offline-first y persistencia

- [ ] Service worker con precache del shell, fuentes, scripts y recursos esenciales.
- [ ] Cache por reino y carga progresiva de assets.
- [ ] Versionado y migración de partidas guardadas.
- [ ] Indicador offline y recuperación tras pérdida de red.
- [ ] Instalación en Android y escritorio; manifest e iconos verificados.
- [ ] Completar partida en modo avión después de primera carga.
- [ ] Actualizar sin borrar partidas guardadas.
- [ ] Documentar almacenamiento y límites locales.

**Salida:** instalación y partidas completas offline; actualizaciones sin pérdida de datos.

---

## Fase 4 · Calidad, rendimiento y accesibilidad

### Funcional
- [ ] Unit tests: puntuación, turnos, límites, empate, desbloqueo y persistencia.
- [ ] Integration tests para ciclo de hoyo y partida.
- [ ] E2E: crear partida, cambiar jugadores, jugar, terminar, recargar y continuar.
- [ ] Matriz 1-4 jugadores y rondas 3/6/9/18.
- [ ] Interrupción, recarga, pérdida de foco y vuelta a primer plano.
- [ ] Sin errores de consola ni warnings críticos.

### Rendimiento
- [ ] Definir dispositivos mínimos y objetivo FPS.
- [ ] Medir arranque, memoria, descarga y GPU.
- [ ] Texturas comprimidas y tamaños según distancia.
- [ ] LOD, instancing, geometría compartida y materiales agrupados.
- [ ] Sombras selectivas y coste controlado de transparencias/partículas.
- [ ] Reducir calidad automáticamente si el dispositivo lo necesita.
- [ ] Probar sesiones largas y transiciones.

### UX y accesibilidad
- [ ] Targets táctiles cómodos.
- [ ] Contraste suficiente en puntuación, estado y controles.
- [ ] Feedback visual y háptico opcional, no depender del audio.
- [ ] Opción de reducir movimiento/efectos.
- [ ] Textos breves y turno claramente identificado.
- [ ] Legibilidad en pantallas pequeñas.

**Salida:** tests obligatorios verdes y rendimiento/UX dentro de objetivos medidos.

---

## Fase 5 · Release y mantenimiento

- [ ] Revisar licencias y procedencia de todos los assets.
- [ ] Créditos y avisos legales.
- [ ] Versionado semántico y changelog.
- [ ] Icono, splash, manifest y metadatos definitivos.
- [ ] Documentación de instalación, controles y reglas.
- [ ] Publicación manual en GitHub Pages o Vercel, sin auto-deploy por push/merge.
- [ ] Checklist de release con build limpio.
- [ ] Aprobación explícita antes de publicar producción.
- [ ] Publicar v1.0.0 y verificar URL, instalación y modo offline.
- [ ] Proceso de bugs y hotfix.

**Salida:** Golfverse v1.0.0 publicado y verificado, con ambos reinos y 36 hoyos jugables.

---

## Definition of Done por hoyo

- [ ] Identidad visual y silueta reconocibles en móvil.
- [ ] Recorrido comprensible en preview y cámara de juego.
- [ ] Tee, cup, límites, par y máximo de golpes configurados.
- [ ] Malla física simplificada y colisiones alineadas.
- [ ] Obstáculos deterministas y probados en todos sus estados.
- [ ] Sin soft-locks ni rutas involuntariamente imposibles.
- [ ] Completado con distintos estilos razonables de golpe.
- [ ] Par y dificultad validados con pruebas repetidas.
- [ ] Buen rendimiento en dispositivo objetivo.
- [ ] Audio/VFX no ocultan la lectura del campo.
- [ ] QA funcional y visual aprobados.

## Mantenimiento del roadmap

1. Actualizar casillas y estado al cerrar cada PR, nunca antes.
2. Avanzar de fase solo cuando se cumplan sus criterios de salida.
3. Registrar decisiones nuevas en la sección correspondiente y en el changelog.
4. No marcar código sin probar como completado.
5. Añadir una entrada con fecha, PR y evidencia al cerrar hitos.
