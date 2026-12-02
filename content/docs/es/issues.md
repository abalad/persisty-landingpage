---
title: "Issues: Linear, Jira, ClickUp, Azure DevOps y GitHub"
description: Empieza una sesión desde una issue y, al final, coméntala y cambia su estado sin salir de Persisty.
group: integrations
order: 1
---

Persisty lee las issues de Linear, Jira, ClickUp y GitHub, y los work items de Azure DevOps. Eliges una al crear la sesión, el agente recibe el pedido con el título, el enlace y la descripción, y al final **Concluir** (*Finish*) comenta en la issue y cambia su estado.

## Conectar el servicio

Las issues de GitHub vienen de la cuenta que conectaste para clonar repositorios; mira [GitHub, GitLab y Bitbucket](/docs/forges). Linear, Jira, ClickUp y Azure DevOps se conectan con un token, en [**Configuración › Integraciones**](/docs/settings#integraciones) (*Settings › Integrations*): abre el servicio, haz clic en **Conectar cuenta** (*Connect account*) y sigue los pasos de su página.

En Linear, crea una clave personal en Security & access, en la sección Personal API keys; **Abrir Linear** (*Open Linear*) te lleva ahí. En Jira, escribe la **Dirección de Jira** (*Jira address*), como `empresa.atlassian.net`, crea un token de API en Atlassian con Create API token, sin scopes, y escribe el **E-mail de la cuenta de Atlassian** (*Atlassian account e-mail*) que creó el token. En ClickUp, genera tu token personal en Settings › Apps, en API Token; empieza con `pk_`. En Azure DevOps, escribe la **Dirección de la organización** (*Organization address*), como `dev.azure.com/empresa`; la dirección antigua `empresa.visualstudio.com` también vale, y en el servidor de la empresa (Azure DevOps Server) va la dirección de la colección, como `ado.empresa.com/DefaultCollection`. **Abrir tokens de Azure DevOps** (*Open Azure DevOps tokens*) te lleva a los tokens personales: en New Token, elige la organización y los scopes Work Items (Read & write) y Project and Team (Read). El token vence en la fecha que elijas al crearlo. Pega la clave o el token y haz clic en **Conectar** (*Connect*). Persisty comprueba el token con el servicio antes de guardarlo en el almacén de contraseñas del sistema.

Cada servicio acepta más de una cuenta, y cada una aparece en **Cuentas** (*Accounts*) con **Desconectar** (*Disconnect*). Desconectar hace que Persisty olvide el token, pero no lo borra en el servicio: para revocarlo, bórralo allí o, en ClickUp, genera otro.

## Vincular al proyecto

Cada proyecto toma las issues de un solo servicio. Haz clic derecho en el proyecto, abre [**Ajustes del proyecto › Tareas**](/docs/projects-and-workspaces#ajustes-del-proyecto) (*Project settings › Tasks*) y haz clic en **Vincular un servicio** (*Link a service*). Elige la **Cuenta** (*Account*) y de dónde vienen las issues: el **Repositorio** (*Repository*) en GitHub, el **Equipo** (*Team*) en Linear, el **Proyecto** (*Project*) en Jira, la **Lista** (*List*) en ClickUp o el **Proyecto** en Azure DevOps. En GitHub, los repositorios de los workspaces del proyecto aparecen primero, marcados con "this project's workspace", y, si hay alguno, el primero ya viene elegido. **Vincular** (*Link*) lo guarda.

Después, **Cambiar** (*Change*) cambia la cuenta o el alcance, y **Desvincular** (*Unlink*) quita el vínculo. Sin ninguna cuenta conectada, la sección muestra **Abrir Integraciones** (*Open Integrations*).

## Empezar desde una issue

![En Nueva sesión, Elegir issue lista las issues de Linear; la ENG-123 elegida da nombre a la sesión y llena el Pedido al agente, y Crear y abrir abre la sesión, con la clave y Concluir en el encabezado.](/docs-media/issues/issue.mp4)

En la ventana [**Nueva sesión**](/docs/sessions#nueva-sesión) (*New session*) (<kbd>⌘</kbd> <kbd>⇧</kbd> <kbd>N</kbd>), el grupo **Issue** tiene **Empezar desde una issue** (*Start from an issue*). **Elegir issue** (*Choose issue*) lista las issues abiertas de lo que vinculaste al proyecto, las actualizadas más recientemente primero. **Mías** (*Mine*), la opción por defecto, muestra solo las asignadas a ti, y **Todas abiertas** (*All open*) las muestra todas. La búsqueda filtra por clave o título lo que ya llegó, **Cargar más** (*Load more*) trae la página siguiente, y **Actualizar** (*Refresh*) vuelve a traer la lista. En un proyecto todavía sin servicio, **Vincular un servicio** abre ahí mismo la sección **Tareas**.

El [menú del **+**](/docs/sessions#más-formas-de-abrir-una-sesión), al final de las pestañas, también tiene **Empezar desde una issue**: hasta cinco de tus issues abiertas, para abrir la ventana ya completada con una de ellas, y **Elegir otra issue…** (*Pick another issue…*) para la lista completa.

La issue elegida le da nombre a la sesión, como `ENG-123 Fix the login`, y llena el **Pedido al agente** (*Request to the agent*) con "Work on issue ENG-123: Fix the login", el enlace y la descripción. Edita el pedido si quieres: entra como el primer pedido en cuanto el agente esté listo. En una **Terminal** no hay pedido, y la issue queda solo vinculada a la sesión. Antes de crear la sesión, **Cambiar** elige otra issue, y **Quitar la issue** (*Remove the issue*) deshace la elección.

Con **Carpeta propia (worktree)** (*Own folder (worktree)*) encendida, la **Rama nueva** (*New branch*) también viene de la issue: el nombre que sugiere Linear o, en los otros servicios, la clave y el título en minúsculas, sin acentos y unidos por guiones, como `eng-123-fix-the-login`, cortado en una palabra entera hasta 60 caracteres. La carpeta propia es Pro; mira [Carpeta propia](/docs/worktrees).

## Concluir

![En la sesión de la issue ENG-123, Concluir abre la ventana de conclusión, con el comentario ya escrito; el Nuevo estado pasa a In Review, y Enviar comenta en la issue y cambia el estado.](/docs-media/issues/concluir.mp4)

La sesión abierta desde una issue muestra la clave en el encabezado; al hacer clic se abre la issue en el navegador. Al lado, **Concluir** abre la ventana para concluirla. El **Comentario** (*Comment*) ya viene escrito, con el agente y la rama actual de la carpeta, como "Done with Claude Code, through Persisty." y "Branch: eng-123-fix-the-login". En una sesión de **Terminal**, la primera línea es solo "Done with Persisty." Cambia el texto como quieras; vacío, no se comenta nada.

**Nuevo estado** (*New status*) lista los estados del equipo en Linear, las transiciones que la issue ofrece ahora en Jira, los estados de la lista en ClickUp y, en Azure DevOps, los estados del tipo del work item. En GitHub, las opciones son **Cerrar** (*Close*) y **Mantener abierta** (*Keep open*). La opción por defecto es **Dejar como está** (*Leave as is*), y el estado que envíes viene elegido en la próxima issue del mismo proyecto.

Nada llega al servicio antes de que hagas clic en **Enviar** (*Send*). La ventana dice qué salió bien y qué falló, y **Reintentar** (*Try again*) envía solo la parte que falló: el comentario nunca sale dos veces.

## Plan y límites

Las integraciones de tareas son del plan gratis. Solo listan issues abiertas, y cada proyecto vincula un servicio a la vez. De Jira, vale Jira Cloud. En Azure DevOps, el comentario entra en la discusión del work item. La integración con Azure DevOps llegó en la 0.16.0 y todavía se está comprobando con una organización real. Las issues de GitLab y Bitbucket no se leen.

El primer pedido sale cuando Persisty sabe que el agente está listo. En [Codex CLI](/docs/agents#codex-cli), Persisty no recibe el estado del agente por defecto, y el pedido se queda esperando en la [cola](/docs/queue) de la sesión.

El título, el enlace y la descripción de una issue solo llegan al agente cuando empiezas una sesión desde ella, en el pedido que puedes editar antes. Leer las issues, comentar y cambiar el estado son llamadas al servicio, con tu token, y cada una aparece en [Privacidad y red](/docs/privacy-and-network).
