const { Server } = require('socket.io');
const Logger = require('../utils/Logger');

let ioInstance = null;

exports.initSocket = (httpServer) => {
    ioInstance = new Server(httpServer, {
        cors: {
            origin: true,
            credentials: true,
        },
    });

    ioInstance.on('connection', (socket) => {
        Logger.info(`Cliente conectado a Socket.io: ${socket.id}`);

        socket.on('join_terminal', (terminalId) => {
            if (terminalId) socket.join(`terminal_${terminalId}`);
        });

        socket.on('join_caja', (cajaId) => {
            if (cajaId) socket.join(`caja_${cajaId}`);
        });

        socket.on('disconnect', () => {
            Logger.info(`Cliente desconectado de Socket.io: ${socket.id}`);
        });
    });

    return ioInstance;
};

exports.getIO = () => ioInstance;

exports.emitTerminalUpdate = (cveTerminal, payload) => {
    if (!ioInstance) return;
    ioInstance.to(`terminal_${cveTerminal}`).emit('terminal:update', payload);
    ioInstance.emit('terminal:transaccion', payload);
};
