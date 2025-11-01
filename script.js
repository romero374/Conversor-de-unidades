const valorIn = document.getElementById('valor');
const deSel = document.getElementById('de');
const aSel = document.getElementById('a');
const resP = document.getElementById('res');

function convertir(valor,de,a){
  // Convertir todo a una unidad base por tipo (distancia: metros, masa: kg)
  const distance = ['km','mi','cm','in'];
  const mass = ['kg','lb'];
  // Factores a metros
  const toMeters = { km:1000, mi:1609.344, cm:0.01, in:0.0254 };
  // Factores a kg
  const toKg = { kg:1, lb:0.45359237 };
  if(distance.includes(de) && distance.includes(a)){
    const meters = valor * toMeters[de];
    const resultado = meters / toMeters[a];
    return resultado;
  } else if(mass.includes(de) && mass.includes(a)){
    const kg = valor * toKg[de];
    const resultado = kg / toKg[a];
    return resultado;
  } else {
    return null; // tipos incompatibles
  }
}

document.getElementById('convertir').addEventListener('click', ()=>{
  const v = parseFloat(valorIn.value);
  if(isNaN(v)){ resP.textContent='Ingresa un valor válido'; return; }
  const r = convertir(v,deSel.value,aSel.value);
  if(r===null){ resP.textContent='No se puede convertir entre esas unidades'; return; }
  resP.textContent = `${v} ${deSel.value} = ${r.toFixed(4)} ${aSel.value}`;
});
