# Shaak4 VR Deals para Windows

**Apoya al canal Shaak4.** Shaak4 puede recibir una comisión o ventaja de creador si utilizas un código o enlace de afiliado.

## Instalación

Descarga **Instalar-Shaak4VR.exe** desde [Releases](../../releases/latest) y marca la tarjeta de Firefox, la de Chrome o ambas. Cada tarjeta muestra el icono y el nombre del navegador. El ejecutable de Windows se distribuye sin firma digital. El asistente funciona para tu usuario y registra **Shaak4 VR Deals** en **Agregar o quitar programas**.

- **Firefox.** El asistente abre Mozilla Add-ons. Revisa los permisos y pulsa **Añadir a Firefox** en el perfil donde quieras instalar la extensión. Mozilla ofrecía la versión 1.2.2 al comprobar la ficha. [Ficha y permisos de Firefox](https://addons.mozilla.org/es-ES/firefox/addon/shaak4-vr-deals/)
- **Chrome.** El asistente copia el paquete 1.2.7 de Chrome en %LOCALAPPDATA%\Shaak4VRDealsSetup\extension, copia la ruta al portapapeles y abre Extensiones en una ventana nueva de Chrome y muestra una guía paso a paso. Activa **Modo de desarrollador**, pulsa **Cargar descomprimida** y pega la ruta con **Ctrl+V**. Puedes reabrir la pestaña y volver a copiar la ruta con los botones del asistente. Si ya la cargaste, vuelve a ejecutar el instalador y en Extensiones pulsa **Recargar** en la tarjeta de Shaak4 VR Deals. Después actualiza la pestaña de la tienda. Si cargaste otra copia de la extensión desde una carpeta distinta, retírala antes de cargar esta copia. [Distribución de extensiones de Chrome](https://developer.chrome.com/docs/extensions/how-to/distribute/install-extensions)

## Actividad, afiliados y privacidad

La edición de Chrome activa los cupones automáticamente por defecto. En las tiendas compatibles observa cambios en la página, busca campos de descuento y puede abrir la sección de cupones, rellenar un campo vacío y pulsar **Aplicar**. En Meta también busca el campo de cupón en el modal de compra. Al cambiar de producto, vuelve a comprobar la página. Puedes apagar la autoaplicación desde el menú de la extensión. Cada tienda fija los descuentos y sus condiciones.

Las tarjetas de afiliado se muestran en páginas de producto compatibles de Amazon y AliExpress. Tras usarlas o cerrarlas, quedan ocultas en esa pestaña. Al pulsar la tarjeta de Amazon, el producto se abre con el parámetro **tag=shaak4-21**. El botón de AliExpress abre el enlace de afiliado e intenta mostrar el producto actual. En Pimax, para que la compra pueda atribuirse a Shaak4, abre el enlace del aviso antes de comprar. Si la extensión detecta **ref=pixmiwfe** o pulsas el botón, el aviso permanece oculto durante esa sesión de Chrome. También está disponible el cupón **SHAAK4**. En PcComponentes y Humble Bundle, el aviso abre el enlace de afiliado de Shaak4 en otra pestaña al pulsar el botón. Puedes cerrar el aviso. Las tiendas pueden usar sus propios sistemas de atribución.

La edición de Chrome guarda el ajuste de cupones mediante el almacenamiento sincronizable del navegador. El código incluido carece de telemetría propia. Consulta [actividad, códigos y enlaces](actividad.txt), [permisos y dominios](permisos.txt) y [política de privacidad](extension-chrome/privacy.html). Para Firefox, consulta los permisos y la política en la ficha de Mozilla.

## Desinstalación

1. En **Configuración → Aplicaciones → Aplicaciones instaladas** (o **Agregar o quitar programas**), busca **Shaak4 VR Deals** y pulsa **Desinstalar**.
2. El asistente abre el gestor de extensiones del navegador que elijas. Pulsa **Quitar** en cada perfil donde añadiste la extensión.
3. Pulsa **Finalizar retirada** en el asistente. Se borran los archivos de Chrome que copió y la entrada de Windows.

## Código y compilación

El código del instalador está en [Instalador.cs](Instalador.cs). [extension-chrome](extension-chrome) contiene los nueve archivos incluidos en el ejecutable. Ejecuta **Compilar.ps1** en Windows de 64 bits. El parámetro **--verificar** comprueba el recurso incorporado sin cambiar el perfil ni el Registro.
