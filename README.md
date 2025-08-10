# 🌐 Sinatum DApp - Documentación Técnica del Proyecto

## 📋 **Resumen Ejecutivo**

**Sinatum** es una plataforma Web3 que conecta builders, desarrolladores y visionarios para crear el futuro descentralizado. Una red social profesional donde la reputación on-chain es el mayor activo.

### 🎯 **Características Principales**

- **Autenticación Web3/Mock**: Sistema dual con Privy y modo mock para desarrollo
- **Dashboard Modular**: Interfaz responsive con sidebar adaptive
- **Red Social**: Perfiles, conexiones y feed de impulsos
- **Gestión de Billeteras**: Integración completa con wallets Web3
- **Sistema de Energía**: Gamificación del engagement
- **Arquitectura Escalable**: Componentes reutilizables y hooks personalizados

---

## 🛠 **Stack Tecnológico**

### **Frontend Framework**

- **Next.js 15.2.4** (App Router)
- **React 18** con TypeScript
- **TailwindCSS** para estilos
- **shadcn/ui** como sistema de componentes

### **Autenticación & Web3**

- **Privy** para autenticación Web3
- **Sistema Mock** para desarrollo/testing
- Soporte para múltiples wallets

### **Estado & Gestión de Datos**

- **React Context** para estado global
- **localStorage** para persistencia local
- **Hooks personalizados** para lógica de negocio

### **Herramientas de Desarrollo**

- **TypeScript** para type safety
- **ESLint** (configurado para ignorar builds)
- **Yarn** como package manager

---

## 📁 **Arquitectura del Proyecto**

```bash
sinatum-dapp/
├── 📱 app/                          # App Router (Next.js 13+)
│   ├── 🏠 (main)/                   # Grupo de rutas principales
│   │   ├── home/                    # Dashboard principal
│   │   ├── descubrir/               # Explorar builders
│   │   ├── mi-red/                  # Gestión de conexiones
│   │   ├── energia/                 # Sistema de energía
│   │   └── perfil/                  # Perfil de usuario
│   ├── ⚙️ configuracion/            # Configuraciones
│   ├── ℹ️ ayuda/                     # Página de ayuda
│   ├── 📖 acerca/                   # Información del proyecto
│   ├── 🎨 colors/                   # Paleta de colores (dev)
│   └── 🔧 api/                      # API Routes
├── 🧱 components/                   # Componentes React
│   ├── 🎨 ui/                       # Componentes base (shadcn/ui)
│   ├── 🏗 layout/                   # Componentes de layout
│   └── 📦 [feature]/                # Componentes por feature
├── 🪝 src/                         # Lógica de negocio
│   ├── providers/                   # Context providers
│   ├── constants/                   # Configuraciones
│   └── types/                       # Definiciones de tipos
├── 🔧 lib/                         # Utilidades y servicios
│   └── auth/                        # Sistema de autenticación
├── 🎨 public/                      # Assets estáticos
└── 📝 docs/                        # Documentación
```

---

## 🔐 **Sistema de Autenticación**

### **Configuración Dual**

El proyecto implementa un sistema de autenticación dual que permite cambiar entre Privy (producción) y Mock (desarrollo) mediante variables de entorno.

#### **Variables de Entorno**

```bash
NEXT_PUBLIC_USE_MOCK_AUTH=true/false
NEXT_PUBLIC_PRIVY_APP_ID=your_privy_app_id
```

#### **Flujo de Autenticación**

1. **Check de configuración** → Determina provider (Mock/Privy)
2. **Inicialización** → Configura el provider seleccionado
3. **Estado de auth** → Maneja ready/authenticated/user
4. **Navegación** → Redirecciona según estado

### **Componentes Clave**

- `AuthProvider` → Context principal de autenticación
- `AuthButton` → Botón de login/logout
- `AuthFactory` → Factory pattern para providers
- `MockAuthService` → Servicio mock para desarrollo

---

## 🎨 **Sistema de Diseño**

### **Paleta de Colores**

- **Primario**: Violeta (`#8B5CF6`)
- **Secundario**: Gradientes Web3
- **Fondo**: Dark theme por defecto
- **Acentos**: Sistema de colores semántico

### **Responsive Design**

- **Mobile First**: Diseño adaptativo desde móvil
- **Breakpoints**: Estándares de TailwindCSS
- **Componentes**: Sidebar colapsible y navegación móvil

### **Componentes UI**

Basados en **shadcn/ui** con customizaciones:

- Cards, Buttons, Modals
- Forms, Inputs, Selects
- Navigation, Sidebars
- Toasts, Alerts

---

## 🧭 **Sistema de Navegación**

### **Rutas Principales**

| Ruta | Descripción | Componente |
|------|-------------|------------|
| `/` | Landing page | `page.tsx` |
| `/home` | Dashboard principal | `app/home/page.tsx` |
| `/descubrir` | Explorar builders | `app/descubrir/page.tsx` |
| `/mi-red` | Red de conexiones | `app/mi-red/page.tsx` |
| `/energia` | Sistema de energía | `app/energia/page.tsx` |
| `/perfil` | Perfil de usuario | `app/perfil/page.tsx` |
| `/configuracion` | Ajustes | `app/configuracion/page.tsx` |

### **Layout Compartido**

- **AppLayout**: Layout principal con sidebar y autenticación
- **Sidebar responsivo**: Desktop y móvil
- **Header dinámico**: Breadcrumbs y acciones contextuales

