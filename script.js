// Constantes globales <------------ 
const IMPUESTO_IGV = 0.18;
const TARIFA_URGENCIA = 50;

// Variables globales <------------ 
let usuarioActivo = null;
let configuracion = { tema: 'claro', idioma: 'es' };

// =========================================================================
// MÓDULO NAVEGACIÓN RESPONSIVA
// =========================================================================

function inicializarNavegacionResponsiva() {
    const menuToggle = document.getElementById('menu-toggle');
    const menuButton = document.querySelector('.menu-button');
    const nav = document.querySelector('nav');
    
    if (menuToggle && menuButton && nav) {
        // Toggle del menú hamburguesa
        menuButton.addEventListener('click', function(e) {
            e.stopPropagation();
            menuToggle.checked = !menuToggle.checked;
            actualizarEstadoMenu();
        });
        
        // Cerrar menú al hacer click fuera
        document.addEventListener('click', function(e) {
            if (!nav.contains(e.target) && !menuButton.contains(e.target)) {
                menuToggle.checked = false;
                actualizarEstadoMenu();
            }
        });
        
        // Cerrar menú al seleccionar opción (en móviles)
        nav.addEventListener('click', function(e) {
            if (window.innerWidth < 768 && e.target.tagName === 'A') {
                menuToggle.checked = false;
                actualizarEstadoMenu();
            }
        });
        
        function actualizarEstadoMenu() {
            if (menuToggle.checked) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        }
        
        // Manejar redimensionado de ventana
        window.addEventListener('resize', function() {
            if (window.innerWidth >= 768) {
                menuToggle.checked = false;
                document.body.style.overflow = '';
                actualizarEstadoMenu();
            }
        });
    }
    
    // Inicializar dropdowns
    inicializarDropdowns();
}

function inicializarDropdowns() {
    const dropdowns = document.querySelectorAll('.dropdown');
    
    dropdowns.forEach(dropdown => {
        const btn = dropdown.querySelector('.dropdown-btn');
        const content = dropdown.querySelector('.dropdown-content');
        
        if (btn && content) {
            btn.addEventListener('click', function(e) {
                e.stopPropagation();
                
                // Cerrar otros dropdowns abiertos
                dropdowns.forEach(other => {
                    if (other !== dropdown) {
                        other.querySelector('.dropdown-content').classList.remove('active');
                    }
                });
                
                // Toggle este dropdown
                content.classList.toggle('active');
            });
        }
    });
    
    // Cerrar dropdowns al hacer click fuera
    document.addEventListener('click', function() {
        dropdowns.forEach(dropdown => {
            const content = dropdown.querySelector('.dropdown-content');
            if (content) content.classList.remove('active');
        });
    });
    
    // Cerrar dropdowns en móviles al seleccionar
    if (window.innerWidth < 768) {
        document.querySelectorAll('.dropdown-content a').forEach(link => {
            link.addEventListener('click', function() {
                this.closest('.dropdown-content').classList.remove('active');
            });
        });
    }
}

// =========================================================================
// FUNCIONES DE UTILIDAD 
// =========================================================================

function capitalizar(texto) {
    return texto ? texto.charAt(0).toUpperCase() + texto.slice(1) : '';
}

function toggleElemento(id, mostrar) {
    const elemento = document.getElementById(id);
    if (elemento) elemento.classList.toggle('hidden', !mostrar);
}

function validarDNI(dni) {
    return /^\d{8}$/.test(dni);
}

function formatoMoneda(monto) {
    return `S/ ${monto.toFixed(2)}`;
}

// =========================================================================
// INICIALIZACIÓN PRINCIPAL
// =========================================================================

