import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const Home = () => {
    const [username, setUsername] = useState('');
    const { login } = useAuth();
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await login(username);
        } catch (err) {
            setError(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen neon-bg-gradient flex flex-col items-center justify-center p-4">

            {/* Header Logo */}
            <div className="text-center mb-10">
                <h1 className="text-5xl font-bold font-heading text-white neon-text-blue mb-2 tracking-wider">
                    NEON<span className="text-[#ff006e] neon-text-pink ml-1">TALK</span>
                </h1>
                <p className="text-gray-400 text-sm tracking-widest uppercase">Cyberpunk Communications</p>
            </div>

            <div className="glass-panel w-full max-w-md p-8 rounded-2xl neon-border-blue relative overflow-hidden transition-all duration-500">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#00d4ff] rounded-full mix-blend-screen filter blur-[80px] opacity-20"></div>
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#ff006e] rounded-full mix-blend-screen filter blur-[80px] opacity-20"></div>

                {error && (
                    <div className="mb-4 p-3 bg-red-500/10 border border-red-500/50 rounded text-red-red-400 text-sm text-center">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="relative z-10 flex flex-col gap-4">
                    <div className="flex flex-col gap-2">
                        <label className="text-xs text-[#00d4ff] uppercase font-bold tracking-wider">Access Handle</label>
                        <input
                            type="text"
                            required
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="bg-black/50 border border-gray-700 outline-none p-3 rounded text-white focus:border-[#00d4ff] transition-colors"
                            placeholder="Enter your Handle/Username to test chat..."
                        />
                    </div>

                    <button
                        disabled={loading}
                        className={`mt-4 py-3 rounded uppercase font-bold tracking-widest transition-all duration-300 hover:scale-105 active:scale-95 bg-[#00d4ff] text-black neon-glow-blue ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                        {loading ? 'Initializing...' : 'Access System'}
                    </button>
                </form>
            </div>
        </div>
    );
};
export default Home;
