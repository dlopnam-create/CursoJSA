import './components/tarjeta.js'
import './components/dialog.js'
import './components/checkbox.js'
import './components/boton.js'


document.addEventListener(
    'open-dialog',
    (ev) => {
        const dialog = document.getElementById(ev.detail.id)
        //console.log(ev.detail.id)
        //console.log(ev.detail)
        
        if (dialog && typeof dialog.open === 'function') {
            dialog.open()
           
        } else {
            console.log ("Error en el gestor de eventos..")
        }
    }
)
