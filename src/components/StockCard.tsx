import { useAppTheme } from '../providers/AppThemeProvider';
import { Typography } from './Typography';
import { type StockDetail } from '../models/api/stock/response/StockDetail';

interface StockCardProps {
  stock: StockDetail;
}
export const StockCard = ({ stock }: StockCardProps) => {
  const { theme } = useAppTheme();

  const isPositive = stock.change >= 0;
  const statusColor = isPositive ? '#00873c' : '#e0162b';

  const cardStyle = {
    padding: '12px',
    backgroundColor: theme.palette.background.paper,
    border: '1px solid #e0e0e0',
    borderRadius: '4px',
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '8px',
    minWidth: '180px',
  };

  return (
    <div style={cardStyle}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
        }}
      >
        <Typography
          variant="h2"
          style={{ fontSize: '14px', fontWeight: 900, margin: 0 }}
        >
          {stock.symbol}
        </Typography>
        <Typography
          variant="h2"
          style={{ fontSize: '14px', fontWeight: 900, margin: 0 }}
        >
          {stock.price.toLocaleString()}
        </Typography>
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          marginTop: '4px',
        }}
      >
        <div style={{ color: statusColor, fontSize: '20px' }}>📈</div>

        <div style={{ textAlign: 'right' }}>
          <span
            style={{ color: statusColor, fontWeight: 700, fontSize: '12px' }}
          >
            {isPositive ? '+' : ''}
            {stock.change.toFixed(2)} ({stock.changePercent.toFixed(2)}%)
          </span>
        </div>
      </div>
    </div>
  );
};
