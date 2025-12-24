import { useState } from 'react';
import { useAppTheme } from '../providers/AppThemeProvider';
import { SearchBar } from './SearchBar';
import { GoPerson } from 'react-icons/go';
import { CiBellOn } from 'react-icons/ci';

interface NavbarProps {
  showTopBar?: boolean;
  showMainBar?: boolean;
  showMenuBar?: boolean;
}

export const Navbar = ({
  showTopBar = true,
  showMainBar = true,
  showMenuBar = true,
}: NavbarProps) => {
  const { mode, toggleTheme } = useAppTheme();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [hoverMenu, setHoverMenu] = useState<string | null>(null);

  const menuData = {
    Portfolio: [],
    Tools: ['Portfolio', 'Watchlists', 'Screener', 'Chart', 'Rating Changes'],
    Sections: [
      'Portfolio Construction',
      'Economy',
      'Sustainable Investing',
      'Personal Finance',
      'Retirement',
      'For Advisors',
      'Alternative investments',
    ],
    Markets: [
      'Markets Home',
      'Market Movers',
      'Indexes',
      'Market Fair Value',
      'Calendar',
      'Commodities',
      'Currencies',
    ],
    Funds: [],
    ETFs: [],
    Stocks: [],
    Bonds: [],
    'Investing Ideas': [
      'Best Investments',
      "Christine Benz's Portfolio",
      'Asset Management Companies',
      'Best 529 Savings Plans',
    ],
  };

  const handleMenuClick = (menuName: string) => {
    setOpenMenu(openMenu === menuName ? null : menuName);
  };

  return (
    <header style={{ width: '100%', position: 'sticky', top: 0, zIndex: 1000 }}>
      {showTopBar && (
        <div
          style={{
            backgroundColor: '#1e1e1e',
            height: '30px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '0 24px',
            color: '#ccc',
            fontSize: '11px',
          }}
        >
          <div>Morningstar brands and products ⌵</div>
          <div onClick={toggleTheme} style={{ cursor: 'pointer' }}>
            {mode === 'light' ? '🌙' : '☀️'}
          </div>
        </div>
      )}
      {showMainBar && (
        <div
          style={{
            backgroundColor: '#ffffff',
            padding: '12px 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <h1
            style={{
              color: '#E0162B',
              margin: 0,
              fontSize: '26px',
              fontWeight: 900,
              fontFamily: 'serif',
              flex: 1,
            }}
          >
            MORNINGSTAR
          </h1>

          <SearchBar />

        
          <div
            style={{
              margin: 0,
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              padding: '0 24px',
              fontSize: '18px',
              justifyContent: 'flex-end',
              flex: 1,
              textAlign: 'right',
            }}
          >
            {' '}
            <CiBellOn style={{ padding: '0 8px' }} /> <GoPerson />
          </div>
        </div>
      )}
      {showMenuBar && (
        <div
          style={{
            backgroundColor: '#ffffff',
            height: '40px',
            display: 'flex',
            alignItems: 'center',
            borderBottom: '1px solid #eee',
            padding: '0 24px',
          }}
        >
          <div
            style={{
              display: 'flex',
              gap: '25px',
              fontSize: '14px',
              margin: '0 auto',
              width: 'max-content',
            }}
          >
            {(Object.keys(menuData) as Array<keyof typeof menuData>).map(
              (menu) => {
                const hasSubMenu = menuData[menu].length > 0;

                return (
                  <div key={menu} style={{ position: 'relative' }}>
                    <div
                      onClick={() => hasSubMenu && handleMenuClick(menu)}
                      onMouseEnter={() => setHoverMenu(menu)}
                      onMouseLeave={() => setHoverMenu(null)}
                      style={{
                        cursor: 'pointer',
                        fontWeight: 600,
                        color:
                          hoverMenu === menu || openMenu === menu
                            ? '#000'
                            : '#555',
                        transition: 'color 0.2s ease',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                      }}
                    >
                      {menu} {hasSubMenu && '⌵'}
                    </div>

                    {hasSubMenu && openMenu === menu && (
                      <>
                        <div
                          style={{
                            position: 'fixed',
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            zIndex: -1,
                          }}
                          onClick={() => setOpenMenu(null)}
                        />
                        <div
                          style={{
                            position: 'absolute',
                            top: '130%',
                            left: 0,
                            backgroundColor: '#fff',
                            boxShadow: '0 8px 16px rgba(0,0,0,0.1)',
                            padding: '8px 0',
                            minWidth: '200px',
                            borderRadius: '4px',
                            border: '1px solid #eee',
                          }}
                        >
                          {menuData[menu].map((item) => (
                            <div
                              key={item}
                              style={{
                                padding: '10px 20px',
                                cursor: 'pointer',
                                fontSize: '13px',
                              }}
                              onMouseEnter={(e) =>
                                (e.currentTarget.style.backgroundColor =
                                  '#f5f5f5')
                              }
                              onMouseLeave={(e) =>
                                (e.currentTarget.style.backgroundColor =
                                  'transparent')
                              }
                            >
                              {item}
                            </div>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                );
              },
            )}
          </div>
        </div>
      )}
    </header>
  );
};
