import React, { useState } from 'react';
import { Lock } from 'lucide-react';

interface EmailCaptureProps {
  onSubmit: (email: string) => void;
}

const EmailCapture: React.FC<EmailCaptureProps> = ({ onSubmit }) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Validation relaxed: only check if empty
    if (!email.trim()) {
      setError(true);
      return;
    }
    onSubmit(email);
  };

  return (
    <div className="w-full max-w-md mx-auto animate-fade-in p-2">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Seu Plano Está Pronto
        </h2>
        <p className="text-gray-600">
          Insira seu e-mail abaixo para liberar seu acesso imediato ao protocolo personalizado.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div>
          <label htmlFor="email" className="sr-only">E-mail</label>
          <input
            type="email"
            id="email"
            placeholder="Seu melhor e-mail"
            className={`w-full p-4 border rounded-xl text-lg outline-none focus:ring-2 focus:ring-brand-red transition-all ${
              error ? 'border-red-500 bg-red-50' : 'border-gray-300 bg-gray-50'
            }`}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError(false);
            }}
          />
          {error && <p className="text-red-500 text-sm mt-1 ml-1">Por favor, preencha este campo.</p>}
        </div>

        <button
          type="submit"
          className="w-full py-4 bg-brand-red text-white text-xl font-bold rounded-xl shadow-lg hover:bg-red-700 transition-transform active:scale-95"
        >
          ACESSAR MEU PLANO
        </button>
      </form>

      <div className="mt-6 flex items-center justify-center text-xs text-gray-400 gap-2">
        <Lock className="w-3 h-3" />
        <span>Seus dados estão 100% seguros e criptografados.</span>
      </div>
    </div>
  );
};

export default EmailCapture;