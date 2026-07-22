# NOSTRAVEL Architecture & Design Guidelines v1.0

**Estado:** Aprobado como documento fundacional  
**Versión:** 1.0  
**Proyecto:** NOSTRAVEL  
**Responsable funcional:** Jorge Luis Batica  
**Objetivo:** Establecer las reglas obligatorias de arquitectura, diseño, desarrollo, seguridad, auditoría y evolución del producto.

---

## 1. Propósito

NOSTRAVEL será un sistema integral de gestión para agencias de viajes, diseñado para crecer durante años sin perder coherencia visual, técnica ni funcional.

Este documento funciona como referencia obligatoria para diseñar nuevas pantallas, crear componentes, definir permisos, modelar datos, implementar reglas de negocio, revisar código, aprobar cambios, incorporar desarrolladores y evitar soluciones improvisadas o inconsistentes.

Toda decisión futura deberá evaluarse contra estos lineamientos.

---

## 2. Principios rectores

### 2.1 Diseñar antes de programar

Ninguna pantalla se implementará sin definir previamente:

1. objetivo;
2. usuarios que acceden;
3. información visible;
4. acciones disponibles;
5. permisos;
6. reglas de negocio;
7. auditoría;
8. modelo de datos;
9. experiencia desktop;
10. experiencia mobile;
11. estados vacíos;
12. errores;
13. validaciones;
14. carga;
15. confirmaciones;
16. accesibilidad.

### 2.2 Producto antes que parche

No se implementarán soluciones rápidas que dupliquen lógica, rompan patrones existentes, introduzcan estilos aislados, generen deuda técnica evitable, compliquen el mantenimiento futuro o dependan de comportamientos implícitos.

### 2.3 Consistencia antes que preferencia individual

Una solución visual o técnica no se define por gusto personal, sino por consistencia con el sistema.

### 2.4 Reutilización consciente

No todo debe convertirse automáticamente en componente. Se abstraerá cuando exista reutilización real, una regla visual compartida, una interacción repetida, una lógica suficientemente estable o riesgo de inconsistencia futura.

### 2.5 Simplicidad operativa

La interfaz debe reducir pasos, errores y carga cognitiva. NOSTRAVEL será compacto, claro y rápido.

### 2.6 Seguridad y auditoría por diseño

Los permisos y registros de auditoría no se agregan después. Se definen junto con cada módulo.

---

## 3. Alcance técnico inicial

### 3.1 Stack principal

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Zustand
- Lucide
- Supabase
- PostgreSQL

### 3.2 Restricciones

No se utilizarán como sistema visual principal Bootstrap, Material UI, Ant Design, PrimeReact, Shadcn UI, controles nativos sin personalización ni estilos visuales específicos de una pantalla que contradigan el Design System.

### 3.3 Estrategia de plataforma

La primera implementación será web responsive y mobile-first.

La arquitectura deberá permitir evolución futura a PWA, escritorio, integraciones externas, múltiples organizaciones, múltiples sucursales y múltiples marcas.

---

## 4. Estructura base del proyecto

```text
src/
├── app/
│   ├── App.tsx
│   ├── providers/
│   └── bootstrap/
├── assets/
├── components/
│   ├── ui/
│   ├── layout/
│   ├── feedback/
│   ├── navigation/
│   └── data-display/
├── design-system/
│   ├── tokens/
│   ├── documentation/
│   └── playground/
├── features/
│   └── <feature-name>/
│       ├── components/
│       ├── hooks/
│       ├── pages/
│       ├── services/
│       ├── store/
│       ├── types/
│       ├── utils/
│       └── validation/
├── hooks/
├── lib/
├── pages/
├── router/
├── services/
├── store/
├── styles/
├── types/
├── utils/
└── main.tsx
```

### 4.1 Regla de ubicación