function inicializarAplicacion() {
    const pagina = window.location.pathname.split('/').pop();
    console.log('📄 Página actual:', pagina);
    
    // Configuración común para todas las páginas
    configurarNavegacion();
    configurarFormulariosBasicos();
    
    // Inicialización por página
    switch(pagina) {
        case 'calculadora.html': 
            inicializarCalculadora(); 
            break;
        case 'turnos.html': 
            inicializarTurnos(); 
            break;
        case 'denuncias.html': 
            inicializarDenuncias(); 
            break;
        case 'mapa.html': 
            inicializarMapa(); 
            break;
        case 'estadisticas-avanzadas.html': 
            inicializarEstadisticas();  // ¡ESTA LÍNEA DEBE ESTAR!
            break;
        default:
            console.log('Página sin inicialización específica');
    }
}
function configurarNavegacion() {
    // Navegación responsiva básica
    const nav = document.querySelector('nav');
    if (nav && window.innerWidth < 768) {
        nav.style.flexDirection = 'column';
    }
}

function configurarFormulariosBasicos() {
    // Validación básica para todos los formularios
    document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', function(e) {
            const invalidos = Array.from(this.querySelectorAll('[required]'))
                .filter(input => !input.value.trim());
            
            if (invalidos.length > 0) {
                e.preventDefault();
                alert('Complete los campos requeridos');
                invalidos[0].focus();
            }
        });
    });
}

// =========================================================================
// MÓDULO CALCULADORA 
// =========================================================================

// Datos de la calculadora
// ARREGLO BIDIMENSIONAL
const matrizTramites = [
    // Migraciones
    ["migraciones", "Pasaporte", 120, 10],
    ["migraciones", "Carné Extranjería", 80, 15],
    ["migraciones", "Prórroga de permanencia", 60, 5],
    ["migraciones", "Certificado de residencia", 25, 3],
    
    // Colegios Profesionales
    ["colegio", "Afiliación", 150, 3],
    ["colegio", "Colegiatura Anual", 300, 1],
    ["colegio", "Certificado de habilitación", 50, 2],
    ["colegio", "Constancia de conducta", 30, 2],
    
    // Municipalidades
    ["municipalidad", "Licencia de Funcionamiento", 200, 20],
    ["municipalidad", "Permiso de Construcción", 350, 30],
    ["municipalidad", "Reclamo de servicios", 0, 5],
    ["municipalidad", "Certificado de posesión", 40, 7],
    
    // Comisarías
    ["comisaria", "Antecedentes Penales", 15, 3],
    ["comisaria", "Denuncia virtual", 0, 1],
    ["comisaria", "Certificado policial", 20, 2],
    ["comisaria", "Constancia de domicilio", 10, 1]
];

let historialCalculos = [];

function inicializarCalculadora() {
    console.log('🔢 Inicializando calculadora...');
    
    // Event listeners existentes...
    document.getElementById('institucion')?.addEventListener('change', cargarTramites);
    document.getElementById('btnCalcular')?.addEventListener('click', calcularCosto);
    document.getElementById('btnLimpiar')?.addEventListener('click', limpiarCalculadora);
    
    // ¡NUEVO: Agregar event listener para el botón de ejemplos!
    document.getElementById('btnEjemplos')?.addEventListener('click', mostrarEjemplosOperaciones);
    
    // Datos iniciales
    cargarTablaPrecios();
    
    setTimeout(() => {
        alert('Bienvenido a la Calculadora de Trámites');
    }, 500);
}

function cargarTramites() {
    const institucion = this.value;
    const select = document.getElementById('tramite');
    if (!select) return;
    
    select.innerHTML = '<option value="">-- Seleccionar --</option>';
    
    matrizTramites.forEach((tramite, index) => {
        if (tramite[0] === institucion) {
            const option = document.createElement('option');
            option.value = index;
            option.textContent = tramite[1];
            select.appendChild(option);
        }
    });
}

