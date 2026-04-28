const { spawn } = require('child_process');

console.log('🌟 [SUPER ITEM BROS] Iniciando Backend y Frontend en la misma terminal...');

// Inicia el backend (usando el script dev:backend del package.json)
const backend = spawn('npm', ['run', 'dev:backend'], { 
    stdio: 'inherit', 
    shell: true 
});

// Inicia el frontend (entrará a la carpeta frontend y ejecutará npm run dev)
const frontend = spawn('npm', ['run', 'dev'], { 
    cwd: './frontend', 
    stdio: 'inherit', 
    shell: true 
});

// Si el usuario presiona Ctrl+C, matamos ambos procesos limpiamente
process.on('SIGINT', () => {
    console.log('🍄 Apagando los servidores...');
    backend.kill('SIGINT');
    frontend.kill('SIGINT');
    process.exit();
});
