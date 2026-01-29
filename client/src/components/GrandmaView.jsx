import React, { useEffect, useState, useRef } from 'react';
import { socket } from '../utils/socket';
import Peer from 'simple-peer';
import { Phone, Video, Clock } from 'lucide-react';

const GrandmaView = () => {
    const [time, setTime] = useState(new Date());
    const [callStatus, setCallStatus] = useState('idle'); // idle, calling, connected
    const [stream, setStream] = useState(null);
    const userVideo = useRef();
    const partnerVideo = useRef();
    const connectionRef = useRef();

    // Actualizar reloj
    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        // Solicitar permisos de cámara/mic al inicio (Requisito navegador)
        navigator.mediaDevices.getUserMedia({ video: true, audio: true })
            .then((currentStream) => {
                setStream(currentStream);
                if (userVideo.current) {
                    userVideo.current.srcObject = currentStream;
                }
            });

        socket.on('call_accepted', (signal) => {
            setCallStatus('connected');
            connectionRef.current.signal(signal);
        });

        return () => {
            socket.off('call_accepted');
        };
    }, []);

    const callFamily = () => {
        setCallStatus('calling');
        const peer = new Peer({
            initiator: true,
            trickle: false,
            stream: stream,
        });

        peer.on('signal', (data) => {
            socket.emit('call_user', {
                userToCall: 'family', // Room o ID específico
                signalData: data,
                from: socket.id,
                name: 'Abuela',
            });
        });

        peer.on('stream', (currentStream) => {
            if (partnerVideo.current) {
                partnerVideo.current.srcObject = currentStream;
            }
        });

        socket.on('call_accepted', (signal) => {
            setCallStatus('connected');
            peer.signal(signal);
        });

        connectionRef.current = peer;
    };

    // Simulación de Auto-Llamada: Verificar horario cada minuto
    useEffect(() => {
        // Aquí iría la lógica de comprobar el Schedule
        // if (isTimeForMedicine(time)) callFamily();
    }, [time]);

    return (
        <div className="h-screen bg-warm-bg flex flex-col items-center justify-center p-4">
            {callStatus === 'connected' ? (
                <div className="w-full h-full relative">
                    <video playsInline ref={partnerVideo} autoPlay className="w-full h-full object-cover rounded-3xl border-4 border-secondary" />
                    <video playsInline ref={userVideo} autoPlay muted className="absolute bottom-4 right-4 w-32 h-48 object-cover rounded-xl border-2 border-white shadow-lg" />
                </div>
            ) : (
                <div className="text-center space-y-8">
                    <div className="bg-white p-8 rounded-3xl shadow-xl">
                        <Clock className="w-16 h-16 text-secondary mx-auto mb-4" />
                        <h1 className="text-6xl font-bold text-gray-800">
                            {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </h1>
                        <p className="text-2xl text-gray-500 mt-2">
                            {time.toLocaleDateString([], { weekday: 'long', day: 'numeric', month: 'long' })}
                        </p>
                    </div>

                    <div className="space-y-4">
                        <p className="text-xl text-gray-600">Todo está tranquilo.</p>
                        {/* Botón manual grande por si acaso */}
                        <button
                            onClick={callFamily}
                            className="btn-large bg-primary text-white w-full max-w-md flex items-center justify-center gap-4"
                        >
                            <Phone className="w-8 h-8" />
                            Llamar a Familia
                        </button>
                    </div>

                    {/* Preview pequeño para asegurar que la cámara funciona */}
                    <div className="w-32 h-32 mx-auto rounded-full overflow-hidden border-4 border-gray-200">
                        {stream && <video playsInline ref={userVideo} autoPlay muted className="w-full h-full object-cover" />}
                    </div>
                </div>
            )}
        </div>
    );
};

export default GrandmaView;