//  EJECUCION LINEA POR LINEA
function calcularCosto() {
    const tramiteIndex = document.getElementById('tramite').value;
    // >>>>>>>>> OPERADOR OR 
    const cantidad = parseInt(document.getElementById('cantidad').value) || 1;
    const esUrgente = document.getElementById('urgente').checked;
    //>>>>>>>>> OPERADOR NOT
    if (!tramiteIndex) {
        alert('Seleccione un trámite');
        return;
    }
    
    const tramite = matrizTramites[tramiteIndex];
    const costoBase = tramite[2] * cantidad;
    const recargo = esUrgente ? costoBase * 0.2 : 0;
    const impuestos = costoBase * IMPUESTO_IGV;
    const total = costoBase + recargo + impuestos;
    
    // Mostrar resultado
    const resultado = document.getElementById('resultado');
    const detalles = document.getElementById('detallesResultado');
    
    detalles.innerHTML = `
        <div class="grid-two">
            <div>
                <h4>Detalles</h4>
                <p><strong>Trámite:</strong> ${tramite[1]}</p>
                <p><strong>Institución:</strong> ${capitalizar(tramite[0])}</p>
                <p><strong>Cantidad:</strong> ${cantidad}</p>
            </div>
            <div>
                <h4>Resultado</h4>
                <p><strong>Total:</strong> ${formatoMoneda(total)}</p>
                <p><strong>Tiempo:</strong> ${tramite[3]} días</p>
                <p><strong>Urgente:</strong> ${esUrgente ? 'Sí' : 'No'}</p>
            </div>
        </div>
    `;
    
    resultado.classList.remove('hidden');
}

function cargarTablaPrecios() {
    const cuerpo = document.getElementById('cuerpoTabla');
    if (!cuerpo) return;
    
    matrizTramites.forEach(tramite => {
        const fila = document.createElement('tr');
        fila.innerHTML = `
            <td>${capitalizar(tramite[0])}</td>
            <td>${tramite[1]}</td>
            <td>${formatoMoneda(tramite[2])}</td>
            <td>${tramite[3]} días</td>
        `;
        cuerpo.appendChild(fila);
    });
}

function limpiarCalculadora() {
    document.getElementById('formCalculadora').reset();
    toggleElemento('resultado', false);
}

// =========================================================================
// 2.- MÓDULO TURNOS
// =========================================================================

// ARREGLO UNIDIMENSIONAL <------------ 
const serviciosTurnos = [ 
    ["migraciones", "Pasaporte", 30, 20],
    ["comisaria", "Antecedentes Penales", 15, 30],
    ["municipalidad", "Licencia", 90, 5]
];

let turnosReservados = [];

function inicializarTurnos() {
    console.log('🕐 Inicializando turnos...');
    
    // Event listeners
    document.getElementById('institucionTurno')?.addEventListener('change', cargarServiciosTurnos);
    document.getElementById('btnVerificarTurno')?.addEventListener('click', verificarTurno);
    document.getElementById('btnReservarTurno')?.addEventListener('click', reservarTurno);
    document.getElementById('btnLimpiarTurno')?.addEventListener('click', limpiarTurnoForm);
    
    // Cargar horarios
    cargarHorarios();
    
    setTimeout(() => {
        alert('Bienvenido al Sistema de Turnos');
    }, 500);
    // ENTRADA DE DATOS
    const dniInput = document.getElementById("dni");
    const btnReservar = document.getElementById("btnReservarTurno");
    const btnVerificar = document.getElementById("btnVerificarTurno");

    // --- Controlar habilitación del botón usando atributos DOM ---
    dniInput.addEventListener("input", function() {

        // Si DNI está incompleto o vacío → DESHABILITAR
        if (dniInput.value.trim().length !== 8) {

            // Aplica setAttribute()
            btnReservar.setAttribute("disabled", "disabled");
            btnReservar.style.opacity = "0.5";

        } else {

            // Si el DNI esta completo, se muestra el boton
            if (btnReservar.hasAttribute("disabled")) {
                btnReservar.removeAttribute("disabled");
                btnReservar.style.opacity = "1";
            }
        }
    });
    
    // =============================
    // NAVEGACIÓN ENTRE NODOS
    // =============================

    btnVerificar.addEventListener("click", function () {

        // (A) parentNode
        const parent = btnVerificar.parentNode;
        console.log("parentNode del botón:", parent);
        parent.style.background = "lightyellow";

        // (B) childNodes
        console.log("childNodes del form:", parent.childNodes);
        parent.childNodes.forEach(n => {
        if (n.nodeType === 1) { 
            n.style.border = "1px dashed red";
        }
        });

        // (C) firstElementChild
        console.log("Primer elemento dentro del form:", parent.firstElementChild);
        parent.firstElementChild.style.background = "#d4f8d4";
        parent.firstElementChild.focus();


        // (D) nextElementSibling
        console.log("Elemento siguiente al botón 'Verificar':", btnVerificar.nextElementSibling);
        btnVerificar.nextElementSibling.textContent = "Buscando disponibilidad...";


        // (E) previousSibling
        console.log("Nodo hermano anterior:", btnVerificar.previousSibling);
        btnVerificar.previousElementSibling.style.color = "blue";


    });

}

