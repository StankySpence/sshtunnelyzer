import React, { useState } from 'react';
import { ArrowRight, X, Check, AlertTriangle } from 'lucide-react';

const SSHTunnelyzer = () => {
  const [tunnelConfig, setTunnelConfig] = useState({
    localPort: '8080',
    remoteHost: 'server.example.com',
    remotePort: '3000',
    sshServer: 'bastion.example.com',
    username: 'user',
    status: 'disconnected', // disconnected, connecting, connected, error
    errorType: '', // authentication, timeout, connection, portInUse
  });

  const [logs, setLogs] = useState([
    { timestamp: '10:41:23', message: 'Ready to establish SSH tunnel...', type: 'info' }
  ]);

  const addLog = (message, type = 'info') => {
    const now = new Date();
    const timestamp = `${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
    setLogs([...logs, { timestamp, message, type }]);
  };

  const connect = () => {
    setTunnelConfig({ ...tunnelConfig, status: 'connecting' });
    addLog(`Establishing SSH tunnel to ${tunnelConfig.sshServer}...`, 'info');
    
    setTimeout(() => {
      // Simulate connection established
      setTunnelConfig({ ...tunnelConfig, status: 'connected' });
      addLog(`SSH tunnel established successfully. Local port ${tunnelConfig.localPort} forwarded to ${tunnelConfig.remoteHost}:${tunnelConfig.remotePort}`, 'success');
    }, 1500);
  };

  const disconnect = () => {
    setTunnelConfig({ ...tunnelConfig, status: 'disconnected' });
    addLog('SSH tunnel disconnected', 'info');
  };

  const simulateError = (type) => {
    setTunnelConfig({ ...tunnelConfig, status: 'error', errorType: type });
    
    const errorMessages = {
      'authentication': `Authentication failed for user ${tunnelConfig.username}@${tunnelConfig.sshServer}. Check your credentials.`,
      'timeout': `Connection timed out while connecting to ${tunnelConfig.sshServer}. Check your network or server availability.`,
      'connection': `Connection refused to ${tunnelConfig.remoteHost}:${tunnelConfig.remotePort}. Check if the service is running.`,
      'portInUse': `Local port ${tunnelConfig.localPort} is already in use. Try a different port.`
    };
    
    addLog(errorMessages[type], 'error');
  };

  const getStatusColor = () => {
    switch(tunnelConfig.status) {
      case 'connected': return 'bg-green-500';
      case 'connecting': return 'bg-yellow-500';
      case 'error': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="flex flex-col w-full h-full p-4 bg-gray-100 text-gray-800 rounded-lg">
      <h1 className="text-xl font-bold mb-4">SSH Tunnel Visualizer</h1>
      
      {/* Configuration Panel */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium mb-1">Local Port</label>
          <input 
            type="text" 
            value={tunnelConfig.localPort} 
            onChange={(e) => setTunnelConfig({...tunnelConfig, localPort: e.target.value})} 
            className="w-full p-2 border rounded"
            disabled={tunnelConfig.status === 'connected' || tunnelConfig.status === 'connecting'}
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Remote Host</label>
          <input 
            type="text" 
            value={tunnelConfig.remoteHost} 
            onChange={(e) => setTunnelConfig({...tunnelConfig, remoteHost: e.target.value})} 
            className="w-full p-2 border rounded"
            disabled={tunnelConfig.status === 'connected' || tunnelConfig.status === 'connecting'}
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Remote Port</label>
          <input 
            type="text" 
            value={tunnelConfig.remotePort} 
            onChange={(e) => setTunnelConfig({...tunnelConfig, remotePort: e.target.value})} 
            className="w-full p-2 border rounded"
            disabled={tunnelConfig.status === 'connected' || tunnelConfig.status === 'connecting'}
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">SSH Server</label>
          <input 
            type="text" 
            value={tunnelConfig.sshServer} 
            onChange={(e) => setTunnelConfig({...tunnelConfig, sshServer: e.target.value})} 
            className="w-full p-2 border rounded"
            disabled={tunnelConfig.status === 'connected' || tunnelConfig.status === 'connecting'}
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Username</label>
          <input 
            type="text" 
            value={tunnelConfig.username} 
            onChange={(e) => setTunnelConfig({...tunnelConfig, username: e.target.value})} 
            className="w-full p-2 border rounded"
            disabled={tunnelConfig.status === 'connected' || tunnelConfig.status === 'connecting'}
          />
        </div>
        <div className="flex items-end space-x-2">
          {tunnelConfig.status === 'disconnected' ? (
            <button 
              onClick={connect} 
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              Connect
            </button>
          ) : (
            <button 
              onClick={disconnect} 
              className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
            >
              Disconnect
            </button>
          )}
        </div>
      </div>

      {/* Tunnel Visualization */}
      <div className="mb-6 p-4 bg-white rounded-lg shadow">
        <h2 className="text-lg font-semibold mb-4">Tunnel Visualization</h2>
        <div className="flex items-center justify-between">
          <div className="p-3 border rounded bg-gray-50 text-center min-w-24">
            <div className="font-medium">Local Machine</div>
            <div className="text-sm text-gray-500">127.0.0.1:{tunnelConfig.localPort}</div>
          </div>
          
          <div className={`flex flex-col items-center mx-4 relative ${tunnelConfig.status === 'error' ? 'animate-pulse' : ''}`}>
            <div className={`h-1 w-24 ${getStatusColor()}`}></div>
            <ArrowRight className={tunnelConfig.status === 'connected' ? 'text-green-500' : 'text-gray-400'} />
            {tunnelConfig.status === 'error' && tunnelConfig.errorType === 'authentication' && (
              <div className="absolute -top-6 left-0 right-0 flex justify-center">
                <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded flex items-center">
                  <X size={12} className="mr-1" /> Auth Failed
                </span>
              </div>
            )}
          </div>
          
          <div className="p-3 border rounded bg-gray-50 text-center min-w-32">
            <div className="font-medium">SSH Server</div>
            <div className="text-sm text-gray-500">{tunnelConfig.username}@{tunnelConfig.sshServer}</div>
            <div className={`text-xs mt-1 px-2 py-1 rounded ${tunnelConfig.status === 'connected' ? 'bg-green-100 text-green-800' : 'bg-gray-200 text-gray-600'}`}>
              {tunnelConfig.status === 'connected' ? 'Active' : 'Inactive'}
            </div>
          </div>
          
          <div className={`flex flex-col items-center mx-4 relative ${tunnelConfig.status === 'error' && tunnelConfig.errorType === 'connection' ? 'animate-pulse' : ''}`}>
            <div className={`h-1 w-24 ${tunnelConfig.status === 'connected' ? 'bg-green-500' : 'bg-gray-300'}`}></div>
            <ArrowRight className={tunnelConfig.status === 'connected' ? 'text-green-500' : 'text-gray-400'} />
            {tunnelConfig.status === 'error' && tunnelConfig.errorType === 'connection' && (
              <div className="absolute -top-6 left-0 right-0 flex justify-center">
                <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded flex items-center">
                  <X size={12} className="mr-1" /> Connection Failed
                </span>
              </div>
            )}
          </div>
          
          <div className="p-3 border rounded bg-gray-50 text-center min-w-24">
            <div className="font-medium">Remote Service</div>
            <div className="text-sm text-gray-500">{tunnelConfig.remoteHost}:{tunnelConfig.remotePort}</div>
          </div>
        </div>
      </div>
      
      {/* Error Simulation */}
      <div className="mb-6 p-4 bg-white rounded-lg shadow">
        <h2 className="text-lg font-semibold mb-4">Troubleshooting Tools</h2>
        <div className="grid grid-cols-2 gap-4">
          <button 
            onClick={() => simulateError('authentication')}
            className="p-2 bg-red-100 text-red-800 rounded hover:bg-red-200"
            disabled={tunnelConfig.status !== 'disconnected'}
          >
            Simulate Auth Error
          </button>
          <button 
            onClick={() => simulateError('timeout')}
            className="p-2 bg-red-100 text-red-800 rounded hover:bg-red-200"
            disabled={tunnelConfig.status !== 'disconnected'}
          >
            Simulate Timeout
          </button>
          <button 
            onClick={() => simulateError('connection')}
            className="p-2 bg-red-100 text-red-800 rounded hover:bg-red-200"
            disabled={tunnelConfig.status !== 'disconnected'}
          >
            Simulate Connection Refused
          </button>
          <button 
            onClick={() => simulateError('portInUse')}
            className="p-2 bg-red-100 text-red-800 rounded hover:bg-red-200"
            disabled={tunnelConfig.status !== 'disconnected'}
          >
            Simulate Port In Use
          </button>
        </div>
      </div>
      
      {/* Command Preview */}
      <div className="mb-6 p-4 bg-white rounded-lg shadow">
        <h2 className="text-lg font-semibold mb-2">SSH Command Preview</h2>
        <div className="bg-gray-800 text-green-400 p-3 rounded font-mono text-sm overflow-x-auto">
          ssh -L {tunnelConfig.localPort}:{tunnelConfig.remoteHost}:{tunnelConfig.remotePort} {tunnelConfig.username}@{tunnelConfig.sshServer}
        </div>
      </div>
      
      {/* Logs */}
      <div className="flex-grow p-4 bg-white rounded-lg shadow">
        <h2 className="text-lg font-semibold mb-2">Connection Logs</h2>
        <div className="bg-gray-900 text-gray-200 p-3 rounded font-mono text-sm h-40 overflow-y-auto">
          {logs.map((log, index) => (
            <div key={index} className={`mb-1 ${
              log.type === 'error' ? 'text-red-400' : 
              log.type === 'success' ? 'text-green-400' : 'text-gray-300'
            }`}>
              [{log.timestamp}] {log.message}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SSHTunnelyzer;