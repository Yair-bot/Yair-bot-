// gestion.js - SISTEMA COMPLETO DE GESTIÓN CRUD
class SistemaGestion {
    constructor() {
        this.clientes = this.cargarDatos('clientes') || [];
        this.proveedores = this.cargarDatos('proveedores') || [];
        this.servicios = this.cargarDatos('servicios') || [];
        this.inventario = this.cargarDatos('inventario') || [];
        
        // Cargar datos de ejemplo si está vacío
        if (this.clientes.length === 0) {
            this.cargarDatosEjemplo();
        }
    }

    // ==================== OPERACIONES CLIENTES ====================
    insertarCliente(cliente) {
        cliente.id = Date.now();
        cliente.fechaRegistro = new Date().toLocaleString();
        this.clientes.push(cliente);
        this.guardarDatos('clientes', this.clientes);
        return cliente;
    }

    buscarCliente(criterio, valor) {
        return this.clientes.filter(cliente => 
            cliente[criterio].toString().toLowerCase().includes(valor.toLowerCase())
        );
    }

    editarCliente(id, nuevosDatos) {
        const index = this.clientes.findIndex(c => c.id === id);
        if (index !== -1) {
            this.clientes[index] = { ...this.clientes[index], ...nuevosDatos };
            this.guardarDatos('clientes', this.clientes);
            return true;
        }
        return false;
    }

    eliminarCliente(id) {
        const index = this.clientes.findIndex(c => c.id === id);
        if (index !== -1) {
            this.clientes.splice(index, 1);
            this.guardarDatos('clientes', this.clientes);
            return true;
        }
        return false;
    }

    mostrarClientes() {
        return this.clientes;
    }

    ordenarClientes(criterio, orden = 'asc') {
        return [...this.clientes].sort((a, b) => {
            let valorA = a[criterio];
            let valorB = b[criterio];
            
            if (typeof valorA === 'string') {
                valorA = valorA.toLowerCase();
                valorB = valorB.toLowerCase();
            }
            
            if (orden === 'asc') {
                return valorA > valorB ? 1 : -1;
            } else {
                return valorA < valorB ? 1 : -1;
            }
        });
    }

    // ==================== OPERACIONES PROVEEDORES ====================
    insertarProveedor(proveedor) {
        proveedor.id = Date.now();
        proveedor.fechaRegistro = new Date().toLocaleString();
        this.proveedores.push(proveedor);
        this.guardarDatos('proveedores', this.proveedores);
        return proveedor;
    }

    buscarProveedor(criterio, valor) {
        return this.proveedores.filter(proveedor => 
            proveedor[criterio].toString().toLowerCase().includes(valor.toLowerCase())
        );
    }

    editarProveedor(id, nuevosDatos) {
        const index = this.proveedores.findIndex(p => p.id === id);
        if (index !== -1) {
            this.proveedores[index] = { ...this.proveedores[index], ...nuevosDatos };
            this.guardarDatos('proveedores', this.proveedores);
            return true;
        }
        return false;
    }

    eliminarProveedor(id) {
        const index = this.proveedores.findIndex(p => p.id === id);
        if (index !== -1) {
            this.proveedores.splice(index, 1);
            this.guardarDatos('proveedores', this.proveedores);
            return true;
        }
        return false;
    }

    mostrarProveedores() {
        return this.proveedores;
    }

    ordenarProveedores(criterio, orden = 'asc') {
        return [...this.proveedores].sort((a, b) => {
            let valorA = a[criterio];
            let valorB = b[criterio];
            
            if (typeof valorA === 'string') {
                valorA = valorA.toLowerCase();
                valorB = valorB.toLowerCase();
            }
            
            if (orden === 'asc') {
                return valorA > valorB ? 1 : -1;
            } else {
                return valorA < valorB ? 1 : -1;
            }
        });
    }

    // ==================== OPERACIONES SERVICIOS ====================
    insertarServicio(servicio) {
        servicio.id = Date.now();
        this.servicios.push(servicio);
        this.guardarDatos('servicios', this.servicios);
        return servicio;
    }

    buscarServicio(criterio, valor) {
        return this.servicios.filter(servicio => 
            servicio[criterio].toString().toLowerCase().includes(valor.toLowerCase())
        );
    }

    editarServicio(id, nuevosDatos) {
        const index = this.servicios.findIndex(s => s.id === id);
        if (index !== -1) {
            this.servicios[index] = { ...this.servicios[index], ...nuevosDatos };
            this.guardarDatos('servicios', this.servicios);
            return true;
        }
        return false;
    }

    eliminarServicio(id) {
        const index = this.servicios.findIndex(s => s.id === id);
        if (index !== -1) {
            this.servicios.splice(index, 1);
            this.guardarDatos('servicios', this.servicios);
            return true;
        }
        return false;
    }

    mostrarServicios() {
        return this.servicios;
    }

    ordenarServicios(criterio, orden = 'asc') {
        return [...this.servicios].sort((a, b) => {
            let valorA = a[criterio];
            let valorB = b[criterio];
            
            if (criterio === 'precio') {
                return orden === 'asc' ? valorA - valorB : valorB - valorA;
            }
            
            if (typeof valorA === 'string') {
                valorA = valorA.toLowerCase();
                valorB = valorB.toLowerCase();
            }
            
            return orden === 'asc' ? 
                (valorA > valorB ? 1 : -1) : 
                (valorA < valorB ? 1 : -1);
        });
    }

    // ==================== OPERACIONES INVENTARIO ====================
    insertarItemInventario(item) {
        item.id = Date.now();
        item.fechaActualizacion = new Date().toLocaleString();
        this.inventario.push(item);
        this.guardarDatos('inventario', this.inventario);
        return item;
    }

