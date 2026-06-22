const preguntas = [
  {
    "enunciado": "¿Qué caracteriza a un Sistema Inteligente?",
    "opciones": [
      "Un sistema software que muestra un comportamiento inteligente o interactúa de forma más inteligente con su entorno",
      "Un sistema hardware que muestra un comportamiento inteligente o interactúa de forma más inteligente con su entorno",
      "Un sistema software que no muestra un comportamiento inteligente o interactúa de forma más inteligente con su entorno"
    ],
    "correcta": 0,
    "explicacion": "Tema 1 Diapositiva 5."
  },
  {
    "enunciado": "¿Cuál de las siguientes afirmaciones describe mejor la diferencia entre Inteligencia Artificial y Sistemas Inteligentes?",
    "opciones": [
      "La Inteligencia Artificial se ocupa de la investigación básica en habilidades relacionadas con la inteligencia humana y los Sistemas Inteligentes aplican esa investigación",
      "La Inteligencia Natural se ocupa de la investigación básica en habilidades relacionadas con la inteligencia humana y los Sistemas Inteligentes aplican esa investigación",
      "La Inteligencia Artificial se ocupa de la investigación aplicada en habilidades relacionadas con la inteligencia humana y los Sistemas Inteligentes aplican esa investigación",
      "La Inteligencia Artificial se ocupa de la investigación básica en habilidades relacionadas con la inteligencia humana y los Sistemas Inteligentes no aplican esa investigación"
    ],
    "correcta": 0,
    "explicacion": "Tema 1 Diapositiva 5."
  },
  {
    "enunciado": "En la construcción de Sistemas Inteligentes, ¿qué tres elementos aparecen como ejes principales?",
    "opciones": [
      "Conocimiento, probabilidad y obtención del conocimiento",
      "Conocimiento, búsqueda y obtención del conocimiento",
      "Conocimiento, búsqueda y eliminación del conocimiento"
    ],
    "correcta": 1,
    "explicacion": "Tema 1 Diapositiva 24."
  },
  {
    "enunciado": "En el tema, una heurística se define como un criterio, método o principio para decidir...",
    "opciones": [
      "cuál de entre varias acciones promete no ser la mejor para alcanzar una meta",
      "cuál de entre varias acciones promete ser la peor para alcanzar una meta",
      "cuál de entre varias acciones promete ser la mejor para alcanzar una meta",
      "cuál de entre varias acciones promete ser la mejor para evitar una meta"
    ],
    "correcta": 2,
    "explicacion": "Tema 1 Diapositiva 28."
  },
  {
    "enunciado": "¿Cuál es la idea básica del algoritmo A*?",
    "opciones": [
      "Forzar explorar caminos que ya sabemos que no son interesantes por su coste",
      "Evitar explorar caminos que ya sabemos que sí son interesantes por su coste",
      "Evitar explorar caminos que ya sabemos que no son interesantes por su azar",
      "Evitar explorar caminos que ya sabemos que no son interesantes por su coste"
    ],
    "correcta": 3,
    "explicacion": "Tema 1 Diapositiva 29."
  },
  {
    "enunciado": "En el algoritmo A*, ¿qué representa g(n)?",
    "opciones": [
      "El coste actual del camino hasta n",
      "El coste estimado del camino hasta n",
      "El coste actual del camino desde n"
    ],
    "correcta": 0,
    "explicacion": "Tema 1 Diapositiva 29."
  },
  {
    "enunciado": "En el algoritmo A*, ¿qué representa h(n)?",
    "opciones": [
      "El coste actual del nodo al objetivo",
      "El coste estimado del nodo al objetivo",
      "El coste estimado del nodo al inicio",
      "El coste estimado hasta el nodo al objetivo"
    ],
    "correcta": 1,
    "explicacion": "Tema 1 Diapositiva 29."
  },
  {
    "enunciado": "En A*, la función f(n)=g(n)+h(n) representa...",
    "opciones": [
      "el coste total actual al objetivo obligado a pasar por el nodo",
      "el coste total estimado al inicio obligado a pasar por el nodo",
      "el coste total estimado al objetivo obligado a pasar por el nodo"
    ],
    "correcta": 2,
    "explicacion": "Tema 1 Diapositiva 29."
  },
  {
    "enunciado": "En el esquema del algoritmo A*, ¿qué ocurre cuando el nodo seleccionado de ABIERTOS es un nodo objetivo?",
    "opciones": [
      "El algoritmo continúa",
      "El nodo termina",
      "El subproblema termina",
      "El algoritmo termina"
    ],
    "correcta": 3,
    "explicacion": "Tema 1 Diapositiva 30."
  },
  {
    "enunciado": "En el ejemplo de planificación de caminos, f(N)=h(N) corresponde a...",
    "opciones": [
      "búsqueda primero el mejor greedy",
      "búsqueda último el mejor greedy",
      "búsqueda primero el mejor aleatorio"
    ],
    "correcta": 0,
    "explicacion": "Tema 1 Diapositiva 31."
  },
  {
    "enunciado": "¿Qué cuestión se plantea en el estudio de propiedades de A* cuando hay dos heurísticas para un mismo problema?",
    "opciones": [
      "Cuál de las dos heurísticas es peor",
      "Cuál de las dos heurísticas es mejor",
      "Cuál de las dos políticas es mejor"
    ],
    "correcta": 1,
    "explicacion": "Tema 1 Diapositiva 37."
  },
  {
    "enunciado": "Entre los algoritmos basados en búsqueda primero el mejor, el tema incluye...",
    "opciones": [
      "pila de objetivos, búsqueda con memoria acotada y búsqueda heurística en tiempo real",
      "agendas, búsqueda con memoria ilimitada y búsqueda heurística en tiempo real",
      "agendas, búsqueda con memoria acotada y búsqueda heurística en tiempo real",
      "agendas, búsqueda con memoria acotada y búsqueda heurística en tiempo diferido"
    ],
    "correcta": 2,
    "explicacion": "Tema 1 Diapositiva 38."
  },
  {
    "enunciado": "En el uso del algoritmo A*, ¿qué dos aspectos se destacan como problemas prácticos?",
    "opciones": [
      "Uso de memoria y necesidad de recursos de computación",
      "Uso de tiempo y necesidad de recursos de computación",
      "Uso de memoria y ausencia de recursos de computación"
    ],
    "correcta": 0,
    "explicacion": "Tema 1 Diapositiva 39."
  },
  {
    "enunciado": "¿Cuál de las siguientes técnicas aparece dentro de la búsqueda con memoria acotada?",
    "opciones": [
      "Ascenso iterativo A*",
      "Descenso recursivo A*",
      "Descenso iterativo Q",
      "Descenso iterativo A*"
    ],
    "correcta": 3,
    "explicacion": "Tema 1 Diapositiva 41."
  },
  {
    "enunciado": "¿Qué propiedad espacial se indica para IDA*?",
    "opciones": [
      "La complejidad de espacio es cuadrática en la profundidad del árbol de búsqueda",
      "La complejidad de espacio es lineal en la profundidad del árbol de búsqueda",
      "La complejidad de espacio es lineal en la anchura del árbol de búsqueda"
    ],
    "correcta": 1,
    "explicacion": "Tema 1 Diapositiva 43."
  },
  {
    "enunciado": "La búsqueda por franjas se caracteriza por manejar...",
    "opciones": [
      "una lista open y una lista later",
      "una lista now y una lista closed",
      "una lista now y una lista later",
      "una pila now y una lista later"
    ],
    "correcta": 2,
    "explicacion": "Tema 1 Diapositiva 46."
  },
  {
    "enunciado": "En búsqueda heurística en tiempo real, se asume que...",
    "opciones": [
      "el tiempo para decidir qué acción ejecutar en cada momento está limitado",
      "el tiempo para decidir qué acción ejecutar en cada momento no está limitado",
      "el tiempo para decidir qué acción no ejecutar en cada momento está limitado"
    ],
    "correcta": 0,
    "explicacion": "Tema 1 Diapositiva 47."
  },
  {
    "enunciado": "En RTA*, el espacio local de búsqueda está formado por...",
    "opciones": [
      "los padres del nodo actual",
      "los vecinos del nodo objetivo",
      "los vecinos del arco actual",
      "los vecinos del nodo actual"
    ],
    "correcta": 3,
    "explicacion": "Tema 1 Diapositiva 49."
  },
  {
    "enunciado": "En el cambio de modelo de representación para planificación de caminos, se indica que también se suelen usar...",
    "opciones": [
      "los centros de las celdas como puntos del proceso de búsqueda",
      "las esquinas de las celdas como puntos del proceso de búsqueda",
      "las esquinas de las acciones como puntos del proceso de búsqueda"
    ],
    "correcta": 1,
    "explicacion": "Tema 1 Diapositiva 50."
  },
  {
    "enunciado": "En el algoritmo Theta* básico, el camino 2 considera...",
    "opciones": [
      "el coste del nodo de inicio al hijo(s) más el coste del padre(s) a s' en línea recta",
      "el coste del nodo de inicio al padre(s) más el coste del padre(s) a s' en línea curva",
      "el coste del nodo de inicio al padre(s) más el coste del padre(s) a s' en línea recta",
      "el coste del nodo objetivo al padre(s) más el coste del padre(s) a s' en línea recta"
    ],
    "correcta": 2,
    "explicacion": "Tema 1 Diapositiva 57."
  },
  {
    "enunciado": "Un grafo Y/O se define en el tema como una combinación de nodos Y y nodos O que indican...",
    "opciones": [
      "el orden de consecución de tareas a realizar para alcanzar el objetivo",
      "el coste de consecución de tareas a realizar para alcanzar el objetivo",
      "el orden de consecución de recompensas a realizar para alcanzar el objetivo"
    ],
    "correcta": 0,
    "explicacion": "Tema 1 Diapositiva 60."
  },
  {
    "enunciado": "Para resolver un nodo Y en un grafo Y/O, debe...",
    "opciones": [
      "resolver alguno de sus hijos, combinar la solución y solucionar el nodo",
      "resolver todos sus hijos, separar la solución y solucionar el nodo",
      "resolver todos sus hijos, combinar la solución y bloquear el nodo",
      "resolver todos sus hijos, combinar la solución y solucionar el nodo"
    ],
    "correcta": 3,
    "explicacion": "Tema 1 Diapositiva 61."
  },
  {
    "enunciado": "En el algoritmo Y/O*, ¿qué etapa aparece dentro del ciclo principal?",
    "opciones": [
      "Borrar el mejor camino actual desde inicio",
      "Trazar el mejor camino actual desde inicio",
      "Trazar el peor camino actual desde inicio"
    ],
    "correcta": 1,
    "explicacion": "Tema 1 Diapositiva 62."
  },
  {
    "enunciado": "Según el teorema sobre modelos simplificados, toda heurística obtenida por un modelo simplificado es...",
    "opciones": [
      "inconsistente",
      "no consistente",
      "consistente",
      "aleatoria"
    ],
    "correcta": 2,
    "explicacion": "Tema 1 Diapositiva 66."
  },
  {
    "enunciado": "Entre las formas de obtener heurísticas citadas vistas en teoría está...",
    "opciones": [
      "olvidar heurísticas a partir de la experiencia",
      "aprender heurísticas a partir del azar",
      "aprender restricciones a partir de la experiencia",
      "aprender heurísticas a partir de la experiencia"
    ],
    "correcta": 3,
    "explicacion": "Tema 1 Diapositiva 68."
  },
  {
    "enunciado": "¿Por qué tres componentes queda definido un problema de satisfacción de restricciones?",
    "opciones": [
      "Variables, dominios y restricciones",
      "Acciones, dominios y restricciones",
      "Variables, recompensas y restricciones"
    ],
    "correcta": 0,
    "explicacion": "Tema 2 Diapositiva 13."
  },
  {
    "enunciado": "En un CSP, una asignación consistente es...",
    "opciones": [
      "una asignación que viola alguna restricción",
      "una asignación que no viola ninguna restricción",
      "una asignación que no viola ninguna precondición",
      "una política que no viola ninguna restricción"
    ],
    "correcta": 1,
    "explicacion": "Tema 2 Diapositiva 15."
  },
  {
    "enunciado": "En un CSP, una asignación completa es...",
    "opciones": [
      "una asignación en la que aparecen algunas variables",
      "una asignación en la que aparecen todas las acciones",
      "una asignación en la que aparecen todas las variables"
    ],
    "correcta": 2,
    "explicacion": "Tema 2 Diapositiva 15."
  },
  {
    "enunciado": "En el problema de coloreado de mapas de Australia, las variables representan...",
    "opciones": [
      "colores",
      "restricciones",
      "arcos",
      "regiones"
    ],
    "correcta": 3,
    "explicacion": "Tema 2 Diapositiva 16."
  },
  {
    "enunciado": "Según el tipo de variables, un CSP con n variables y dominio finito de tamaño d tiene...",
    "opciones": [
      "O(d^n) asignaciones completas",
      "O(n^d) asignaciones completas",
      "O(d^n) asignaciones parciales"
    ],
    "correcta": 0,
    "explicacion": "Tema 2 Diapositiva 18."
  },
  {
    "enunciado": "Según el tipo de restricciones, una restricción unaria involucra...",
    "opciones": [
      "exactamente dos variables",
      "una sola variable",
      "una sola restricción",
      "dos variables"
    ],
    "correcta": 1,
    "explicacion": "Tema 2 Diapositiva 19."
  },
  {
    "enunciado": "Según el tipo de restricciones, una restricción binaria involucra...",
    "opciones": [
      "ternas de variables",
      "parejas de valores",
      "parejas de variables"
    ],
    "correcta": 2,
    "explicacion": "Tema 2 Diapositiva 19."
  },
  {
    "enunciado": "¿Qué dos formulaciones se proponen para resolver un CSP?",
    "opciones": [
      "Formulación decremental y formulación completa de estados",
      "Formulación incremental y formulación parcial de estados",
      "Formulación incremental y formulación completa de acciones",
      "Formulación incremental y formulación completa de estados"
    ],
    "correcta": 3,
    "explicacion": "Tema 2 Diapositiva 21."
  },
  {
    "enunciado": "En la formulación incremental de un CSP, el estado inicial es...",
    "opciones": [
      "la asignación vacía {}",
      "la asignación completa {}",
      "la asignación llena {}"
    ],
    "correcta": 0,
    "explicacion": "Tema 2 Diapositiva 22."
  },
  {
    "enunciado": "En la formulación incremental, la función sucesor permite asignar...",
    "opciones": [
      "un valor a cualquier variable ya asignada, si no supone conflicto con variables ya asignadas",
      "un valor a cualquier variable no asignada, si no supone conflicto con variables ya asignadas",
      "un valor a cualquier variable no asignada, aunque suponga conflicto con variables ya asignadas",
      "todos los valores a cualquier variable no asignada, si no supone conflicto con variables ya asignadas"
    ],
    "correcta": 1,
    "explicacion": "Tema 2 Diapositiva 22."
  },
  {
    "enunciado": "En la formulación completa de estados para CSPs, se manejan estados con...",
    "opciones": [
      "asignaciones parciales",
      "restricciones completas",
      "asignaciones completas"
    ],
    "correcta": 2,
    "explicacion": "Tema 2 Diapositiva 23."
  },
  {
    "enunciado": "La obtención de soluciones en CSP es, en general,...",
    "opciones": [
      "P-completo",
      "co-NP-completo",
      "NP-incompleto",
      "NP-completo"
    ],
    "correcta": 3,
    "explicacion": "Tema 2 Diapositiva 24."
  },
  {
    "enunciado": "La obtención de soluciones óptimas en CSP es...",
    "opciones": [
      "NP-duro",
      "P-duro",
      "NP-blando"
    ],
    "correcta": 0,
    "explicacion": "Tema 2 Diapositiva 24."
  },
  {
    "enunciado": "En la búsqueda en la formulación incremental, el uso de búsqueda en anchura genera un árbol con...",
    "opciones": [
      "n×d^n hojas",
      "n!×d^n hojas",
      "n!×d^n raíces",
      "n!×d+n hojas"
    ],
    "correcta": 1,
    "explicacion": "Tema 2 Diapositiva 25."
  },
  {
    "enunciado": "¿Qué propiedad crucial común a todos los CSPs permite reducir el árbol de búsqueda?",
    "opciones": [
      "El orden de asignación de las variables no es conmutativo",
      "El orden de selección de las variables es conmutativo",
      "El orden de asignación de las variables es conmutativo"
    ],
    "correcta": 2,
    "explicacion": "Tema 2 Diapositiva 25."
  },
  {
    "enunciado": "Entre las mejoras del modelo de búsqueda para CSP se plantea decidir...",
    "opciones": [
      "qué variable debe asignarse antes y en qué orden intentar sus valores",
      "qué variable debe asignarse después y en qué orden intentar sus dominios",
      "qué política debe asignarse después y en qué orden intentar sus valores",
      "qué variable debe asignarse después y en qué orden intentar sus valores"
    ],
    "correcta": 3,
    "explicacion": "Tema 2 Diapositiva 32."
  },
  {
    "enunciado": "¿Cuál de las siguientes heurísticas aparece como criterio de selección de variable o valor en CSP?",
    "opciones": [
      "Mínimos valores restantes",
      "Máximos valores restantes",
      "Mínimos valores iniciales"
    ],
    "correcta": 0,
    "explicacion": "Tema 2 Diapositiva 33."
  },
  {
    "enunciado": "La heurística MVR o de la variable más restringida consiste en seleccionar...",
    "opciones": [
      "la variable con más valores legales disponibles",
      "la variable con menos valores legales disponibles",
      "la variable con menos valores ilegales disponibles",
      "la variable con menos valores legales iniciales"
    ],
    "correcta": 1,
    "explicacion": "Tema 2 Diapositiva 34."
  },
  {
    "enunciado": "El grado heurístico selecciona la variable no asignada que...",
    "opciones": [
      "esté implicada en el menor número de restricciones",
      "esté implicada en el mayor número de dominios",
      "esté implicada en el mayor número de restricciones"
    ],
    "correcta": 2,
    "explicacion": "Tema 2 Diapositiva 35."
  },
  {
    "enunciado": "La heurística del valor menos restringido prefiere el valor que...",
    "opciones": [
      "excluye el mayor número de valores de las variables restantes",
      "excluye el menor número de valores de las variables asignadas",
      "incluye el menor número de valores de las variables restantes",
      "excluye el menor número de valores de las variables restantes"
    ],
    "correcta": 3,
    "explicacion": "Tema 2 Diapositiva 36."
  },
  {
    "enunciado": "Dentro de la propagación de información a través de restricciones se citan...",
    "opciones": [
      "comprobación hacia delante, propagación de restricciones y vuelta atrás inteligente",
      "comprobación hacia atrás, propagación de restricciones y vuelta atrás inteligente",
      "comprobación hacia delante, propagación de recompensas y vuelta atrás inteligente"
    ],
    "correcta": 0,
    "explicacion": "Tema 2 Diapositiva 37."
  },
  {
    "enunciado": "La comprobación hacia delante consiste en modificar los dominios para mantener...",
    "opciones": [
      "sólo los valores ilegales para variables no asignadas",
      "sólo los valores legales para variables no asignadas",
      "sólo los valores legales para variables asignadas",
      "sólo los costes legales para variables no asignadas"
    ],
    "correcta": 1,
    "explicacion": "Tema 2 Diapositiva 38."
  },
  {
    "enunciado": "La comprobación hacia delante no descubre todas las inconsistencias; por eso se introduce...",
    "opciones": [
      "propagación de restricciones basada en nodo-consistencia",
      "supresión de restricciones basada en arco-consistencia",
      "propagación de restricciones basada en arco-consistencia"
    ],
    "correcta": 2,
    "explicacion": "Tema 2 Diapositiva 41."
  },
  {
    "enunciado": "X es arco consistente con Y si...",
    "opciones": [
      "para todo valor de Y hay algún valor permitido de Y",
      "para todo valor de X no hay ningún valor permitido de Y",
      "para todo valor de X hay algún valor prohibido de Y",
      "para todo valor de X hay algún valor permitido de Y"
    ],
    "correcta": 3,
    "explicacion": "Tema 2 Diapositiva 42."
  },
  {
    "enunciado": "En vuelta atrás inteligente, el conjunto conflicto para una variable X está formado por...",
    "opciones": [
      "variables previamente asignadas cuyos valores evitan valores de X por restricciones entre ambas",
      "variables todavía no asignadas cuyos valores evitan valores de X por restricciones entre ambas",
      "variables previamente asignadas cuyos valores permiten valores de X por restricciones entre ambas",
      "variables previamente asignadas cuyos valores evitan valores de X por restricciones fuera de ambas"
    ],
    "correcta": 0,
    "explicacion": "Tema 2 Diapositiva 50."
  },
  {
    "enunciado": "¿Qué formaliza el cálculo de situaciones según lo que se ha visto en teoría?",
    "opciones": [
      "Los conceptos de estados, acciones y restricciones de las acciones sobre los estados",
      "Los conceptos de estados, acciones y efectos de las acciones sobre los estados",
      "Los conceptos de estados, acciones y recompensas de las acciones sobre los estados"
    ],
    "correcta": 1,
    "explicacion": "Tema 3 Diapositiva 14."
  },
  {
    "enunciado": "En el cálculo de situaciones, ¿qué representa hacer(acción,estado)?",
    "opciones": [
      "La forma de representar el estado inicial de ejecutar una acción en un estado",
      "La forma de representar el estado resultante de ignorar una acción en un estado",
      "La forma de representar el estado resultante de ejecutar una acción en un estado",
      "La forma de representar el objetivo resultante de ejecutar una acción en un estado"
    ],
    "correcta": 2,
    "explicacion": "Tema 3 Diapositiva 17."
  },
  {
    "enunciado": "En el ejemplo del mundo de bloques, los efectos positivos y negativos de mover se expresan mediante...",
    "opciones": [
      "axiomas de efecto",
      "axiomas de marco",
      "operadores de efecto"
    ],
    "correcta": 0,
    "explicacion": "Tema 3 Diapositiva 18."
  },
  {
    "enunciado": "Los axiomas del marco se utilizan para tratar...",
    "opciones": [
      "lo que sí cambia cuando se aplica una acción",
      "lo que no cambia cuando se aplica una restricción",
      "lo que no cambia cuando se elimina una acción",
      "lo que no cambia cuando se aplica una acción"
    ],
    "correcta": 3,
    "explicacion": "Tema 3 Diapositiva 21."
  },
  {
    "enunciado": "En la reducción de diferencias, el primer paso consiste en...",
    "opciones": [
      "ignorar una diferencia entre el objeto inicial y el objeto final",
      "encontrar una diferencia entre el objeto inicial y el objeto final",
      "encontrar una igualdad entre el objeto inicial y el objeto final"
    ],
    "correcta": 1,
    "explicacion": "Tema 3 Diapositiva 28."
  },
  {
    "enunciado": "Según las hipótesis de planificación clásica, el sistema es determinista, es decir...",
    "opciones": [
      "la aplicación de una acción a un estado conduce siempre a distintos estados",
      "la aplicación de una acción a un estado conduce a veces a un mismo estado",
      "la aplicación de una acción a un estado conduce siempre a un mismo estado",
      "la omisión de una acción a un estado conduce siempre a un mismo estado"
    ],
    "correcta": 2,
    "explicacion": "Tema 3 Diapositiva 30."
  },
  {
    "enunciado": "En planificación clásica, un plan solución es...",
    "opciones": [
      "una secuencia de acciones finita y linealmente ordenada",
      "una secuencia de acciones infinita y linealmente ordenada",
      "una secuencia de acciones finita y parcialmente ordenada"
    ],
    "correcta": 0,
    "explicacion": "Tema 3 Diapositiva 30."
  },
  {
    "enunciado": "Un problema de planificación clásica se formula, entre otros elementos, mediante...",
    "opciones": [
      "variables o dominios, operadores, situación inicial y objetivos finales",
      "hechos o literales, operadores, política inicial y objetivos finales",
      "hechos o literales, operadores, situación inicial y recompensas finales",
      "hechos o literales, operadores, situación inicial y objetivos finales"
    ],
    "correcta": 3,
    "explicacion": "Tema 3 Diapositiva 31."
  },
  {
    "enunciado": "STRIPS significa...",
    "opciones": [
      "Structured Research Institute Problem Solver",
      "Stanford Research Institute Problem Solver",
      "Stanford Research Institute Planning Solver"
    ],
    "correcta": 1,
    "explicacion": "Tema 3 Diapositiva 33."
  },
  {
    "enunciado": "En el modelo de regla tipo STRIPS aparecen...",
    "opciones": [
      "nombre de la acción y variables, fórmula de postcondición, lista de supresión y lista de adición",
      "nombre de la acción y variables, fórmula de precondición, lista de selección y lista de adición",
      "nombre de la acción y variables, fórmula de precondición, lista de supresión y lista de adición",
      "nombre de la acción y variables, fórmula de precondición, lista de supresión y lista de recompensa"
    ],
    "correcta": 2,
    "explicacion": "Tema 3 Diapositiva 37."
  },
  {
    "enunciado": "En el mundo de bloques de STRIPS, la acción coger(x) tiene como precondiciones...",
    "opciones": [
      "SOBREMESA(x), LIBRE(x), MANOVACIA",
      "SOBRE(x,y), LIBRE(x), MANOVACIA",
      "SOBREMESA(x), LIBRE(x), MANOLLENA"
    ],
    "correcta": 0,
    "explicacion": "Tema 3 Diapositiva 38."
  },
  {
    "enunciado": "En el mundo de bloques, la acción apilar(x,y) añade...",
    "opciones": [
      "MANOVACIA, SOBRE(y,x), LIBRE(x)",
      "MANOVACIA, SOBRE(x,y), LIBRE(y)",
      "COGIDO(x), SOBRE(x,y), LIBRE(x)",
      "MANOVACIA, SOBRE(x,y), LIBRE(x)"
    ],
    "correcta": 3,
    "explicacion": "Tema 3 Diapositiva 38."
  },
  {
    "enunciado": "PDDL se presenta como un intento de...",
    "opciones": [
      "particularizar los lenguajes para describir problemas y dominios de planificación",
      "estandarizar los lenguajes para describir problemas y dominios de planificación",
      "estandarizar los lenguajes para describir problemas y políticas de planificación"
    ],
    "correcta": 1,
    "explicacion": "Tema 3 Diapositiva 39."
  },
  {
    "enunciado": "Una definición en PDDL consiste en...",
    "opciones": [
      "una definición de estado y una definición del problema",
      "una definición de dominio y una definición de política",
      "una definición de dominio y una definición del problema",
      "una ejecución de dominio y una definición del problema"
    ],
    "correcta": 2,
    "explicacion": "Tema 3 Diapositiva 40."
  },
  {
    "enunciado": "En PDDL, el requerimiento :adl permite el uso de...",
    "opciones": [
      "disyunciones y cuantificadores en precondiciones y objetivos, y efectos condicionales",
      "conjunciones y cuantificadores en precondiciones y objetivos, y efectos condicionales",
      "disyunciones y costes en precondiciones y objetivos, y efectos condicionales"
    ],
    "correcta": 0,
    "explicacion": "Tema 3 Diapositiva 40."
  },
  {
    "enunciado": "La planificación como búsqueda en un espacio de estados se presenta mediante...",
    "opciones": [
      "propagación, regresión y STRIPS",
      "progresión, restricción y STRIPS",
      "progresión, regresión y MVR",
      "progresión, regresión y STRIPS"
    ],
    "correcta": 3,
    "explicacion": "Tema 3 Diapositiva 48."
  },
  {
    "enunciado": "En regresión, si un literal Qu pertenece a la lista de adición del operador particularizado, su regresión es...",
    "opciones": [
      "F",
      "V",
      "Qu"
    ],
    "correcta": 1,
    "explicacion": "Tema 3 Diapositiva 51."
  },
  {
    "enunciado": "En regresión, si un literal Qu pertenece a la lista de supresión del operador particularizado, su regresión es...",
    "opciones": [
      "V",
      "Qu",
      "F",
      "LS"
    ],
    "correcta": 2,
    "explicacion": "Tema 3 Diapositiva 51."
  },
  {
    "enunciado": "Entre las heurísticas para planificación basadas en métodos relajados aparece...",
    "opciones": [
      "ignorar la lista de supresión",
      "usar la lista de supresión",
      "ignorar la lista de adición"
    ],
    "correcta": 0,
    "explicacion": "Tema 3 Diapositiva 53."
  },
  {
    "enunciado": "En STRIPS, la representación del conocimiento del nodo se hace mediante...",
    "opciones": [
      "una cola de objetivos y el estado actual del problema",
      "una pila de objetivos y el estado final del problema",
      "una pila de recompensas y el estado actual del problema",
      "una pila de objetivos y el estado actual del problema"
    ],
    "correcta": 3,
    "explicacion": "Tema 3 Diapositiva 55."
  },
  {
    "enunciado": "Mientras la pila de STRIPS no esté vacía, las operaciones básicas son...",
    "opciones": [
      "desemparejar, descomponer, resolver y aplicar",
      "emparejar, descomponer, resolver y aplicar",
      "emparejar, componer, resolver y aplicar"
    ],
    "correcta": 1,
    "explicacion": "Tema 3 Diapositiva 56."
  },
  {
    "enunciado": "En STRIPS, la operación resolver se aplica cuando el objetivo superior de la pila es...",
    "opciones": [
      "un objetivo conjuntivo no resuelto",
      "un único literal ya resuelto",
      "un único literal no resuelto",
      "un único operador no resuelto"
    ],
    "correcta": 2,
    "explicacion": "Tema 3 Diapositiva 59."
  },
  {
    "enunciado": "El proceso de búsqueda asociado a STRIPS incluye...",
    "opciones": [
      "desordenación de componentes, elección de particularizaciones y selección de reglas relevantes",
      "ordenación de componentes, elección de generalizaciones y selección de reglas relevantes",
      "ordenación de componentes, elección de particularizaciones y selección de reglas irrelevantes",
      "ordenación de componentes, elección de particularizaciones y selección de reglas relevantes"
    ],
    "correcta": 3,
    "explicacion": "Tema 3 Diapositiva 62."
  },
  {
    "enunciado": "La interacción entre subobjetivos aparece cuando, al resolver un literal del objetivo,...",
    "opciones": [
      "resolver otro elimina lo resuelto anteriormente",
      "resolver otro mantiene lo resuelto anteriormente",
      "resolver otro elimina lo resuelto posteriormente",
      "resolver el mismo elimina lo resuelto anteriormente"
    ],
    "correcta": 0,
    "explicacion": "Tema 3 Diapositiva 68."
  },
  {
    "enunciado": "En HSP, la heurística se basa principalmente en...",
    "opciones": [
      "usar modelos completos del problema de planificación",
      "usar modelos simplificados del problema de planificación",
      "usar modelos simplificados del problema de restricciones",
      "ignorar modelos simplificados del problema de planificación"
    ],
    "correcta": 1,
    "explicacion": "Tema 3 Diapositiva 75."
  },
  {
    "enunciado": "La simplificación fundamental usada por HSP consiste en...",
    "opciones": [
      "usar la lista de supresión de los operadores",
      "ignorar la lista de adición de los operadores",
      "ignorar la lista de supresión de los operadores",
      "ignorar la lista de supresión de los literales"
    ],
    "correcta": 2,
    "explicacion": "Tema 3 Diapositiva 75."
  },
  {
    "enunciado": "En el cálculo de pesos de HSP, los literales del estado inicial tienen...",
    "opciones": [
      "peso uno",
      "peso infinito",
      "coste cero",
      "peso cero"
    ],
    "correcta": 3,
    "explicacion": "Tema 3 Diapositiva 76."
  },
  {
    "enunciado": "En HSP, los literales que no pertenecen inicialmente al estado inicial reciben al comienzo...",
    "opciones": [
      "valor infinito",
      "valor cero",
      "valor uno"
    ],
    "correcta": 0,
    "explicacion": "Tema 3 Diapositiva 76."
  },
  {
    "enunciado": "En HSP, el proceso de aplicar acciones y actualizar pesos se repite hasta que...",
    "opciones": [
      "los pesos cambian en dos iteraciones sucesivas",
      "los pesos no cambian en dos iteraciones sucesivas",
      "los pesos no cambian en una sola iteración",
      "los objetivos no cambian en dos iteraciones sucesivas"
    ],
    "correcta": 1,
    "explicacion": "Tema 3 Diapositiva 77."
  },
  {
    "enunciado": "La heurística de HSP no es admisible porque...",
    "opciones": [
      "usa un criterio máximo que asume independencia entre objetivos",
      "usa un criterio aditivo que asume dependencia entre objetivos",
      "usa un criterio aditivo que asume independencia entre objetivos"
    ],
    "correcta": 2,
    "explicacion": "Tema 3 Diapositiva 78."
  },
  {
    "enunciado": "FF se presenta como un planificador que, sobre la base de HSP, introduce...",
    "opciones": [
      "una heurística basada en STRIPS, escalada forzada y ordenación de descendientes",
      "una heurística basada en Graphplan, escalada aleatoria y ordenación de descendientes",
      "una heurística basada en Graphplan, escalada forzada y supresión de descendientes",
      "una heurística basada en Graphplan, escalada forzada y ordenación de descendientes"
    ],
    "correcta": 3,
    "explicacion": "Tema 3 Diapositiva 79."
  },
  {
    "enunciado": "Para construir su heurística, FF construye primero...",
    "opciones": [
      "una versión simplificada del grafo usado por Graphplan",
      "una versión completa del grafo usado por Graphplan",
      "una versión simplificada del grafo usado por HSP"
    ],
    "correcta": 0,
    "explicacion": "Tema 3 Diapositiva 80."
  },
  {
    "enunciado": "En FF, la construcción del grafo simplificado termina cuando...",
    "opciones": [
      "en la última capa no se alcanzan todos los objetivos",
      "en la última capa se alcanzan todos los objetivos",
      "en la primera capa se alcanzan todos los objetivos",
      "en la última capa se alcanzan todos los operadores"
    ],
    "correcta": 1,
    "explicacion": "Tema 3 Diapositiva 81."
  },
  {
    "enunciado": "Durante la extracción del plan simplificado de FF, si un objetivo de la capa i no aparece en la capa i-1, entonces...",
    "opciones": [
      "se descarta una acción de la capa i-1 que añada ese objetivo",
      "se selecciona una acción de la capa i-1 que suprima ese objetivo",
      "se selecciona una acción de la capa i-1 que añada ese objetivo",
      "se selecciona una acción de la capa i+1 que añada ese objetivo"
    ],
    "correcta": 2,
    "explicacion": "Tema 3 Diapositiva 81."
  },
  {
    "enunciado": "En FF, cada Oi del plan simplificado {O0,O1,...,Om-1} representa...",
    "opciones": [
      "el conjunto de acciones seleccionadas en una capa",
      "el conjunto de amenazas seleccionadas en una capa",
      "el conjunto de acciones seleccionadas en una pila"
    ],
    "correcta": 0,
    "explicacion": "Tema 3 Diapositiva 82."
  },
  {
    "enunciado": "El método de escalada forzado de FF, cuando ningún sucesor mejora al estado actual, realiza...",
    "opciones": [
      "una búsqueda en profundidad para encontrar un nodo mejor que el de partida",
      "una búsqueda en anchura para encontrar un nodo peor que el de partida",
      "una búsqueda en anchura para encontrar un nodo mejor que el de llegada",
      "una búsqueda en anchura para encontrar un nodo mejor que el de partida"
    ],
    "correcta": 3,
    "explicacion": "Tema 3 Diapositiva 83."
  },
  {
    "enunciado": "En FF, el conjunto H(S) usado durante la búsqueda se refiere a...",
    "opciones": [
      "acciones inútiles para el estado S",
      "acciones útiles para el estado S",
      "acciones útiles para el objetivo S"
    ],
    "correcta": 1,
    "explicacion": "Tema 3 Diapositiva 84."
  },
  {
    "enunciado": "La planificación de orden parcial se basa en la hipótesis del menor compromiso, que propone...",
    "opciones": [
      "tomar todas las decisiones que interesan actualmente y dejar las demás para más tarde",
      "tomar sólo las decisiones que interesan desde el principio y dejar las demás para más tarde",
      "tomar sólo las decisiones que interesan actualmente y dejar las demás para más tarde",
      "tomar sólo las decisiones que interesan actualmente y dejar las demás para nunca"
    ],
    "correcta": 2,
    "explicacion": "Tema 3 Diapositiva 86."
  },
  {
    "enunciado": "En la definición de un plan de orden parcial, las relaciones si < sj indican que...",
    "opciones": [
      "si debe producirse antes que sj",
      "si debe producirse después que sj",
      "sj debe producirse antes que si"
    ],
    "correcta": 0,
    "explicacion": "Tema 3 Diapositiva 89."
  },
  {
    "enunciado": "En planificación de orden parcial, un vínculo causal si --c--> sj expresa que...",
    "opciones": [
      "si elimina la condición c para sj",
      "si logra la condición c contra sj",
      "si logra la amenaza c para sj",
      "si logra la condición c para sj"
    ],
    "correcta": 3,
    "explicacion": "Tema 3 Diapositiva 89."
  },
  {
    "enunciado": "En el plan inicial de planificación de orden parcial, el operador INICIO...",
    "opciones": [
      "sí tiene precondiciones y tiene como efecto el estado inicial",
      "no tiene precondiciones y tiene como efecto el estado inicial",
      "no tiene precondiciones y tiene como efecto el estado final"
    ],
    "correcta": 1,
    "explicacion": "Tema 3 Diapositiva 90."
  },
  {
    "enunciado": "En el plan inicial de planificación de orden parcial, el operador FIN...",
    "opciones": [
      "tiene como efectos el objetivo y no tiene efectos",
      "tiene como precondiciones el objetivo y sí tiene efectos",
      "tiene como precondiciones el objetivo y no tiene efectos",
      "tiene como precondiciones el estado inicial y no tiene efectos"
    ],
    "correcta": 2,
    "explicacion": "Tema 3 Diapositiva 90."
  },
  {
    "enunciado": "Un plan de orden parcial es completo cuando...",
    "opciones": [
      "ninguna precondición de cada operador se satisface mediante otro operador",
      "cada precondición de cada operador se elimina mediante otro operador",
      "cada precondición de cada operador se satisface mediante la misma amenaza",
      "cada precondición de cada operador se satisface mediante otro operador"
    ],
    "correcta": 3,
    "explicacion": "Tema 3 Diapositiva 95."
  },
  {
    "enunciado": "Un plan de orden parcial es consistente cuando...",
    "opciones": [
      "no hay contradicciones en las restricciones de orden ni de variables",
      "sí hay contradicciones en las restricciones de orden ni de variables",
      "no hay contradicciones en las restricciones de coste ni de variables"
    ],
    "correcta": 0,
    "explicacion": "Tema 3 Diapositiva 95."
  },
  {
    "enunciado": "En planificación de orden parcial, una amenaza aparece cuando una acción S3...",
    "opciones": [
      "no puede situarse entre S1 y S2 y eliminar la condición protegida por un vínculo causal",
      "puede situarse entre S1 y S2 y eliminar la condición protegida por un vínculo causal",
      "puede situarse entre S1 y S2 y mantener la condición protegida por un vínculo causal",
      "puede situarse entre S1 y S2 y eliminar la condición protegida por un método HTN"
    ],
    "correcta": 1,
    "explicacion": "Tema 3 Diapositiva 103."
  },
  {
    "enunciado": "Las técnicas de ascenso y degradación en planificación de orden parcial sirven para...",
    "opciones": [
      "crear amenazas imponiendo restricciones de orden",
      "resolver amenazas imponiendo restricciones de valor",
      "resolver amenazas imponiendo restricciones de orden"
    ],
    "correcta": 2,
    "explicacion": "Tema 3 Diapositivas 104-105."
  },
  {
    "enunciado": "La heurística habitual para seleccionar planes en planificación de orden parcial se expresa como...",
    "opciones": [
      "f(P)=G(P)+OP(P)",
      "f(P)=N(P)+H(P)",
      "f(P)=N(P)-OP(P)",
      "f(P)=N(P)+OP(P)"
    ],
    "correcta": 3,
    "explicacion": "Tema 3 Diapositiva 110."
  },
  {
    "enunciado": "La planificación jerárquica es especialmente útil porque...",
    "opciones": [
      "permite partir de tareas de alto nivel y desglosarlas en acciones más simples",
      "permite partir de tareas de bajo nivel y desglosarlas en acciones más simples",
      "permite partir de tareas de alto nivel y desglosarlas en acciones más complejas",
      "permite partir de tareas de alto nivel y no desglosarlas en acciones más simples"
    ],
    "correcta": 0,
    "explicacion": "Tema 3 Diapositiva 111."
  },
  {
    "enunciado": "En redes jerárquicas de tareas HTN existen dos tipos de acciones:",
    "opciones": [
      "métodos de bajo nivel y acciones primitivas de bajo nivel",
      "métodos de alto nivel y acciones primitivas de bajo nivel",
      "métodos de alto nivel y acciones compuestas de bajo nivel"
    ],
    "correcta": 1,
    "explicacion": "Tema 3 Diapositiva 113."
  },
  {
    "enunciado": "La representación de planes mediante tablas triangulares pretende...",
    "opciones": [
      "usar planes previamente eliminados y controlar inteligentemente su ejecución",
      "usar planes previamente generados y ignorar inteligentemente su ejecución",
      "usar planes previamente generados y controlar inteligentemente su ejecución",
      "usar planes previamente generados y controlar inteligentemente su precondición"
    ],
    "correcta": 2,
    "explicacion": "Tema 3 Diapositivas 121-122."
  },
  {
    "enunciado": "¿Por qué los agentes tienen que saber comportarse bajo incertidumbre?",
    "opciones": [
      "Porque casi nunca tienen acceso a toda la verdad sobre su entorno",
      "Porque siempre tienen acceso a toda la verdad sobre su entorno",
      "Porque casi nunca tienen acceso a ninguna verdad sobre su entorno"
    ],
    "correcta": 0,
    "explicacion": "Tema 4 Diapositiva 5."
  },
  {
    "enunciado": "En el ejemplo del plan A90 para llegar al aeropuerto, el problema de enumerar todas las condiciones para que el plan funcione se relaciona con...",
    "opciones": [
      "el problema de la ramificación",
      "el operador de la cualificación",
      "el problema del marco",
      "el problema de la cualificación"
    ],
    "correcta": 3,
    "explicacion": "Tema 4 Diapositiva 6."
  },
  {
    "enunciado": "Según lo que se ha visto en teoría, el conocimiento del agente puede proporcionar como mucho...",
    "opciones": [
      "un grado heurístico en las sentencias relevantes",
      "un grado de creencia en las sentencias relevantes",
      "un grado de creencia en las acciones útiles"
    ],
    "correcta": 1,
    "explicacion": "Tema 4 Diapositiva 9."
  },
  {
    "enunciado": "Una opción para representar el grado de creencia es...",
    "opciones": [
      "la teoría de la posibilidad",
      "la heurística de la probabilidad",
      "la teoría de la probabilidad",
      "la teoría de la restricción"
    ],
    "correcta": 2,
    "explicacion": "Tema 4 Diapositiva 9."
  },
  {
    "enunciado": "La probabilidad permite resumir la incertidumbre derivada de...",
    "opciones": [
      "nuestra pereza e ignorancia",
      "nuestra certeza e ignorancia",
      "nuestra pereza e omnisciencia"
    ],
    "correcta": 0,
    "explicacion": "Tema 4 Diapositiva 9."
  },
  {
    "enunciado": "El principio de máxima utilidad esperada indica que el agente es racional si elige la acción que...",
    "opciones": [
      "produce la utilidad esperada más baja, promediada sobre todos los resultados posibles",
      "produce la utilidad esperada más alta, sin promediar sobre todos los resultados posibles",
      "produce la utilidad esperada más alta, promediada sobre todos los valores legales",
      "produce la utilidad esperada más alta, promediada sobre todos los resultados posibles"
    ],
    "correcta": 3,
    "explicacion": "Tema 4 Diapositiva 11."
  },
  {
    "enunciado": "Para tomar decisiones bajo incertidumbre, el agente debe tener preferencias entre...",
    "opciones": [
      "las diferentes precondiciones posibles de los diversos planes",
      "las diferentes consecuencias posibles de los diversos planes",
      "las diferentes consecuencias posibles de los diversos dominios"
    ],
    "correcta": 1,
    "explicacion": "Tema 4 Diapositiva 11."
  },
  {
    "enunciado": "En el mundo 4×3 para un robot, la solución no es una secuencia fija de acciones sino...",
    "opciones": [
      "una secuencia que asigna una acción a cada estado",
      "una política que asigna una acción a un único estado",
      "una política que asigna una acción a cada estado",
      "una política que asigna una restricción a cada estado"
    ],
    "correcta": 2,
    "explicacion": "Tema 4 Diapositiva 14."
  },
  {
    "enunciado": "Un Proceso de Decisión de Markov es un problema de decisión secuencial para un entorno...",
    "opciones": [
      "completamente observable, con modelo de transición de Markov y recompensas aditivas",
      "parcialmente observable, con modelo de transición de Markov y recompensas aditivas",
      "completamente observable, con modelo de transición de Markov y recompensas nulas"
    ],
    "correcta": 0,
    "explicacion": "Tema 4 Diapositiva 15."
  },
  {
    "enunciado": "En un PDM, P(s'|a,s) representa...",
    "opciones": [
      "la utilidad de alcanzar s' si se ejecuta a en s",
      "la probabilidad de evitar s' si se ejecuta a en s",
      "la probabilidad de alcanzar s' si se ejecuta s en a",
      "la probabilidad de alcanzar s' si se ejecuta a en s"
    ],
    "correcta": 3,
    "explicacion": "Tema 4 Diapositiva 15."
  },
  {
    "enunciado": "La solución de un PDM se denomina...",
    "opciones": [
      "precondición",
      "política",
      "amenaza"
    ],
    "correcta": 1,
    "explicacion": "Tema 4 Diapositiva 18."
  },
  {
    "enunciado": "Una política en un PDM consiste en...",
    "opciones": [
      "asignar a cada acción alcanzable una acción",
      "asignar a cada estado alcanzable una recompensa",
      "asignar a cada estado alcanzable una acción",
      "eliminar de cada estado alcanzable una acción"
    ],
    "correcta": 2,
    "explicacion": "Tema 4 Diapositiva 18."
  },
  {
    "enunciado": "En horizonte finito existe un tiempo prefijado N tal que después de él...",
    "opciones": [
      "no importa nada",
      "no importa todo",
      "sí importa algo"
    ],
    "correcta": 0,
    "explicacion": "Tema 4 Diapositiva 20."
  },
  {
    "enunciado": "En horizonte infinito, el tema se centra en...",
    "opciones": [
      "preferencias no estacionarias",
      "restricciones estacionarias",
      "utilidades estacionarias",
      "preferencias estacionarias"
    ],
    "correcta": 3,
    "explicacion": "Tema 4 Diapositiva 21."
  },
  {
    "enunciado": "Si se usan recompensas con descuento, la utilidad de una secuencia infinita es...",
    "opciones": [
      "infinita",
      "finita",
      "nula"
    ],
    "correcta": 1,
    "explicacion": "Tema 4 Diapositiva 22."
  },
  {
    "enunciado": "La utilidad esperada de una política π se define como...",
    "opciones": [
      "la suma exacta de recompensas con descuento sobre las posibles secuencias de estados al ejecutar π",
      "la suma esperada de recompensas sin descuento sobre las posibles secuencias de estados al ejecutar π",
      "la suma esperada de recompensas con descuento sobre las posibles secuencias de estados al ejecutar π",
      "la suma esperada de recompensas con descuento sobre las posibles secuencias de estados al ignorar π"
    ],
    "correcta": 2,
    "explicacion": "Tema 4 Diapositiva 23."
  },
  {
    "enunciado": "La idea básica para calcular la política óptima consiste en...",
    "opciones": [
      "calcular la utilidad de cada estado y usarla para seleccionar la acción óptima",
      "ignorar la utilidad de cada estado y usarla para seleccionar la acción óptima",
      "calcular la restricción de cada estado y usarla para seleccionar la acción óptima"
    ],
    "correcta": 0,
    "explicacion": "Tema 4 Diapositiva 24."
  },
  {
    "enunciado": "La utilidad de un estado U(s) es...",
    "opciones": [
      "la utilidad observada de las secuencias de estados que le pueden seguir",
      "la utilidad esperada de las secuencias de estados que le han precedido",
      "la utilidad esperada de las listas de objetivos que le pueden seguir",
      "la utilidad esperada de las secuencias de estados que le pueden seguir"
    ],
    "correcta": 3,
    "explicacion": "Tema 4 Diapositiva 24."
  },
  {
    "enunciado": "La ecuación de Bellman expresa...",
    "opciones": [
      "la relación inversa entre la utilidad de un estado y la de sus vecinos",
      "la relación directa entre la utilidad de un estado y la de sus vecinos",
      "la relación directa entre la restricción de un estado y la de sus vecinos"
    ],
    "correcta": 1,
    "explicacion": "Tema 4 Diapositiva 27."
  },
  {
    "enunciado": "En iteración de valores se empieza con...",
    "opciones": [
      "una asignación óptima de utilidades a los estados",
      "una asignación arbitraria de restricciones a los estados",
      "una asignación arbitraria de utilidades a los estados",
      "una asignación arbitraria de utilidades a los operadores"
    ],
    "correcta": 2,
    "explicacion": "Tema 4 Diapositiva 29."
  },
  {
    "enunciado": "Si se aplica indefinidamente la actualización de Bellman, se garantiza llegar a...",
    "opciones": [
      "un equilibrio cuyos valores son solución de Bellman y cuya política asociada es óptima",
      "un desequilibrio cuyos valores son solución de Bellman y cuya política asociada es óptima",
      "un equilibrio cuyos valores son solución de Bellman y cuya política asociada es aleatoria"
    ],
    "correcta": 0,
    "explicacion": "Tema 4 Diapositiva 30."
  },
  {
    "enunciado": "La iteración de políticas alterna...",
    "opciones": [
      "eliminación de la política y mejora de la política",
      "evaluación de la política y empeoramiento de la política",
      "evaluación de la heurística y mejora de la política",
      "evaluación de la política y mejora de la política"
    ],
    "correcta": 3,
    "explicacion": "Tema 4 Diapositiva 32."
  },
  {
    "enunciado": "En PDM parcialmente observables, cuando el estado es parcialmente observable el agente...",
    "opciones": [
      "conoce necesariamente en qué estado se encuentra",
      "no conoce necesariamente en qué estado se encuentra",
      "no conoce necesariamente en qué objetivo se encuentra",
      "no conoce necesariamente en qué estado se encontró"
    ],
    "correcta": 1,
    "explicacion": "Tema 4 Diapositiva 36."
  },
  {
    "enunciado": "En aprendizaje por refuerzo pasivo, según lo que se ha visto en teoría,...",
    "opciones": [
      "π es variable y se aprende U",
      "π está fija y se ignora U",
      "π está fija y se aprende U",
      "P está fija y se aprende U"
    ],
    "correcta": 2,
    "explicacion": "Tema 4 Diapositiva 37."
  },
  {
    "enunciado": "El aprendizaje-Q es un método libre de modelo porque el agente no necesita un modelo de P...",
    "opciones": [
      "para el aprendizaje, pero no para la selección de acciones",
      "no para el aprendizaje, pero sí para la selección de acciones",
      "ni para el aprendizaje ni para la selección de estados",
      "ni para el aprendizaje ni para la selección de acciones"
    ],
    "correcta": 3,
    "explicacion": "Tema 4 Diapositiva 45."
  }
];

