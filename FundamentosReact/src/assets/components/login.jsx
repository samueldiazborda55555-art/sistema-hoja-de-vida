import { useState } from "react";
import { iniciarSesion } from "../../../services/api.js";
function NavigatorLogin({ onlogin }) {
    // Estado del formulario
    const [correo, setcorreo] = useState("");
    const [password, setpassword] = useState("");

    // Estado para controlar los procesos
    const [error, setError] = useState("");
    const [cargando, setCargando] = useState(false);

    // Función para iniciar sesión
    const manejarLogin = async (e) => {
        // Evita que el formulario recargue la página
        e.preventDefault();
        setError("");
        setCargando(true);

        try {
            // Enviar los datos a Flask
            const respuesta = await iniciarSesion({
                correo: correo.trim().toLowerCase(),
                password: password,
            });
            onlogin(respuesta.usuario);
        } catch (error) {
            setError(error.message);
        } finally {
            setCargando(false);
        }
    };

    return (
        <div className="login-container">
            <h2>Inicio de sesión</h2>

            {error && <p className="error">{error}</p>}

            <form onSubmit={manejarLogin}>
                <div className="form-group">
                    <label>Correo electrónico</label>
                    <input
                        type="email"
                        value={correo}
                        onChange={(e) => setcorreo(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Contraseña</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setpassword(e.target.value)}
                        required
                    />
                </div>

                <button type="submit" disabled={cargando}>
                    {cargando ? "Validando..." : "Ingresar"}
                </button>
            </form>
        </div>
    );
}

export default NavigatorLogin;