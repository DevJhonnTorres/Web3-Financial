import React from 'react';

const LandingPage = () => {
  return (
    <div className="bg-gray-900 text-white font-sans">
      {/* HERO */}
      <section className="min-h-screen flex flex-col items-center justify-center text-center px-4 bg-gradient-to-b from-purple-900 to-black">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">Construye tu libertad financiera con la Web 2.5</h1>
        <p className="text-xl mb-8">Gana, juega y transfiere USDT en una plataforma segura y descentralizada.</p>
        <a href="/index" className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-full text-lg font-semibold transition">Crear Cuenta Gratis</a>
      </section>

      {/* ¿QUÉ ES? */}
      <section className="py-16 px-6 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-4">¿Qué es esta plataforma?</h2>
        <p className="text-lg text-gray-300">
          Fusionamos lo mejor del mundo Web 2.0 con la Web 3.0 para ofrecer una plataforma descentralizada donde puedes crear una cuenta, recibir tu billetera TRON automáticamente, jugar para ganar y transferir USDT de manera sencilla y segura.
        </p>
      </section>

      {/* BENEFICIOS */}
      <section className="py-16 bg-gray-800">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 text-center px-6">
          <div><h3 className="text-xl font-semibold mb-2">🚀 Rápido y Seguro</h3><p>Transacciones en segundos con TRON</p></div>
          <div><h3 className="text-xl font-semibold mb-2">🎮 Juega y Gana</h3><p>Participa en juegos integrados para ganar tokens</p></div>
          <div><h3 className="text-xl font-semibold mb-2">💳 USDT Real</h3><p>Recibe y transfiere USDT directamente a tu wallet</p></div>
          <div><h3 className="text-xl font-semibold mb-2">🛡️ Seguro</h3><p>Tu billetera es tuya, sin custodios</p></div>
        </div>
      </section>

      {/* CÓMO FUNCIONA */}
      <section className="py-16 px-6 max-w-5xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-10">¿Cómo funciona?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          <div><h4 className="text-xl font-semibold mb-2">1. Regístrate</h4><p>Crea tu cuenta con correo o redes sociales</p></div>
          <div><h4 className="text-xl font-semibold mb-2">2. Juega y Gana</h4><p>Usa tu saldo para participar en juegos y ganar tokens</p></div>
          <div><h4 className="text-xl font-semibold mb-2">3. Retira</h4><p>Envía USDT a tu billetera TRON en cualquier momento</p></div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-16 bg-purple-900 text-center">
        <h2 className="text-4xl font-bold mb-4">¿Estás listo para comenzar?</h2>
        <p className="text-lg mb-6">Tu billetera descentralizada te espera.</p>
        <a href="/index" className="bg-white text-purple-900 font-bold px-8 py-3 rounded-full text-lg hover:bg-gray-200">Crear Cuenta Ahora</a>
      </section>
    </div>
  );
};

export default LandingPage;