const quiz = document.getElementById("quiz");
const respuestasUsuario = Array(preguntas.length).fill(null);
let ordenPreguntas = preguntas.map((_, i) => i);
let ordenOpciones = preguntas.map(pregunta => mezclar(pregunta.opciones.map((_, i) => i)));
let simulacroActivo = false;

const barra = document.createElement("div");
barra.className = "barra-controles";
const botonAleatorio = document.createElement("button");
botonAleatorio.textContent = "Mostrar en orden aleatorio";
const botonSimulacro = document.createElement("button");
botonSimulacro.textContent = "Simulacro de Examen";
const botonIntroducir = document.createElement("button");
botonIntroducir.textContent = "Introducir nº de preguntas";
const botonVolver = document.createElement("button");
botonVolver.textContent = "Volver";
botonVolver.style.display = "none";
const contador = document.createElement("p");
contador.className = "contador";
quiz.before(barra);
barra.appendChild(botonAleatorio);
barra.appendChild(botonSimulacro);
barra.appendChild(botonIntroducir);
barra.appendChild(botonVolver);
barra.appendChild(contador);

const botonTerminar = document.createElement("button");
botonTerminar.textContent = "He terminado";
botonTerminar.className = "boton-final";
const botonReiniciar = document.createElement("button");
botonReiniciar.textContent = "Borrar respuestas y empezar de nuevo";
botonReiniciar.className = "boton-final";
const resultadoFinal = document.createElement("div");
resultadoFinal.className = "explicacion resultado-final";
resultadoFinal.style.display = "none";

