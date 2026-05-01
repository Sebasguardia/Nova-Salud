# DOCUMENTACIÓN TÉCNICA — FRONTEND
## Sistema de Gestión para Botica / Farmacia
### PRD + SDD Unificado · React + TypeScript
### Versión 1.0

---

## TABLA DE CONTENIDOS

1. Resumen Ejecutivo del Proyecto
2. Objetivos y Alcance del Frontend
3. Stack Tecnológico y Justificación
4. Arquitectura General
5. Estructura de Carpetas Completa con Archivos
6. Sistema de Diseño
7. Descripción Detallada de Cada Feature
8. Componentes Globales
9. Sistema de Routing y Navegación
10. Gestión de Estado Global
11. Capa de Servicios HTTP
12. Sistema de Animaciones
13. Manejo de Errores y Feedback
14. Convenciones y Estándares

---

## 1. RESUMEN EJECUTIVO DEL PROYECTO

El sistema de gestión de botica es una aplicación web de tipo SPA (Single Page Application) construida con React y TypeScript. Su finalidad es centralizar y digitalizar todos los procesos operativos de una farmacia: ventas al mostrador, control de inventario, gestión de clientes con sistema de fidelización por puntos, generación de reportes, administración de usuarios con permisos granulares y registro de auditoría de todas las acciones del sistema.

El acceso al sistema es exclusivamente por invitación del administrador. No existe registro libre. Cada empleado recibe sus credenciales iniciales por correo electrónico y en su primer ingreso el sistema le obliga a establecer una nueva contraseña. Desde ese momento, solo puede acceder a las secciones que el administrador le haya autorizado explícitamente, lo cual hace del control de permisos una pieza central de la arquitectura.

La interfaz ha sido diseñada para ser utilizada en condiciones de trabajo real dentro de una botica: ritmo de atención rápido, necesidad de buscar productos ágil, visibilidad inmediata de alertas de stock y vencimiento, y una experiencia visual moderna que no genere fatiga en jornadas largas.

---

## 2. OBJETIVOS Y ALCANCE DEL FRONTEND

### Objetivos Funcionales

El frontend debe permitir al administrador crear y administrar cuentas de usuario, asignar y modificar permisos por módulo de forma granular, restablecer contraseñas y consultar el historial completo de auditoría del sistema.

El frontend debe permitir a los empleados autorizados registrar ventas con búsqueda de productos por nombre, código de barras o categoría, aplicar descuentos automáticos según las reglas configuradas, asociar la venta a un cliente para acumular puntos de fidelización y descargar el comprobante en PDF.

El frontend debe permitir gestionar el inventario completo de productos con todos sus campos técnicos y comerciales, visualizar alertas de stock bajo y productos próximos a vencer, y mantener trazabilidad de cada cambio realizado en el catálogo.

El frontend debe presentar reportes de ventas, productos más vendidos, ranking de clientes y estado del inventario, con filtros por período y opción de exportar en PDF y CSV.

### Objetivos de Calidad Visual y de Experiencia

La interfaz debe responder de forma inmediata ante las acciones del usuario, con retroalimentación visual clara para éxitos, errores y estados de carga. Las animaciones deben ser funcionales, no decorativas: guían la atención del usuario hacia información crítica y proporcionan continuidad visual entre secciones. El sistema de alertas de stock bajo debe destacar visualmente sin interrumpir el flujo de trabajo.

### Alcance del Proyecto

El frontend cubre los siguientes módulos: autenticación, dashboard principal, inventario, ventas, clientes, reportes, auditoría, gestión de usuarios, configuración del sistema y perfil personal. No incluye integración con dispositivos de punto de venta físicos ni módulo de facturación electrónica en esta versión.

---

## 3. STACK TECNOLÓGICO Y JUSTIFICACIÓN

### React 18 con TypeScript

React es el framework principal de la interfaz. Se usa la versión 18 para aprovechar las mejoras de rendimiento en renderizado concurrente. TypeScript garantiza tipado estático en toda la base de código, reduce errores en tiempo de desarrollo y mejora la autocompletación en el editor, lo cual es especialmente valioso en un sistema con muchos modelos de datos complejos como productos, ventas y permisos.

### React Router DOM v6

Maneja toda la navegación dentro de la SPA. Se usa el patrón de rutas anidadas con layouts compartidos, rutas protegidas por autenticación y rutas con validación de permiso por módulo. La versión 6 introduce el sistema de loaders y el componente Outlet que encajan perfectamente con la arquitectura de AppLayout propuesta.

### Zustand

Es la librería de manejo de estado global. Se eligió sobre Redux por su API minimalista, ausencia de boilerplate excesivo y compatibilidad natural con TypeScript. Se usa para el estado de sesión del usuario autenticado, el store del carrito de compras, las alertas activas del sistema y el estado de la interfaz como el sidebar abierto o cerrado.

### Axios

Cliente HTTP para todas las peticiones al backend. Se configura una instancia central con interceptores que inyectan automáticamente el token JWT en cada petición y redirigen al login cuando el backend responde con 401.

### React Hook Form con Zod

React Hook Form maneja todos los formularios del sistema con un rendimiento superior al de formularios controlados tradicionales. Zod provee los esquemas de validación que se reutilizan tanto en el frontend como se replican en el backend, garantizando consistencia en las reglas de validación de datos.

### Recharts

Librería de gráficos basada en componentes React para visualizar ventas, stock y reportes. Se eligió por su integración nativa con React, su soporte para gradientes personalizados y su facilidad para implementar el estilo visual neón sobre fondos oscuros requerido en el diseño.

### GSAP

GreenSock Animation Platform para animaciones complejas de alta performance. Se usa principalmente para la animación de entrada del bento grid del dashboard con efecto stagger, la transición de elementos compartidos entre rutas usando el plugin Flip y las animaciones de carga de páginas. GSAP garantiza 60fps incluso en dispositivos de gama media.

### Motion

Librería de animaciones declarativas para React, usada para micro-interacciones: el efecto de "respiración" en tarjetas de alerta crítica, las transiciones de aparición y desaparición de elementos de la interfaz, los estados hover de componentes interactivos y las animaciones de modales y dropdowns.

### Lucide React

Sistema de iconografía consistente y liviano. Todos los iconos del sistema provienen de esta librería para garantizar coherencia visual.

### Tailwind CSS 3.4.1

Framework de utilidades CSS. Se usa la versión exacta 3.4.1. Se extiende con las variables de color del sistema de diseño glassmorphism, los tokens de tipografía personalizados y las animaciones de fondo.

### React Hot Toast

