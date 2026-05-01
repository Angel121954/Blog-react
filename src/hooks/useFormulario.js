import { useState } from "react";

const UseFormulario = (objetoDatos = {}) => {
    const [formulario, setFormulario] = useState({});
    const serializarFormulario = (formulario) => {
        const formData = new FormData(formulario);
        const objetoDatos = {};
        for (let [name, value] of formData) {
            objetoDatos[name] = value;
        }
        return objetoDatos;
    };
    const obtenerDatos = (e) => {
        e.preventDefault();
        let datos = serializarFormulario(e.target);
        setFormulario(datos);
    };

    const cambiado = ({ target }) => {
        const { name, value } = target;
        setFormulario({
            ...formulario,
            [name]: value,
        });
    };

    return ({ formulario, obtenerDatos, cambiado });
}

export default UseFormulario;