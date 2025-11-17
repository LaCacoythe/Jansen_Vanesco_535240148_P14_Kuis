"use client";
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';

interface GameCard {
  id: string;
  nama: string;
  kekuatan: number;
  desc: string;
}

export default function CardDetail() {
  const params = useParams();
  const [card, setCard] = useState<GameCard | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (params.id) {
      fetchCard();
    }
  }, [params.id]);

  const fetchCard = async () => {
    try {
      const response = await fetch(`/api/cards/${params.id}`);
      if (response.ok) {
        const cardData = await response.json();
        setCard(cardData);
      } else {
        setCard(null);
      }
    } catch (error) {
      console.error('Error fetching card:', error);
      setCard(null);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-zinc-50 dark:bg-black flex items-center justify-center">
        <div className="bg-white dark:bg-zinc-900 rounded-lg shadow-md p-8 text-center">
          <p className="text-zinc-600 dark:text-zinc-400">Memuat...</p>
        </div>
      </div>
    );
  }

  if (!card) {
    return (
      <div className="min-h-screen bg-zinc-50 dark:bg-black flex items-center justify-center">
        <div className="bg-white dark:bg-zinc-900 rounded-lg shadow-md p-8 text-center max-w-md w-full">
          <h2 className="text-xl font-semibold text-black dark:text-white mb-4">
            Kartu tidak ditemukan
          </h2>
          <Link
            href="/cardList"
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            Kembali ke Daftar
          </Link>
        </div>
      </div>
    );
  }


  const getTingkat = (power: number) => {
    if (power >= 90) return 'Legendary';
    if (power >= 70) return 'Epic';
    if (power >= 50) return 'Rare';
    return 'Common';
  };

  const getWarnaTingkat = (power: number) => {
    if (power >= 90) return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
    if (power >= 70) return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200';
    if (power >= 50) return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
    return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="mb-6">
          <Link
            href="/cardList"
            className="inline-flex items-center px-4 py-2 border border-zinc-300 dark:border-zinc-600 rounded-md text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
          >
            Kembali ke Daftar
          </Link>
        </div>

        <div className="bg-white dark:bg-zinc-900 rounded-lg shadow-md border border-zinc-200 dark:border-zinc-700 overflow-hidden">
          <div className="bg-blue-500 p-6 text-white">
            <h1 className="text-3xl font-bold mb-2">{card.nama}</h1>
            <div className="flex items-center gap-4">
              <span className="text-xl font-semibold">Power: {card.kekuatan}</span>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getWarnaTingkat(card.kekuatan)}`}>
                {getTingkat(card.kekuatan)}
              </span>
            </div>
          </div>

          <div className="p-6">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-black dark:text-white mb-2">
                Deskripsi Kartu
              </h2>
              <p className="text-zinc-600 dark:text-zinc-400 text-lg">
                {card.desc}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-zinc-50 dark:bg-zinc-800 rounded-lg p-4">
                <h3 className="font-semibold text-black dark:text-white mb-3">
                  Statistik
                </h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-zinc-600 dark:text-zinc-400">Attack</span>
                    <span className="font-semibold text-black dark:text-white">
                      {Math.floor(card.kekuatan * 0.5)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-600 dark:text-zinc-400">Defense</span>
                    <span className="font-semibold text-black dark:text-white">
                      {Math.floor(card.kekuatan * 0.3)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-600 dark:text-zinc-400">Speed</span>
                    <span className="font-semibold text-black dark:text-white">
                      {Math.floor(card.kekuatan * 0.2)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-zinc-50 dark:bg-zinc-800 rounded-lg p-4">
                <h3 className="font-semibold text-black dark:text-white mb-3">
                  Informasi
                </h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-zinc-600 dark:text-zinc-400">ID Kartu</span>
                    <span className="font-mono text-sm text-black dark:text-white">
                      {card.id}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-600 dark:text-zinc-400">Tipe</span>
                    <span className="font-semibold text-black dark:text-white">
                      {card.kekuatan > 70 ? 'Special' : 'Normal'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-600 dark:text-zinc-400">Level</span>
                    <span className="font-semibold text-black dark:text-white">
                      {1}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}