alert("Bienvenidos a la receta más deliciosa de la historia!! La receta de las milanesas con puré de papas, disfrutenla y no olviden dejar su comentario");

const estilosOriginales = new Map();

function guardarEstilosOriginales(elemento) {
	if (!estilosOriginales.has(elemento)) {
		estilosOriginales.set(elemento, elemento.getAttribute("style"));
	}
}

function cambiaramodooscuro() {
	const modoOscuroActivo = document.body.classList.toggle("modo-oscuro");
	if (modoOscuroActivo) {
		[document.body, ...document.querySelectorAll("head, header, nav, footer, u, a, h1, h2, button")].forEach(guardarEstilosOriginales);
	} else {
		estilosOriginales.forEach((estilo, elemento) => {
			if (estilo === null) elemento.removeAttribute("style");
			else elemento.setAttribute("style", estilo);
		});
		estilosOriginales.clear();
		return;
	}
	document.body.style.backgroundColor = modoOscuroActivo ? "#111" : "white";
	document.querySelectorAll("head, header, nav, footer").forEach(elemento => {
		elemento.style.backgroundColor = modoOscuroActivo ? "#333" : "";
		elemento.style.color = modoOscuroActivo ? "white" : "";
	});
	document.querySelectorAll("nav").forEach(nav => nav.style.backgroundColor = modoOscuroActivo ? "#292929" : "");
	document.querySelectorAll("u, a").forEach(elemento => elemento.style.textDecorationColor = modoOscuroActivo ? "white" : "");
	document.body.style.color = modoOscuroActivo ? "#7fffd4" : "";
	document.querySelectorAll("h1").forEach(h1 => h1.style.color = modoOscuroActivo ? "#00ffd0" : "");
	document.querySelectorAll("h2").forEach(h2 => h2.style.color = modoOscuroActivo ? "#7fffd4" : "");
	document.querySelectorAll("button").forEach(boton => {
		boton.style.backgroundColor = modoOscuroActivo ? "#292929" : "";
		boton.style.color = modoOscuroActivo ? "#7fffd4" : "";
		boton.style.borderColor = modoOscuroActivo ? "#7fffd4" : "";
		boton.style.fontFamily = modoOscuroActivo ? "inherit" : "";
	});
}

function mostrarDatosCreador() {
	alert("creador del sitio: Santiago Acuña");
}

function agregarBotonCreador() {
	const footer = document.querySelector("footer");
	if (!footer) return;

	const boton = document.createElement("button");
	boton.textContent = "Datos del creador";
	boton.addEventListener("click", mostrarDatosCreador);
	footer.appendChild(boton);

	if (document.body.classList.contains("modo-oscuro")) {
		guardarEstilosOriginales(boton);
		boton.style.backgroundColor = "#292929";
		boton.style.color = "#7fffd4";
		boton.style.borderColor = "#7fffd4";
		boton.style.fontFamily = "inherit";
	}
}

if (document.readyState === "loading") {
	document.addEventListener("DOMContentLoaded", agregarBotonCreador);
} else {
	agregarBotonCreador();
}