function cargarServiciosTurnos() {
    const institucion = this.value;
    const select = document.getElementById('servicio');
    if (!select) return;
    
    select.innerHTML = '<option value="">-- Seleccionar --</option>';
    
    serviciosTurnos.forEach((servicio, index) => {
        if (servicio[0] === institucion) {
            const option = document.createElement('option');
            option.value = index;
            option.textContent = `${servicio[1]} (${servicio[2]} min)`;
            select.appendChild(option);
        }
    });
}

function cargarHorarios() {
    const select = document.getElementById('hora');
    if (!select) return;
    
    const horarios = ['08:00', '09:00', '10:00', '11:00', '14:00', '15:00', '16:00'];
    
    select.innerHTML = '<option value="">-- Seleccionar --</option>';
    horarios.forEach(hora => {
        const option = document.createElement('option');
        option.value = hora;
        option.textContent = hora;
        select.appendChild(option);
    });
}
// ENTRADA DE DATOS
function verificarTurno() {
    const servicioIndex = document.getElementById('servicio').value;
    const fecha = document.getElementById('fecha').value;
    const hora = document.getElementById('hora').value;
    const dni = document.getElementById('dni').value;
    
    // >>>>>>>>> OPERADOR AND
    if (!servicioIndex || !fecha || !hora) {
        alert('Complete todos los campos');
        return;
    }
    
    if (!validarDNI(dni)) {
        alert('DNI debe tener 8 dígitos');
        return;
    }
    
    // ESTRUCTURA REPETITIVA
    const disponible = Math.random() > 0.3;
    
    const resultado = document.getElementById('resultadoTurno');
    const detalles = document.getElementById('detallesTurno');
    const btnReservar = document.getElementById('btnReservarTurno');
    
    if (disponible) {
        detalles.innerHTML = '<p style="color: green;">✅ Turno disponible</p>';
        btnReservar.disabled = false;
    } else {
        detalles.innerHTML = '<p style="color: red;">❌ Turno no disponible</p>';
        btnReservar.disabled = true;
    }
    
    resultado.classList.remove('hidden');
}

function reservarTurno() {
    const servicioIndex = document.getElementById('servicio').value;
    const servicio = serviciosTurnos[servicioIndex];
    
    const nuevoTurno = {
        id: Date.now(),
        servicio: servicio[1],
        institucion: servicio[0],
        fecha: document.getElementById('fecha').value,
        hora: document.getElementById('hora').value,
        dni: document.getElementById('dni').value,
        estado: 'pendiente',
        fechaReserva: new Date().toLocaleString()
    };
    
    turnosReservados.push(nuevoTurno);
    alert('✅ Turno reservado exitosamente');
    
    actualizarListaTurnos();
    limpiarTurnoForm();
}