Sistema de notificaciones toast para feedback inmediato ante acciones del usuario. Se personaliza con el tema oscuro del sistema.

### Date-fns

Manejo y formato de fechas para mostrar información de ventas, vencimientos y reportes en formato peruano.

### Clsx y Tailwind Merge

Utilidades para composición condicional de clases de Tailwind sin conflictos, usadas en todos los componentes de interfaz.

---

## 4. ARQUITECTURA GENERAL

### Patrón Features-Based

La arquitectura del frontend sigue el patrón de organización por características o features. En lugar de agrupar todos los componentes en una carpeta, todos los servicios en otra y así sucesivamente, cada módulo del sistema vive en su propia carpeta dentro de `features/` y contiene todo lo que necesita para funcionar de forma autónoma: sus páginas, sus componentes propios, sus hooks de lógica, su store de estado local si aplica, sus servicios de comunicación con el backend, sus tipos TypeScript y sus constantes.

Esto garantiza que cuando un desarrollador trabaja en el módulo de ventas, todo el código relevante está en `features/sales/`. No necesita navegar por múltiples carpetas del proyecto para encontrar los piezas relacionadas. Además, si en el futuro se decide eliminar o reemplazar un módulo completo, su carpeta feature se puede remover sin afectar el resto del sistema.

### Componentes Globales

Fuera de las features existe la carpeta `components/` que alberga los elementos reutilizables a nivel de toda la aplicación: los átomos de interfaz como botones, inputs y modales; los componentes de layout como el sidebar y el header; y los componentes de estado como el spinner y las pantallas de error.

### Separación de Responsabilidades

Las páginas son responsables únicamente de componer la vista ensamblando componentes. Los hooks son responsables de la lógica de negocio del lado del cliente: fetching de datos, transformaciones, manejo de estado local. Los servicios son responsables exclusivamente de la comunicación HTTP con el backend. Los stores de Zustand son responsables del estado que necesita compartirse entre múltiples componentes o persistir entre navegaciones.

---

## 5. ESTRUCTURA DE CARPETAS COMPLETA CON ARCHIVOS

