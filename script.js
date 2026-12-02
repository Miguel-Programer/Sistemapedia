// Diccionario de 100 conceptos
const words = [
    {
        "term": "Algoritmo",
        "definition": "Pasos ordenados que seguimos para resolver un problema.",
        "category": "Programación"
    },
    {
        "term": "Variable",
        "definition": "Nombre que usamos para guardar un dato que puede cambiar.",
        "category": "Programación"
    },
    {
        "term": "Constante",
        "definition": "Dato cuyo valor no cambia durante la ejecución.",
        "category": "Programación"
    },
    {
        "term": "Función",
        "definition": "Bloque de código que realiza una tarea específica.",
        "category": "Programación"
    },
    {
        "term": "Bucle",
        "definition": "Instrucción que permite repetir una tarea.",
        "category": "Programación"
    },
    {
        "term": "Condicional",
        "definition": "Instrucción que permite tomar decisiones según una condición.",
        "category": "Programación"
    },
    {
        "term": "Código fuente",
        "definition": "Instrucciones escritas por una persona para crear un programa.",
        "category": "Programación"
    },
    {
        "term": "Compilador",
        "definition": "Programa que traduce código a otro lenguaje para poder ejecutarlo.",
        "category": "Programación"
    },
    {
        "term": "Intérprete",
        "definition": "Programa que ejecuta instrucciones de otro lenguaje.",
        "category": "Programación"
    },
    {
        "term": "Clase",
        "definition": "Modelo que define las características y acciones de los objetos.",
        "category": "Programación"
    },
    {
        "term": "Objeto",
        "definition": "Elemento creado a partir de una clase.",
        "category": "Programación"
    },
    {
        "term": "Herencia",
        "definition": "Forma de reutilizar características de una clase en otra.",
        "category": "Programación"
    },
    {
        "term": "Depuración",
        "definition": "Proceso de encontrar y corregir errores en un programa.",
        "category": "Programación"
    },
    {
        "term": "Sintaxis",
        "definition": "Reglas que debemos seguir al escribir código.",
        "category": "Programación"
    },
    {
        "term": "Arreglo",
        "definition": "Conjunto ordenado de datos al que podemos acceder por su posición.",
        "category": "Programación"
    },
    {
        "term": "Procesador",
        "definition": "Componente que ejecuta instrucciones y realiza cálculos.",
        "category": "Hardware"
    },
    {
        "term": "Memoria RAM",
        "definition": "Memoria temporal que guarda datos de los programas en uso.",
        "category": "Hardware"
    },
    {
        "term": "Disco duro",
        "definition": "Dispositivo que almacena archivos mediante tecnología magnética.",
        "category": "Hardware"
    },
    {
        "term": "SSD",
        "definition": "Dispositivo que guarda información sin piezas móviles.",
        "category": "Hardware"
    },
    {
        "term": "Placa base",
        "definition": "Tarjeta que conecta los componentes principales del computador.",
        "category": "Hardware"
    },
    {
        "term": "Tarjeta gráfica",
        "definition": "Componente que procesa imágenes y gráficos.",
        "category": "Hardware"
    },
    {
        "term": "Fuente de poder",
        "definition": "Componente que suministra energía eléctrica al computador.",
        "category": "Hardware"
    },
    {
        "term": "Periférico",
        "definition": "Dispositivo que se conecta al computador para ampliar sus funciones.",
        "category": "Hardware"
    },
    {
        "term": "Puerto USB",
        "definition": "Conexión que permite transferir datos y alimentar dispositivos.",
        "category": "Hardware"
    },
    {
        "term": "Hardware",
        "definition": "Conjunto de partes físicas de un dispositivo.",
        "category": "Hardware"
    },
    {
        "term": "Software",
        "definition": "Conjunto de programas e instrucciones de un dispositivo.",
        "category": "Software"
    },
    {
        "term": "Aplicación",
        "definition": "Programa creado para realizar una tarea determinada.",
        "category": "Software"
    },
    {
        "term": "Navegador",
        "definition": "Programa que permite acceder a páginas web.",
        "category": "Software"
    },
    {
        "term": "Controlador",
        "definition": "Programa que permite al sistema comunicarse con un componente.",
        "category": "Software"
    },
    {
        "term": "Firmware",
        "definition": "Programa integrado en un dispositivo que controla su funcionamiento básico.",
        "category": "Software"
    },
    {
        "term": "Licencia",
        "definition": "Permiso que establece cómo podemos utilizar un programa.",
        "category": "Software"
    },
    {
        "term": "Código abierto",
        "definition": "Software cuyo código se puede consultar y modificar según su licencia.",
        "category": "Software"
    },
    {
        "term": "Actualización",
        "definition": "Cambio que incorpora mejoras o correcciones a un programa.",
        "category": "Software"
    },
    {
        "term": "Interfaz",
        "definition": "Medio por el cual interactuamos con un sistema.",
        "category": "Software"
    },
    {
        "term": "Plugin",
        "definition": "Complemento que añade funciones a un programa.",
        "category": "Software"
    },
    {
        "term": "Base de datos",
        "definition": "Conjunto de información almacenada de manera organizada.",
        "category": "Bases de datos"
    },
    {
        "term": "Tabla",
        "definition": "Estructura que organiza datos en filas y columnas.",
        "category": "Bases de datos"
    },
    {
        "term": "Registro",
        "definition": "Conjunto de datos de un elemento dentro de una tabla.",
        "category": "Bases de datos"
    },
    {
        "term": "Campo",
        "definition": "Espacio destinado a un tipo de información.",
        "category": "Bases de datos"
    },
    {
        "term": "Clave primaria",
        "definition": "Dato que identifica de forma única un registro.",
        "category": "Bases de datos"
    },
    {
        "term": "Clave foránea",
        "definition": "Campo que permite relacionar registros de distintas tablas.",
        "category": "Bases de datos"
    },
    {
        "term": "SQL",
        "definition": "Lenguaje utilizado para consultar y gestionar bases de datos relacionales.",
        "category": "Bases de datos"
    },
    {
        "term": "Consulta",
        "definition": "Solicitud que hacemos para obtener o manipular información.",
        "category": "Bases de datos"
    },
    {
        "term": "Índice",
        "definition": "Estructura que facilita encontrar datos con mayor rapidez.",
        "category": "Bases de datos"
    },
    {
        "term": "Normalización",
        "definition": "Forma de organizar datos para reducir repeticiones y errores.",
        "category": "Bases de datos"
    },
    {
        "term": "Red",
        "definition": "Conjunto de dispositivos conectados para compartir información.",
        "category": "Redes"
    },
    {
        "term": "Internet",
        "definition": "Red mundial que conecta numerosas redes y dispositivos.",
        "category": "Redes"
    },
    {
        "term": "Dirección IP",
        "definition": "Número que identifica una conexión o dispositivo dentro de una red.",
        "category": "Redes"
    },
    {
        "term": "Router",
        "definition": "Equipo que dirige información entre diferentes redes.",
        "category": "Redes"
    },
    {
        "term": "Servidor",
        "definition": "Equipo o programa que ofrece servicios a otros dispositivos.",
        "category": "Redes"
    },
    {
        "term": "Cliente",
        "definition": "Equipo o programa que solicita servicios a un servidor.",
        "category": "Redes"
    },
    {
        "term": "DNS",
        "definition": "Sistema que traduce nombres de dominio en direcciones IP.",
        "category": "Redes"
    },
    {
        "term": "Protocolo",
        "definition": "Conjunto de reglas para que los dispositivos se comuniquen.",
        "category": "Redes"
    },
    {
        "term": "Ancho de banda",
        "definition": "Capacidad de una conexión para transmitir datos.",
        "category": "Redes"
    },
    {
        "term": "Latencia",
        "definition": "Tiempo que tarda la información en viajar entre dos puntos.",
        "category": "Redes"
    },
    {
        "term": "Contraseña",
        "definition": "Combinación de caracteres que ayuda a proteger el acceso a una cuenta.",
        "category": "Seguridad informática"
    },
    {
        "term": "Cifrado",
        "definition": "Proceso que transforma información para que solo personas autorizadas puedan leerla.",
        "category": "Seguridad informática"
    },
    {
        "term": "Firewall",
        "definition": "Herramienta que controla el tráfico de una red según reglas de seguridad.",
        "category": "Seguridad informática"
    },
    {
        "term": "Malware",
        "definition": "Programa creado para causar daños o realizar acciones no autorizadas.",
        "category": "Seguridad informática"
    },
    {
        "term": "Virus",
        "definition": "Programa dañino que se propaga al infectar archivos u otros programas.",
        "category": "Seguridad informática"
    },
    {
        "term": "Phishing",
        "definition": "Engaño que busca obtener información personal haciéndose pasar por alguien confiable.",
        "category": "Seguridad informática"
    },
    {
        "term": "Autenticación",
        "definition": "Proceso que permite comprobar la identidad de un usuario.",
        "category": "Seguridad informática"
    },
    {
        "term": "Autorización",
        "definition": "Proceso que determina a qué recursos puede acceder un usuario.",
        "category": "Seguridad informática"
    },
    {
        "term": "Copia de seguridad",
        "definition": "Duplicado de información que permite recuperarla si se pierde.",
        "category": "Seguridad informática"
    },
    {
        "term": "Vulnerabilidad",
        "definition": "Debilidad de un sistema que puede ser aprovechada para causar daños.",
        "category": "Seguridad informática"
    },
    {
        "term": "Requerimiento",
        "definition": "Necesidad o condición que debe cumplir un sistema.",
        "category": "Ingeniería de software"
    },
    {
        "term": "Caso de uso",
        "definition": "Descripción de cómo una persona interactúa con un sistema para lograr un objetivo.",
        "category": "Ingeniería de software"
    },
    {
        "term": "Prototipo",
        "definition": "Versión preliminar que permite mostrar y evaluar una idea.",
        "category": "Ingeniería de software"
    },
    {
        "term": "Metodología",
        "definition": "Forma organizada de llevar a cabo un proyecto.",
        "category": "Ingeniería de software"
    },
    {
        "term": "Scrum",
        "definition": "Marco de trabajo que organiza proyectos en periodos cortos de trabajo.",
        "category": "Ingeniería de software"
    },
    {
        "term": "Kanban",
        "definition": "Método visual que ayuda a organizar y controlar el avance de las tareas.",
        "category": "Ingeniería de software"
    },
    {
        "term": "UML",
        "definition": "Lenguaje gráfico que permite representar diferentes aspectos de un sistema.",
        "category": "Ingeniería de software"
    },
    {
        "term": "Diagrama",
        "definition": "Representación visual de elementos y sus relaciones.",
        "category": "Ingeniería de software"
    },
    {
        "term": "Arquitectura de software",
        "definition": "Forma en que se organizan y relacionan las partes de un sistema.",
        "category": "Ingeniería de software"
    },
    {
        "term": "Prueba de software",
        "definition": "Actividad que permite comprobar el funcionamiento de un programa.",
        "category": "Ingeniería de software"
    },
    {
        "term": "Validación",
        "definition": "Comprobación de que un sistema responde a las necesidades del usuario.",
        "category": "Ingeniería de software"
    },
    {
        "term": "Verificación",
        "definition": "Comprobación de que un producto cumple las especificaciones establecidas.",
        "category": "Ingeniería de software"
    },
    {
        "term": "Mantenimiento",
        "definition": "Proceso de corregir, adaptar y mejorar un sistema existente.",
        "category": "Ingeniería de software"
    },
    {
        "term": "Repositorio",
        "definition": "Lugar donde se almacenan y organizan archivos de un proyecto.",
        "category": "Ingeniería de software"
    },
    {
        "term": "Control de versiones",
        "definition": "Sistema que registra los cambios realizados en los archivos de un proyecto.",
        "category": "Ingeniería de software"
    },
    {
        "term": "Sistema operativo",
        "definition": "Software que administra los recursos del dispositivo y permite usar programas.",
        "category": "Sistemas operativos"
    },
    {
        "term": "Proceso",
        "definition": "Programa que se encuentra en ejecución.",
        "category": "Sistemas operativos"
    },
    {
        "term": "Hilo",
        "definition": "Unidad de ejecución que forma parte de un proceso.",
        "category": "Sistemas operativos"
    },
    {
        "term": "Kernel",
        "definition": "Parte central del sistema operativo que administra recursos esenciales.",
        "category": "Sistemas operativos"
    },
    {
        "term": "Archivo",
        "definition": "Conjunto de información guardado con un nombre.",
        "category": "Sistemas operativos"
    },
    {
        "term": "Directorio",
        "definition": "Espacio que permite organizar archivos y otras carpetas.",
        "category": "Sistemas operativos"
    },
    {
        "term": "Terminal",
        "definition": "Herramienta que permite controlar el sistema mediante comandos.",
        "category": "Sistemas operativos"
    },
    {
        "term": "Comando",
        "definition": "Instrucción que damos a un sistema para realizar una acción.",
        "category": "Sistemas operativos"
    },
    {
        "term": "Multitarea",
        "definition": "Capacidad de gestionar varias tareas durante un mismo periodo.",
        "category": "Sistemas operativos"
    },
    {
        "term": "Arranque",
        "definition": "Proceso mediante el cual un dispositivo inicia su sistema operativo.",
        "category": "Sistemas operativos"
    },
    {
        "term": "Inteligencia artificial",
        "definition": "Tecnología que permite realizar tareas asociadas con capacidades humanas.",
        "category": "Inteligencia artificial"
    },
    {
        "term": "Aprendizaje automático",
        "definition": "Método que permite a un sistema aprender patrones a partir de datos.",
        "category": "Inteligencia artificial"
    },
    {
        "term": "Red neuronal",
        "definition": "Modelo formado por unidades conectadas que procesan información.",
        "category": "Inteligencia artificial"
    },
    {
        "term": "Modelo",
        "definition": "Representación que un sistema utiliza para producir resultados a partir de datos.",
        "category": "Inteligencia artificial"
    },
    {
        "term": "Entrenamiento",
        "definition": "Proceso mediante el cual un modelo ajusta su funcionamiento usando datos.",
        "category": "Inteligencia artificial"
    },
    {
        "term": "Chatbot",
        "definition": "Programa diseñado para mantener conversaciones con personas.",
        "category": "Inteligencia artificial"
    },
    {
        "term": "Prompt",
        "definition": "Instrucción o pregunta que damos a una inteligencia artificial.",
        "category": "Inteligencia artificial"
    },
    {
        "term": "Automatización",
        "definition": "Uso de tecnología para realizar tareas con menor intervención humana.",
        "category": "Inteligencia artificial"
    },
    {
        "term": "Visión artificial",
        "definition": "Tecnología que permite a un sistema interpretar imágenes y videos.",
        "category": "Inteligencia artificial"
    },
    {
        "term": "Procesamiento del lenguaje natural",
        "definition": "Tecnología que permite a los computadores analizar y generar lenguaje humano.",
        "category": "Inteligencia artificial"
    }
];

