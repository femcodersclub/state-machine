# 🚀 State Machine - Profile Wizard

![State Machine Demo](assets/machine.png)

## 📖 Sobre este proyecto

Este proyecto es material de apoyo para el artículo de **[FemCoders Club](https://www.femcodersclub.com/recursos/js/closures-scope-context)**: 

**"Closures, Scope y Context: Lo que realmente pasa en el motor de JavaScript"**

Una demostración interactiva que explica conceptos fundamentales de JavaScript a través de una **State Machine** (máquina de estados) implementada como un wizard de configuración de perfil profesional.

## ✨ Características

- **State Machine Pattern**: Implementación práctica de una máquina de estados finitos
- **Closures**: Cada paso del wizard mantiene su propio scope y preserva datos
- **Context (`this`)**: Uso correcto de context y binding en métodos
- **Scope léxico**: Variables encapsuladas por paso sin contaminar el scope global
- **Debug Panel en tiempo real**: Visualización del estado actual y transiciones

## 🎯 Conceptos demostrados

### 1. **Scope (Ámbito)**
Cada paso del wizard tiene su propio ámbito léxico. Las variables y datos de un paso no son accesibles desde otros pasos.

### 2. **Closures**
La máquina de estados usa closures para recordar las selecciones del usuario al navegar entre pasos. Los datos persisten incluso después de salir de una función.

### 3. **Context (`this`)**
Los métodos de la máquina usan `this` para referenciar su propio estado interno. Se demuestra el uso de `.bind()` para mantener el contexto correcto.

### 4. **Transiciones validadas**
Antes de cambiar de estado, la máquina valida que los datos requeridos estén completos, mostrando cómo controlar el flujo de una aplicación.

## � Diagramas Conceptuales

Para entender visualmente cómo funcionan los conceptos de scope, closure y context en este proyecto, consulta:

**[📁 DIAGRAMS.md](./DIAGRAMS.md)** - Diagramas interactivos que muestran:
- Arquitectura completa de la State Machine
- Scopes concéntricos y su jerarquía
- Cómo los closures capturan variables
- Flujo de datos entre componentes

## �🛠️ Tecnologías

- **HTML5**: Estructura semántica y accesible
- **CSS3**: Variables CSS, Grid, Flexbox, animaciones
- **JavaScript vanilla**: Sin frameworks, conceptos puros
- **ARIA**: Atributos para accesibilidad

## 🎨 Diseño

- Sistema de diseño moderno con gradientes y glassmorphism
- Tema oscuro optimizado para desarrollo
- Responsive design (mobile-first)
- Animaciones fluidas y transiciones suaves
- Tipografías: DM Serif Display, DM Sans, JetBrains Mono

## 🚀 Cómo usar

1. **Clona el repositorio**:
```bash
git clone https://github.com/femcodersclub/state-machine.git
cd state-machine
```

2. **Abre el archivo HTML**:
```bash
# En tu navegador favorito
open femcoders-state-machine.html
```

O usa un servidor local:
```bash
# Con Python
python -m http.server 8000

# Con Node.js (http-server)
npx http-server
```

3. **Navega por el wizard** y observa:
   - Cómo cambian los estados
   - El historial de transiciones
   - Los datos preservados en el closure
   - Las validaciones de transición

## 📂 Estructura del proyecto

```
state-machine/
├── assets/
│   └── machine.png          # Imagen de demostración
├── femcoders-state-machine.html  # Estructura HTML
├── styles.css               # Estilos y diseño
├── main.js                  # Lógica de la State Machine
└── README.md                # Este archivo
```

## 🎓 Uso educativo

Este proyecto está diseñado para:
- **Enseñar** conceptos avanzados de JavaScript de forma visual
- **Demostrar** patrones de diseño en aplicaciones reales
- **Explorar** el scope, closures y context con ejemplos prácticos
- **Entender** cómo funciona el motor de JavaScript internamente

## 🧪 Conceptos técnicos implementados

- **Patrón State Machine**: Control de flujo mediante estados finitos
- **Encapsulamiento**: Uso de closures para ocultar datos privados
- **Inmutabilidad**: El historial de estados se preserva sin mutar
- **Validación declarativa**: Cada estado define sus propias reglas
- **Event delegation**: Manejo eficiente de eventos en chips y botones

## 💡 Panel de Debug

El panel lateral muestra en tiempo real:
- 📍 Estado actual
- 📜 Historial de transiciones
- 💾 Progreso guardado
- ⏭️ Siguiente transición posible
- 📦 Datos en el closure actual
- 💭 Concepto activo (Scope/Closure/Context)

## 🌐 Accesibilidad

- Etiquetas semánticas
- Atributos ARIA para lectores de pantalla
- Navegación por teclado
- Contraste WCAG AA
- Focus visible

## 👩‍💻 FemCoders Club

Este proyecto es parte del contenido educativo de **FemCoders Club**, una comunidad dedicada a empoderar a mujeres en tecnología.

- 🌐 Web: [femcodersclub.com](https://femcodersclub.com)
- 📱 Instagram: [@femcoders_club](https://www.instagram.com/femcoders_club/)
- 💼 LinkedIn: [FemCoders Club](https://www.linkedin.com/company/100394366)

## 📝 Licencia

Este proyecto es de código abierto y está disponible para fines educativos.

---

💜 Hecho con amor por **FemCoders Club** para la comunidad de desarrollo
