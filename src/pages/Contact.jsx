import { useState } from "react";

function Contact() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Merci ${name}, votre message a été envoyé !`);
    setName("");
    setMessage("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 flex items-center justify-center p-6">

      <div className="bg-white rounded-2xl shadow-xl p-10 w-full max-w-lg">

        <h1 className="text-4xl font-bold text-center mb-6 text-indigo-600">
          Contactez-moi
        </h1>

        <p className="text-gray-500 text-center mb-8">
          Vous avez un projet ou une question ? Envoyez-moi un message.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Nom */}
          <input
            type="text"
            placeholder="Votre nom"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
            required
          />

          {/* Email */}
          <input
            type="email"
            placeholder="Votre email"
            className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
            required
          />

          {/* Message */}
          <textarea
            placeholder="Votre message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full border border-gray-300 p-3 rounded-lg h-32 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-400"
            required
          ></textarea>

          {/* Bouton */}
          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 transition text-white py-3 rounded-lg font-semibold shadow"
          >
            Envoyer le message
          </button>

        </form>

      </div>

    </div>
  );
}

export default Contact;