- Componente global y reutilizable: `components/`.
- Componente propio de un módulo: `features/<módulo>/components/`.
- Token visual: `design-system/tokens/`.
- Lógica de acceso a datos: `services/`.
- Estado global real: `store/`.
- Estado local de pantalla: permanece en la pantalla o feature.
- Utilidad genérica: `utils/`.
- Utilidad específica: dentro de la feature correspondiente.

### 4.2 Prohibiciones

No crear carpetas genéricas ambiguas como `misc`, `common` sin criterio, `helpers` gigantes, `temp`, `new`, `old`, `backup`, `final` o `final2`.

---

## 5. Convenciones de nombres

### 5.1 Componentes

PascalCase:

```tsx
NTButton.tsx
NTPassengerSelector.tsx
UserAccessPanel.tsx
```

### 5.2 Hooks

Prefijo `use`:

```ts
useAuth.ts
useBreakpoint.ts
usePassengerSelector.ts
```

### 5.3 Stores

```ts
authStore.ts
sessionStore.ts
playgroundStore.ts
```

### 5.4 Tipos

Nombres claros y específicos:

```ts
UserProfile
PassengerSelection
BranchPermission
```

Evitar nombres ambiguos como `Data`, `Info`, `Item`, `Response` u `Object`, salvo que el contexto sea inequívoco.

### 5.5 Booleanos

Deben leerse como una pregunta:

```ts
isLoading
isDisabled
hasPermission
canEdit
shouldRefresh
```

### 5.6 Eventos

```ts
handleSave
handleCancel
handlePassengerChange
```

Props:

```ts
onSave
onCancel
onChange
```

---

## 6. TypeScript

### 6.1 Reglas obligatorias

- No usar `any` salvo excepción documentada.
- Preferir `unknown` cuando el tipo aún no fue validado.
- Tipar respuestas externas.
- Tipar props explícitamente.
- Evitar castings forzados innecesarios.
- No ignorar errores con `@ts-ignore`.
- No duplicar tipos del backend manualmente cuando puedan generarse.
- Usar unions para estados cerrados.

Ejemplo:

```ts
type ButtonVariant =
  | "primary"
  | "secondary"
  | "ghost"
  | "danger";
```

### 6.2 Estados del negocio

Los estados deben definirse de manera centralizada y no como strings repetidos.

---

## 7. React

### 7.1 Principios

- Componentes pequeños y enfocados.
- Una responsabilidad principal por componente.
- Evitar componentes monolíticos.
- No usar efectos para lógica que puede resolverse de forma declarativa.
- No duplicar estado derivado.
- Evitar prop drilling excesivo.
- No convertir todo en estado global.
- Mantener lógica de dominio fuera de la UI cuando corresponda.

### 7.2 Tamaño orientativo

Si un archivo supera aproximadamente 300–400 líneas, deberá revisarse si conviene dividirlo. No es una regla automática, pero sí una señal de alerta.

### 7.3 Hooks personalizados

Se crearán cuando encapsulen comportamiento reutilizable, simplifiquen una pantalla, agrupen efectos relacionados o separen interacción de presentación.

---

## 8. Estado

### 8.1 Estado local

Usar para modales, campos temporales, pestañas, selección visual, hover, expansión y formularios simples.

### 8.2 Zustand

Usar para sesión, preferencias persistentes, estado compartido entre módulos, navegación compleja, caché de interfaz y datos globales realmente compartidos.

### 8.3 No almacenar globalmente

No almacenar valores fácilmente derivables, datos exclusivos de una pantalla, copias innecesarias del backend ni formularios completos sin necesidad.

---

## 9. Acceso a datos

### 9.1 Capa de servicios

Las pantallas no deben contener consultas extensas a Supabase.

Ejemplo:

```ts
userService.list()
userService.create()
userService.update()
```

### 9.2 Manejo uniforme

Todo servicio debe contemplar respuesta tipada, error controlado, mensajes comprensibles, transformación de datos y registro cuando corresponda.

