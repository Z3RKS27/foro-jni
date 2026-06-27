import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient'; // ¡Importante! Asegúrate de que esta ruta sea correcta
import logoIglesia from "../assets/logo-iglesia.png";
import jni from "../assets/jni.png";

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        const { error } = await supabase.auth.signInWithPassword({
            email,
            password
        });

        if (error) {
            alert(error.message);
        } else {
            navigate('/panel');
        }
    };

    return (
        <>
            <section className="bg-blue-300">
                <main className="flex items-center flex-col justify-between text-sm text-black max-md:px-4 text-center h-auto">
                    <nav className="flex items-center justify-between w-full md:px-16 lg:px-24 xl:px-32 py-4">
                        <img src={logoIglesia} alt="logo"
                            width={100}
                            height={100}
                        />
                        <div className="max-md:absolute max-md:bg-black/50 max-md:h-196.25 max-md:w-0 max-md:overflow-hidden max-md:transition-[width] max-md:duration-300 max-md:top-0 max-md:left-0 max-md:flex-col max-md:justify-center max-md:text-lg max-md:backdrop-blur flex justify-center items-center font-medium">
                            <h1 className="font-semibold text-xl">
                                Iglesia del Nazareno - JNI Coita
                            </h1>
                        </div>

                        <img src={jni} alt="jni"
                            width={100}
                            height={100}
                        />
                    </nav>
                </main>
            </section>

            <form onSubmit={handleLogin} className="p-10 max-w-sm mx-auto mt-50">
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email"
                    className="border p-2 w-full mb-2 rounded"
                    required
                />
                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Contraseña"
                    className="border p-2 w-full mb-4 rounded"
                    required
                />
                <button
                    type="submit"
                    className="bg-blue-600 text-white p-2 w-full rounded hover:bg-blue-700 transition"
                >
                    Ingresar
                </button>
            </form>
        </>
    );
}