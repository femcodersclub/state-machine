# 📊 Diagramas Conceptuales: Scope, Closure y Context

Este documento contiene diagramas visuales que explican los conceptos fundamentales de JavaScript implementados en el proyecto State Machine.

---

## 1. Arquitectura Completa - State Machine

Este diagrama muestra la estructura completa del patrón State Machine, incluyendo:
- El **IIFE** que crea el scope privado
- Las **variables privadas** encapsuladas (`_state`, `_history`, `_data`)
- El **objeto público** `machine` con sus métodos
- Las **flechas de closure** que muestran cómo los métodos capturan las variables privadas

```mermaid
graph TB
    subgraph GLOBAL["🌍 SCOPE GLOBAL (Window)"]
        subgraph IIFE["⚡ IIFE - ProfileStateMachine()"]
            direction TB
            
            subgraph PRIVATE["🔒 SCOPE PRIVADO (Closure)"]
                STATE["let _state = 'STEP_1'"]
                HISTORY["let _history = ['STEP_1']"]
                DATA["let _data = {}"]
                CONSTANTS["const STATES, TRANSITIONS"]
            end
            
            subgraph MACHINE["📦 OBJETO PÚBLICO: machine"]
                direction TB
                GET_CURRENT["get current() { return _state }"]
                GET_HISTORY["get history() { return [..._history] }"]
                GET_DATA["get data() { return {..._data} }"]
                NEXT["next() { /* usa _state, _history */ }"]
                BACK["back() { /* usa _state, _history */ }"]
                SAVE["save(data) { /* modifica _data */ }"]
                RESET["reset: _reset.bind(machine)"]
            end
            
            RESET_FN["function _reset() { /* accede a _state... */ }"]
        end
        
        subgraph UI_OBJ["🎨 UI Controller"]
            HANDLE_NEXT["handleNext() { machine.save(...) }"]
            HANDLE_BACK["handleBack() { machine.back() }"]
            RENDER["render() { machine.current }"]
        end
    end
    
    %% Flechas de closure capturando variables
    STATE -.->|"📌 capturado por closure"| GET_CURRENT
    STATE -.->|"📌 capturado"| NEXT
    STATE -.->|"📌 capturado"| BACK
    
    HISTORY -.->|"📌 capturado"| GET_HISTORY
    HISTORY -.->|"📌 capturado"| NEXT
    HISTORY -.->|"📌 capturado"| BACK
    
    DATA -.->|"📌 capturado"| GET_DATA
    DATA -.->|"📌 capturado"| SAVE
    
    STATE -.->|"📌 capturado"| RESET_FN
    HISTORY -.->|"📌 capturado"| RESET_FN
    DATA -.->|"📌 capturado"| RESET_FN
    
    %% Relación bind
    RESET_FN -->|"🔗 bind(machine)"| RESET
    
    %% Uso desde UI
    MACHINE -.->|"objeto retornado"| UI_OBJ
    HANDLE_NEXT -->|"llama métodos"| SAVE
    HANDLE_BACK -->|"llama métodos"| BACK
    RENDER -->|"lee estado"| GET_CURRENT
    
    %% Estilos
    classDef privateScope fill:#2d1b4e,stroke:#7c3aed,stroke-width:3px,color:#fff
    classDef publicScope fill:#134e4a,stroke:#14b8a6,stroke-width:2px,color:#fff
    classDef closureVar fill:#7c2d12,stroke:#f97316,stroke-width:2px,color:#fff
    classDef method fill:#1e3a8a,stroke:#3b82f6,stroke-width:2px,color:#fff
    
    class PRIVATE privateScope
    class MACHINE publicScope
    class STATE,HISTORY,DATA,CONSTANTS closureVar
    class GET_CURRENT,GET_HISTORY,GET_DATA,NEXT,BACK,SAVE,RESET method
```

### Conceptos clave:
- 🔒 **Scope privado**: Las variables `_state`, `_history` y `_data` no son accesibles desde fuera del IIFE
- 📌 **Closure**: Los métodos del objeto `machine` capturan y mantienen acceso a las variables privadas
- 🔗 **Bind**: El método `reset` usa `.bind(machine)` para mantener el contexto correcto de `this`

---

## 2. Scopes Concéntricos - Vista Conceptual

Este diagrama muestra los ámbitos anidados y cómo las funciones internas acceden a variables de ámbitos externos:

```mermaid
graph TD
    subgraph L1["🌍 SCOPE GLOBAL"]
        L1_CODE["const ProfileStateMachine = (function() { ... })()"]
        
        subgraph L2["⚡ SCOPE FUNCIÓN IIFE"]
            L2_CODE["let _state = 'STEP_1'<br/>let _data = {}<br/>const machine = { ... }"]
            
            subgraph L3["📦 SCOPE MÉTODO: next()"]
                L3_CODE["_state = TRANSITIONS[_state]<br/>_history.push(_state)<br/>↑ accede a _state (closure)"]
            end
            
            subgraph L4["📦 SCOPE MÉTODO: save()"]
                L4_CODE["Object.assign(_data, stepData)<br/>↑ modifica _data (closure)"]
            end
            
            subgraph L5["📦 SCOPE MÉTODO: get current()"]
                L5_CODE["return _state<br/>↑ lee _state (closure)"]
            end
        end
        
        subgraph L6["🎨 SCOPE UI"]
            L6_CODE["UI.handleNext = function() {<br/>&nbsp;&nbsp;machine.save(...)<br/>&nbsp;&nbsp;machine.next()<br/>}.bind(this)"]
        end
    end
    
    %% Anotaciones conceptuales
    L2_CODE -.->|"🔒 Variables privadas<br/>permanecen en memoria"| L3_CODE
    L2_CODE -.->|"🔒 Capturadas por closure"| L4_CODE
    L2_CODE -.->|"🔒 Accesibles solo<br/>desde métodos internos"| L5_CODE
    
    style L1 fill:#1a1a2e,stroke:#16213e,stroke-width:2px,color:#fff
    style L2 fill:#2d1b4e,stroke:#7c3aed,stroke-width:4px,color:#fff
    style L3 fill:#1e3a8a,stroke:#3b82f6,stroke-width:2px,color:#fff
    style L4 fill:#1e3a8a,stroke:#3b82f6,stroke-width:2px,color:#fff
    style L5 fill:#1e3a8a,stroke:#3b82f6,stroke-width:2px,color:#fff
    style L6 fill:#134e4a,stroke:#14b8a6,stroke-width:2px,color:#fff
```