```
src/
│
├── features/
│   │
│   ├── auth/
│   │   ├── components/
│   │   │   ├── LoginForm.tsx
│   │   │   ├── ChangePasswordForm.tsx
│   │   │   ├── PasswordStrengthIndicator.tsx
│   │   │   └── AuthCard.tsx
│   │   ├── hooks/
│   │   │   ├── useLogin.ts
│   │   │   └── useChangePassword.ts
│   │   ├── pages/
│   │   │   ├── LoginPage.tsx
│   │   │   └── ChangePasswordPage.tsx
│   │   ├── services/
│   │   │   └── auth.service.ts
│   │   ├── stores/
│   │   │   └── auth.store.ts
│   │   ├── types/
│   │   │   └── auth.types.ts
│   │   ├── utils/
│   │   │   └── session.utils.ts
│   │   ├── constants/
│   │   │   └── auth.constants.ts
│   │   └── validations/
│   │       └── auth.schemas.ts
│   │
│   ├── dashboard/
│   │   ├── components/
│   │   │   ├── BentoGrid.tsx
│   │   │   ├── BentoCell.tsx
│   │   │   ├── QuickSalePanel.tsx
│   │   │   ├── SalesStatsCard.tsx
│   │   │   ├── RevenueChart.tsx
│   │   │   ├── StockAlertsWidget.tsx
│   │   │   ├── TopProductsWidget.tsx
│   │   │   ├── AlertsBanner.tsx
│   │   │   ├── KPICounter.tsx
│   │   │   ├── RecentSalesWidget.tsx
│   │   │   └── WelcomeBanner.tsx
│   │   ├── hooks/
│   │   │   ├── useDashboardData.ts
│   │   │   ├── useBentoAnimation.ts
│   │   │   └── useDashboardStats.ts
│   │   ├── pages/
│   │   │   └── DashboardPage.tsx
│   │   ├── services/
│   │   │   └── dashboard.service.ts
│   │   ├── types/
│   │   │   └── dashboard.types.ts
│   │   └── constants/
│   │       ├── bento.layout.ts
│   │       └── dashboard.constants.ts
│   │
│   ├── inventory/
│   │   ├── components/
│   │   │   ├── ProductTable.tsx
│   │   │   ├── ProductTableRow.tsx
│   │   │   ├── ProductForm.tsx
│   │   │   ├── ProductFormFields.tsx
│   │   │   ├── ProductDetailDrawer.tsx
│   │   │   ├── StockBadge.tsx
│   │   │   ├── ExpiryBadge.tsx
│   │   │   ├── FiltersBar.tsx
│   │   │   ├── CategoryFilter.tsx
│   │   │   ├── StockStatusFilter.tsx
│   │   │   ├── BarcodeInput.tsx
│   │   │   ├── ProductImageUpload.tsx
│   │   │   ├── LowStockAlert.tsx
│   │   │   ├── ExpiryWarningBanner.tsx
│   │   │   ├── DeleteProductModal.tsx
│   │   │   └── InventoryHeader.tsx
│   │   ├── hooks/
│   │   │   ├── useProducts.ts
│   │   │   ├── useProductForm.ts
│   │   │   ├── useProductFilters.ts
│   │   │   ├── useStockAlerts.ts
│   │   │   └── useDeleteProduct.ts
│   │   ├── pages/
│   │   │   ├── InventoryPage.tsx
│   │   │   └── ProductDetailPage.tsx
│   │   ├── services/
│   │   │   └── inventory.service.ts
│   │   ├── stores/
│   │   │   └── inventory.store.ts
│   │   ├── types/
│   │   │   └── inventory.types.ts
│   │   ├── utils/
│   │   │   ├── stock.utils.ts
│   │   │   └── expiry.utils.ts
│   │   └── constants/
│   │       ├── inventory.constants.ts
│   │       └── product.form.fields.ts
│   │
│   ├── sales/
│   │   ├── components/
│   │   │   ├── SalesPanel.tsx
│   │   │   ├── GlassProductSearch.tsx
│   │   │   ├── SearchResultItem.tsx
│   │   │   ├── SaleCart.tsx
│   │   │   ├── CartItem.tsx
│   │   │   ├── CartEmptyState.tsx
│   │   │   ├── SaleSummary.tsx
│   │   │   ├── DiscountBadge.tsx
│   │   │   ├── TaxLine.tsx
│   │   │   ├── ClientSearchInput.tsx
│   │   │   ├── ClientBadge.tsx
│   │   │   ├── PointsRedeemPanel.tsx
│   │   │   ├── PaymentPanel.tsx
│   │   │   ├── ConfirmSaleModal.tsx
│   │   │   ├── ReceiptPreview.tsx
│   │   │   ├── ReceiptDownloadButton.tsx
│   │   │   ├── SaleHistoryTable.tsx
│   │   │   ├── SaleHistoryRow.tsx
│   │   │   ├── SaleHistoryFilters.tsx
│   │   │   └── SaleDetailModal.tsx
│   │   ├── hooks/
│   │   │   ├── useSale.ts
│   │   │   ├── useCart.ts
│   │   │   ├── useProductSearch.ts
│   │   │   ├── useClientSearch.ts
│   │   │   ├── useCartCalculation.ts
│   │   │   ├── useDiscountRules.ts
│   │   │   ├── useSaleHistory.ts
│   │   │   └── useReceiptDownload.ts
│   │   ├── pages/
│   │   │   ├── SalesPage.tsx
│   │   │   ├── SaleHistoryPage.tsx
│   │   │   └── SaleDetailPage.tsx
│   │   ├── services/
│   │   │   └── sales.service.ts
│   │   ├── stores/
│   │   │   ├── cart.store.ts
│   │   │   └── sales.store.ts
│   │   ├── types/
│   │   │   └── sales.types.ts
│   │   ├── utils/
│   │   │   ├── cart.utils.ts
│   │   │   └── discount.utils.ts
│   │   └── constants/
│   │       └── sales.constants.ts
│   │
│   ├── clients/
│   │   ├── components/
│   │   │   ├── ClientTable.tsx
│   │   │   ├── ClientTableRow.tsx
│   │   │   ├── ClientCard.tsx
│   │   │   ├── ClientDetailHeader.tsx
│   │   │   ├── ClientStatsRow.tsx
│   │   │   ├── PurchaseTimeline.tsx
│   │   │   ├── PurchaseTimelineItem.tsx
│   │   │   ├── LoyaltyPointsCard.tsx
│   │   │   ├── PointsHistoryTable.tsx
│   │   │   ├── ClientSearchBar.tsx
│   │   │   └── ClientFilters.tsx
│   │   ├── hooks/
│   │   │   ├── useClients.ts
│   │   │   ├── useClientDetail.ts
│   │   │   ├── useClientHistory.ts
│   │   │   └── useClientPoints.ts
│   │   ├── pages/
│   │   │   ├── ClientsPage.tsx
│   │   │   └── ClientDetailPage.tsx
│   │   ├── services/
│   │   │   └── clients.service.ts
│   │   ├── types/
│   │   │   └── clients.types.ts
│   │   └── utils/
│   │       └── client.utils.ts
│   │
│   ├── reports/
│   │   ├── components/
│   │   │   ├── ReportsLayout.tsx
│   │   │   ├── ReportPeriodSelector.tsx
│   │   │   ├── DateRangePicker.tsx
│   │   │   ├── ReportKPICards.tsx
│   │   │   ├── SalesAreaChart.tsx
│   │   │   ├── TopProductsBarChart.tsx
│   │   │   ├── InventoryDonutChart.tsx
│   │   │   ├── ClientRankingTable.tsx
│   │   │   ├── PointsSummaryCard.tsx
│   │   │   ├── ExportButton.tsx
│   │   │   ├── ExportFormatSelector.tsx
│   │   │   └── ChartLegend.tsx
│   │   ├── hooks/
│   │   │   ├── useReports.ts
│   │   │   ├── useReportFilters.ts
│   │   │   ├── useExportReport.ts
│   │   │   └── useChartData.ts
│   │   ├── pages/
│   │   │   └── ReportsPage.tsx
│   │   ├── services/
│   │   │   └── reports.service.ts
│   │   ├── types/
│   │   │   └── reports.types.ts
│   │   └── constants/
│   │       └── reports.constants.ts
│   │
│   ├── audit/
│   │   ├── components/
│   │   │   ├── AuditTable.tsx
│   │   │   ├── AuditTableRow.tsx
│   │   │   ├── AuditFilters.tsx
│   │   │   ├── AuditDetailModal.tsx
│   │   │   ├── AuditModuleBadge.tsx
│   │   │   ├── AuditActionBadge.tsx
│   │   │   └── BeforeAfterDiff.tsx
│   │   ├── hooks/
│   │   │   ├── useAuditLog.ts
│   │   │   └── useAuditFilters.ts
│   │   ├── pages/
│   │   │   └── AuditPage.tsx
│   │   ├── services/
│   │   │   └── audit.service.ts
│   │   ├── types/
│   │   │   └── audit.types.ts
│   │   └── constants/
│   │       └── audit.constants.ts
│   │
│   ├── users/
│   │   ├── components/
│   │   │   ├── UserTable.tsx
│   │   │   ├── UserTableRow.tsx
│   │   │   ├── UserForm.tsx
│   │   │   ├── UserFormFields.tsx
│   │   │   ├── PermissionsPanel.tsx
│   │   │   ├── PermissionModuleRow.tsx
│   │   │   ├── PermissionCheckbox.tsx
│   │   │   ├── RoleBadge.tsx
│   │   │   ├── UserStatusBadge.tsx
│   │   │   ├── ResetPasswordModal.tsx
│   │   │   ├── DeleteUserModal.tsx
│   │   │   ├── UserDetailDrawer.tsx
│   │   │   └── UsersHeader.tsx
│   │   ├── hooks/
│   │   │   ├── useUsers.ts
│   │   │   ├── useUserForm.ts
│   │   │   ├── usePermissions.ts
│   │   │   └── useResetPassword.ts
│   │   ├── pages/
│   │   │   ├── UsersPage.tsx
│   │   │   └── UserFormPage.tsx
│   │   ├── services/
│   │   │   └── users.service.ts
│   │   ├── types/
│   │   │   └── users.types.ts
│   │   ├── validations/
│   │   │   └── user.schemas.ts
│   │   └── constants/
│   │       └── users.constants.ts
│   │
│   ├── settings/
│   │   ├── components/
│   │   │   ├── SettingsTabs.tsx
│   │   │   ├── GeneralSettingsForm.tsx
│   │   │   ├── TaxConfigForm.tsx
│   │   │   ├── PointsConfigForm.tsx
│   │   │   ├── DiscountRuleList.tsx
│   │   │   ├── DiscountRuleCard.tsx
│   │   │   ├── DiscountRuleForm.tsx
│   │   │   ├── DiscountTypeSelector.tsx
│   │   │   └── DeleteDiscountModal.tsx
│   │   ├── hooks/
│   │   │   ├── useSettings.ts
│   │   │   ├── useDiscountRules.ts
│   │   │   └── useDiscountForm.ts
│   │   ├── pages/
│   │   │   └── SettingsPage.tsx
│   │   ├── services/
│   │   │   └── settings.service.ts
│   │   ├── types/
│   │   │   └── settings.types.ts
│   │   ├── validations/
│   │   │   └── settings.schemas.ts
│   │   └── constants/
│   │       └── settings.constants.ts
│   │
│   └── profile/
│       ├── components/
│       │   ├── ProfileHeader.tsx
│       │   ├── ProfileInfoForm.tsx
│       │   ├── ChangePasswordForm.tsx
│       │   ├── PermissionsView.tsx
│       │   ├── PermissionTag.tsx
│       │   └── ActivitySummary.tsx
│       ├── hooks/
│       │   ├── useProfile.ts
│       │   └── useProfilePassword.ts
│       ├── pages/
│       │   └── ProfilePage.tsx
│       ├── services/
│       │   └── profile.service.ts
│       ├── types/
│       │   └── profile.types.ts
│       └── validations/
│           └── profile.schemas.ts
│
├── components/
│   │
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── ButtonGroup.tsx
│   │   ├── IconButton.tsx
│   │   ├── Input.tsx
│   │   ├── GlassInput.tsx
│   │   ├── Textarea.tsx
│   │   ├── Select.tsx
│   │   ├── MultiSelect.tsx
│   │   ├── Checkbox.tsx
│   │   ├── Toggle.tsx
│   │   ├── RadioGroup.tsx
│   │   ├── Modal.tsx
│   │   ├── ConfirmModal.tsx
│   │   ├── Drawer.tsx
│   │   ├── Tooltip.tsx
│   │   ├── Popover.tsx
│   │   ├── Dropdown.tsx
│   │   ├── DropdownItem.tsx
│   │   ├── Badge.tsx
│   │   ├── Pagination.tsx
│   │   ├── Table.tsx
│   │   ├── TableHeader.tsx
│   │   ├── TableBody.tsx
│   │   ├── Card.tsx
│   │   ├── Divider.tsx
│   │   ├── Avatar.tsx
│   │   ├── ProgressBar.tsx
│   │   ├── Tabs.tsx
│   │   ├── TabPanel.tsx
│   │   ├── Accordion.tsx
│   │   ├── Stepper.tsx
│   │   └── DatePicker.tsx
│   │
│   ├── layout/
│   │   ├── AppLayout.tsx
│   │   ├── AuthLayout.tsx
│   │   ├── Header.tsx
│   │   ├── Sidebar.tsx
│   │   ├── SidebarItem.tsx
│   │   ├── SidebarGroup.tsx
│   │   ├── PageWrapper.tsx
│   │   ├── PageHeader.tsx
│   │   ├── BackgroundBlobs.tsx
│   │   └── AlertsBell.tsx
│   │
│   └── feedback/
│       ├── Spinner.tsx
│       ├── FullscreenSpinner.tsx
│       ├── SkeletonCard.tsx
│       ├── SkeletonTable.tsx
│       ├── SkeletonText.tsx
│       ├── EmptyState.tsx
│       ├── ErrorBoundary.tsx
│       ├── ErrorFallback.tsx
│       └── NotFound.tsx
│
├── hooks/
│   ├── useDebounce.ts
│   ├── useLocalStorage.ts
│   ├── usePermission.ts
│   ├── useMediaQuery.ts
│   ├── useOnClickOutside.ts
│   └── usePagination.ts
│
├── stores/
│   ├── auth.store.ts
│   ├── alerts.store.ts
│   └── ui.store.ts
│
├── services/
│   └── api.client.ts
│
├── types/
│   ├── api.types.ts
│   ├── user.types.ts
│   └── common.types.ts
│
├── libs/
│   ├── axios.ts
│   └── gsap.ts
│
├── utils/
│   ├── cn.ts
│   ├── formatDate.ts
│   ├── formatCurrency.ts
│   ├── formatNumber.ts
│   └── download.utils.ts
│
├── constants/
│   ├── routes.ts
│   ├── api.endpoints.ts
│   └── permissions.ts
│
├── context/
│   └── ThemeContext.tsx
│
├── router/
│   ├── AppRouter.tsx
│   ├── ProtectedRoute.tsx
│   └── PermissionRoute.tsx
│
└── main.tsx
```