    buscarItemInventario(criterio, valor) {
        return this.inventario.filter(item => 
            item[criterio].toString().toLowerCase().includes(valor.toLowerCase())
        );
    }

    editarItemInventario(id, nuevosDatos) {
        const index = this.inventario.findIndex(i => i.id === id);
        if (index !== -1) {
            this.inventario[index] = { ...this.inventario[index], ...nuevosDatos };
            this.guardarDatos('inventario', this.inventario);
            return true;
        }
        return false;
    }

    eliminarItemInventario(id) {
        const index = this.inventario.findIndex(i => i.id === id);
        if (index !== -1) {
            this.inventario.splice(index, 1);
            this.guardarDatos('inventario', this.inventario);
            return true;
        }
        return false;
    }

    mostrarInventario() {
        return this.inventario;
    }

    ordenarInventario(criterio, orden = 'asc') {
        return [...this.inventario].sort((a, b) => {
            let valorA = a[criterio];
            let valorB = b[criterio];
            
            if (criterio === 'cantidad' || criterio === 'precio') {
                return orden === 'asc' ? valorA - valorB : valorB - valorA;
            }
            
            if (typeof valorA === 'string') {
                valorA = valorA.toLowerCase();
                valorB = valorB.toLowerCase();
            }
            
            return orden === 'asc' ? 
                (valorA > valorB ? 1 : -1) : 
                (valorA < valorB ? 1 : -1);
        });
    }

    // ==================== UTILIDADES ====================
    guardarDatos(clave, datos) {
        localStorage.setItem(`sistema_${clave}`, JSON.stringify(datos));
    }

    cargarDatos(clave) {
        const datos = localStorage.getItem(`sistema_${clave}`);
        return datos ? JSON.parse(datos) : null;
    }

    // ==================== DATOS DE EJEMPLO ====================
    cargarDatosEjemplo() {
        this.clientes = [
            {
                id: 1,
                nombre: "Juan Pérez",
                dni: "12345678",
                email: "juan@email.com",
                telefono: "999888777",
                direccion: "Av. Principal 123",
                tipo: "afiliado",
                fechaRegistro: "2024-01-15"
            },
            {
                id: 2,
                nombre: "María García",
                dni: "87654321", 
                email: "maria@email.com",
                telefono: "999777666",
                direccion: "Calle Secundaria 456",
                tipo: "cliente",
                fechaRegistro: "2024-01-20"
            },
            {
                id: 3,
                nombre: "Carlos Rodríguez",
                dni: "45678912",
                email: "carlos@email.com", 
                telefono: "999666555",
                direccion: "Jr. Los Olivos 789",
                tipo: "proveedor",
                fechaRegistro: "2024-02-01"
            }
        ];

        this.proveedores = [
            {
                id: 1,
                razonSocial: "Tecnologías Avanzadas SAC",
                ruc: "20123456789",
                contacto: "Carlos López",
                telefono: "999555444",
                email: "proveedor1@empresa.com",
                servicio: "Equipos de cómputo",
                estado: "activo",
                fechaRegistro: "2024-01-10"
            },
            {
                id: 2,
                razonSocial: "Suministros Oficina EIRL",
                ruc: "20234567890",
                contacto: "Ana Martínez",
                telefono: "999444333", 
                email: "proveedor2@empresa.com",
                servicio: "Material de oficina",
                estado: "activo",
                fechaRegistro: "2024-01-12"
            },
            {
                id: 3,
                razonSocial: "Servicios Generales Perú",
                ruc: "20345678901",
                contacto: "Luis Fernández",
                telefono: "999333222",
                email: "proveedor3@empresa.com", 
                servicio: "Limpieza y mantenimiento",
                estado: "activo",
                fechaRegistro: "2024-01-15"
            }
        ];

        this.servicios = [
            {
                id: 1,
                nombre: "Asesoría Legal Básica",
                descripcion: "Consulta legal inicial de 30 minutos",
                precio: 50,
                duracion: "30 min",
                categoria: "legal",
                estado: "activo"
            },
            {
                id: 2,
                nombre: "Tramitación Documentaria",
                descripcion: "Gestión completa de documentos oficiales",
                precio: 120,
                duracion: "5 días",
                categoria: "tramites",
                estado: "activo"
            },
            {
                id: 3,
                nombre: "Consultoría Especializada",
                descripcion: "Asesoramiento técnico especializado",
                precio: 200,
                duracion: "1 hora",
                categoria: "consultoria", 
                estado: "activo"
            }
        ];

        this.inventario = [
            {
                id: 1,
                nombre: "Computadora Dell",
                categoria: "equipos",
                cantidad: 15,
                precio: 2500,
                proveedor: "Tecnologías Avanzadas SAC",
                estado: "disponible",
                fechaActualizacion: "2024-01-20"
            },
            {
                id: 2,
                nombre: "Impresora HP Laser",
                categoria: "equipos", 
                cantidad: 8,
                precio: 800,
                proveedor: "Tecnologías Avanzadas SAC",
                estado: "disponible",
                fechaActualizacion: "2024-01-18"
            },
            {
                id: 3,
                nombre: "Sillas Oficina",
                categoria: "mobiliario",
                cantidad: 25,
                precio: 150,
                proveedor: "Suministros Oficina EIRL",
                estado: "disponible",
                fechaActualizacion: "2024-01-22"
            }
        ];

        // Guardar todos los datos
        this.guardarDatos('clientes', this.clientes);
        this.guardarDatos('proveedores', this.proveedores);
        this.guardarDatos('servicios', this.servicios);
        this.guardarDatos('inventario', this.inventario);
    }
}

// Instancia global del sistema
const sistemaGestion = new SistemaGestion();