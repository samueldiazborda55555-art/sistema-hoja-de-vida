import { useState } from "react";
import { iniciarSesion } from "../../services/api";

function NavigatorLogin({ onlogin }) {
    //estado del formulario
    const [correo, setcorreo] = useState("");
    const [password, setpassword] = useState("");
    //estado para controlar los procesos 

    const [error, setError] = useState("");
    const [cargando, setCargando] = useState(false);

    //funcion para iniciar sesion 

    const manejarLogin = async (e) => {
        //evitar el formulario recargue la pagina
        e.preventDefault();
        setError("")
        setCargando(true)

        try {
            //enviar los datos a flask
            const respuesta = await iniciarSesion({
                corero: correo.trim().toLowerCase(),
                password: password
            });
            onlogin(respuesta.usuario);

        } catch (error) {
            setError(error.message);

        } finally {
            setCargando(false);

        }
    };

    return(
        <div class="login-container">
            <h2>Inicio de sesión</h2>

            <form onSubmit={manejarLogin}>
                <div className="form-group">
                <label>Correo electronico</label>
                <input type="email" value="correo" onChange={(e)=>
                                                            setcorreo(e.target.value)
                                                            } required />
                </div>
                <div className="form-group">
                <label>Contraseña</label>
                <input type="password" value="password" onChange={(e)=>
                                                                setpassword(e.target.value)
                                                                } required />
                </div>

                <button type="submit" disabled={cargando} > 
                    {cargando
                        ? "validando..."
                        : "Ingresar"}</button>

            </form>
        </div>
    );

}
export default login