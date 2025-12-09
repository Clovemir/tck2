"use client";

import clsx from "clsx";
import { useEffect, useState } from "react";

type LiveStatusProps = {
  initialIsLive?: boolean;
};

interface TwitchStatus {
  isLive: boolean;
  title?: string;
  game?: string;
  viewers?: number;
  startedAt?: string;
  thumbnail?: string;
  error?: string;
}

export function LiveStatus({ initialIsLive = false }: LiveStatusProps) {
  const [status, setStatus] = useState<TwitchStatus>({ isLive: initialIsLive });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        setIsLoading(true);
        const response = await fetch("/api/twitch/status");
        const data: TwitchStatus = await response.json();
        setStatus(data);
      } catch (error) {
        console.error("Erro ao buscar status:", error);
        setStatus({ isLive: false, error: "Erro ao verificar status" });
      } finally {
        setIsLoading(false);
      }
    };

    // Buscar status imediatamente
    fetchStatus();

    // Atualizar a cada 30 segundos
    const interval = setInterval(fetchStatus, 30000);

    return () => clearInterval(interval);
  }, []);

  const isLive = status.isLive;

  return (
    <div className="glass-panel shadow-glow rounded-lg px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <div className="flex items-center gap-4 flex-1">
        <div className="relative h-4 w-4 flex-shrink-0">
          {!isLoading && (
            <>
              <span
                className={clsx(
                  "absolute inset-0 rounded-full",
                  isLive ? "bg-c9-accent animate-ping opacity-75" : "bg-gray-700"
                )}
              />
              <span
                className={clsx(
                  "relative block h-4 w-4 rounded-full border border-gray-900",
                  isLive ? "bg-c9-accent" : "bg-gray-600"
                )}
              />
            </>
          )}
          {isLoading && (
            <span className="relative block h-4 w-4 rounded-full border border-gray-900 bg-gray-700 animate-pulse" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm text-gray-400 uppercase tracking-wide">Status</p>
          {isLoading ? (
            <p className="font-semibold text-lg text-gray-500 animate-pulse">Verificando...</p>
          ) : (
            <>
              <p
                className={clsx(
                  "font-semibold text-lg",
                  isLive ? "text-c9-accent" : "text-gray-400"
                )}
              >
                {isLive ? "AO VIVO NA TWITCH" : "OFFLINE"}
              </p>
              {isLive && status.title && (
                <p className="text-sm text-gray-300 mt-1 truncate" title={status.title}>
                  {status.title}
                </p>
              )}
              {isLive && status.game && (
                <p className="text-xs text-gray-400 mt-1">
                  Jogando: {status.game}
                  {status.viewers !== undefined && ` • ${status.viewers.toLocaleString()} viewers`}
                </p>
              )}
            </>
          )}
        </div>
      </div>
      <a
        href={isLive ? "https://www.twitch.tv/tck10" : "#"}
        target={isLive ? "_blank" : undefined}
        rel={isLive ? "noopener noreferrer" : undefined}
        className={clsx(
          "px-4 py-2 rounded-md text-sm font-semibold transition-colors duration-200 whitespace-nowrap",
          isLoading
            ? "bg-gray-800 text-gray-500 cursor-wait"
            : isLive
            ? "bg-c9-accent text-gray-900 shadow-glow hover:brightness-110"
            : "bg-gray-800 text-gray-300 hover:bg-gray-700 cursor-not-allowed"
        )}
        aria-label={isLive ? "Assistir live na Twitch" : "Streamer offline"}
        aria-disabled={!isLive}
      >
        {isLoading ? "Carregando..." : isLive ? "Entrar na Live" : "Offline"}
      </a>
    </div>
  );
}

