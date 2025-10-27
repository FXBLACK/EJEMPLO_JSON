// 🧠 Base de datos inicial (simulando el JSON)
let productos = [
    { id: 1, nombre: "Audífonos Inalámbricos Bluetooth", precio: 499, imagen: "https://cdn.shopify.com/s/files/1/0516/3761/6830/files/A3028013_product_image_01_V1.png?v=1749638332" },
    { id: 2, nombre: "Mouse Gamer RGB", precio: 349, imagen: "https://m.media-amazon.com/images/I/61MJXznbAhS._AC_SL1500_.jpg" },
    { id: 3, nombre: "Teclado Mecánico Retroiluminado", precio: 899, imagen: "https://www.alteclansing.com/cdn/shop/files/MZX5500-CGRY-3_1.jpg?v=1690387205" },
    { id: 4, nombre: "Monitor LED 24 pulgadas Full HD", precio: 2899, imagen: "https://www.radioshack.com.mx/store/medias/100138331.jpg-515ftw?context=bWFzdGVyfHJvb3R8MTMxNTMxfGltYWdlL2pwZWd8YURBMEwyaG1NaTg1TVRneU9USTFOREl5TmpJeUx6RXdNREV6T0RNek1TNXFjR2RmTlRFMVpuUjN8NmI2OTI5NWU1ZGFhMWQzZTMxMDhkZWM3MWIwZDMxMDM0Zjc2ZTk5NDIxYzlmNDE3OWY1N2VhYmU0MGNkNzJiYg" },
    { id: 5, nombre: "Silla Gamer Ergonómica", precio: 3999, imagen: "https://ss628.liverpool.com.mx/sm/1179240269.jpg" },
    { id: 6, nombre: "Smartwatch Deportivo", precio: 899, imagen: "https://www.mitzu.com/media/iopt/catalog/product/cache/d696844ae02fa3e1b32fa9e48434d6e5/M/H/MH-9089BK_20250728120201.webp" },
    { id: 7, nombre: "Cámara Web HD con Micrófono", precio: 699, imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoUlzZENm1Ggm_whyB4tFZ6fajKZgjlJVIJw&s" },
    { id: 8, nombre: "Disco Duro Externo 1TB", precio: 1299, imagen: "https://tecnoplanet.mx/media/catalog/product/cache/615d0038dd514b11b7ed7a3423e1ba6f/a/u/aud_fonos_con_micr_fono_desmontable_storm_easygame_el-995715.jpg" },
    { id: 9, nombre: "Memoria USB 64GB", precio: 199, imagen: "https://www.alteclansing.com/cdn/shop/files/MZX5500-CGRY-3_1.jpg?v=1690387205" },
    { id: 10, nombre: "Altavoz Bluetooth Portátil", precio: 599, imagen: "https://cdn.shopify.com/s/files/1/0516/3761/6830/files/A3028013_product_image_01_V1.png?v=1749638332" },
    { id: 11, nombre: "Laptop HP 15'' Ryzen 5", precio: 11999, imagen: "https://www.alteclansing.com/cdn/shop/files/MZX5500-CGRY-3_1.jpg?v=1690387205" },

    { id: 12, nombre: "Tablet Samsung Galaxy A9", precio: 6999, imagen: "https://cdn.shopify.com/s/files/1/0516/3761/6830/files/A3028013_product_image_01_V1.png?v=1749638332" },
    { id: 13, nombre: "Cargador Rápido USB-C", precio: 299, imagen: "https://resources.sears.com.mx/medios-plazavip/fotos/productos_sears1/original/4710681.jpg" },
    { id: 14, nombre: "Power Bank 10000mAh", precio: 499, imagen: "https://resources.sears.com.mx/medios-plazavip/fotos/productos_sears1/original/4710681.jpg" },
    { id: 15, nombre: "Smart TV 43 pulgadas 4K", precio: 7499, imagen: "https://www.alteclansing.com/cdn/shop/files/MZX5500-CGRY-3_1.jpg?v=1690387205" },
    { id: 16, nombre: "Mouse Pad Gamer XL", precio: 299, imagen: "https://www.alteclansing.com/cdn/shop/files/MZX5500-CGRY-3_1.jpg?v=1690387205" },
    { id: 17, nombre: "Auriculares con Cancelación de Ruido", precio: 1599, imagen: "https://cdn.thewirecutter.com/wp-content/media/2024/07/laptopstopicpage-2048px-3685-3x2-1.jpg?auto=webp&quality=75&crop=1.91:1&width=1200" },
    { id: 18, nombre: "Micrófono Condensador USB", precio: 849, imagen: "https://www.mitzu.com/media/iopt/catalog/product/cache/d696844ae02fa3e1b32fa9e48434d6e5/M/H/MH-9089BK_20250728120201.webp" },
    { id: 19, nombre: "Router WiFi Doble Banda", precio: 1099, imagen: "https://cdn.thewirecutter.com/wp-content/media/2024/07/laptopstopicpage-2048px-3685-3x2-1.jpg?auto=webp&quality=75&crop=1.91:1&width=1200" },
    { id: 20, nombre: "Bocina Inteligente con Asistente de Voz", precio: 1899, imagen: "https://www.mitzu.com/media/iopt/catalog/product/cache/d696844ae02fa3e1b32fa9e48434d6e5/M/H/MH-9089BK_20250728120201.webp" }
  ];
  
  
  
  const contenedor = document.getElementById("contenedor-productos");
  const btnAgregar = document.getElementById("agregar");
  
  // 🧩 Renderizar productos
  function mostrarProductos() {
    contenedor.innerHTML = "";
    productos.forEach((producto) => {
      const div = document.createElement("div");
      div.classList.add("producto");
      div.innerHTML = `
        <button class="boton-eliminar" data-id="${producto.id}">×</button>
        <img src="${producto.imagen}" alt="${producto.nombre}">
        <h3>Nombre: ${producto.nombre}</h3>
        <p>Precio: $${producto.precio}</p>
      `;
      contenedor.appendChild(div);
    });
  
    // Asignar eventos de eliminación
    document.querySelectorAll(".boton-eliminar").forEach((boton) => {
      boton.addEventListener("click", eliminarProducto);
    });
  }
  
  // 🧱 Agregar nuevo producto
  btnAgregar.addEventListener("click", () => {
    const nombre = document.getElementById("nombre").value.trim();
    const precio = document.getElementById("precio").value.trim();
    const imagen = document.getElementById("url").value.trim();
  
    if (!nombre || !precio || !imagen) {
      alert("Completa todos los campos.");
      return;
    }
  
    const nuevoProducto = {
      id: productos.length ? productos[productos.length - 1].id + 1 : 1,
      nombre,
      precio: parseFloat(precio),
      imagen,
    };
  
    productos.push(nuevoProducto);
    mostrarProductos();
  
    // Limpiar formulario
    document.getElementById("nombre").value = "";
    document.getElementById("precio").value = "";
    document.getElementById("url").value = "";
  
    console.log("JSON actualizado:", JSON.stringify(productos, null, 2));
  });
  
  // 🗑️ Eliminar producto
  function eliminarProducto(e) {
    const id = parseInt(e.target.dataset.id);
    productos = productos.filter((p) => p.id !== id);
    mostrarProductos();
    console.log("JSON actualizado:", JSON.stringify(productos, null, 2));
  }
  
  // Inicializar
  mostrarProductos();
  