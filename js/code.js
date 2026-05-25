// ===============================
// EMAILJS + VALIDACIÓN BOOTSTRAP
// ===============================

const SERVICE_ID = "service_438fjxq";
const TEMPLATE_ID = "template_koo0yin";

const forms = document.querySelectorAll(".needs-validation");

Array.from(forms).forEach(form => {
    form.addEventListener("submit", function(event) {
        event.preventDefault();

        if (!form.checkValidity()) {
            event.stopPropagation();
            form.classList.add("was-validated");
            return;
        }

        form.classList.add("was-validated");

        let params = {};

        if (form.id === "formTraducciones") {
            params = {
                nombre: document.getElementById("userNameTrad").value,
                email: document.getElementById("userEmailTrad").value,
                edad: "",
                tipo: document.getElementById("tipoTrad").value,
                mensaje: document.getElementById("commentTrad").value
            };
        }

        if (form.id === "formCursos") {
            params = {
                nombre: document.getElementById("userNameCurso").value,
                email: document.getElementById("userEmailCurso").value,
                edad: document.getElementById("userAgeCurso").value,
                tipo: document.getElementById("temaCurso").value,
                mensaje: document.getElementById("commentCurso").value
            };
        }

        emailjs.send(SERVICE_ID, TEMPLATE_ID, params)
            .then(() => {
                alert("Consulta enviada correctamente.");
                form.reset();
                form.classList.remove("was-validated");
            })
            .catch(() => {
                alert("Hubo un error al enviar la consulta. Intentá nuevamente.");
            });
    });
});



// ===============================
// LIMPIAR FORMULARIO AL CERRAR MODAL
// ===============================

const modalTraducciones = document.getElementById("modalTraducciones");
const modalCursos = document.getElementById("modalCursos");

modalTraducciones.addEventListener("hidden.bs.modal", function () {
    const form = document.getElementById("formTraducciones");
    form.reset();
    form.classList.remove("was-validated");
});

modalCursos.addEventListener("hidden.bs.modal", function () {
    const form = document.getElementById("formCursos");
    form.reset();
    form.classList.remove("was-validated");
});