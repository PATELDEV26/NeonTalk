import { createContext, useContext, useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { useAuth } from './AuthContext';

const SocketContext = createContext();

export const SocketProvider = ({ children }) => {
    const [socket, setSocket] = useState(null);
    const [socketConnected, setSocketConnected] = useState(false);
    const { user } = useAuth();

    useEffect(() => {
        if (user) {
            const newSocket = io('http://localhost:5000');

            newSocket.emit('setup', user);

            newSocket.on('connected', () => {
                setSocketConnected(true);
            });

            setSocket(newSocket);

            return () => {
                if (newSocket.connected) {
                    newSocket.emit('user_offline', user._id)
                    newSocket.disconnect();
                }
            };
        }
    }, [user]);

    return (
        <SocketContext.Provider value={{ socket, socketConnected }}>
            {children}
        </SocketContext.Provider>
    );
};

export const useSocket = () => useContext(SocketContext);