---

6. SISTEMA DE DISEÑO: "NEO-GLASS & ADAPTIVE FLUIDITY"6.1 Filosofía Visual (Modo Dual)La interfaz se basa en un Glassmorphism Adaptativo.Light Mode: El cristal es esmerilado con alta pureza, simulando un panel de acrílico pulido sobre un fondo minimalista. Transmite limpieza clínica y modernidad.Dark Mode: El cristal es de obsidiana translúcida, manteniendo la profundidad y reduciendo la fatiga visual para turnos noche.6.2 Paleta de Colores EvolucionadaElementoLight Mode (Principal)Dark ModeFondo BaseSlate 50 (#F8FAFC) con degradado a Blue 50Midnight (#020617) profundoSuperficie GlassBlanco puro (70% opacidad)Negro Slate (15% opacidad)Borde (Stroke)Blanco sólido 1px (Efecto bisel)Gradiente Cian-Transparente 1pxAcento PrimarioCian Farmacéutico (#06B6D4)Cian Neón (#22D3EE)Alertas (Stock)Ámbar Vibrante (#F59E0B)Ámbar Neón (#FBBF24)Texto PrincipalSlate 900 (#0F172A)Slate 50 (#F8FAFC)6.3 Micro-interacciones Avanzadas (GSAP & Motion)A. El Efecto "Frost" Dinámico:Al activar el Light Mode, los fondos de las tarjetas aplican un backdrop-filter: blur(20px). En el Dark Mode, el desenfoque se reduce a blur(12px) para resaltar más los colores neón de los bordes.B. Transición de Modo (GSAP):El cambio entre modos no es un corte seco. Se debe ejecutar un efecto de máscara circular (Circular Reveal) con GSAP que nace desde el botón de toggle y "tiñe" toda la interfaz con una duración de 0.8s y easing power2.inOut.6.4 Fondo con Blobs "Orgánicos"Para que el fondo claro no se vea aburrido:Light Mode: Los blobs son de colores pastel (Cian suave, Violeta lánguido) con una opacidad muy baja (15%). Parecen manchas de acuarela tecnológicas que se mueven con un yoyo: true en GSAP.Dark Mode: Los blobs aumentan su saturación y brillo para crear el contraste necesario con los paneles oscuros.6.5 Componente GlassInput 2.0Enfoque Lumínico: En Light Mode, al hacer focus, el input proyecta una sombra interna suave (inner shadow) que le da profundidad, haciendo que parezca "tallado" en el cristal.Indicador de Carga: Mientras busca, el borde inferior del input muestra una línea de gradiente que recorre el perímetro usando una animación infinita de Framer Motion.6.6 Botones "Magnetic & Glow"Se añade comportamiento magnético con GSAP: al acercar el cursor a menos de 30px del botón, este se desplaza sutilmente hacia el puntero (fuerza de atracción).En el Dark Mode, el brillo interno es un resplandor neón; en el Light Mode, es un reflejo de luz blanca brillante que simula el sol pegando en un borde de vidrio.

---

## 7. DESCRIPCIÓN DETALLADA DE CADA FEATURE

### 7.1 Feature: Auth

El módulo de autenticación controla el acceso al sistema completo. La página de login presenta un formulario sobre una tarjeta glassmorphism centrada en pantalla con el logo y nombre de la botica en la parte superior.

Al enviar las credenciales, el servicio de autenticación realiza la petición al backend. Si el backend responde con el flag `mustChangePassword` en verdadero, el router de la aplicación redirige inmediatamente a la página de cambio de contraseña obligatorio. Esta redirección es inescapable: el middleware ProtectedRoute detecta este estado y redirige cualquier navegación a la página de cambio de contraseña hasta que el usuario complete el proceso.

La página de cambio de contraseña obligatorio presenta un formulario con tres campos: contraseña actual (que en este caso es el DNI del empleado), nueva contraseña y confirmación de la nueva contraseña. El componente PasswordStrengthIndicator muestra en tiempo real la fortaleza de la contraseña elegida con una barra de colores graduales.

Al completar el cambio, el backend emite un nuevo JWT con `mustChangePassword` en falso. El store de autenticación se actualiza y el usuario es redirigido al dashboard.

**Responsabilidades del store de auth:** mantiene el usuario de sesión activo con su token, sus permisos y el flag de contraseña pendiente. Provee el método `hasPermission` que los componentes de toda la aplicación consultan para mostrar o esconder elementos según los permisos del usuario logueado. Este store persiste en localStorage para que la sesión sobreviva recargas de página.

### 7.2 Feature: Dashboard

El dashboard es la pantalla principal post-login. Se compone del BentoGrid con animación de entrada staggered y múltiples widgets especializados.

El QuickSalePanel es el widget central y más grande. Permite iniciar una venta directamente desde el dashboard con el GlassProductSearch para añadir productos al carrito de forma inmediata, sin necesidad de navegar al módulo de ventas completo. Es útil para ventas rápidas de un solo producto.

El SalesStatsCard muestra los KPI del día: total de ventas en soles, número de transacciones completadas y ticket promedio. Los números se animan con un contador incremental al cargar la página usando GSAP.

El RevenueChart muestra un gráfico de área de los últimos siete días con los gradientes neón característicos del sistema. Las líneas de color cian representan ingresos y las de ámbar representan descuentos aplicados.

El StockAlertsWidget lista los productos con stock bajo, stock crítico o próximos a vencer. Las tarjetas de productos en estado crítico tienen el efecto de respiración de borde ámbar implementado con Motion para atraer la atención sin resultar agresivo.

El TopProductsWidget muestra los cinco productos más vendidos en la semana actual con una barra de progreso glass que indica el volumen relativo de ventas.

El WelcomeBanner muestra un saludo personalizado al usuario con su nombre y el turno actual.

### 7.3 Feature: Inventario

El módulo de inventario es el catálogo completo de productos de la botica. La página principal muestra la tabla de productos con todos los filtros disponibles en la FiltersBar superior.

La ProductTable es una tabla compleja que muestra por cada producto: nombre comercial, nombre genérico, SKU, categoría, stock actual con su StockBadge de color correspondiente, precio de venta, fecha de vencimiento con su ExpiryBadge y las acciones de ver, editar y eliminar.

El StockBadge muestra el estado del stock en tiempo real: verde para stock normal, ámbar para stock por debajo del mínimo configurado y rojo parpadeante para stock en cero o crítico.

El ExpiryBadge muestra de forma visual si el producto está vigente, si vence en menos de treinta días o si ya venció. Los productos vencidos tienen una apariencia visual claramente degradada.

La FiltersBar permite filtrar simultáneamente por categoría farmacéutica, forma farmacéutica, laboratorio, estado de stock y estado de vencimiento. Los filtros se aplican en tiempo real con debounce.

El ProductForm es un formulario extenso con todos los campos del modelo de producto agrupados en secciones lógicas: información básica, clasificación farmacéutica, precios y unidades, control de stock, y logística interna. El BarcodeInput acepta entrada tanto manual como de lectores de código de barras USB que actúan como teclados.

El ProductDetailDrawer es un panel lateral que se despliega al hacer clic en un producto para ver todos sus detalles sin abandonar la tabla principal.

### 7.4 Feature: Ventas

El módulo de ventas es el corazón operativo del sistema. La SalesPage está dividida en dos zonas principales: la zona izquierda con el buscador y el carrito, y la zona derecha con el resumen y el panel de pago.

El GlassProductSearch permite buscar por nombre comercial, nombre genérico, categoría o código de barras. Los resultados aparecen en tiempo real con un mínimo de dos caracteres de búsqueda. Al seleccionar un producto, este se añade al SaleCart.

El SaleCart muestra cada producto añadido con su nombre, cantidad editable, precio unitario, descuento individual aplicado y subtotal de línea. La cantidad se puede modificar directamente en la tabla. El botón de eliminar usa una confirmación inline para evitar eliminaciones accidentales.

El ClientSearchInput permite buscar a un cliente existente por DNI para asociar la venta. Si el DNI no existe, el sistema crea automáticamente el cliente. El ClientBadge muestra el nombre del cliente encontrado y sus puntos disponibles.

El PointsRedeemPanel aparece cuando hay un cliente identificado con puntos acumulados. Permite al empleado aplicar puntos como descuento si el cliente lo desea.

El SaleSummary muestra el desglose completo en tiempo real: subtotal por producto, descuentos aplicados automáticamente según las reglas de configuración, IGV y total final. El DiscountBadge indica qué regla de descuento fue aplicada.

El PaymentPanel confirma el pago y llama al servicio para registrar la venta. Tras una respuesta exitosa, aparece el ReceiptPreview con el comprobante generado y el ReceiptDownloadButton para descargarlo en PDF.

La SaleHistoryPage muestra todas las ventas anteriores con filtros por fecha, usuario y cliente. La SaleDetailPage muestra el detalle completo de una venta específica con opción de descargar nuevamente el comprobante.

### 7.5 Feature: Clientes

La ClientsPage muestra la lista completa de clientes registrados en el sistema. Los clientes no se crean manualmente desde esta sección, sino que se originan automáticamente cuando un cliente proporciona su DNI durante una venta.

La ClientTable muestra por cada cliente su DNI, nombre completo, teléfono si fue registrado, cantidad total de compras, fecha de la primera y última compra, saldo de puntos actual y total gastado en la botica.

La ClientDetailPage muestra el perfil completo de un cliente individual. El ClientDetailHeader muestra sus datos de contacto y estadísticas de resumen. El PurchaseTimeline presenta todas sus compras ordenadas cronológicamente con fecha, productos comprados, total y puntos ganados en cada transacción. La LoyaltyPointsCard muestra el historial de acumulación y uso de puntos con una barra de progreso visual.

### 7.6 Feature: Reportes

La ReportsPage organiza todos los reportes disponibles en una interfaz de tabs o secciones. El ReportPeriodSelector permite elegir períodos predefinidos como hoy, esta semana, este mes o el trimestre actual. El DateRangePicker permite seleccionar un rango de fechas personalizado.

El SalesAreaChart muestra la evolución de las ventas en el período seleccionado con el gradiente neón cian. El TopProductsBarChart muestra un ranking horizontal de los productos más vendidos. El InventoryDonutChart muestra la distribución del inventario por estado de stock. La ClientRankingTable lista los clientes con mayor gasto total en el período.

Los botones de exportación permiten descargar el reporte visible en PDF o en CSV para trabajarlo en Excel.

### 7.7 Feature: Auditoría

La AuditPage es exclusiva para el administrador. La AuditTable muestra cada registro de auditoría con: fecha y hora exacta, nombre del usuario que realizó la acción, módulo afectado, tipo de acción y descripción resumida.

La AuditDetailModal se abre al hacer clic en cualquier registro y muestra el detalle completo incluyendo los valores del estado anterior y el estado posterior del registro afectado en el componente BeforeAfterDiff. Esto permite al administrador ver exactamente qué cambió en cada operación.

Los filtros permiten buscar por usuario, módulo, tipo de acción y rango de fechas para investigar eventos específicos.

### 7.8 Feature: Usuarios

La UsersPage lista todos los usuarios del sistema con su rol, estado de cuenta y fecha de último acceso.

El UserForm es el formulario de creación de nuevos usuarios con campos para nombres, apellidos, correo electrónico, DNI, teléfono y cargo. Al crear el usuario, el sistema automáticamente configura la contraseña como el DNI, establece el flag de cambio obligatorio y envía el correo de bienvenida.

El PermissionsPanel muestra una lista de todos los módulos del sistema. Cada módulo tiene checkboxes para los cuatro tipos de permiso: acceso, creación, edición y eliminación. El administrador puede habilitar o deshabilitar cualquier combinación. Al guardar, los permisos se actualizan de inmediato en el servidor y el JWT del usuario afectado quedará desactualizado, obligándolo a reautenticarse en su próximo acceso.

El ResetPasswordModal confirma el restablecimiento de la contraseña al DNI del usuario y envía notificación por correo.

### 7.9 Feature: Configuración

La SettingsPage organiza la configuración del sistema en tabs: configuración general, gestión de descuentos, configuración de impuestos y configuración de puntos.

El GeneralSettingsForm permite editar el nombre de la botica, RUC y dirección, que aparecen en los comprobantes de venta.

El DiscountRuleList muestra todas las reglas de descuento activas en tarjetas visuales. El DiscountRuleForm permite crear o editar reglas especificando el tipo de descuento, el valor y la condición de aplicación.

El TaxConfigForm permite ajustar el porcentaje de IGV aplicado a los productos que tienen impuesto habilitado.

El PointsConfigForm define cuántos puntos se otorgan por cada sol gastado y cuál es el valor monetario de cada punto al canjear.

### 7.10 Feature: Perfil

La ProfilePage permite a cada usuario gestionar sus propios datos sin depender del administrador.

El ProfileInfoForm permite editar nombre, apellido, correo electrónico y teléfono. El ChangePasswordForm permite cambiar la contraseña de forma voluntaria verificando primero la contraseña actual. El PermissionsView muestra de forma informativa los módulos a los que el usuario tiene acceso y qué tipo de acciones puede realizar en cada uno, sin posibilidad de modificarlos.

---

## 8. COMPONENTES GLOBALES

### 8.1 Componentes de UI

**Button** es el componente base de acción. Tiene cuatro variantes: primary para acciones principales con fondo cian y efecto glow, secondary para acciones secundarias con fondo glass, ghost para acciones terciarias sin fondo visible y danger para acciones destructivas con tono rojo. Tiene tres tamaños: small, medium y large. Soporta estado de carga con spinner interno, estado deshabilitado y un icono opcional posicionado a la izquierda del texto.

**GlassInput** es la versión especial del input para búsquedas prominentes. Tiene un comportamiento de expansión al ganar foco implementado con Motion para mostrar resultados sugeridos debajo. Su borde cambia de gris sutil a cian al estar activo.

**Input** es el input estándar de formulario con soporte para label flotante, mensaje de error con animación de aparición, mensaje de ayuda, icono prefijo y sufijo y los cuatro estados: default, focus, error y disabled.

**Select** soporta las versiones de selección única, múltiple y buscable. El dropdown usa glassmorphism para el panel de opciones.

**Modal** tiene cinco tamaños predefinidos y maneja automáticamente el foco dentro del modal, el cierre por escape y el scroll lock del body cuando está abierto. La animación de entrada y salida usa Motion con efecto de escala desde el centro.

**Drawer** es un panel lateral que emerge desde la derecha. Se usa para detalles de productos y usuarios sin abandonar la vista principal.

**Badge** muestra etiquetas de estado con las variantes de color del sistema: success verde, warning ámbar, danger rojo, info cian y neutral gris. Tiene versión de tamaño normal y pequeña.

**Pagination** muestra los controles de navegación de páginas. Soporta opción de cambiar el número de resultados por página.

**Table**, **TableHeader** y **TableBody** son los componentes de tabla estructurada que aplican el estilo glass a las filas con hover state y soporte para columnas fijas.

**ProgressBar** muestra porcentajes con el color del tema y el efecto glass. Usada en widgets de fidelización y stock.

**Tabs** y **TabPanel** organizan contenido en pestañas con la línea de indicador activo en cian.

### 8.2 Componentes de Layout

**AppLayout** es el wrapper principal de todas las páginas autenticadas. Contiene el BackgroundBlobs animado, el Sidebar, el Header y el Outlet del router donde se renderizan las páginas.

**AuthLayout** es el wrapper de las páginas de autenticación, sin sidebar ni header, con el fondo glassmorphism centrado.

**Header** contiene el botón de toggle del sidebar, el GlassInput de búsqueda global, el AlertsBell con el conteo de alertas activas y el menú del usuario con su avatar, nombre y opciones de perfil y logout.

**Sidebar** lee los permisos del usuario desde el store de autenticación y renderiza únicamente los items de navegación a los que tiene acceso. Los items inactivos no se muestran ni aparecen deshabilitados, simplemente no existen en el DOM. El indicador de item activo es una línea izquierda de color cian.

**SidebarItem** renderiza cada enlace de navegación con su icono Lucide, su etiqueta y el indicador de activo.

**PageWrapper** envuelve el contenido de cada página con el padding estándar y el sistema de transición de entrada para que las páginas aparezcan con un suave fade-in al navegar.

**AlertsBell** muestra el icono de campana con un badge numérico de color ámbar o rojo según la severidad de las alertas activas. Al hacer clic despliega un dropdown con el listado resumido de alertas.

### 8.3 Componentes de Feedback

**Spinner** tiene tres variantes: fullscreen para el estado de carga inicial de la aplicación, overlay para superponer sobre contenido que se está actualizando e inline para dentro de botones o celdas de tabla.

**SkeletonCard**, **SkeletonTable** y **SkeletonText** son placeholders animados que reemplazan los contenidos mientras se cargan los datos, evitando los saltos de layout abruptos.

**EmptyState** muestra un icono relevante, un título descriptivo, un mensaje explicativo y opcionalmente un botón de acción primaria. Se usa en tablas sin resultados, listas vacías y estados iniciales sin datos.

**ErrorBoundary** captura errores no controlados de React y renderiza el ErrorFallback en su lugar, que ofrece un botón de recarga de la página.

---

## 9. SISTEMA DE ROUTING Y NAVEGACIÓN

### 9.1 Estructura de Rutas

El sistema de rutas tiene tres niveles. Las rutas públicas son accesibles sin autenticación: la página de login y la de cambio de contraseña obligatorio. Las rutas base autenticadas requieren un token válido y están envueltas en el AppLayout. Las rutas con permiso requieren adicionalmente que el usuario tenga habilitado el acceso al módulo correspondiente.

Los módulos de dashboard, ventas, clientes y reportes son accesibles para cualquier usuario autenticado ya que son los permisos que se asignan por defecto al crear una cuenta. Los módulos de inventario, auditoría, usuarios y configuración solo son accesibles si el administrador los habilitó explícitamente para ese usuario o si el usuario tiene rol de administrador.

### 9.2 ProtectedRoute

Este componente verifica dos condiciones al intentar acceder a cualquier ruta autenticada. Primero verifica que exista un token válido en el store de autenticación. Si no existe, redirige al login. Segundo, si existe el token pero el flag `mustChangePassword` es verdadero y la ruta no es la de cambio de contraseña, redirige al cambio de contraseña obligatorio. Esto garantiza que el usuario no pueda escapar del flujo de primer acceso navegando directamente a otras URLs.

### 9.3 PermissionRoute

Este componente recibe como parámetro el nombre del módulo que protege y consulta el método `hasPermission` del store de autenticación. Si el usuario tiene rol de administrador, el acceso siempre está permitido. Si tiene rol de usuario, verifica que el módulo esté habilitado en sus permisos. Si no tiene acceso, renderiza el componente NotFound en lugar de redirigir, para no revelar la existencia de la sección al usuario.

---

## 10. GESTIÓN DE ESTADO GLOBAL

### 10.1 auth.store.ts

Es el store más importante del sistema. Mantiene el objeto usuario completo incluyendo sus permisos, el token JWT, el estado de autenticación y el flag de cambio de contraseña pendiente. Provee el método `hasPermission` que verifica si el usuario puede acceder a un módulo específico. Usa el middleware persist de Zustand para mantener la sesión en localStorage y sobrevivir recargas de página. Al hacer logout, borra tanto el store como el localStorage.

### 10.2 alerts.store.ts

Mantiene la lista de alertas activas del sistema. Se sincroniza periódicamente con el backend mediante polling cada dos minutos. Provee el conteo de alertas sin leer para el badge de la campana en el header. El método `markAsRead` resetea el contador sin borrar las alertas.

### 10.3 ui.store.ts

Controla el estado de la interfaz de usuario que es compartido entre múltiples componentes. Mantiene si el sidebar está expandido o colapsado, cuál es el modal global activo si hay alguno, y el estado de los toasts de notificación globales.

### 10.4 cart.store.ts (dentro de feature sales)

Mantiene el estado completo del carrito de ventas activo. Contiene los items con sus cantidades y precios, el cliente asociado si fue identificado, los puntos que se desean canjear, y los descuentos calculados automáticamente. Los métodos de cálculo de subtotales, descuentos, impuestos y total se ejecutan de forma reactiva ante cualquier cambio del carrito.

---

## 11. CAPA DE SERVICIOS HTTP

### 11.1 api.client.ts (global)

Configura la instancia única de Axios con la URL base de la API extraída de las variables de entorno. Define el timeout de diez segundos para todas las peticiones. Configura el interceptor de request que inyecta el encabezado Authorization con el Bearer token del store de autenticación en cada petición. Configura el interceptor de response que captura errores 401 para hacer logout automático y redirigir al login, y que normaliza los errores de red en un formato consistente para el manejo de errores del frontend.

### 11.2 Servicios por Feature

Cada feature tiene su propio archivo de servicio que encapsula todas las llamadas al backend relacionadas con ese módulo. Los servicios no tienen lógica de negocio, solo definen qué endpoint llamar, qué datos enviar y qué tipo retorna la respuesta.

**auth.service.ts** cubre login, cambio de contraseña y obtención del usuario actual.

**inventory.service.ts** cubre obtención de productos con filtros y paginación, obtención de un producto por id, búsqueda por código de barras, creación, actualización y eliminación de productos, y obtención de alertas de stock.

**sales.service.ts** cubre creación de ventas, obtención del historial con filtros, obtención de detalle de una venta, descarga del comprobante PDF y el resumen del día.

**clients.service.ts** cubre búsqueda por DNI, listado con paginación, perfil del cliente, historial de compras y resumen de puntos.

**reports.service.ts** cubre todos los tipos de reporte disponibles y las exportaciones en PDF y CSV.

**users.service.ts** cubre toda la administración de usuarios y la gestión de permisos.

**settings.service.ts** cubre la lectura y actualización de la configuración general y las reglas de descuento.

**audit.service.ts** cubre el listado de logs con filtros y la obtención de un log específico.

**dashboard.service.ts** cubre los datos agregados del dashboard: stats del día, datos del gráfico de ingresos y alertas activas resumidas.

**profile.service.ts** cubre la actualización del perfil personal y el cambio voluntario de contraseña.

---

## 12. SISTEMA DE ANIMACIONES

### 12.1 Principios

Las animaciones tienen un propósito funcional. No son decoración. Guían la atención del usuario, indican el estado del sistema, proporcionan continuidad visual entre navegaciones y hacen la interfaz más legible en momentos de alta densidad de información.

Se distinguen tres tipos de animaciones según su herramienta de implementación. GSAP se usa para animaciones de alta complejidad que requieren control preciso de timelines, como la entrada del bento grid, las transiciones entre páginas y los contadores numéricos. Motion se usa para animaciones declarativas de estado en componentes React, como la respiración de alertas críticas, la aparición de modales y los estados hover. CSS Transitions se usa para cambios simples de color, opacidad y transformaciones que no requieren control dinámico.

### 12.2 Animación de Entrada del Dashboard (GSAP Stagger)

Al montar la DashboardPage, el hook `useBentoAnimation` usa GSAP para animar la entrada de todas las celdas del bento grid. Cada celda parte de una escala del ochenta por ciento y veinte píxeles hacia abajo respecto a su posición final, con opacidad cero. GSAP las anima hacia su posición definitiva con una duración de seiscientos milisegundos, un efecto de rebote suave `back.out(1.7)` y un stagger de cien milisegundos entre cada celda para que aparezcan en cascada.

### 12.3 Micro-interacción de Alerta Crítica (Motion)

Las tarjetas de productos con stock crítico o vencidos tienen un efecto de respiración en su borde. Motion anima el box-shadow del borde entre una intensidad baja y una alta de forma cíclica con duración de dos segundos y repetición infinita. El color es ámbar para stock bajo y rojo para stock cero o producto vencido. Este efecto llama la atención periféricamente sin ser agresivo ni requerir la atención consciente del usuario.

### 12.4 Transición de Ruta con GSAP Flip

Cuando el usuario navega entre el módulo de inventario y el módulo de ventas, el componente GlassProductSearch existe en ambas páginas. El plugin Flip de GSAP registra la posición y dimensiones del buscador en la página de origen antes de la navegación, y al montarse en la página de destino calcula la diferencia y anima suavemente el elemento desde su posición anterior a la nueva. Esto crea la sensación de que el buscador viaja entre páginas en lugar de desaparecer y reaparecer.

### 12.5 Variantes Motion Reutilizables

Se define un conjunto de variantes de animación reutilizables en el archivo de constantes de Motion. Las variantes incluyen `fadeInUp` para entradas desde abajo, `scaleIn` para aparición desde el centro como en modales, `slideInRight` para drawers y `alertPulse` para el efecto de respiración de alertas. Estas variantes se importan en los componentes para mantener coherencia en los tiempos y curvas de animación.

---

## 13. MANEJO DE ERRORES Y FEEDBACK

### 13.1 Jerarquía de Errores

Los errores se manejan en tres niveles. A nivel de componente con estados locales de error que muestran mensajes contextuales cerca del elemento que falló. A nivel de servicio con el interceptor de Axios que normaliza todos los errores HTTP en un formato consistente. A nivel de aplicación con el ErrorBoundary que captura errores inesperados de React.

### 13.2 Sistema de Notificaciones Toast

Todas las acciones del usuario que producen un resultado reciben retroalimentación inmediata mediante toasts. Las operaciones exitosas como guardar un producto o registrar una venta muestran un toast verde con el mensaje de confirmación. Los errores de validación del servidor o problemas de red muestran un toast rojo. Las advertencias como stock bajo al añadir un producto al carrito muestran un toast ámbar. Los toasts aparecen en la esquina superior derecha, duran cuatro segundos y son descartables manualmente.

### 13.3 Estados de Carga

Cada sección que realiza una petición al backend muestra el skeleton correspondiente mientras espera la respuesta. Las tablas muestran filas skeleton con el mismo número de columnas. Las cards de estadísticas muestran rectángulos skeleton animados en sus posiciones. Esto evita el salto visual que ocurre cuando el contenido aparece de repente y hace la interfaz percibida como más rápida.

### 13.4 Estados Vacíos

Cuando una tabla o lista no tiene resultados, en lugar de mostrar una tabla vacía se muestra el componente EmptyState con un icono relevante al contexto, un mensaje descriptivo y una acción sugerida cuando aplica. Por ejemplo, en el inventario vacío se sugiere crear el primer producto, y en el historial de ventas sin resultados con filtros activos se sugiere limpiar los filtros.

---

## 14. CONVENCIONES Y ESTÁNDARES

### 14.1 Nomenclatura de Archivos

Los componentes de React siempre usan PascalCase con extensión `.tsx`. Los hooks siempre usan camelCase con el prefijo `use` y extensión `.ts`. Los stores usan camelCase con el sufijo `.store.ts`. Los servicios usan camelCase con el sufijo `.service.ts`. Los archivos de tipos usan camelCase con el sufijo `.types.ts`. Los archivos de validación usan camelCase con el sufijo `.schemas.ts`. Los archivos de constantes usan camelCase con el sufijo `.constants.ts`.

### 14.2 Importaciones

Se usa el alias `@/` para referenciar la carpeta `src/` en todas las importaciones. Las importaciones se ordenan siempre en el mismo orden: primero las librerías externas como React y terceros, luego los componentes y hooks globales usando el alias, luego los componentes e imports locales del feature con rutas relativas.

### 14.3 Estructura de un Componente

Cada componente sigue el mismo orden interno: las importaciones, la definición del tipo de props si aplica, la función del componente, los estados y hooks al inicio del cuerpo, los handlers de eventos agrupados juntos, y finalmente el return con el JSX. Cada componente se exporta por defecto al final del archivo.

### 14.4 Variables de Entorno

El archivo `.env` en la raíz del proyecto define `VITE_API_URL` con la URL base del backend y `VITE_APP_NAME` con el nombre de la botica para el título del navegador. Las variables se acceden siempre a través de un archivo de configuración y nunca directamente con `import.meta.env` en los componentes, para centralizar su gestión.

---

*Sistema de Gestión de Botica — Documentación Frontend*
*Versión 1.0 | React 18 + TypeScript + Tailwind CSS 3.4.1 + Zustand + GSAP + Motion*