function mezclar(array) {
  const copia = [...array];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

function mezclarOpciones(indices = null) {
  const conjunto = indices ? new Set(indices) : null;
  preguntas.forEach((pregunta, i) => {
    if (!conjunto || conjunto.has(i)) {
      ordenOpciones[i] = mezclar(pregunta.opciones.map((_, indiceOpcion) => indiceOpcion));
    }
  });
}

function limpiarRespuestas(indices = null) {
  const conjunto = indices ? new Set(indices) : null;
  for (let i = 0; i < respuestasUsuario.length; i++) {
    if (!conjunto || conjunto.has(i)) respuestasUsuario[i] = null;
  }
  resultadoFinal.style.display = "none";
}

function actualizarContador() {
  let acertadas = 0;
  let respondidas = 0;
  const visibles = new Set(ordenPreguntas);
  preguntas.forEach((pregunta, i) => {
    if (!visibles.has(i)) return;
    if (respuestasUsuario[i] !== null) {
      respondidas++;
      if (respuestasUsuario[i] === pregunta.correcta) acertadas++;
    }
  });
  contador.textContent = `Preguntas: ${ordenPreguntas.length} / Respondidas: ${respondidas} / Aciertos: ${acertadas}`;
}

function mostrarResultados() {
  let acertadas = 0, falladas = 0, respondidas = 0;
  let puntuacion = 0;
  const visibles = new Set(ordenPreguntas);
  preguntas.forEach((pregunta, i) => {
    if (!visibles.has(i)) return;
    if (respuestasUsuario[i] !== null) {
      respondidas++;
      if (respuestasUsuario[i] === pregunta.correcta) {
        acertadas++;
        puntuacion += 1;
      } else {
        falladas++;
        puntuacion -= 1 / (pregunta.opciones.length - 1);
      }
    }
  });
  const total = ordenPreguntas.length;
  const notaFinal = total ? Math.max(0, 10 * (puntuacion / total)) : 0;
  resultadoFinal.innerHTML = `<strong>Resultados:</strong><br>
    Preguntas visibles: ${total}<br>
    Respondidas: ${respondidas}<br>
    Aciertos: ${acertadas}<br>
    Fallos: ${falladas}<br>
    En blanco: ${total - respondidas}<br>
    Nota final: ${notaFinal.toFixed(2)} / 10 (mínimo 0).`;
  resultadoFinal.style.display = "block";
}

function renderQuiz() {
  quiz.innerHTML = "";
  ordenPreguntas.forEach((indiceReal, posicion) => {
    const pregunta = preguntas[indiceReal];
    const contenedor = document.createElement("section");
    contenedor.className = "pregunta";
    const enunciado = document.createElement("h2");
    enunciado.className = "enunciado";
    enunciado.textContent = `${posicion + 1}. ${pregunta.enunciado}`;
    contenedor.appendChild(enunciado);

    const opcionesDiv = document.createElement("div");
    opcionesDiv.className = "opciones";
    const explicacion = document.createElement("div");
    explicacion.className = "explicacion";

    ordenOpciones[indiceReal].forEach((indiceOpcion) => {
      const textoOpcion = pregunta.opciones[indiceOpcion];
      const boton = document.createElement("button");
      boton.className = "opcion";
      boton.textContent = textoOpcion;
      const respuestaGuardada = respuestasUsuario[indiceReal];
      if (respuestaGuardada !== null) {
        boton.disabled = true;
        if (indiceOpcion === pregunta.correcta) boton.classList.add("correcta");
        if (indiceOpcion === respuestaGuardada && respuestaGuardada !== pregunta.correcta) boton.classList.add("incorrecta");
        explicacion.innerHTML = `<strong>Explicación:</strong> ${pregunta.explicacion}`;
        explicacion.style.display = "block";
      }
      boton.addEventListener("click", () => {
        if (respuestasUsuario[indiceReal] !== null) return;
        respuestasUsuario[indiceReal] = indiceOpcion;
        renderQuiz();
        actualizarContador();
        if (resultadoFinal.style.display === "block") mostrarResultados();
      });
      opcionesDiv.appendChild(boton);
    });

    contenedor.appendChild(opcionesDiv);
    contenedor.appendChild(explicacion);
    quiz.appendChild(contenedor);
  });
  quiz.appendChild(botonTerminar);
  quiz.appendChild(resultadoFinal);
  quiz.appendChild(botonReiniciar);
  actualizarContador();
}

function activarModo(indices) {
  ordenPreguntas = indices;
  simulacroActivo = true;
  botonSimulacro.style.display = "none";
  botonIntroducir.style.display = "none";
  botonVolver.style.display = "inline-block";
  limpiarRespuestas(indices);
  mezclarOpciones(indices);
  renderQuiz();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

botonAleatorio.addEventListener("click", () => {
  ordenPreguntas = mezclar(ordenPreguntas);
  mezclarOpciones(ordenPreguntas);
  renderQuiz();
});

botonSimulacro.addEventListener("click", () => {
  activarModo(mezclar(preguntas.map((_, i) => i)).slice(0, 20));
});

botonIntroducir.addEventListener("click", () => {
  const valor = prompt(`¿Cuántas preguntas quieres practicar? Introduce un número entre 1 y ${preguntas.length}.`);
  if (valor === null) return;
  const n = Number.parseInt(valor, 10);
  if (!Number.isInteger(n) || n < 1 || n > preguntas.length) {
    alert(`Introduce un número válido entre 1 y ${preguntas.length}.`);
    return;
  }
  activarModo(mezclar(preguntas.map((_, i) => i)).slice(0, n));
});

botonVolver.addEventListener("click", () => {
  ordenPreguntas = preguntas.map((_, i) => i);
  simulacroActivo = false;
  botonVolver.style.display = "none";
  botonSimulacro.style.display = "inline-block";
  botonIntroducir.style.display = "inline-block";
  resultadoFinal.style.display = "none";
  mezclarOpciones();
  renderQuiz();
});

botonTerminar.addEventListener("click", mostrarResultados);

botonReiniciar.addEventListener("click", () => {
  limpiarRespuestas();
  ordenPreguntas = preguntas.map((_, i) => i);
  simulacroActivo = false;
  botonVolver.style.display = "none";
  botonSimulacro.style.display = "inline-block";
  botonIntroducir.style.display = "inline-block";
  mezclarOpciones();
  renderQuiz();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

renderQuiz();
