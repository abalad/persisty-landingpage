---
title: Política de privacidad
description: Qué datos guardan el sitio, las apps y Persisty Cloud, dónde quedan, para qué y cómo eliminar la cuenta.
updated: 2026-12-16
---

Persisty se hizo para guardar lo mínimo. La app de escritorio funciona sin cuenta y sin internet, y lo que haces en ella se queda en tu máquina.

## En la app de escritorio

Los proyectos, las sesiones, el historial de la terminal, las notas y el uso de IA quedan en una base de datos local en tu computadora. Persisty no envía código, salida de la terminal ni prompts a ninguna parte, salvo los commits que tú mismo envías al remoto de tus repositorios git, y no tiene telemetría.

La app solo habla con afuera para:

- leer la cuota de Claude Code, con la credencial que Claude Code ya guarda;
- entrar a la cuenta de Persisty Cloud y renovar la licencia;
- hablar con GitHub, GitLab o Bitbucket, en las integraciones que conectes;
- leer las issues de Linear, Jira, ClickUp y GitHub, en las integraciones de tareas que conectes, y, cuando terminas una tarea y confirmas, escribir en la issue el comentario que revisaste y el nuevo estado;
- clonar, buscar, traer y enviar commits en el remoto de tus repositorios git. Para mostrar lo que falta traer y enviar, la búsqueda también ocurre sola al abrir y cada 5 minutos con la app en pantalla;
- descargar un servidor de lenguaje que el editor necesita y que no está en tu computadora, de `nodejs.org`, de `registry.npmjs.org` o de GitHub;
- descargar el modelo de voz del dictado de `huggingface.co`, cuando lo pides;
- buscar servidores en el registro oficial de MCP (`registry.modelcontextprotocol.io`) y probar los servidores remotos que configures;
- buscar versiones nuevas de la app (ver abajo).

En las descargas de servidores de lenguaje y del modelo de voz, el servicio de origen ve la dirección IP de tu computadora; ningún dato de tu cuenta ni de tus proyectos va junto.

Cada llamada aparece en **Configuración › Privacidad y red** (*Settings › Privacy & network*), con destino, motivo, tamaño y resultado.

### Búsqueda de versiones nuevas

Para saber si salió una versión nueva, la app descarga de GitHub un archivo público que solo dice cuál es la versión más reciente (`github.com/abalad/persisty-releases`). GitHub ve la dirección IP de tu computadora y el nombre del componente que hace la consulta; la versión de la app no va en el pedido. Ningún dato de tu cuenta ni de tus proyectos va con él.

La búsqueda ocurre al abrir la app, cada 6 horas con ella abierta y cuando haces clic en **Buscar actualizaciones** (*Check for updates*). Para apagar la búsqueda automática, usa **Configuración › Acerca de** (*Settings › About*); el botón sigue funcionando. Cuando pides instalar, la app descarga la versión nueva del mismo lugar.

## En el sitio

El sitio usa Google Analytics solo si aceptas en el aviso de cookies. Sin esa respuesta, o si rechazas, no se carga nada de Google.

Con tu aceptación, Google Analytics mide:

- las páginas vistas y de dónde vino la visita (el sitio anterior y la campaña, cuando la hay);
- dispositivo, navegador y región aproximada;
- cómo usas la página: desplazamiento, clics en enlaces a otros sitios, descargas de archivos y uso de formularios (sin lo que escribes);
- cinco acciones: descargar la app, crear una cuenta, iniciar sesión, empezar una suscripción y completar una suscripción.

La dirección de la página llega a Google sin los parámetros que podrían tener datos personales. Tu e-mail, tu nombre y lo que escribes nunca se envían. Google Analytics guarda las cookies `_ga` y `_ga_<id>` hasta 13 meses, y los datos quedan 14 meses en nuestra cuenta. Google trata estos datos como encargado, y pueden transferirse a Estados Unidos.

Para cambiar de opinión, usa **Cookies** en el pie de cualquier página. Si rechazas después de aceptar, el sitio deja de enviar datos y borra las cookies de Google.