---

## 📱 **Features Implementados**

### 🏠 **Dashboard (Home)**

- Vista general de actividad
- Métricas personales
- Feed de impulsos recientes

### 🔍 **Descubrir**

- Búsqueda de builders
- Filtros por especialidad
- Perfiles destacados

### 🌐 **Mi Red**

- Lista de conexiones
- Solicitudes pendientes
- Gestión de contactos

### ⚡ **Sistema de Energía**

- Gamificación del engagement
- Wallet funding
- Métricas de actividad

### 👤 **Perfil**

- Información personal
- Portfolio de proyectos
- Historial de actividad

### ⚙️ **Configuración**

- Preferencias de usuario
- Configuración de notificaciones
- Gestión de privacidad

---

## 🔧 **Configuración de Desarrollo**

### **Instalación**

```bash
# Instalar dependencias
yarn install

# Configurar variables de entorno
cp .env.example .env.local

# Ejecutar en desarrollo
yarn dev

# Build para producción
yarn build

# Ejecutar build
yarn start
```

### **Variables de Entorno**

```bash
# Autenticación
NEXT_PUBLIC_USE_MOCK_AUTH=true
NEXT_PUBLIC_PRIVY_APP_ID=your_app_id

# Configuración
NODE_ENV=development
```

### **Scripts Disponibles**

```json
{
  "dev": "next dev",           // Desarrollo
  "build": "next build",       // Build producción
  "start": "next start",       // Ejecutar build
  "lint": "next lint",         // Linting
  "deploy": "vercel",          // Deploy preview
  "deploy:prod": "vercel --prod" // Deploy producción
}
```

---

## 🚀 **Despliegue**

### **Vercel (Recomendado)**

1. **Instalar CLI**: `npm i -g vercel`
2. **Login**: `vercel login`
3. **Deploy**: `vercel --prod`

### **Variables de Entorno en Vercel**

- `NEXT_PUBLIC_USE_MOCK_AUTH=true/false`
- `NEXT_PUBLIC_PRIVY_APP_ID=your_app_id`
- `NODE_ENV=production`

### **Configuración**

- `vercel.json` → Configuración de deployment
- `next.config.mjs` → Configuración de Next.js
- `.env.production` → Variables de producción

---

## 📝 **Estado del Proyecto**

### ✅ **Completado**

- [x] Arquitectura base con Next.js 15 + App Router
- [x] Sistema de autenticación dual (Privy/Mock)
- [x] Layout responsive con sidebar adaptativo
- [x] Todas las rutas principales implementadas
- [x] Sistema de componentes con shadcn/ui
- [x] Gestión de estado con Context API
- [x] Configuración de despliegue
- [x] Favicon y branding integrado

### 🔄 **En Progreso**

- [ ] Integración con APIs reales
- [ ] Sistema de notificaciones push
- [ ] Mejoras en el sistema de energía
- [ ] Optimizaciones de performance

### 🎯 **Próximos Pasos**

- [ ] Testing automatizado
- [ ] Integración con blockchain
- [ ] Sistema de mensajería
- [ ] Analytics y métricas
- [ ] PWA features

---

## 🧪 **Testing & Calidad**

### **Configuración Actual**

- **TypeScript**: Strict mode habilitado
- **ESLint**: Configurado (ignora builds)
- **Build verificado**: Sin errores de TypeScript

### **Testing Futuro**

- Jest + React Testing Library
- E2E testing con Playwright
- Visual regression testing

---

## 📈 **Métricas del Proyecto**

### **Tamaño del Bundle**

- **Página principal**: ~3.94 kB
- **Primera carga JS**: ~866 kB
- **Componentes compartidos**: ~102 kB

### **Performance**

- **Build time**: ~34s
- **Páginas estáticas**: 15 páginas
- **API routes**: 3 endpoints

---

## 🤝 **Contribución**

### **Convenciones de Código**

- **TypeScript**: Strict mode
- **Naming**: camelCase para variables, PascalCase para componentes
- **Estructura**: Archivos organizados por feature
- **Comments**: JSDoc para funciones públicas

### **Workflow de Desarrollo**

1. **Feature branch** desde main
2. **Implementar** cambios
3. **Testing** local
4. **Build verification**
5. **Deploy preview**
6. **Review & merge**

---

## 📚 **Recursos Adicionales**

### **Documentación Externa**

- [Next.js App Router](https://nextjs.org/docs/app)
- [Privy Documentation](https://docs.privy.io/)
- [shadcn/ui Components](https://ui.shadcn.com/)
- [TailwindCSS](https://tailwindcss.com/)

### **Assets & Branding**

- **Logo**: `/public/logo.png`
- **Favicon**: Configurado automáticamente
- **Colores**: Definidos en `globals.css`

---

## 🔍 **Troubleshooting**

### **Problemas Comunes**

**Privy Authentication Issues**

```bash
# Usar modo mock para desarrollo
NEXT_PUBLIC_USE_MOCK_AUTH=true
```

**Build Errors**

```bash
# Verificar tipos
yarn build

# Limpiar cache
rm -rf .next && yarn build
```

**Favicon No Aparece**

```bash
# Verificar archivos
ls public/logo.png
ls app/favicon.ico
ls app/icon.png
```

---

*Documentación generada para Sinatum DApp v0.1.0*  
*Última actualización: 9 de agosto de 2025*