### Conceptos clave:
- 🌍 **Scope Global**: Contiene la constante `ProfileStateMachine`
- ⚡ **Scope IIFE**: Nivel intermedio donde viven las variables privadas
- 📦 **Scopes de métodos**: Cada función tiene su propio ámbito pero accede al scope del IIFE
- 🔒 **Encapsulación**: Las variables privadas solo son accesibles desde funciones internas

---

## 3. Closure Explicado - Concepto Minimalista

Diagrama pedagógico que explica el concepto puro de closure paso a paso:

```mermaid
flowchart TD
    START["💡 CONCEPTO CLAVE: Closure"]
    
    subgraph OUTER["FUNCIÓN EXTERNA (IIFE)"]
        direction TB
        VAR1["🔐 let _state = 'STEP_1'"]
        VAR2["🔐 let _data = {}"]
        
        subgraph INNER["FUNCIÓN INTERNA (machine.next)"]
            ACCESS["✅ Puede leer y modificar:<br/>_state ✓<br/>_data ✓"]
        end
        
        RETURN["return machine"]
    end
    
    EXECUTION["⚡ IIFE se ejecuta inmediatamente"]
    MEMORY["💾 Variables _state y _data<br/>permanecen en memoria"]
    CLOSURE["🎯 machine.next() forma un CLOSURE:<br/>captura el scope de la función externa"]
    USAGE["🎨 Desde fuera:<br/>machine.next() ← accede a _state<br/>machine.save() ← modifica _data<br/>machine.current ← lee _state"]
    
    START --> OUTER
    OUTER --> EXECUTION
    EXECUTION --> MEMORY
    MEMORY --> CLOSURE
    CLOSURE --> USAGE
    
    VAR1 -.->|"📌 capturada"| ACCESS
    VAR2 -.->|"📌 capturada"| ACCESS
    
    ACCESS -.->|"🚫 No accesible<br/>directamente"| USAGE
    RETURN -.->|"✅ Solo a través<br/>de métodos"| USAGE
    
    style START fill:#7c2d12,stroke:#f97316,stroke-width:3px,color:#fff
    style OUTER fill:#2d1b4e,stroke:#7c3aed,stroke-width:4px,color:#fff
    style INNER fill:#1e3a8a,stroke:#3b82f6,stroke-width:3px,color:#fff
    style VAR1 fill:#991b1b,stroke:#dc2626,stroke-width:2px,color:#fff
    style VAR2 fill:#991b1b,stroke:#dc2626,stroke-width:2px,color:#fff
    style ACCESS fill:#065f46,stroke:#10b981,stroke-width:2px,color:#fff
    style MEMORY fill:#713f12,stroke:#f59e0b,stroke-width:2px,color:#fff
    style CLOSURE fill:#134e4a,stroke:#14b8a6,stroke-width:2px,color:#fff
    style USAGE fill:#1e3a8a,stroke:#60a5fa,stroke-width:2px,color:#fff
```

### Conceptos clave:
- 💡 **Closure**: Función que retiene acceso a variables de su ámbito léxico externo
- 🔐 **Variables capturadas**: `_state` y `_data` permanecen en memoria después de la ejecución del IIFE
- 💾 **Persistencia**: Las variables NO se destruyen cuando termina la función externa
- ✅ **Acceso controlado**: Solo los métodos internos pueden acceder a las variables privadas
- 🚫 **Encapsulación**: No hay forma de acceder directamente a `_state` desde fuera

---

## 🎓 Resumen de Conceptos

| Concepto | Descripción | Ejemplo en el código |
|----------|-------------|---------------------|
| **Scope** | Ámbito donde una variable es accesible | `_state` solo existe dentro del IIFE |
| **Closure** | Función que captura variables de su scope externo | `next()` accede a `_state` del IIFE |
| **IIFE** | Immediately Invoked Function Expression | `(function() { ... })()` |
| **this** | Contexto de ejecución de una función | `this.canTransition()` referencia `machine` |
| **bind** | Vincula permanentemente el contexto `this` | `_reset.bind(machine)` |

---

## 🔗 Referencias

- [MDN - Closures](https://developer.mozilla.org/es/docs/Web/JavaScript/Closures)
- [MDN - Scope](https://developer.mozilla.org/es/docs/Glossary/Scope)
- [MDN - this](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Operators/this)
- [MDN - bind](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Function/bind)

---

**FemCoders Club** · Profile Wizard State Machine