Además, el sitio guarda tres cookies necesarias para que funcione:

- el idioma que elegiste;
- la sesión de tu cuenta, cuando entras;
- tu respuesta al aviso de cookies (`persisty_consent`, por 12 meses).

El sitio está alojado en Vercel, que recibe los datos normales de cualquier visita a un sitio (dirección IP, navegador, página pedida).

## En la cuenta de Persisty Cloud

Cuando creas una cuenta, guardamos:

- tu e-mail y un nombre para mostrar tomado de él;
- tu organización personal y, si las hay, las organizaciones de equipo de las que formas parte;
- las computadoras conectadas: nombre, sistema, versión de la app y último acceso;
- tu plan y, cuando existan, los datos de la suscripción;
- si cancelas un plan pago en Mi cuenta: el motivo que elijas, el texto que escribas (si escribes) y lo que hiciste con las ofertas para quedarte;
- las preferencias que marques, como el e-mail de versiones nuevas (y el idioma en que llega) y los intereses que registres.

Estos datos quedan en Supabase, en la región de São Paulo. Los usamos para mantener la cuenta, emitir la licencia, enviar los avisos que pediste y entender por qué las personas cancelan. No vendemos datos ni los usamos para publicidad.

Los pagos los procesa Stripe; Persisty no ve ni guarda datos de tarjeta.

Los e-mails, como el código de acceso y los avisos de la cuenta, salen por Resend.

## En la app de celular Persisty Remote

Persisty Remote, la app de celular de Persisty, funciona con tu cuenta de Persisty Cloud. Cuando conectas un celular, guardamos:

- el e-mail y el identificador de tu cuenta;
- el identificador del celular, el modelo, el sistema y la versión de la app;
- la clave pública del celular, que sirve para cifrar lo que va entre él y tu computadora;
- el token de aviso, el código que Apple o Google le dan al celular para que los avisos le lleguen;
- el idioma en que llegan los avisos y los tipos de aviso que dejaste activados.

Estos datos quedan en Supabase, en la región de São Paulo, junto con los de la cuenta. Los usamos solo para que la app funcione: vincular el celular a tu cuenta y a tus computadoras y enviar los avisos que pediste. No hay rastreo ni publicidad.

La conversación de las sesiones, los pedidos y las preguntas van cifrados entre tu computadora y el celular. Nadie en el camino, ni siquiera nosotros, puede leerlos, y ese contenido no se recopila.

Quien entrega los avisos es Apple, en el iPhone, y Google, en Android. El texto del aviso va cifrado: lo entregan sin leer lo que dice y ven solo el tipo de aviso y cuándo se envió.

La cámara sirve solo para leer el QR de la computadora, y la imagen no sale del celular. Face ID, la huella o el código de bloqueo, que la app puede pedir antes de permitir un pedido de una sesión, los verifica el propio celular; la app solo sabe si salió bien.

Eliminar la cuenta borra también los datos del celular. Puedes eliminarla en la app, en **Perfil › Tu cuenta › Eliminar cuenta** (*Profile › Your account › Delete account*), o en el sitio, en [persisty.app/es/account/delete](/account/delete).

## Tus derechos

Según la LGPD (la ley de protección de datos de Brasil), puedes pedir acceso a tus datos y su corrección. La cuenta la eliminas tú mismo, en cualquier momento, en Mi cuenta: los datos personales se borran en el momento, y quedan solo los registros de pago que la ley manda guardar (en poder de Stripe) y números agregados que no identifican a nadie. Los registros técnicos de acceso y de envío que guardan Supabase y Resend desaparecen solos en el plazo de cada servicio. Consultamos esos registros solo para saber si una compra es la primera, por el reembolso de los 7 días. Eliminar la cuenta del dueño de un Team elimina también el Team y las cuentas de quienes participan solo en él; esas personas reciben un aviso por e-mail.

{{contact}}

## Cambios

Si esta política cambia, la fecha de arriba cambia también, y los cambios que afecten lo que guardamos se avisan por e-mail a quien tiene cuenta.