function actualizarListaTurnos() {
    const lista = document.getElementById('listaTurnos');
    if (!lista) return;
    
    if (turnosReservados.length === 0) {
        lista.innerHTML = '<p>No hay turnos reservados</p>';
        return;
    }
    
    let html = `
        <div class="table-responsive">
            <table>
                <thead>
                    <tr>
                        <th>Servicio</th>
                        <th>Fecha</th>
                        <th>Hora</th>
                        <th>Estado</th>
                    </tr>
                </thead>
                <tbody>
    `;
    
    turnosReservados.forEach(turno => {
        html += `
            <tr>
                <td>${turno.servicio}</td>
                <td>${turno.fecha}</td>
                <td>${turno.hora}</td>
                <td>${turno.estado}</td>
            </tr>
        `;
    });
    
    html += '</tbody></table></div>';
    lista.innerHTML = html;
}

function limpiarTurnoForm() {
    document.getElementById('formTurno').reset();
    toggleElemento('resultadoTurno', false);
    document.getElementById('btnReservarTurno').disabled = true;
}

// =========================================================================
// 3.- MÓDULO DENUNCIAS
// =========================================================================

let denuncias = [];

function inicializarDenuncias() {
    console.log('🚨 Inicializando denuncias...');
    
    document.getElementById('anonimo')?.addEventListener('change', function() {
        document.getElementById('datosDenunciante').style.display = this.checked ? 'none' : 'block';
    });
    
    document.getElementById('btnRegistrarDenuncia')?.addEventListener('click', registrarDenuncia);
    document.getElementById('btnLimpiarDenuncia')?.addEventListener('click', () => {
        document.getElementById('formDenuncia').reset();
    });
    
    // Ejemplos de estructuras repetitivas
    document.getElementById('btnEjemploFor')?.addEventListener('click', ejemploFor);
    document.getElementById('btnEjemploWhile')?.addEventListener('click', ejemploWhile);
    document.getElementById('btnEjemploForEach')?.addEventListener('click', ejemploForEach);

    denuncias = [
        {id: 1, tipo: 'negligencia', institucion: 'migraciones', descripcion: 'Demora excesiva', fecha: '2024-01-15', estado: 'investigacion', numero: 'DEN-123456'},
        {id: 2, tipo: 'maltrato', institucion: 'policia', descripcion: 'Trato inadecuado', fecha: '2024-01-10', estado: 'pendiente', numero: 'DEN-234567'}
    ];
    
    mostrarDenuncias();
}

function registrarDenuncia() {
    const tipo = document.getElementById('tipoDenuncia').value;
    const institucion = document.getElementById('institucionDenuncia').value;
    const descripcion = document.getElementById('descripcion').value;
    const fechaHechos = document.getElementById('fechaHechos').value;
    
    if (!tipo || !institucion || !descripcion || !fechaHechos) {
        return alert('Complete todos los campos requeridos');
    }
    
    const nuevaDenuncia = {
        id: Date.now(),
        tipo: tipo,
        institucion: institucion,
        descripcion: descripcion,
        fechaHechos: fechaHechos,
        fechaRegistro: new Date().toLocaleString(),
        estado: 'pendiente',
        numero: 'DEN-' + Math.floor(100000 + Math.random() * 900000)
    };
    
    denuncias.push(nuevaDenuncia);
    alert(`✅ Denuncia registrada\nNúmero: ${nuevaDenuncia.numero}`);
    mostrarDenuncias();
}

