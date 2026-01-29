import React, { useEffect, useState, useRef } from 'react';
import { socket } from '../utils/socket';
import Peer from 'simple-peer';
import { PhoneIncoming, Check, X } from 'lucide-react';

const FamilyView = () => {
    const [receivingCall, setReceivingCall] = useState(false);
    const [callerSignal, setCallerSignal] = useState(null);
    const [callAccepted, setCallAccepted] = useState(false);
    const [caller, setCaller] = useState("");
    const [stream, setStream] = useState(null);

    const userVideo = useRef();
    const partnerVideo = useRef();
    const connectionRef = useRef();

    useEffect(() => {
        // Unirse a la sala 'family' para recibir notificaciones
        socket.emit('join_room', 'family');

        navigator.mediaDevices.getUserMedia({ video: true, audio: true })
            .then((currentStream) => {
                setStream(currentStream);
                if (userVideo.current) {
                    userVideo.current.srcObject = currentStream;
                }
            });

        socket.on('call_user', (data) => {
            setReceivingCall(true);
            setCaller(data.from);
            setCallerSignal(data.signal);
        });

        return () => {
            socket.off('call_user');
        };
    }, []);

    const answerCall = () => {
        setCallAccepted(true);
        const peer = new Peer({
            initiator: false,
            trickle: false,
            stream: stream,
        });

        peer.on('signal', (data) => {
            socket.emit('answer_call', { signal: data, to: caller });
        });

        peer.on('stream', (currentStream) => {
            if (partnerVideo.current) {
                partnerVideo.current.srcObject = currentStream;
            }
        });

        peer.signal(callerSignal);
        connectionRef.current = peer;
    };

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Panel Familiar</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Estado de la llamada */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    {receivingCall && !callAccepted ? (
                        <div className="text-center animate-pulse">
                            <PhoneIncoming className="w-16 h-16 text-primary mx-auto mb-4" />
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">¡Llamada de la Abuela!</h2>
                            <button
                                onClick={answerCall}
                                className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-xl font-bold flex items-center justify-center gap-2 mx-auto"
                            >
                                <Check /> Contestar
                            </button>
                        </div>
                    ) : callAccepted ? (
                        <div className="text-center">
                            <h2 className="text-xl font-semibold text-green-600 mb-4">En llamada</h2>
                            <div className="aspect-video bg-black rounded-xl overflow-hidden relative">
                                <video playsInline ref={partnerVideo} autoPlay className="w-full h-full object-cover" />
                                <video playsInline ref={userVideo} autoPlay muted className="absolute bottom-4 right-4 w-24 h-36 border-2 border-white rounded shadow" />
                            </div>
                        </div>
                    ) : (
                        <div className="text-center py-12 text-gray-400">
                            <p>Esperando conexión...</p>
                        </div>
                    )}
                </div>

                {/* Configuración (Placeholder) */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h2 className="text-xl font-bold text-gray-800 mb-4">Horarios de Medicación</h2>
                    <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-warm-bg rounded-lg">
                            <span className="font-bold">09:00 AM</span>
                            <span>Pastilla Corazón</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-warm-bg rounded-lg">
                            <span className="font-bold">02:00 PM</span>
                            <span>Vitamina</span>
                        </div>
                        <button className="w-full py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-secondary hover:text-secondary">
                            + Agregar Horario
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FamilyView;
