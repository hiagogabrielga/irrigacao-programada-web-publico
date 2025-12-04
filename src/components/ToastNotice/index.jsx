'use client';
import React, { useEffect, useMemo, useState } from 'react';

/**
 * ToastNotice
 * Props:
 * - status: 'erro' | 'sucesso'
 * - duracao?: number (ms) — padrão 5000 (5s)
 * - texto: string
 * - onClose?: () => void  (opcional, chamado quando some)
 *
 * Uso:
 * <ToastNotice status="sucesso" texto="Salvo com sucesso!" duracao={4000} />
 */
export default function ToastNotice({ status = 'sucesso', duracao = 5000, texto="", onClose }) {
  const [visible, setVisible] = useState(true);

  // Normaliza status e define paleta/ícone
  const cfg = useMemo(() => {
    const isError = String(status).toLowerCase() === 'erro';
    //console.log(texto)
    return {
      isError,
      texto: texto,
      ariaRole: isError ? 'alert' : 'status',
      ariaLive: isError ? 'assertive' : 'polite',
      bg: '#ffffff',
      txt: isError ? '#7f1d1d' : '#065f46',
      border: isError ? '#ef4444' : '#10b981',
      bar: isError ? '#ef4444' : '#10b981',
      icon: isError ? (
        // X-circle
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z" stroke="#ef4444" strokeWidth="2"/>
          <path d="M9 9l6 6M15 9l-6 6" stroke="#ef4444" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      ) : (
        // Check-circle
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z" stroke="#10b981" strokeWidth="2"/>
          <path d="M8 12.5l2.5 2.5L16 9" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
    };
  }, [status]);

  useEffect(() => {
    if (!visible) return;
    const t = setTimeout(() => {
      setVisible(false);
      onClose?.();
    }, Math.max(0, duracao || 0));
    return () => clearTimeout(t);
  }, [visible, duracao, onClose]);

  if (!visible) return null;

  return (
    <div
      role={cfg.ariaRole}
      aria-live={cfg.ariaLive}
      aria-atomic="true"
      style={containerStyle}
    >
      <div style={{ ...cardStyle, background: cfg.bg, color: cfg.txt, borderColor: cfg.border }}>
        <div style={leftStripe(cfg.border)} />
        <div style={iconWrap}>{cfg.icon}</div>
        <div style={contentWrap}>{cfg.texto}</div>
        <button
          onClick={() => {
            setVisible(false);
            onClose?.();
          }}
          aria-label="Fechar"
          style={closeBtn}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" stroke="#6b7280" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
        {/* Barra de progresso */}
        <div style={barTrack}>
          <div style={{ ...barFill(cfg.bar), animationDuration: `${Math.max(0, duracao || 0)}ms` }} />
        </div>
      </div>

      {/* estilos animados */}
      <style jsx>{`
        @keyframes toastIn {
          0% { opacity: 0; transform: translateY(-12px) scale(0.98); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes toastOut {
          0% { opacity: 1; transform: translateY(0) scale(1); }
          100% { opacity: 0; transform: translateY(-12px) scale(0.98); }
        }
        @keyframes barShrink {
          from { transform: scaleX(1); }
          to   { transform: scaleX(0); }
        }
      `}</style>
    </div>
  );
}

// ==== estilos inline (sem dependências externas) ====
const containerStyle = {
  position: 'fixed',
  top: '16px',
  left: '50%',
  transform: 'translateX(-50%)',
  zIndex: 9999,
  pointerEvents: 'none', // para não bloquear cliques no app
};

const cardStyle = {
  position: 'relative',
  minWidth: '280px',
  maxWidth: '92vw',
  padding: '12px 40px 18px 44px',
  borderRadius: '12px',
  border: '1px solid',
  boxShadow: '0 10px 25px rgba(0,0,0,0.12)',
  display: 'flex',
  alignItems: 'flex-start',
  gap: '10px',
  animation: 'toastIn 160ms ease-out',
  pointerEvents: 'auto', // o botão fechar é clicável
};

const leftStripe = (color) => ({
  content: '""',
  position: 'absolute',
  left: 0,
  top: 0,
  bottom: 0,
  width: '4px',
  borderTopLeftRadius: '12px',
  borderBottomLeftRadius: '12px',
  background: color,
});

const iconWrap = {
  marginTop: '1px',
  display: 'flex',
};

const contentWrap = {
  flex: 1,
  fontSize: '0.95rem',
  lineHeight: 1.3,
  paddingRight: '4px',
};

const closeBtn = {
  position: 'absolute',
  top: '8px',
  right: '8px',
  width: '28px',
  height: '28px',
  display: 'grid',
  placeItems: 'center',
  border: 'none',
  background: 'transparent',
  cursor: 'pointer',
};

const barTrack = {
  position: 'absolute',
  left: '44px',
  right: '12px',
  bottom: '8px',
  height: '4px',
  background: 'rgba(0,0,0,0.08)',
  borderRadius: '999px',
  overflow: 'hidden',
};

const barFill = (color) => ({
  height: '100%',
  width: '100%',
  background: color,
  transformOrigin: 'left',
  animationName: 'barShrink',
  animationTimingFunction: 'linear',
  animationFillMode: 'forwards',
});
