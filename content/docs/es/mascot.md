---
title: Mascota
description: La mascota en la esquina de la terminal sigue al agente de la sesión; también sale de la app y te avisa encima de tus ventanas.
group: agents
order: 3
---

La mascota está en la esquina de la terminal de la sesión y reacciona a lo que hace el agente. También puede salir de la app y quedarse encima de tus ventanas, para avisarte cuando una sesión te necesita.

![La mascota camina por el borde superior de una ventana y llega a su orilla.](/changelog/0.10.0/mascote.mp4)

## En la terminal

La mascota sigue a la sesión en foco: sube cuando hay algo pendiente, como un pedido de permiso, celebra cuando termina un turno y se lamenta cuando falla el proceso de la sesión. Sigue el puntero con la cabeza y salta cuando le haces clic. Con el [dictado por voz](/docs/voice) encendido, la mascota de la terminal que va a recibir el texto sostiene un micrófono mientras hablas y celebra cuando el texto entra.

En una terminal de Persisty, el comando `persisty` hace reaccionar a la mascota de esa terminal: `persisty celebrate`, `persisty oops`, `persisty wave`, `persisty think` o `persisty say` seguido de un texto de hasta 80 caracteres. Un script puede usarlo para avisar que terminó.

Viene encendida. Para quitarla, apaga [**Configuración › Apariencia › Mascota en la terminal**](/docs/settings#apariencia) (*Settings › Appearance › Mascot in the terminal*), o haz clic derecho sobre ella y elige **Ocultar mascota** (*Hide mascot*).

## Fuera de la app

La mascota puede salir de la esquina de la terminal y quedarse encima de cualquier app. En macOS y Windows, se queda de pie sobre tus ventanas. Así te avisa mientras estás en el editor o en el navegador. Viene apagada: enciéndela en **Configuración › Apariencia › Mascota fuera de la app** (*Mascot outside the app*), o con **Mostrar la mascota fuera de la app** (*Show the mascot outside the app*) en la paleta de comandos. Con la mascota fuera de la app, la de la terminal desaparece.

Se queda en lo alto de la ventana de delante, va con ella cuando se mueve y se cae cuando desaparece; cuando no pasa nada, se sienta y dormita. Arrástrala a cualquier lugar, en cualquier monitor, y recuerda dónde quedó. En el Mac, hacer clic en la mascota o arrastrarla no le quita el foco a la app en la que estás; en Windows y Linux, puede quitárselo.

**La mascota camina sobre tus ventanas** (*The mascot walks on your windows*), en la misma pantalla, viene encendida en macOS y Windows. Apagada, la mascota se queda solo donde la dejes. En Linux, el ajuste no aparece, y la mascota se queda donde la dejes.

## Avisos y globo

Cuando una sesión te necesita y Persisty no está en foco, la mascota sube, muestra cuántas están esperando y dice cuál, como "checkout pide permiso" o "api hizo una pregunta". También avisa cuando una sesión termina. Un clic en lo que dice abre la sesión.

Un clic en la mascota abre un globo. En **Te necesita** (*Needs you*) están las sesiones que esperan, de la espera más antigua a la más nueva, con lo que pidieron, desde hace cuánto y el botón **Abrir** (*Open*); las que no caben van al [Tablero](/docs/board), en un elemento como **+2 en el Tablero** (*+2 on the Board*). En **Avisos** (*Notices*) están las sesiones que terminaron o dieron error, con **Ok** para quitar una y **Limpiar** (*Clear*) para quitarlas todas.

Arriba del globo están **Abrir el Tablero** (*Open the Board*), la campana, la taza de [**Mantener la pantalla encendida**](#mantener-la-pantalla-encendida) y **Ocultar mascota**, que apaga la mascota fuera de la app. La campana enciende **No molestar** (*Do not disturb*): la mascota deja de subir y de hablar, pero la cuenta sigue. **Volver a avisar** (*Notify me again*), en la misma campana, lo deshace.

## Mantener la pantalla encendida

Mientras la mascota esté fuera de la app, la pantalla no se apaga ni se bloquea sola, y la computadora no se suspende por inactividad, para que sigas tus sesiones desde lejos. La configuración de energía de la computadora no cambia: guardar la mascota, desactivar la opción o cerrar Persisty devuelve todo a la normalidad al instante.

Viene activada. Desactívala con la taza de arriba del globo (**Dejar que la pantalla se apague**, *Let the screen sleep*) o en **Configuración › Apariencia › Mantener la pantalla encendida** (*Settings › Appearance › Keep the screen on*), que solo está disponible con la mascota fuera de la app. Como la pantalla no se bloquea sola, guarda la mascota o bloquea la pantalla antes de alejarte.

En Linux, el pedido va a GNOME, a KDE y a los entornos con gestor de energía, como XFCE. En KDE, todavía no se verificó en una máquina real que la computadora deje de suspenderse.

## Plan y límites

La mascota es del plan gratis. Fuera de la app, existe solo con Persisty abierto: cerrar Persisty cierra la mascota. Como el Tablero, solo abre sesiones y nunca responde por ti.

En Windows y Linux, que están en versión preliminar, la mascota fuera de la app todavía no se comprobó en máquinas reales. En Windows, camina sobre las ventanas desde la 0.16.0, y con monitores de escalas distintas la posición puede dar un salto en la unión entre ellos. Persisty lee solo la posición, el tamaño y el tipo de cada ventana, nunca el título ni el nombre de la app.