// Funciones auxiliares
const $ = id => document.getElementById(id);
const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

// Orden alfabético y estado del filtro
words.sort((a, b) => a.term.localeCompare(b.term, 'es'));
let letter = '';

// Cargar las categorías
for (const c of [...new Set(words.map(w => w.category))].sort())
    $('category').add(new Option(c, c));

// Crear el índice alfabético
for (const l of [
    '', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K',
    'L', 'M', 'N', 'Ñ', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V',
    'W', 'X', 'Y', 'Z'
]) {
    const b = document.createElement('button');
    b.textContent = l || 'Todas';
    b.dataset.letter = l;

    b.onclick = () => {
        letter = l;
        render();
    };

    $('letters').append(b);
}

// Mostrar los conceptos según la búsqueda y los filtros
function render(openTerm) {
    const q = norm($('search').value.trim());
    const list = words.filter(w =>
        (!letter || norm(w.term).startsWith(norm(letter))) &&
        (!$('category').value || w.category === $('category').value) &&
        norm(w.term + ' ' + w.definition).includes(q)
    );

    $('count').textContent = `${list.length} de ${words.length} conceptos · Selecciona una palabra para ver su significado.`;
    $('grid').replaceChildren();

    // Actualizar el estado de los botones del índice
    for (const b of $('letters').children) {
        b.classList.toggle('active', b.dataset.letter === letter);
        b.setAttribute('aria-pressed', b.dataset.letter === letter);
    }

    // Crear las tarjetas desplegables de los conceptos
    for (const w of list) {
        const d = document.createElement('details'),
              s = document.createElement('summary'),
              c = document.createElement('div'),
              p = document.createElement('p');

        s.textContent = w.term;
        c.className = 'category';
        c.textContent = w.category;
        p.className = 'definition';
        p.textContent = w.definition;

        d.append(c, s, p);
        d.insertBefore(s, c);
        d.open = w.term === openTerm;
        $('grid').append(d);

        if (d.open)
            requestAnimationFrame(() => d.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            }));
    }

    // Mensaje cuando no hay resultados
    if (!list.length)
        $('grid').textContent = 'No se encontraron palabras. Prueba otra búsqueda o filtro.';
}

// Eventos del buscador, filtro y palabra aleatoria
$('search').oninput = () => render();
$('category').onchange = () => render();

$('random').onclick = () => {
    $('search').value = '';
    $('category').value = '';
    letter = '';
    render(words[Math.floor(Math.random() * words.length)].term);
};

// Cambiar y guardar el tema visual
function theme(t) {
    document.documentElement.dataset.theme = t;
    $('theme').textContent = t === 'dark' ? '☀ Modo claro' : '☾ Modo oscuro';

    try {
        localStorage.setItem('sistemapedia-theme', t);
    } catch {}
}

// Recuperar el tema guardado
let saved;
try {
    saved = localStorage.getItem('sistemapedia-theme');
} catch {}

theme(saved || 'light');
$('theme').onclick = () => theme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');

// Mostrar el diccionario al cargar la página
render();
