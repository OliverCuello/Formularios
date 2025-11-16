function generarID(){
  return "REG-" + Math.random().toString(36).substr(2,9).toUpperCase();
}

let registro = JSON.parse(localStorage.getItem("tempRegistro") || "{}");

// ------------------- PÁGINA 1 ------------------- //

function guardarPersona(){
  registro.id = registro.id || generarID();
  registro.datos = {
    nombre: nombre.value,
    apellido: apellido.value,
    edad: edad.value
  };
  localStorage.setItem("tempRegistro", JSON.stringify(registro));
  location.href="form-familiares.html";
}

// ------------------- FAMILIARES ------------------- //

function agregarFamiliar(){
  if(!registro.familiares) registro.familiares = [];
  registro.familiares.push({
    nombre: fam_nombre.value,
    parentesco: fam_parent.value,
    edad: fam_edad.value
  });
  localStorage.setItem("tempRegistro", JSON.stringify(registro));
  list.innerHTML += `<div>${fam_nombre.value} / ${fam_parent.value} / ${fam_edad.value}</div>`;
}

// ------------------- CONDICIONES ------------------- //

function agregarCondicion(){
  if(!registro.condiciones) registro.condiciones=[];
  registro.condiciones.push({
    enfermedad: enf.value,
    tiempo: tiempo.value
  });
  localStorage.setItem("tempRegistro", JSON.stringify(registro));
  cond_list.innerHTML += `<div>${enf.value} - ${tiempo.value} años</div>`;
}

// ------------------- INTERNAMIENTOS ------------------- //

function agregarInternamiento(){
  if(!registro.internamientos) registro.internamientos=[];
  registro.internamientos.push({
    fecha: int_fecha.value,
    centro: int_centro.value,
    diagnostico: int_diag.value
  });
  localStorage.setItem("tempRegistro", JSON.stringify(registro));
  intern_list.innerHTML += `<div>${int_fecha.value} - ${int_centro.value} - ${int_diag.value}</div>`;
}

// ------------------- RESUMEN + QR ------------------- //

function mostrarResumen(){
  registro = JSON.parse(localStorage.getItem("tempRegistro"));

  resultado.innerHTML = `
    <div class='card'>
      <h3>Datos Personales</h3>
      <p><b>${registro.datos.nombre} ${registro.datos.apellido}</b></p>
      <p>Edad: ${registro.datos.edad}</p>
    </div>
  `;

  let url = location.origin + "/ver.html?id=" + registro.id;

  QRCode.toCanvas(url, {width:200}, (err, canvas)=>{
    if(!err) qr.appendChild(canvas);
  });
}

function guardarRegistro(){
  let registros = JSON.parse(localStorage.getItem("registros") || "{}");
  registros[registro.id] = registro;
  localStorage.setItem("registros", JSON.stringify(registros));
  alert("✔ Registro guardado correctamente");
}

// ------------------- LISTA ------------------- //

function mostrarLista(){
  let registros = JSON.parse(localStorage.getItem("registros") || "{}");
  let html = "";
  for(let id in registros){
    let r = registros[id];
    html += `<div class='card'>
      <b>${r.datos.nombre} ${r.datos.apellido}</b><br>
      <a class='btn' href='ver.html?id=${id}'>Ver</a>
    </div>`;
  }
  lista.innerHTML = html;
}

// ------------------- VER DESDE QR ------------------- //

function mostrarDesdeQR(){
  let params = new URLSearchParams(location.search);
  let id = params.get("id");
  let registros = JSON.parse(localStorage.getItem("registros") || "{}");
  let r = registros[id];

  if(!r){
    contenido.innerHTML = "<p>No existe este registro.</p>";
    return;
  }

  contenido.innerHTML = `
    <div class='card'>
      <h3>${r.datos.nombre} ${r.datos.apellido}</h3>
      <p>Edad: ${r.datos.edad}</p>
    </div>
  `;
}
