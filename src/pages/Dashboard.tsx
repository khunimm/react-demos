import { useAppTheme } from '../providers/AppThemeProvider';
import { Typography } from '../components/Typography';
import { StockCard } from '../components/StockCard';
import { type StockDetail } from '../models/api/stock/response/StockDetail';
import { useState, useRef, useEffect } from 'react';

const mockStocks: StockDetail[] = [
  {
    symbol: 'DJIA',
    price: '48,363',
    change: 222.79,
    changePercent: 0.47,
    lastUpdated: '2023-10-27',
  },
  {
    symbol: 'S&P 500',
    price: '6,878',
    change: 43.99,
    changePercent: 0.64,
    lastUpdated: '2023-10-27',
  },
  {
    symbol: 'NASDAQ',
    price: '23,429',
    change: 121.21,
    changePercent: 0.52,
    lastUpdated: '2023-10-27',
  },
  {
    symbol: 'Morningstar US Market',
    price: '',
    change: 114.29,
    changePercent: 0.69,
    lastUpdated: '2023-10-27',
  },
  {
    symbol: 'Morningstar Wide Moat Focus',
    price: '',
    change: 148.24,
    changePercent: 0.93,
    lastUpdated: '2023-10-27',
  },
  {
    symbol: 'Morningstar Global Markets',
    price: '',
    change: 7.26,
    changePercent: 0.16,
    lastUpdated: '2023-10-27',
  },
];

export const Dashboard = () => {
  const { theme } = useAppTheme();

  const scrollRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(false);

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setShowLeftArrow(scrollLeft > 10);
      setShowRightArrow(scrollLeft + clientWidth < scrollWidth - 10);
    }
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, []);

  const scrollToEdge = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const target = direction === 'left' ? 0 : scrollRef.current.scrollWidth;
      scrollRef.current.scrollTo({ left: target, behavior: 'smooth' });
    }
  };
  return (
    <div
      style={{
        backgroundColor: theme.palette.background.default,
        // minHeight: '100vh',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
          paddingTop: theme.spacing(3),
        }}
      >
        <div style={{ display: 'flex', width: '100%' }}>
          <div style={{ marginLeft: 'auto', flexShrink: 0, width: '16px' }} />
          <div
            style={{
              width: 'max-content',
              minWidth: 'min(100%, 1320px)',
              marginInline: 'auto',
            }}
          >
            <Typography
              variant="h1"
              color="secondary"
              style={{
                fontSize: 16,
                fontWeight: 700,
                paddingLeft: '16px',
                marginBottom: '8px',
              }}
            >
              Markets
            </Typography>
          </div>
          <div style={{ marginRight: 'auto', flexShrink: 0, width: '16px' }} />
        </div>

        <div style={{ position: 'relative', width: '100%' }}>
          <div
            ref={scrollRef}
            onScroll={checkScroll}
            style={{
              display: 'flex',
              overflowX: 'auto',
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
              WebkitOverflowScrolling: 'touch',
              paddingBottom: theme.spacing(3),
            }}
          >
            <div style={{ marginLeft: 'auto', flexShrink: 0, width: '16px' }} />

            <div
              style={{ display: 'flex', gap: '12px', alignItems: 'stretch' }}
            >
              {mockStocks.map((stock) => (
                <div
                  key={stock.symbol}
                  style={{
                    flexShrink: 0,
                    display: 'flex',
                  }}
                >
                  <StockCard stock={stock} />
                </div>
              ))}
            </div>

            <div
              style={{ marginRight: 'auto', flexShrink: 0, width: '16px' }}
            />
          </div>

          {showLeftArrow && (
            <button
              onClick={() => scrollToEdge('left')}
              style={{ ...arrowBtnStyle, left: '10px' }}
            >
              {' '}
              ❮{' '}
            </button>
          )}
          {showRightArrow && (
            <button
              onClick={() => scrollToEdge('right')}
              style={{ ...arrowBtnStyle, right: '10px' }}
            >
              {' '}
              ❯{' '}
            </button>
          )}
        </div>
      </div>

      <style>{`
        div::-webkit-scrollbar { display: none; }
      `}</style>
    </div>
  );
};

const arrowBtnStyle = {
  position: 'absolute' as const,
  top: '50%',
  transform: 'translateY(-50%)',
  zIndex: 10,
  width: '40px',
  height: '40px',
  borderRadius: '50%',
  backgroundColor: '#fff',
  border: '1px solid #ddd',
  boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
  cursor: 'pointer',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  fontSize: '18px',
};
