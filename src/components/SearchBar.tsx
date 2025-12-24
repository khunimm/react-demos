import { FiSearch } from 'react-icons/fi';

export const SearchBar = () => {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        backgroundColor: '#f2f2f2',
        borderRadius: '24px',
        padding: '0 16px',
        width: '100%',
        maxWidth: '600px',
        height: '40px',
      }}
    >
      <FiSearch
        style={{
          color: '#666',
          fontSize: '20px',
          marginRight: '10px',
          flexShrink: 0,
        }}
      />

      <input
        type="text"
        placeholder="Search investments and site..."
        style={{
          border: 'none',
          backgroundColor: 'transparent',
          outline: 'none',
          width: '100%',
          fontSize: '15px',
          color: '#333',
        }}
      />
    </div>
  );
};
