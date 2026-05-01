# Nova Salud - Sistema de Gestión para Botica/Farmacia

Sistema de gestión integral para boticas y farmacias construido con React 18, TypeScript, Tailwind CSS 3.4.1 y arquitectura basada en features.

## 🚀 Stack Tecnológico

- **React 18** - Framework principal
- **TypeScript** - Tipado estático
- **Vite** - Build tool y dev server
- **Tailwind CSS 3.4.1** - Framework de utilidades CSS
- **React Router DOM v6** - Navegación y routing
- **Zustand** - Gestión de estado global
- **Axios** - Cliente HTTP
- **React Hook Form + Zod** - Manejo de formularios y validación
- **Recharts** - Gráficos y visualización de datos
- **GSAP** - Animaciones de alta performance
- **Framer Motion** - Animaciones declarativas
- **Lucide React** - Sistema de iconografía
- **Date-fns** - Manejo de fechas
- **React Hot Toast** - Sistema de notificaciones

## 📁 Estructura del Proyecto

```
src/
├── features/          # Módulos organizados por características
│   ├── auth/         # Autenticación y cambio de contraseña
│   ├── dashboard/    # Dashboard principal con bento grid
│   ├── inventory/    # Gestión de inventario y productos
│   ├── sales/        # Módulo de ventas y carrito
│   ├── clients/      # Gestión de clientes y fidelización
│   ├── reports/      # Reportes y estadísticas
│   ├── audit/        # Auditoría del sistema
│   ├── users/        # Administración de usuarios
│   ├── settings/     # Configuración del sistema
│   └── profile/      # Perfil de usuario
├── components/       # Componentes globales reutilizables
│   ├── ui/          # Componentes de interfaz (Button, Input, Modal, etc.)
│   ├── layout/      # Componentes de layout (AppLayout, Sidebar, Header)
│   └── feedback/    # Componentes de feedback (Spinner, EmptyState, etc.)
├── hooks/           # Hooks personalizados globales
├── stores/          # Stores de Zustand globales
├── services/        # Servicios HTTP
├── types/           # Tipos TypeScript globales
├── libs/            # Configuración de librerías (axios, gsap)
├── utils/           # Utilidades y helpers
├── constants/       # Constantes globales
├── context/         # Contextos de React
└── router/          # Configuración de rutas
```

## 🎨 Sistema de Diseño

El proyecto utiliza una estética de **ultra-glassmorphism** sobre fondo oscuro con:

- Fondo base: Azul oscuro profundo (#0a0e1a)
- Superficies: Cristal translúcido con 10-15% de opacidad
- Colores de acento neón:
  - Cian (#00f0ff) - Acciones positivas
  - Ámbar (#ffb800) - Advertencias
  - Rojo (#ff0055) - Estados críticos
  - Verde (#00ff88) - Confirmaciones

### Tipografía

- **Headings**: Plus Jakarta Sans
- **Body**: DM Sans
- **Monospace**: JetBrains Mono (códigos y valores numéricos)

## 🛠️ Instalación y Configuración

### Prerrequisitos

- Node.js 18+ 
- npm o yarn

### Instalación

```bash
# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env
# Editar .env con tus valores

# Iniciar servidor de desarrollo
npm run dev
```

### Scripts Disponibles

```bash
npm run dev          # Inicia el servidor de desarrollo
npm run build        # Construye la aplicación para producción
npm run preview      # Previsualiza la build de producción
npm run lint         # Ejecuta el linter
```

## 🔐 Variables de Entorno

```env
VITE_API_URL=http://localhost:3000/api
VITE_APP_NAME=Nova Salud
```

## 📦 Módulos Principales

### Autenticación
- Login con credenciales
- Cambio de contraseña obligatorio en primer acceso
- Gestión de sesión con JWT
- Persistencia de sesión en localStorage

### Dashboard
- Bento grid con animación staggered
- Panel de venta rápida
- Estadísticas del día
- Gráfico de ingresos
- Alertas de stock
- Top productos

### Inventario
- Catálogo completo de productos
- Filtros avanzados
- Alertas de stock bajo y vencimiento
- Gestión de productos con formulario completo
- Búsqueda por código de barras

### Ventas
- Carrito de compras con búsqueda de productos
- Asociación de clientes
- Sistema de descuentos automáticos
- Canje de puntos de fidelización
- Generación de comprobantes PDF
- Historial de ventas

### Clientes
- Registro automático en primera compra
- Sistema de puntos de fidelización
- Historial de compras
- Estadísticas por cliente

### Reportes
- Ventas por período
- Productos más vendidos
- Ranking de clientes
- Estado del inventario
- Exportación en PDF y CSV

### Auditoría
- Registro completo de acciones
- Filtros por usuario, módulo y fecha
- Vista de cambios antes/después

### Usuarios
- Gestión de cuentas de usuario
- Sistema de permisos granulares
- Roles y accesos por módulo
- Restablecimiento de contraseñas

### Configuración
- Configuración general de la botica
- Gestión de reglas de descuento
- Configuración de impuestos
- Configuración de puntos de fidelización

## 🎯 Características Principales

- ✅ Arquitectura basada en features
- ✅ Tipado completo con TypeScript
- ✅ Sistema de permisos granulares
- ✅ Animaciones de alta performance con GSAP
- ✅ Diseño glassmorphism moderno
- ✅ Responsive design
- ✅ Sistema de alertas en tiempo real
- ✅ Persistencia de sesión
- ✅ Validación de formularios con Zod
- ✅ Manejo de errores centralizado
- ✅ Sistema de notificaciones toast

## 📝 Convenciones de Código

### Nomenclatura de Archivos

- Componentes React: `PascalCase.tsx`
- Hooks: `useCamelCase.ts`
- Stores: `camelCase.store.ts`
- Servicios: `camelCase.service.ts`
- Tipos: `camelCase.types.ts`
- Validaciones: `camelCase.schemas.ts`
- Constantes: `camelCase.constants.ts`

### Importaciones

```typescript
// 1. Librerías externas
import React from 'react';
import { useNavigate } from 'react-router-dom';

// 2. Componentes y hooks globales con alias @/
import Button from '@/components/ui/Button';
import { useDebounce } from '@/hooks/useDebounce';

// 3. Imports locales del feature con rutas relativas
import { useProducts } from '../hooks/useProducts';
import { Product } from '../types/inventory.types';
```

## 🤝 Contribución

Este proyecto sigue una arquitectura modular basada en features. Al agregar nuevas funcionalidades:

1. Crea un nuevo feature en `src/features/`
2. Incluye todos los archivos necesarios dentro del feature
3. Mantén los componentes globales en `src/components/`
4. Actualiza las rutas en `src/router/`
5. Agrega los permisos necesarios en `src/constants/permissions.ts`

## 📄 Licencia

Este proyecto es privado y confidencial.

---

**Desarrollado con ❤️ para Nova Salud**