function mostrarDenuncias() {
    const lista = document.getElementById('listaDenuncias');
    if (!lista) return;
    
    if (denuncias.length === 0) {
        lista.innerHTML = '<p>No hay denuncias</p>';
        return;
    }
    
    let html = '<table><tr><th>Número</th><th>Tipo</th><th>Institución</th><th>Estado</th><th>Acciones</th></tr>';
    
    // ESTRUCTURA REPETITIVA: FOR
    for (let i = 0; i < denuncias.length; i++) {
        const d = denuncias[i];
        html += `<tr>
            <td>${d.numero}</td>
            <td>${capitalizar(d.tipo)}</td>
            <td>${capitalizar(d.institucion)}</td>
            <td>${capitalizar(d.estado)}</td>
            <td>
                <button onclick="verDenuncia(${d.id})" class="btn-like">Ver</button>
                <button onclick="cambiarEstado(${d.id})" class="btn-like">Estado</button>
            </td>
        </tr>`;
    }
    
    lista.innerHTML = html + '</table>';
}

function verDenuncia(id) {
    const d = denuncias.find(d => d.id === id);
    if (d) alert(`Denuncia ${d.numero}\nTipo: ${d.tipo}\nEstado: ${d.estado}\nDesc: ${d.descripcion}`);
}

function cambiarEstado(id) {
    const d = denuncias.find(d => d.id === id);
    if (d) {
        d.estado = d.estado === 'pendiente' ? 'investigacion' : 
                   d.estado === 'investigacion' ? 'resuelta' : 'pendiente';
        mostrarDenuncias();
    }
}

function ejemploFor() {
    let resultado = '<h4>Conteo por tipo:</h4><ul>';
    const tipos = ['negligencia', 'maltrato', 'corrupcion'];
    
    for (let i = 0; i < tipos.length; i++) {
        const count = denuncias.filter(d => d.tipo === tipos[i]).length;
        resultado += `<li>${capitalizar(tipos[i])}: ${count}</li>`;
    }
    document.getElementById('resultadoFor').innerHTML = resultado + '</ul>';
}

function ejemploWhile() {
    let resultado = '<h4>Pendientes:</h4><ul>';
    let i = 0;
    
    while (i < denuncias.length) {
        if (denuncias[i].estado === 'pendiente') {
            resultado += `<li>${denuncias[i].numero}</li>`;
        }
        i++;
    }
    document.getElementById('resultadoWhile').innerHTML = resultado + '</ul>';
}

function ejemploForEach() {
    let resultado = '<h4>Por institución:</h4><ul>';
    const conteo = {};
    
    denuncias.forEach(d => {
        conteo[d.institucion] = (conteo[d.institucion] || 0) + 1;
    });
    
    Object.keys(conteo).forEach(inst => {
        resultado += `<li>${capitalizar(inst)}: ${conteo[inst]}</li>`;
    });
    document.getElementById('resultadoForEach').innerHTML = resultado + '</ul>';
}


// =========================================================================
// 4.- MÓDULO ESTADÍSTICAS AVANZADAS (VERSIÓN COMPACTA)
// =========================================================================

// ARREGLO BIDIMENSIONAL
const datosEstadisticos = [
    ["2024", "migraciones", 15000, 1800000, 14500, 85],
    ["2024", "comisaria", 25000, 375000, 23000, 78],
    ["2024", "municipalidad", 18000, 3600000, 16500, 82],
    ["2024", "colegio", 12000, 3600000, 11500, 88],
    
    ["2023", "migraciones", 13500, 1620000, 13000, 82],
    ["2023", "comisaria", 22000, 330000, 20500, 75],
    ["2023", "municipalidad", 16500, 3300000, 15500, 79],
    ["2023", "colegio", 11000, 3300000, 10500, 85],
    
    ["2022", "migraciones", 12000, 1440000, 11500, 80],
    ["2022", "comisaria", 20000, 300000, 18500, 72],
    ["2022", "municipalidad", 15000, 3000000, 14000, 76],
    ["2022", "colegio", 10000, 3000000, 9500, 83]
];