### 9.3 Sin lógica crítica solo en frontend

Las reglas sensibles deben reforzarse en backend: permisos, validaciones críticas, estados, integridad, cálculos económicos, restricciones de acceso y auditoría.

---

## 10. Supabase y base de datos

### 10.1 Migrations first

Todo cambio estructural se realizará mediante migraciones.

No se considerará completo un cambio hecho únicamente desde el panel visual.

### 10.2 Convenciones SQL

- tablas en `snake_case`;
- columnas en `snake_case`;
- claves primarias `id`;
- fechas de sistema con timezone;
- `created_at`;
- `updated_at`;
- `created_by` cuando corresponda;
- `updated_by` cuando corresponda;
- soft delete solo cuando el negocio lo justifique.

### 10.3 RLS obligatoria

Toda tabla con información del negocio deberá tener Row Level Security definida.

No se habilitarán políticas permisivas globales sin justificación.

### 10.4 Integridad

Siempre que sea posible se utilizarán foreign keys, check constraints, unique constraints, defaults, enums o tablas maestras y funciones transaccionales para operaciones complejas.

---

## 11. Permisos

### 11.1 Definición por pantalla

Cada pantalla tendrá una matriz como mínimo:

| Acción | Gerencia | Administración | Usuario |
|---|---:|---:|---:|
| Ver | Sí | Según módulo | Según módulo |
| Crear | Sí | Según módulo | Según módulo |
| Editar | Sí | Según módulo | Según módulo |
| Eliminar | Sí | Limitado | No |
| Exportar | Sí | Según módulo | Según módulo |

### 11.2 Capas de control

Los permisos deben respetarse en navegación, pantalla, acción, consulta, RLS, función backend y auditoría.

Ocultar un botón no constituye seguridad.

### 11.3 Roles iniciales

- Gerencia
- Administración
- Usuario

Los nombres visibles pueden evolucionar, pero la implementación deberá admitir permisos por capacidad y no depender exclusivamente de nombres de rol.

---

## 12. Auditoría

### 12.1 Qué auditar

- altas;
- modificaciones;
- eliminaciones;
- cambios de estado;
- cambios de asignación;
- cambios económicos;
- accesos sensibles;
- exportaciones críticas;
- permisos;
- configuración;
- acciones automatizadas;
- acciones de IA.

### 12.2 Registro mínimo

- usuario;
- fecha y hora;
- entidad;
- acción;
- registro afectado;
- valor anterior;
- valor nuevo;
- origen;
- dispositivo o contexto cuando corresponda.

### 12.3 Presentación

La auditoría debe mostrarse de forma comprensible, no como JSON crudo.

---

## 13. Diseño visual

### 13.1 Identidad

NOSTRAVEL debe percibirse como profesional, moderno, limpio, compacto, confiable y especializado en turismo.

### 13.2 Inspiraciones

- Atlassian
- Linear
- Stripe
- Notion

No deben copiarse literalmente.

### 13.3 Paleta base

```css
--nt-color-background: #FAFAFA;
--nt-color-surface: #FFFFFF;
--nt-color-muted: #939599;
--nt-color-border: #CDCDCF;
--nt-color-info: #2BCFCE;
--nt-color-primary: #EC4D25;
```

La paleta completa deberá incluir estados hover, pressed, fondos suaves, texto, bordes, éxito, advertencia, error e información.

### 13.4 Tipografía

Fuente principal: `Montserrat`.

Pesos: 300, 400, 500, 600 y 700.

Tamaño base orientativo: `13px`.

### 13.5 Border radius

Escala: `4px`, `6px`, `8px`.

Máximo general: `8px`.

No utilizar diseño tipo pill salvo casos funcionales justificados.

### 13.6 Sombras

Sutiles y escasas. No utilizar sombras decorativas fuertes.

### 13.7 Espaciado

Se adoptará una escala consistente basada en múltiplos pequeños:

