---
title: Persisty Remote
description: La app del celular que muestra las sesiones de Persisty de tu computadora y te deja permitir, denegar y responder lo que te espera. Gratis en todos los planes.
group: agents
order: 4.5
---

Persisty Remote es la app del celular de Persisty. Muestra las sesiones que corren en el Persisty de tu computadora y te deja responder lo que te espera: un pedido de permiso, una pregunta o una respuesta que el agente aguarda. Es gratis en todos los planes, con una cuenta de Persisty.

Persisty necesita estar abierto en la computadora. Es Persisty el que manda las sesiones y los avisos al celular; con la app cerrada, el celular no recibe nada.

## Descargar

En el iPhone, descarga Persisty Remote en el [App Store](https://apps.apple.com/app/persisty-remote/id6841747136); en Android, en [Google Play](https://play.google.com/store/apps/details?id=app.persisty.remote).

## Conectar el celular

En la computadora, entra a tu cuenta de Persisty y abre **Configuración › Cuenta** (*Settings › Account*). El grupo **Celular** (*Phone*) solo aparece con la cuenta conectada.

### Con el QR

1. En **Celular**, haz clic en **Conectar celular** (*Connect phone*). Persisty muestra un código QR.
2. En el celular, abre Persisty Remote y toca **Escanear el QR de la computadora** (*Scan your computer's QR*). La cámara del sistema también sirve: abre la app directo en la conexión.

El código vale por 2 minutos, y Persisty lo cambia por otro solo mientras la pantalla está abierta; después de algunos, aparece **Mostrar otro código** (*Show another code*). Con el QR, el celular entra a tu cuenta y se conecta sin pedir nada en la computadora. Es la forma más segura de conectarlo.

Si el celular todavía no tiene la app, leer el QR con la cámara abre una [página del sitio](/r/pair) que dice dónde descargarla.

### Por e-mail

1. En el celular, toca **Entrar con e-mail** (*Sign in with email*), escribe el e-mail de tu cuenta de Persisty y toca **Enviar código** (*Send code*).
2. Escribe el código de 8 dígitos que llegó por e-mail. Vale por 10 minutos.
3. En **Elige una computadora** (*Choose a computer*), toca una de tus computadoras. Solo puedes elegir las que tienen Persisty abierto.
4. En la computadora, la ventana **“iPhone” quiere conectarse** (*“iPhone” wants to connect*) pide **Permitir** (*Allow*) o **Denegar** (*Deny*). En Android, muestra el modelo del celular. Cerrar la ventana cuenta como denegar.

El celular no crea cuentas: entra con el e-mail de una cuenta que ya existe. Una cuenta tiene hasta 3 celulares conectados.

## Qué se puede hacer desde el celular

Abajo hay cuatro pestañas: **En vivo** (*Live*), **Sesiones** (*Sessions*), **Cuentas** (*Accounts*) y **Perfil** (*Profile*).

**En vivo** muestra una computadora a la vez; con más de una, cámbiala arriba. **Filtrar por proyecto** (*Filter by project*) elige el proyecto. En **Te necesita** (*Needs you*) están:

- los pedidos de permiso, como **¿Puedo ejecutar `pnpm test`?** (*Can I run `pnpm test`?*), con **Permitir** y **Denegar**. También puedes deslizar la tarjeta: hacia la derecha permite, hacia la izquierda deniega. **Ver todo** (*Show all*) muestra el pedido completo antes de que decidas, y **Otra respuesta…** (*Other answer…*) manda un texto en su lugar;
- las preguntas de Claude Code, incluso las de varios pasos, que respondes paso a paso con **Siguiente** (*Next*), **Atrás** (*Back*) y **Revisar** (*Review*), y se envían al final;
- la tarjeta **Responder** (*Reply*), cuando el agente termina la respuesta con una pregunta en el texto. **Responder** abre la conversación con el cuadro de texto listo, y **Descartar** (*Dismiss*) quita la tarjeta.

Cada respuesta espera 4 segundos antes de salir, con **Deshacer** (*Undo*). Un pedido respondido en la computadora sale del celular en unos segundos. Debajo de **Te necesita** están las sesiones que trabajan y cuántas terminaron hoy.

**Sesiones** lista las sesiones de cada proyecto con su estado. En una sesión, la conversación aparece con el Markdown formateado, y escribes un pedido nuevo en el cuadro de abajo. El menú de la sesión tiene **Nuevo pedido** (*New request*), **Abrir en la computadora** (*Open on your computer*), **Reiniciar sesión** (*Restart session*) y **Terminar** (*End*). El celular no abre sesiones nuevas, no manda adjuntos y no abre los enlaces de la conversación.

**Cuentas** muestra, para cada cuenta de IA, cuánto de las ventanas de 5 horas y de 7 días ya se usó y cuándo se renueva cada una.

## Avisos

El celular recibe un aviso cuando una sesión pide permiso, hace una pregunta, termina o falla. En **Perfil › Avisos** (*Profile › Notifications*), elige qué tipos llegan: **Pedidos de permiso** (*Permission requests*), **Preguntas** (*Questions*), **Sesión terminada** (*Session finished*) y **Sesión que falló** (*Session failed*). Todos vienen encendidos.

El aviso de un pedido de permiso trae **Permitir** y **Denegar**. En el iPhone, permitir desde el aviso exige el aparato desbloqueado. En Android, **Permitir** abre la app para que lo revises. Tocar un pedido o una pregunta abre la conversación de la sesión. Cuando el pedido se responde, el aviso desaparece en Android y, en el iPhone, pasa a decir **Respondido desde el celular** (*Answered from the phone*) o **Respondido en la computadora** (*Answered at the computer*).

En **Perfil**, **Face ID para permitir** (*Face ID to allow*) viene encendido: antes de un **Permitir** en la app, el celular pide Face ID, Touch ID o el código del aparato. En Android, la fila se llama **Desbloquear para permitir** (*Unlock to allow*).

Los avisos salen del Persisty de la computadora. Un aviso espera hasta 10 minutos a un celular sin red.

## Privacidad

Lo que va entre la computadora y el celular, avisos incluidos, sale cifrado de extremo a extremo: solo tus aparatos pueden leerlo. La nube de Persisty pasa el contenido, y Apple o Google entregan los avisos, sin leer lo que dicen. Cada llamada de la computadora a Persisty Remote aparece en el [registro de red](/docs/privacy-and-network#registro-de-red). Lo que se guarda sobre el celular está en la [Política de privacidad](/privacy).

## Desconectar

En la computadora, en **Configuración › Cuenta › Celular**, **Desconectar** (*Disconnect*) quita el celular de tu cuenta: deja de ver las sesiones de todas tus computadoras.

En el celular, en **Perfil › Computadoras** (*Profile › Computers*), **Desconectar este celular** (*Disconnect this phone*) quita solo esa computadora. **Salir de la cuenta** (*Sign out*) desconecta el celular y borra sus claves. **Perfil › Tu cuenta › Eliminar cuenta** (*Profile › Your account › Delete account*) elimina tu cuenta de Persisty, con un código por e-mail. En el iPhone, esto pasa en la propia app; en Android, la app abre la misma eliminación en el sitio, en [Mi cuenta](/account/delete).

## Plan y límites

Persisty Remote es gratis en todos los planes y necesita una cuenta de Persisty, que es gratis. El resto de Persisty funciona sin cuenta.

- Persisty necesita estar abierto en la computadora.
- Hasta 3 celulares por cuenta.
