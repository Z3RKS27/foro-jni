import { useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import logoIglesia from "../assets/logo-iglesia.png";
import jni from "../assets/jni.png";

export default function Foro() {
    const [pregunta, setPregunta] = useState('');
    const [cargando, setCargando] = useState(false);

    const handleSubmit = async () => {
        if (pregunta.trim().length < 5) {
            alert("Por favor, escribe una pregunta un poco más detallada.");
            return;
        }

        setCargando(true);

        const { error } = await supabase
            .from('preguntas')
            .insert([{ contenido: pregunta }]);

        if (error) {
            alert("Error al enviar: " + error.message);
        } else {
            alert("¡Pregunta enviada con éxito!");
            setPregunta(''); // Limpiamos el textarea
        }
        
        setCargando(false);
    };

    return (
        <>
            <section className="bg-blue-300">
                <nav className="flex items-center justify-between w-full md:px-16 lg:px-24 xl:px-32 py-4">
                     <img src={logoIglesia} alt="logo" width={100} height={100} />
                     <h1 className="font-semibold text-xl">Iglesia del Nazareno - JNI Coita</h1>
                     <img src={jni} alt="jni" width={100} height={100} />
                </nav>
            </section>

            <section className="mt-20 px-4">
                <div className="max-w-md mx-auto bg-white/80 p-6 rounded-lg shadow-lg border border-blue-300">
                    <div>
                        <h3 className="text-center text-xl font-bold mb-4">Foro de la JNI</h3>
                        <p className="text-sm text-center">Tu pregunta es anónima</p>
                    </div>

                    <div className="mt-4">
                        <textarea 
                            value={pregunta}
                            onChange={(e) => setPregunta(e.target.value)}
                            placeholder="Escribe tu pregunta o duda" 
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                            rows="5"
                        />
                        <div className="flex justify-center mt-4">
                            <button 
                                onClick={handleSubmit}
                                disabled={cargando}
                                className={`px-6 py-2 rounded-lg text-white transition-all ${cargando ? 'bg-gray-400' : 'bg-blue-600 hover:bg-blue-700'}`}
                            >
                                {cargando ? 'Enviando...' : 'Enviar'}
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}