```text
2, 4, 6, 8, 12, 16, 20, 24, 32
```

---

## 14. Design tokens

Los valores visuales no deben quedar dispersos.

Deben centralizarse colores, tipografía, spacing, radius, sombras, z-index, breakpoints y motion.

Los componentes consumirán tokens, no valores arbitrarios.

---

## 15. Componentes UI

### 15.1 Prefijo

Los componentes base propios utilizarán prefijo `NT`.

Ejemplos:

```tsx
<NTButton />
<NTInput />
<NTSelect />
<NTDatePicker />
<NTModal />
<NTToast />
```

### 15.2 Variantes

Las variantes deben ser limitadas y justificadas.

No se agregarán variantes por necesidades aisladas de una sola pantalla.

### 15.3 API predecible

```tsx
<NTButton
  variant="primary"
  size="sm"
  loading={isSaving}
  disabled={!canSave}
  onClick={handleSave}
>
  Guardar
</NTButton>
```

### 15.4 Estados obligatorios

Cada componente interactivo debe contemplar default, hover, active, focus, disabled, loading y error cuando aplique.

---

## 16. Botones

### 16.1 Tamaños

```text
28px
32px
36px
```

### 16.2 Variantes iniciales

- primary;
- secondary;
- ghost;
- danger.

Las variantes success o warning solo se incorporarán si existe uso real.

### 16.3 Reglas

- Una acción primaria por bloque.
- El texto debe expresar la acción.
- No usar “Aceptar” cuando pueda utilizarse “Guardar”, “Eliminar” o “Confirmar”.
- Un botón con icono debe conservar accesibilidad.
- Loading no debe cambiar bruscamente el ancho.
- Disabled debe ser visual y funcional.

---

## 17. Inputs y formularios

### 17.1 Altura base

```text
36px
```

### 17.2 Reglas

- Labels visibles.
- Placeholder no reemplaza label.
- Mensajes de error claros.
- Ayuda contextual breve.
- Validación en el momento adecuado.
- No usar alertas nativas.
- No bloquear tipeo con reglas agresivas.
- Conservar datos ante errores.

### 17.3 Formularios extensos

Dividir en secciones, pasos, tabs o acordeones solo cuando mejore la comprensión.

---

## 18. Selects y dropdowns

Todos los selects serán propios.

Deben contemplar teclado, búsqueda cuando corresponda, estado vacío, loading, opción deshabilitada, clear, posición adaptativa, cierre por Escape, click externo y mobile.

---

## 19. Fechas y calendarios

No se usarán controles nativos como experiencia principal.

### 19.1 Regla turística IN/OUT

Al seleccionar Check-In:

- Check-Out se abre automáticamente;
- comienza en el mismo mes;
- no permite fechas anteriores;
- sugiere el día siguiente;
- invalida un Check-Out existente cuando deja de ser compatible.

### 19.2 Reglas generales

- timezone consistente;
- visualización localizada;
- almacenamiento normalizado;
- rangos claros;
- estados bloqueados;
- navegación por teclado;
- versión mobile optimizada.

---

## 20. Selector de pasajeros

Componente base:

```tsx
<NTPassengerSelector />
```

Debe admitir adultos, menores, edades, límites configurables, resumen, singular y plural, validación, popover desktop, drawer mobile, accesibilidad y reutilización por servicio.

El selector no genera auditoría por sí solo. Se audita al guardar la entidad que lo contiene.

---

## 21. Feedback

### 21.1 Toasts

Usar para confirmaciones breves, errores recuperables y resultado de acciones.

No usar para información que el usuario deba leer detenidamente.

### 21.2 Alertas

Usar dentro de la pantalla cuando el estado persiste, requiere atención, explica una restricción o afecta la acción siguiente.

### 21.3 Modales

Usar para confirmaciones críticas, decisiones acotadas, edición breve e información contextual.