function inicializarEstadisticas() {
    console.log('📊 Inicializando estadísticas avanzadas...');
    
    // Event listeners
    document.getElementById('btnGenerarEstadisticas')?.addEventListener('click', generarEstadisticas);
    document.getElementById('btnExportarDatos')?.addEventListener('click', exportarDatos);
    document.getElementById('btnEjemploMatriz')?.addEventListener('click', ejemploMatriz);
    document.getElementById('btnEjemploOperaciones')?.addEventListener('click', ejemploOperaciones);
    document.getElementById('btnEjemploProcesamiento')?.addEventListener('click', ejemploProcesamiento);

    cargarTablaDatos();
    
    setTimeout(() => {
        alert('📊 Bienvenido a Estadísticas Avanzadas\n\nAnalice datos institucionales usando arreglos bidimensionales.');
    }, 500);
}

// >>>>>>>>>>>>>>> PROCESAMIENTO DE DATOS
function generarEstadisticas() {
    const institucion = document.getElementById('institucionEstadistica').value;
    const periodo = document.getElementById('periodoEstadistica').value;
    const resultados = document.getElementById('resultadosEstadisticas');
    
    if (!resultados) return;
    
    // Filtrar datos según selección
    let datosFiltrados;
    if (institucion === 'todas') {
        datosFiltrados = datosEstadisticos.filter(fila => fila[0] === periodo);
    } else {
        datosFiltrados = datosEstadisticos.filter(fila => fila[0] === periodo && fila[1] === institucion);
    }
    
    if (datosFiltrados.length === 0) {
        resultados.innerHTML = '<p>No hay datos para los criterios seleccionados</p>';
        return;
    }
    
    // Calcular estadísticas
    const totalTramites = datosFiltrados.reduce((sum, fila) => sum + fila[2], 0);
    const totalIngresos = datosFiltrados.reduce((sum, fila) => sum + fila[3], 0);
    const totalUsuarios = datosFiltrados.reduce((sum, fila) => sum + fila[4], 0);
    const promedioSatisfaccion = datosFiltrados.reduce((sum, fila) => sum + fila[5], 0) / datosFiltrados.length;
    
    // Encontrar máximo y mínimo
    const maxTramites = Math.max(...datosFiltrados.map(fila => fila[2]));
    const minTramites = Math.min(...datosFiltrados.map(fila => fila[2]));
    
    // >>>>>>>>>> VISUALIZACION EN HTML
    // SALIDA DE DATOS
    resultados.innerHTML = `
        <div class="grid">
            <div class="card">
                <h4>📈 Resumen General</h4>
                <p><strong>Total Trámites:</strong> ${totalTramites.toLocaleString()}</p>
                <p><strong>Total Ingresos:</strong> ${formatoMoneda(totalIngresos)}</p>
                <p><strong>Total Usuarios:</strong> ${totalUsuarios.toLocaleString()}</p>
                <p><strong>Satisfacción Promedio:</strong> ${promedioSatisfaccion.toFixed(1)}%</p>
            </div>
            
            <div class="card">
                <h4>🎯 Análisis Comparativo</h4>
                <p><strong>Máx. Trámites:</strong> ${maxTramites.toLocaleString()}</p>
                <p><strong>Mín. Trámites:</strong> ${minTramites.toLocaleString()}</p>
                <p><strong>Institución Más Activa:</strong> ${encontrarInstitucionMasActiva(datosFiltrados)}</p>
                <p><strong>Crecimiento vs Año Anterior:</strong> ${calcularCrecimiento(periodo, institucion)}%</p>
            </div>
        </div>
        
        <div style="margin-top: 15px;">
            <h4>📋 Datos Detallados</h4>
            <div class="chart-container">
                ${generarBarrasEstadisticas(datosFiltrados)}
            </div>
        </div>
    `;
}

function encontrarInstitucionMasActiva(datos) {
    if (datos.length === 0) return 'N/A';
    
    let maxIndex = 0;
    for (let i = 1; i < datos.length; i++) {
        if (datos[i][2] > datos[maxIndex][2]) {
            maxIndex = i;
        }
    }
    return capitalizar(datos[maxIndex][1]);
}

