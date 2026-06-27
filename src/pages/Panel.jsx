import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { useNavigate } from 'react-router-dom';

import logoIglesia from "../assets/logo-iglesia.png";
import jni from "../assets/jni.png";

export default function Admin() {
    const [preguntas, setPreguntas] = useState([]);
    const [filtro, setFiltro] = useState('Todos');
    const navigate = useNavigate();

    // Temas disponibles
    const temas = ['Todos', 'Alcoholismo y Sustancias', "Deportes", 'Redes sociales', 'Videojuegos', 'Inmoralidad Sexual', 'Pendiente'];

    useEffect(() => {
        fetchPreguntas();
    }, []);

    const fetchPreguntas = async () => {
        let query = supabase.from('preguntas').select('*').order('creado_en', { ascending: false });
        const { data } = await query;
        if (data) setPreguntas(data);
    };

    // Función para actualizar el tema en la BD
    const cambiarTema = async (id, nuevoTema) => {
        const { error } = await supabase
            .from('preguntas')
            .update({ tema: nuevoTema })
            .eq('id', id);

        if (!error) fetchPreguntas(); // Refrescamos la lista
    };

    // Lógica de filtrado
    const preguntasFiltradas = filtro === 'Todos'
        ? preguntas
        : preguntas.filter(p => (p.tema || 'Pendiente') === filtro);

    const eliminarPregunta = async (id) => {
        if (window.confirm("¿Estás seguro de que quieres eliminar esta pregunta?")) {
            const { error } = await supabase
                .from('preguntas')
                .delete()
                .eq('id', id);

            if (error) {
                alert("Error al eliminar: " + error.message);
            } else {
                fetchPreguntas(); // Refrescamos la tabla
            }
        }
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
            <div className="p-8 bg-gray-50 min-h-screen">
                <h1 className="text-2xl font-bold mb-6">Panel de Administración</h1>

                <div className="flex flex-wrap items-center gap-4 mb-6 bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                    <div className="flex items-center gap-2">
                        <label className="font-semibold text-gray-700">Filtrar:</label>
                        <select
                            onChange={(e) => setFiltro(e.target.value)}
                            className="p-2 border rounded-md border-gray-300 outline-none focus:ring-2 focus:ring-blue-400"
                        >
                            {temas.map(t => <option key={t} value={t}>{t}</option>)}
                        </select>
                    </div>

                    <button
                        onClick={async () => { await supabase.auth.signOut(); navigate('/login'); }}
                        className="ml-auto bg-red-500 hover:bg-red-600 text-white font-medium px-4 py-2 rounded-md transition-all duration-200 shadow-sm"
                    >
                        Cerrar sesión
                    </button>
                </div>

                <div className="space-y-4">
                    {preguntasFiltradas.map((p) => (
                        <div key={p.id} className="bg-white p-4 rounded-lg shadow border-l-4 border-blue-600 flex flex-col md:flex-row justify-between items-center gap-4">
                            {/* Lado izquierdo: Pregunta y Fecha */}
                            <div className="w-full md:w-2/3">
                                <p className="text-gray-800 text-lg font-medium">{p.contenido}</p>
                                <span className="text-xs text-gray-400">
                                    {p.creado_en ? new Date(p.creado_en).toLocaleDateString() : 'Fecha no disponible'}
                                </span>
                            </div>

                            {/* Lado derecho: Select y Botón */}
                            <div className="w-full md:w-auto flex items-center gap-3">
                                <select
                                    value={p.tema || 'Pendiente'}
                                    onChange={(e) => cambiarTema(p.id, e.target.value)}
                                    className="p-2 border rounded bg-gray-50 flex-grow"
                                >
                                    {temas.filter(t => t !== 'Todos').map(t => (
                                        <option key={t} value={t}>{t}</option>
                                    ))}
                                </select>

                                <button
                                    onClick={() => eliminarPregunta(p.id)}
                                    className="bg-red-600 text-white px-3 py-2 rounded hover:bg-red-700 transition"
                                >
                                    🗑️
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}