"use client";
import { useState, useEffect } from 'react';
import Link from 'next/link';

interface GameCard {
  id: string;
  nama: string;
  kekuatan: number;
  desc: string;
}

export default function CardList() {
  const [kartu, setKartu] = useState<GameCard[]>([]);
  const [nama, setNama] = useState('');
  const [kekuatan, setKekuatan] = useState('');
  const [desc, setDesc] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchCards();
  }, []);

  const fetchCards = async () => {
    try {
      const response = await fetch('/api/cards');
      if (response.ok) {
        const cards = await response.json();
        setKartu(cards);
      }
    } catch (error) {
      console.error('Error fetching cards:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const addCard = async () => {
  if (nama && kekuatan && desc) {
    try {
      const response = await fetch('/api/cards', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nama,
          kekuatan: parseInt(kekuatan),
          desc,
        }),
      });

      if (response.ok) {
        const newCard = await response.json();
        setKartu([newCard, ...kartu]);
        setNama('');
        setKekuatan('');
        setDesc('');
      } else {
        console.error('Failed to create card');
      }
    } catch (error) {
      console.error('Error creating card:', error);
    }
  }
};

  const deleteCard = async (id: string) => {
    try {
      const response = await fetch(`/api/cards/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setKartu(kartu.filter(card => card.id !== id));
      } else {
        console.error('Failed to delete card');
      }
    } catch (error) {
      console.error('Error deleting card:', error);
    }
  };

  const getWarnaKekuatan = (power: number) => {
    if (power >= 90) return 'text-red-600';
    if (power >= 70) return 'text-yellow-600';
    if (power >= 50) return 'text-blue-600';
    return 'text-gray-600';
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-zinc-50 dark:bg-black flex items-center justify-center">
        <div className="bg-white dark:bg-zinc-900 rounded-lg shadow-md p-8 text-center">
          <p className="text-zinc-600 dark:text-zinc-400">Memuat kartu...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-black dark:text-white mb-2">
            Kumpulan Kartu Game
          </h1>
        </div>

        <div className="bg-white dark:bg-zinc-900 rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-semibold text-black dark:text-white mb-4">
            Tambah Kartu Baru
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                Nama Kartu
              </label>
              <input
                type="text"
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                placeholder="Masukkan nama kartu..."
                className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-zinc-800 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                Power
              </label>
              <input
                type="number"
                value={kekuatan}
                onChange={(e) => setKekuatan(e.target.value)}
                placeholder="Masukkan kekuatan..."
                className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-zinc-800 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                Deskripsi
              </label>
              <input
                type="text"
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                placeholder="Masukkan deskripsi..."
                className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-zinc-800 dark:text-white"
              />
            </div>
            <div>
              <button
                onClick={addCard}
                disabled={!nama || !kekuatan || !desc}
                className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-zinc-400 disabled:cursor-not-allowed"
              >
                Tambah Kartu
              </button>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-black dark:text-white mb-4">
            Daftar Kartu ({kartu.length})
          </h2>
          
          {kartu.length === 0 ? (
            <div className="bg-white dark:bg-zinc-900 rounded-lg shadow-md p-8 text-center">
              <p className="text-zinc-600 dark:text-zinc-400">
                Belum ada kartu! Tambahkan kartu dengan mengisi form diatas.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {kartu.map((card) => (
                <div
                  key={card.id}
                  className="bg-white dark:bg-zinc-900 rounded-lg shadow-md border border-zinc-200 dark:border-zinc-700 p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-lg font-semibold text-black dark:text-white">
                      {card.nama}
                    </h3>
                    <span className={`text-sm font-bold ${getWarnaKekuatan(card.kekuatan)}`}>
                      Power: {card.kekuatan}
                    </span>
                  </div>
                  
                  <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-4">
                    {card.desc}
                  </p>
                  
                  <div className="flex gap-2">
                    <Link
                      href={`/cardList/${card.id}`}
                      className="flex-1 px-3 py-2 bg-blue-600 text-white text-sm rounded text-center hover:bg-blue-700 transition-colors"
                    >
                      Detail
                    </Link>
                    <button
                      onClick={() => deleteCard(card.id)}
                      className="flex-1 px-3 py-2 bg-red-600 text-white text-sm rounded hover:bg-red-700 transition-colors"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/"
            className="inline-flex items-center px-4 py-2 border border-zinc-300 dark:border-zinc-600 rounded-md text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
          >
            Kembali ke Home
          </Link>
        </div>
      </div>
    </div>
  );
}