function calcularCrecimiento(periodo, institucion) {
    const añoActual = parseInt(periodo);
    const añoAnterior = (añoActual - 1).toString();
    
    const datosActual = datosEstadisticos.find(fila => fila[0] === periodo && fila[1] === institucion);
    const datosAnterior = datosEstadisticos.find(fila => fila[0] === añoAnterior && fila[1] === institucion);
    
    if (!datosActual || !datosAnterior) return 0;
    
    const crecimiento = ((datosActual[2] - datosAnterior[2]) / datosAnterior[2]) * 100;
    return crecimiento.toFixed(1);
}

function generarBarrasEstadisticas(datos) {
    let html = '';
    
    datos.forEach(fila => {
        const porcentaje = (fila[2] / 30000) * 100; // Normalizar a 30000 como máximo
        html += `
            <div class="chart-bar">
                <span style="width: 120px;">${capitalizar(fila[1])}</span>
                <div class="bar" style="width: ${porcentaje}%"></div>
                <span style="margin-left: 10px;">${fila[2].toLocaleString()}</span>
            </div>
        `;
    });
    
    return html;
}

function cargarTablaDatos() {
    const cuerpo = document.getElementById('cuerpoTablaDatos');
    if (!cuerpo) return;
    
    // ESTRUCTURA REPETITIVA: FOR para arreglo bidimensional
    for (let i = 0; i < datosEstadisticos.length; i++) {
        const fila = datosEstadisticos[i];
        const tr = document.createElement('tr');
        
        // Aplicar estilo según el año
        if (fila[0] === '2024') {
            tr.style.backgroundColor = '#f0f9ff';
        }
        
        tr.innerHTML = `
            <td><strong>${fila[0]}</strong></td>
            <td>${capitalizar(fila[1])}</td>
            <td>${fila[2].toLocaleString()}</td>
            <td>${formatoMoneda(fila[3])}</td>
            <td>${fila[4].toLocaleString()}</td>
            <td>${fila[5]}%</td>
        `;
        
        cuerpo.appendChild(tr);
    }
}

function exportarDatos() {
    let csv = 'Año,Institución,Trámites,Ingresos,Usuarios,Satisfacción\n';
    
    datosEstadisticos.forEach(fila => {
        csv += `${fila[0]},${capitalizar(fila[1])},${fila[2]},${fila[3]},${fila[4]},${fila[5]}%\n`;
    });
    
    // Simular descarga
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'estadisticas_instituciones.csv';
    a.click();
    
    alert('📤 Datos exportados como CSV');
}

function ejemploProcesamiento() {
    const resultado = document.getElementById('resultadoProcesamiento');
    
    let html = '<h4>Procesamiento de Datos Estadísticos:</h4>';
    
    // Agrupar por institución
    const porInstitucion = {};
    datosEstadisticos.forEach(fila => {
        const institucion = fila[1];
        if (!porInstitucion[institucion]) {
            porInstitucion[institucion] = [];
        }
        porInstitucion[institucion].push(fila);
    });
    
    // Calcular promedios por institución
    html += '<div class="grid">';
    Object.keys(porInstitucion).forEach(inst => {
        const datos = porInstitucion[inst];
        const promedioTramites = datos.reduce((sum, fila) => sum + fila[2], 0) / datos.length;
        const promedioSatisfaccion = datos.reduce((sum, fila) => sum + fila[5], 0) / datos.length;
        
        html += `
            <div class="card">
                <h4>${capitalizar(inst)}</h4>
                <p><strong>Trámites promedio:</strong> ${Math.round(promedioTramites).toLocaleString()}</p>
                <p><strong>Satisfacción promedio:</strong> ${promedioSatisfaccion.toFixed(1)}%</p>
                <p><strong>Datos disponibles:</strong> ${datos.length} años</p>
            </div>
        `;
    });
    
    resultado.innerHTML = html + '</div>';
}

document.addEventListener('DOMContentLoaded', inicializarAplicacion);