No utilizar modal para pantallas completas complejas.

### 21.4 Confirmaciones destructivas

Deben indicar claramente qué se elimina, impacto y posibilidad o no de recuperación.

---

## 22. Tablas y listados

### 22.1 Reglas

- columnas relevantes;
- densidad compacta;
- encabezado claro;
- ordenamiento consistente;
- filtros visibles;
- estado vacío;
- loading;
- paginación;
- acciones previsibles;
- responsive.

### 22.2 Acciones

Evitar múltiples iconos sin explicación.

Cuando haya muchas acciones, la acción principal debe ser visible y las secundarias deben ir en un menú.

### 22.3 Mobile

No forzar una tabla desktop ilegible.

Puede transformarse en tarjetas, lista, filas resumidas o detalle desplegable.

---

## 23. Responsive

### 23.1 Mobile-first

La interfaz se diseña desde la pantalla pequeña y luego escala.

### 23.2 No reducir solamente

Responsive no significa achicar la versión desktop.

Puede requerir cambiar layout, priorizar información, convertir popover en drawer, ocultar columnas secundarias, reorganizar acciones y simplificar navegación.

### 23.3 Breakpoints

Se definirán centralmente en tokens.

---

## 24. Accesibilidad

Cada componente deberá considerar navegación con teclado, focus visible, labels, roles ARIA cuando correspondan, contraste, tamaño táctil, lectura comprensible, mensajes de error asociados y no depender únicamente del color.

---

## 25. UX de estados

Toda pantalla debe diseñar:

- carga inicial;
- carga parcial;
- sin resultados;
- sin datos;
- error;
- permiso denegado;
- acción exitosa;
- datos desactualizados;
- conexión interrumpida;
- sesión vencida.

No se aceptarán pantallas que solo contemplen el caso ideal.

---

## 26. Rendimiento

### 26.1 Reglas

- evitar renders innecesarios;
- paginar grandes listados;
- lazy load de módulos;
- no cargar relaciones completas sin necesidad;
- optimizar imágenes;
- evitar librerías pesadas para funciones menores;
- controlar listeners y suscripciones;
- cancelar consultas obsoletas cuando corresponda.

### 26.2 Medición

No se optimizará a ciegas. Los problemas deberán medirse y documentarse.

---

## 27. Errores

### 27.1 Mensajes al usuario

Deben ser claros, accionables, sin códigos internos, sin revelar datos sensibles y consistentes.

### 27.2 Registro técnico

El detalle técnico podrá registrarse internamente con contexto, operación, usuario, módulo, stack y payload sanitizado.

---

## 28. Seguridad

- RLS obligatoria.
- No exponer claves sensibles.
- No confiar en el cliente.
- Validar entradas.
- Sanitizar contenido.
- Controlar archivos.
- Restringir buckets.
- Aplicar mínimos privilegios.
- Registrar acciones críticas.
- Revisar dependencias.
- Evitar datos sensibles en logs.

---

## 29. IA

Toda funcionalidad de IA deberá indicar cuándo corresponde que fue asistida, registrar origen y contexto, permitir revisión humana en acciones sensibles, no modificar datos críticos sin confirmación, contemplar errores y alucinaciones, respetar permisos y ser auditable.

---

## 30. Testing

### 30.1 Prioridades

- reglas de negocio;
- permisos;
- cálculos;
- transformaciones;
- componentes críticos;
- flujos de guardado;
- estados complejos.

### 30.2 Tipos

- unitarios;
- integración;
- componentes;
- end-to-end para flujos críticos.

### 30.3 Regla

Un bug corregido de alto impacto debería generar un test que evite su regreso.

---

## 31. Git

### 31.1 Ramas

Inicialmente:

```text
main
develop
feature/*
fix/*
```

La estrategia podrá simplificarse según el flujo real del equipo.

### 31.2 Commits

Mensajes claros y específicos:

```text
Add NTButton variants
Fix passenger age validation
Create design tokens foundation
```

Evitar:

```text
changes
fix
update
final
```

### 31.3 Regla de commit

Un commit debe representar una unidad lógica coherente.

---

## 32. Versionado

Se utilizará versionado semántico:

```text
MAJOR.MINOR.PATCH
```

- MAJOR: cambios incompatibles importantes;
- MINOR: nuevas funcionalidades compatibles;
- PATCH: correcciones.

El número visible de versión deberá poder consultarse desde la aplicación.

---

## 33. Documentación

Todo módulo relevante deberá incluir objetivo, alcance, reglas, permisos, estados, modelo, decisiones técnicas, auditoría y casos especiales.

Los componentes base deben documentarse en UI Playground.

---

## 34. UI Playground

Ruta inicial:

```text
/playground
```

Será privada y destinada a desarrollo.

### 34.1 Secciones

- Colors
- Typography
- Spacing
- Radius
- Icons
- Buttons
- Icon Buttons
- Inputs
- Textareas
- Selects
- MultiSelect
- DatePicker
- DateRangePicker
- Calendar
- Passenger Selector
- Tables
- Badges
- Cards
- Avatars
- KPIs
- Toasts
- Alerts
- Modals
- Drawers
- Tooltips
- Tabs
- Accordion
- Skeletons
- Loading
- Responsive
- Audit

### 34.2 Criterio de aprobación

Un componente no se considera listo hasta mostrar variantes, tamaños, estados, errores, loading, disabled, desktop, mobile, teclado, ejemplos reales y API de uso.

---

## 35. Definition of Ready

Una tarea está lista para desarrollo cuando tiene objetivo definido, alcance, reglas, permisos, datos, estados, UX, responsive, auditoría, criterios de aceptación y dependencias identificadas.

---

## 36. Definition of Done

Una tarea está terminada cuando:

- compila;
- cumple el diseño;
- cumple permisos;
- contempla errores;
- contempla loading;
- es responsive;
- es accesible;
- no duplica lógica;
- tiene tipos correctos;
- tiene migración cuando aplica;
- tiene RLS cuando aplica;
- tiene auditoría cuando aplica;
- fue probada;
- está documentada;
- no introduce warnings relevantes.

---

## 37. Proceso de decisión

Cuando una solicitud contradiga estos lineamientos:

1. se identifica la inconsistencia;
2. se explica el impacto;
3. se propone una alternativa;
4. se evalúa con el responsable funcional;
5. si se aprueba una excepción, se documenta.

Las excepciones no deben convertirse automáticamente en nuevos estándares.

---

## 38. Orden de implementación inicial

```text
Foundation
↓
Colors
↓
Typography
↓
Spacing
↓
Border Radius
↓
Icons
↓
Buttons
↓
Icon Buttons
↓
Inputs
↓
Select
↓
Passenger Selector
↓
Date Picker
↓
Date Range Picker
↓
Login
```

---

## 39. Decisiones congeladas de la versión 1.0

- Sin dark mode.
- Montserrat como tipografía principal.
- Lucide como iconografía.
- Paleta Gossamer.
- Naranja como color primario.
- Turquesa para información contextual.
- Radius máximo 8 px.
- Interfaz compacta.
- Componentes propios.
- Mobile-first.
- UI Playground antes de pantallas funcionales.
- Configuración visible solo para Gerencia.
- Mi Perfil disponible para todos.
- Permisos definidos pantalla por pantalla.
- Diseño completo antes de implementación.

---

## 40. Cierre

NOSTRAVEL debe evolucionar como un producto consistente, no como una acumulación de pantallas.

Toda implementación deberá cuidar simultáneamente negocio, experiencia, arquitectura, seguridad, auditoría, mantenimiento, rendimiento y escalabilidad.

Este documento entra en vigencia como guía fundacional de NOSTRAVEL desde la versión 1.0.
